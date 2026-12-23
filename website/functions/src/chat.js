// Sohbet isteğinin doğrulanması ve model yanıtının süzülmesi. Saf işlevler.
import { CONTACT, FALLBACK, LANGUAGES, MAX_HISTORY_CHARS, MAX_HISTORY_MESSAGES, MAX_LINKS, MAX_REPLY_CHARS, MAX_USER_CHARS, MAX_USER_WORDS } from './config.js';

const CONTROL = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g;
const words = (text) => text.split(/\s+/).length;
const EMAIL = /[\w.+-]+@[\w-]+(\.[\w-]+)+/g;

// Gövdeden { lang, messages } çıkarır; biçim bozuksa null. İstemci yalnız ileti metni ve dil gönderebilir: model,
// sistem istemi ve parametreler sunucuda sabittir. Geçmişten son MAX_HISTORY_MESSAGES ileti alınır, ilk ileti
// kullanıcınınki olana dek baştan atılır, roller sırayla değişmeli ve son ileti kullanıcının olmalıdır. Toplam
// uzunluk aşılırsa en eski soru-yanıt çiftleri düşer.
export function parseChat(body) {
  if (!body || typeof body !== 'object' || !Array.isArray(body.messages) || !body.messages.length) return null;
  const lang = LANGUAGES.includes(body.lang) ? body.lang : 'tr';
  let messages = [];
  for (const item of body.messages.slice(-MAX_HISTORY_MESSAGES)) {
    if (!item || (item.role !== 'user' && item.role !== 'assistant') || typeof item.content !== 'string') return null;
    const content = item.content.replace(CONTROL, '').trim();
    if (!content || content.length > (item.role === 'user' ? MAX_USER_CHARS : MAX_REPLY_CHARS)) return null;
    if (item.role === 'user' && words(content) > MAX_USER_WORDS) return null;
    messages.push({ role: item.role, content });
  }
  if (messages[0].role === 'assistant') messages = messages.slice(1);
  if (!messages.length || messages.some((message, index) => message.role !== (index % 2 ? 'assistant' : 'user')) || messages.at(-1).role !== 'user') return null;
  const total = () => messages.reduce((sum, message) => sum + message.content.length, 0);
  while (messages.length > 1 && total() > MAX_HISTORY_CHARS) messages = messages.slice(2);
  return { lang, messages };
}

const squash = (text) => text.toLowerCase().replace(/\s+/g, ' ');

// Yanıtta kurallardan uzun bir alıntı var mı: kuralların 60 karakterlik pencereleri (20'şer kayarak) yanıtta aranır;
// 80 karakter ve üstü her birebir alıntı en az bir pencereyi içerir.
function quotesRules(reply, rules) {
  const haystack = squash(reply);
  const source = squash(rules);
  for (let start = 0; start + 60 <= source.length; start += 20) {
    if (haystack.includes(source.slice(start, start + 60))) return true;
  }
  return false;
}

// Model yanıtını istemciye gitmeden önce süzer: boşsa ya da kuralları alıntılıyorsa sabit metin döner; e-posta
// adresleri iletişim sayfasına çevrilir, Markdown işaretleri atılır, uzunluk sınırlanır. Metindeki [[kimlik]] işaretleri
// düğmeye dönüşür: sondakiler metinden çıkar, cümle içinde kalan düğmenin adıyla yazılır. Yalnız `links` içindeki
// kimlikler kabul edilir, adresi model yazmaz. Dönen: { reply, links, filtered } (filtered: 'empty' | 'leak' | null).
export function filterReply(text, { lang, rules, links = {} }) {
  const raw = String(text ?? '').replace(CONTROL, '').trim();
  const fallback = (filtered) => ({ reply: FALLBACK[lang], links: [], filtered });
  if (!raw) return fallback('empty');
  if (quotesRules(raw, rules)) return fallback('leak');
  const ids = [];
  const known = (id) => Object.hasOwn(links, id);
  const tagged = raw.replace(EMAIL, () => { ids.push(CONTACT.id); return CONTACT[lang]; });
  // Cümle işaretle bitiyorsa ("ask us at [[iletisim]]") işaret düşünce yarım kalır; o zaman ilk işaret adıyla yazılır.
  // Noktayla ya da liste satırıyla biten yanıt tamdır.
  const body = tagged.replace(/(\s*\[\[[\w-]+\]\][\s,.]*)+$/, (tags, _, at) => /(^|[.!?…:)"”’]|(^|\n)- .*)$/.test(tagged.slice(0, at)) ? '' : ` ${/\[\[[\w-]+\]\]/.exec(tags)[0]}.`);
  for (const [, id] of tagged.matchAll(/\[\[([\w-]+)\]\]/g)) ids.push(id);
  let reply = body.replace(/\[\[([\w-]+)\]\]/g, (_, id) => known(id) ? links[id][lang][0].label : '')
    .replace(/\*\*|__|`/g, '').replace(/^#+\s*/gm, '').trim().replace(/\s*:$/, '.'); // düğme çıkınca iki nokta boşa düşer
  if (!reply) return fallback('empty');
  if (reply.length > MAX_REPLY_CHARS) {
    const cut = reply.slice(0, MAX_REPLY_CHARS - 1);
    const end = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('\n'));
    reply = `${(end > MAX_REPLY_CHARS / 2 ? cut.slice(0, end + 1) : cut).trimEnd()}…`;
  }
  return { reply, links: [...new Set(ids)].filter(known).flatMap((id) => links[id][lang]).slice(0, MAX_LINKS), filtered: null };
}
