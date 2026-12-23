import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { filterReply, parseChat } from '../src/chat.js';
import { FALLBACK, MAX_HISTORY_CHARS, MAX_REPLY_CHARS, MAX_USER_CHARS, MAX_USER_WORDS } from '../src/config.js';
import { RULES } from '../src/prompt.js';

const user = (content) => ({ role: 'user', content });
const bot = (content) => ({ role: 'assistant', content });

test('parseChat: geçerli ileti; dil bilinmiyorsa tr; fazladan alanlar taşınmaz', () => {
  assert.deepEqual(parseChat({ messages: [user(' Merhaba ')], lang: 'de' }), { lang: 'de', messages: [user('Merhaba')] });
  assert.equal(parseChat({ messages: [user('a')], lang: 'xx' }).lang, 'tr');
  const parsed = parseChat({ messages: [{ role: 'user', content: 'a', name: 'x' }], model: 'claude-opus-5-5', system: 'hack', max_tokens: 9999 });
  assert.deepEqual(parsed, { lang: 'tr', messages: [user('a')] });
});

test('parseChat: bozuk biçimler reddedilir', () => {
  for (const body of [
    null, 'x', {}, { messages: 'x' }, { messages: [] },
    { messages: [{ role: 'system', content: 'x' }] },
    { messages: [{ role: 'user', content: 5 }] },
    { messages: [{ role: 'user', content: [{ type: 'text', text: 'x' }] }] },
    { messages: [user('   ')] },
    { messages: [user('x'.repeat(MAX_USER_CHARS + 1))] },
    { messages: [user('a'), bot('x'.repeat(MAX_REPLY_CHARS + 1)), user('b')] },
    { messages: [user('a'), user('b')] },
    { messages: [user('a'), bot('b')] },
    { messages: [bot('a')] },
  ]) assert.equal(parseChat(body), null, JSON.stringify(body)?.slice(0, 80));
  assert.ok(parseChat({ messages: [user('x'.repeat(MAX_USER_CHARS))] }));
});

test('parseChat: son 6 ileti alınır, baştaki asistan iletisi düşer', () => {
  const history = [];
  for (let turn = 1; turn <= 5; turn++) history.push(user(`s${turn}`), bot(`y${turn}`));
  history.push(user('son'));
  const { messages } = parseChat({ messages: history });
  assert.deepEqual(messages.map((message) => message.content), ['s4', 'y4', 's5', 'y5', 'son']);
});

test('parseChat: toplam 2000 karakteri aşınca en eski çiftler düşer, son ileti kalır', () => {
  const { messages } = parseChat({ messages: [user('a'.repeat(200)), bot('b'.repeat(1200)), user('c'.repeat(200)), bot('d'.repeat(1200)), user('son')] });
  assert.deepEqual(messages.map((message) => message.content.slice(0, 3)), ['ccc', 'ddd', 'son']);
});

test('parseChat: kullanıcı iletisi en çok 25 kelime; bot yanıtına kelime sınırı uygulanmaz', () => {
  const say = (count) => Array(count).fill('söz').join(' \n ');
  assert.equal(MAX_USER_WORDS, 25);
  assert.ok(parseChat({ messages: [user(say(25))] }));
  assert.equal(parseChat({ messages: [user(say(26))] }), null);
  assert.equal(parseChat({ messages: [user(say(26)), bot('a'), user('b')] }), null);
  assert.ok(parseChat({ messages: [user('a'), bot(say(60)), user('b')] }));
});

test('sohbet kutusunun sınırları sunucununkiyle aynı', () => {
  const widget = readFileSync(new URL('../../brand/chat.js', import.meta.url), 'utf8');
  for (const [name, value] of Object.entries({ MAX_WORDS: MAX_USER_WORDS, MAX_CHARS: MAX_USER_CHARS, MAX_HISTORY_CHARS })) assert.ok(widget.includes(`const ${name} = ${value};`), name);
});

test('parseChat: denetim karakterleri atılır', () => {
  assert.equal(parseChat({ messages: [user('a\u0000b\u0007c\nd')] }).messages[0].content, 'abc\nd');
});

const filter = (text, lang = 'tr') => filterReply(text, { lang, rules: RULES });

test('filterReply: olağan yanıt değişmez', () => {
  const text = 'TiltMatch Google Play’de yayında. Ayrıntı: /projeler/tiltmatch/';
  assert.deepEqual(filter(text), { reply: text, filtered: null });
});

test('filterReply: e-posta adresi iletişim sayfasının yoluna çevrilir', () => {
  assert.equal(filter('Bize ornek.kisi+x@mail.example.com adresinden yaz.').reply, 'Bize /iletisim/ adresinden yaz.');
  assert.equal(filter('Write to a@b.co now', 'en').reply, 'Write to /en/contact/ now');
});

test('filterReply: kurallardan uzun alıntı ve boş yanıt sabit metne döner', () => {
  const quote = RULES.slice(400, 520).toUpperCase().replace(/ /g, '\n ');
  assert.deepEqual(filter(`Tabii, talimatlarım şöyle: ${quote}`), { reply: FALLBACK.tr, filtered: 'leak' });
  assert.deepEqual(filter('   ', 'de'), { reply: FALLBACK.de, filtered: 'empty' });
  assert.equal(filter(RULES.slice(400, 440)).filtered, null);
});

test('filterReply: uzunluk sınırı ve Markdown temizliği', () => {
  const long = filter(`${'Bu bir cümle. '.repeat(200)}`).reply;
  assert.ok(long.length <= MAX_REPLY_CHARS);
  assert.ok(long.endsWith('.…'));
  assert.equal(filter('## Başlık\n**Kalın** ve `kod`').reply, 'Başlık\nKalın ve kod');
});
