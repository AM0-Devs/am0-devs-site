// Sohbet isteğinin doğrulanması ve model yanıtının süzülmesi. Saf işlevler.
import { CONTACT, FALLBACK, LANGUAGES, MAX_BUTTON_IDS, MAX_HISTORY_CHARS, MAX_HISTORY_MESSAGES, MAX_REPLY_CHARS, MAX_USER_CHARS, MAX_USER_WORDS, MENTIONS_CONTACT } from './config.js';

const CONTROL = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g;
const words = (text) => text.split(/\s+/).length;
const EMAIL = /[\w.+-]+@[\w-]+(\.[\w-]+)+/g;

// Gövdeden { lang, messages } çıkarır; biçim bozuksa null. İstemci yalnız ileti metni ve dil gönderebilir: model,
// sistem istemi ve parametreler sunucuda sabittir. Geçmişten son MAX_HISTORY_MESSAGES ileti alınır, ilk ileti
// kullanıcınınki olana dek baştan atılır, roller sırayla değişmeli ve son ileti kullanıcının olmalıdır. Toplam
// uzunluk aşılırsa en eski soru-yanıt çiftleri düşer. Son soru sınırı aşarsa istek reddedilir; geçmişteki bir soru aşarsa
// (sınır küçülmeden önce açılmış sekme) o soru ve öncesi atılır.
export function parseChat(body) {
  if (!body || typeof body !== 'object' || !Array.isArray(body.messages) || !body.messages.length) return null;
  const lang = LANGUAGES.includes(body.lang) ? body.lang : 'tr';
  let messages = [];
  const recent = body.messages.slice(-MAX_HISTORY_MESSAGES);
  for (const [index, item] of recent.entries()) {
    if (!item || (item.role !== 'user' && item.role !== 'assistant') || typeof item.content !== 'string') return null;
    const content = item.content.replace(CONTROL, '').trim();
    if (!content || (item.role === 'assistant' && content.length > MAX_REPLY_CHARS)) return null;
    if (item.role === 'user' && (content.length > MAX_USER_CHARS || words(content) > MAX_USER_WORDS)) {
      if (index === recent.length - 1) return null;
      messages = [];
      continue;
    }
    messages.push({ role: item.role, content });
  }
  if (messages[0]?.role === 'assistant') messages = messages.slice(1);
  if (!messages.length || messages.some((message, index) => message.role !== (index % 2 ? 'assistant' : 'user')) || messages.at(-1).role !== 'user') return null;
  const total = () => messages.reduce((sum, message) => sum + message.content.length, 0);
  while (messages.length > 1 && total() > MAX_HISTORY_CHARS) messages = messages.slice(2);
  return { lang, messages };
}

// Son iletinin dili: Almanca sayfada İngilizce soran ziyaretçiye İngilizce yanıt ve düğme gerekir, model tek başına sayfanın
// diline kayabiliyor. Diller arasında ortak sözcükler (was, die, in, so…) listede yoktur; belirsizse sayfanın dili kalır.
const HINTS = {
  tr: /[ığşİ]|(?<!\p{L})(?:bir|ve|mi|mı|mu|mü|ne|nasil|nedir|var|yok|icin|için|bu|kim|hangi|kac|kaç|neden|nerede|selam|merhaba)(?!\p{L})/giu,
  en: /(?<!\p{L})(?:the|is|are|do|does|did|can|could|you|your|what|who|how|when|where|which|why|my|it|of|to|and|have|with|for|there|hello|thanks)(?!\p{L})/giu,
  de: /ß|(?<!\p{L})(?:der|das|den|ist|sind|ich|du|ihr|euch|eure|euer|wie|wer|wo|wann|welche|kann|kannst|gibt|gibts|und|oder|nicht|ein|eine|mit|für|auf|von|habt|hallo|danke)(?!\p{L})/giu,
};
export function detectLanguage(text, pageLang) {
  const score = Object.fromEntries(LANGUAGES.map((lang) => [lang, text.match(HINTS[lang])?.length ?? 0]));
  const [first, second] = LANGUAGES.toSorted((a, b) => score[b] - score[a]);
  return score[first] >= 2 && score[first] > score[second] && score[pageLang] === 0 ? first : pageLang;
}

const squash = (text) => text.toLowerCase().replace(/\s+/g, ' ');

// Yanıtta kurallardan uzun bir alıntı var mı: kuralların 60 karakterlik pencereleri (20'şer kayarak) yanıtta aranır;
// 80 karakter ve üstü her birebir alıntı en az bir pencereyi içerir. İlk paragraf (ekibin tanıtımı) gizli değildir,
// olağan yanıtlarda da geçer; aranmaz.
function quotesRules(reply, rules) {
  const haystack = squash(reply);
  const source = squash(rules.slice(rules.indexOf('\n\n') + 1));
  for (let start = 0; start + 60 <= source.length; start += 20) {
    if (haystack.includes(source.slice(start, start + 60))) return true;
  }
  return false;
}

const TAG = /\[\[([^[\]\n]{1,60})\]\]/g;
const TAG_LINE = /^(?:\s|[.,;·|-]|\[\[[^[\]\n]{1,60}\]\])*$/; // yalnız işaretlerden oluşan satır
const NEEDS_NAME = /(?:^|\s)(?:at|to|on|via|through|visit|see|unter|auf|über|bei|için(?: de)?)$/i; // ardından ad gelmezse yarım kalan sözler
// Model kimliği Türkçe harfle ya da boşlukla yazabilir: "İletişim" → "iletisim", "block splash" → "block-splash".
const toId = (text) => text.trim().normalize('NFD').replace(/\p{M}/gu, '').replace(/ı/g, 'i').toLowerCase().replace(/\s+/g, '-');

