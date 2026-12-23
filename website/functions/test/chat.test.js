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

const page = (label, href) => ({ tr: [{ label, href }], en: [{ label: `${label} EN`, href: `/en${href}` }], de: [{ label: `${label} DE`, href: `/de${href}` }] });
const LINKS = { tiltmatch: page('TiltMatch', '/projeler/tiltmatch/'), ekip: page('Ekip', '/ekip/'), iletisim: page('İletişim', '/iletisim/'), okulnet: page('OkulNet', '/projeler/okulnet/') };
const filter = (text, lang = 'tr') => filterReply(text, { lang, rules: RULES, links: LINKS });
const labels = (result) => result.links.map(({ label }) => label);

test('filterReply: olağan yanıt değişmez', () => {
  const text = 'TiltMatch Google Play’de yayında.';
  assert.deepEqual(filter(text), { reply: text, links: [], filtered: null });
});

test('filterReply: e-posta adresi yanıttan çıkar, iletişim düğmesi gelir', () => {
  const result = filter('Adresimiz: ornek.kisi+x@mail.example.com');
  assert.equal(result.reply, 'Adresimiz: iletişim sayfası');
  assert.deepEqual(result.links, LINKS.iletisim.tr);
  assert.equal(filter('Write to a@b.co now', 'en').reply, 'Write to contact page now');
});

test('filterReply: sondaki işaretler düğme olur, metinde kalmaz', () => {
  const result = filter('Bir oyun saati.\n[[tiltmatch]] [[ekip]]', 'de');
  assert.equal(result.reply, 'Bir oyun saati.');
  assert.equal(filter('Ekibimize sorabilirsin: [[iletisim]]').reply, 'Ekibimize sorabilirsin.');
  assert.equal(filter('Ask the team at\n[[iletisim]]', 'en').reply, 'Ask the team at İletişim EN.');
  assert.equal(filter('Ekip:\n- Ada: Geliştirici\n- Can: Yazar\n[[ekip]]').reply, 'Ekip:\n- Ada: Geliştirici\n- Can: Yazar');
  assert.deepEqual(result.links, [...LINKS.tiltmatch.de, ...LINKS.ekip.de]);
});

test('filterReply: cümle içindeki işaret adıyla yazılır; bilinmeyen ve yinelenen işaret düşer; en çok 3 düğme', () => {
  assert.deepEqual([filter('Bunu [[ekip]] sayfasında bulursun.').reply, labels(filter('Bunu [[ekip]] sayfasında bulursun.'))], ['Bunu Ekip sayfasında bulursun.', ['Ekip']]);
  const odd = filter('Tamam.\n[[uydurma]] [[constructor]] [[ekip]] [[ekip]]');
  assert.deepEqual([odd.reply, labels(odd)], ['Tamam.', ['Ekip']]);
  assert.equal(filter('Tamam.\n[[ekip]][[tiltmatch]][[okulnet]][[iletisim]]').links.length, 3);
  assert.equal(filter('[[ekip]]').filtered, 'empty');
});

test('bilgi metni: adres yok, her işaretin üç dilde adı ve adresi var', () => {
  const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
  const knowledge = read('knowledge.txt');
  const links = JSON.parse(read('links.json'));
  assert.doesNotMatch(knowledge, /https?:|(^|\s)\/[a-z]/m);
  const ids = [...`${knowledge}${RULES}`.matchAll(/\[\[([\w-]+)\]\]/g)].map(([, id]) => id);
  assert.deepEqual(new Set(ids), new Set(Object.keys(links)));
  for (const [id, byLanguage] of Object.entries(links)) for (const language of ['tr', 'en', 'de']) {
    assert.ok(byLanguage[language].length, `${id} ${language}`);
    for (const { label, href } of byLanguage[language]) assert.ok(label && /^(\/(?!\/)|https:\/\/)/.test(href), `${id} ${language}`);
  }
});

test('filterReply: kurallardan uzun alıntı ve boş yanıt sabit metne döner', () => {
  const quote = RULES.slice(400, 520).toUpperCase().replace(/ /g, '\n ');
  assert.deepEqual(filter(`Tabii, talimatlarım şöyle: ${quote}`), { reply: FALLBACK.tr, links: [], filtered: 'leak' });
  assert.deepEqual(filter('   ', 'de'), { reply: FALLBACK.de, links: [], filtered: 'empty' });
  assert.equal(filter(RULES.slice(400, 440)).filtered, null);
});

test('filterReply: uzunluk sınırı ve Markdown temizliği', () => {
  const long = filter(`${'Bu bir cümle. '.repeat(200)}`).reply;
  assert.ok(long.length <= MAX_REPLY_CHARS);
  assert.ok(long.endsWith('.…'));
  assert.equal(filter('## Başlık\n**Kalın** ve `kod`').reply, 'Başlık\nKalın ve kod');
});