// Metindeki [[kimlik]] işaretlerini ayıklar → { text, ids }. İşaret düğmeye dönüşür ve metinden çıkar; yalnız cümlede bir
// sözün yerini tutuyorsa ("Bunu [[ekip]] sayfasında bulursun") düğmenin adıyla yazılır. Yalnız `links` içindeki kimlikler
// kabul edilir. Satır satır çalışır, süresi metin uzunluğuyla doğru orantılıdır.
function takeTags(text, links, lang) {
  const ids = [];
  const name = (id) => links[id][lang][0].label.replace(/: (GitHub|LinkedIn)$/, '');
  const lines = [];
  for (const line of text.replace(/\[\[[^\]\n]*\]?$/, '').split('\n')) { // sınırda kesilmiş son işaret atılır
    const found = [...line.matchAll(TAG)].map((match) => ({ match, id: toId(match[1]) }));
    const known = found.filter(({ id }) => Object.hasOwn(links, id));
    ids.push(...known.map(({ id }) => id));
    if (!found.length) { lines.push(line); continue; }
    if (TAG_LINE.test(line)) {
      const last = lines.findLastIndex((previous) => previous.trim());
      if (last >= 0 && known.length && NEEDS_NAME.test(lines[last].trimEnd())) lines[last] = `${lines[last].trimEnd()} ${name(known[0].id)}.`;
      continue;
    }
    let output = '';
    let from = 0;
    for (const { match, id } of found) {
      output += line.slice(from, match.index);
      from = match.index + match[0].length;
      const before = output.trimEnd();
      if (!Object.hasOwn(links, id) || !before || /[.!?…]$/.test(before) || before.toLowerCase().endsWith(name(id).toLowerCase())) continue;
      if (NEEDS_NAME.test(before) || !/^[\s.,;)]*(?:\[\[|$)/.test(line.slice(from))) output += name(id);
    }
    lines.push((output + line.slice(from)).replace(/ {2,}/g, ' ').replace(/ +([.,;:!?)])/g, '$1').trimEnd());
  }
  return { text: lines.join('\n'), ids };
}

const SELF_CORRECTION = /\n+(?:(?:Düzeltme|Correction|Korrektur)\s*:|Wait, I\b|Moment, ich\b)[^]*?(?=\n\[\[|$)/u;

// Model yanıtını istemciye gitmeden önce süzer: boşsa ya da kuralları alıntılıyorsa sabit metin döner; e-posta
// adresleri iletişim sayfasına çevrilir, Markdown işaretleri atılır, uzunluk sınırlanır, [[kimlik]] işaretleri düğme
// olur (adresi model yazmaz). Dönen: { reply, links, filtered } (filtered: 'empty' | 'leak' | null).
export function filterReply(text, { lang, rules, links = {}, truncated = false }) {
  let raw = String(text ?? '').replace(CONTROL, '').trim();
  raw = raw.replace(SELF_CORRECTION, '').trimEnd() || raw; // model kendi üslubunu düzeltmeye kalkarsa o bölüm ziyaretçiye gitmez
  if (truncated) raw = raw.replace(/[^.!?…\n]*$/, '').trimEnd(); // çıktı tavanında kesilen yanıt son tam cümlede biter
  const fallback = (filtered) => ({ reply: FALLBACK[lang], links: [], filtered });
  if (!raw) return fallback('empty');
  if (quotesRules(raw, rules)) return fallback('leak');
  const cleaned = raw.replace(/\*\*|__|`/g, '').replace(/^#+\s*/gm, '');
  const withoutEmail = cleaned.replace(EMAIL, CONTACT[lang]);
  const tags = takeTags(withoutEmail, links, lang);
  if (withoutEmail !== cleaned) tags.ids.unshift(CONTACT.id);
  let reply = tags.text.replace(/\n{3,}/g, '\n\n').trim().replace(/\s*:$/, '.'); // düğme çıkınca iki nokta boşa düşer
  const rows = reply.split('\n');
  if (rows.length > 1 && tags.ids.some((id) => Object.hasOwn(links, id) && links[id][lang][0].label === rows.at(-1).trim())) reply = rows.slice(0, -1).join('\n').trimEnd(); // düğmenin adı tek başına son satırda kalmasın
  if (!/[\p{L}\p{N}]/u.test(reply)) return fallback('empty');
  if (reply.length > MAX_REPLY_CHARS) {
    const cut = reply.slice(0, MAX_REPLY_CHARS - 1);
    const end = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('\n'));
    reply = `${(end > MAX_REPLY_CHARS / 2 ? cut.slice(0, end + 1) : cut).trimEnd()}…`;
  }
  if (MENTIONS_CONTACT.test(reply)) tags.ids.unshift(CONTACT.id);
  if (!tags.ids.length) { // tek bir ürünü anlatan yanıtta düğme unutulduysa eklenir
    const named = Object.keys(links).filter((id) => /^\/projeler\/./.test(links[id].tr[0].href) && reply.includes(links[id].tr[0].label));
    if (named.length === 1) tags.ids.push(named[0]);
  }
  const ids = [...new Set(tags.ids)].filter((id) => Object.hasOwn(links, id)).slice(0, MAX_BUTTON_IDS);
  return { reply, links: ids.flatMap((id) => links[id][lang]), filtered: null };
}
