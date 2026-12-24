// Sohbet botunun bütün sabitleri tek yerde. Kod herkese açık: güvenlik bu değerlerin gizliliğine dayanmaz.

export const MODEL = 'claude-haiku-5-5';
export const MAX_OUTPUT_TOKENS = 2000; // kısa düşünme dahil; yanıtın uzunluğunu kurallar belirler (ortalama ~220 token; ender uzun düşünme 1200’e sığmadı, yanıt boş kaldı)

// Claude Haiku 5.5 fiyatı, 100.000 token'a kadar olan istemler için (istemimiz bunun çok altında).
// Kaynak: https://platform.claude.com/docs/en/about-claude/pricing (2026-12-18'de okundu).
// Birim nano-USD / token: 1 USD / MTok = 1000 nano-USD / token. Tam sayı kalır, yuvarlama birikmez.
export const PRICE = {
  input: 100, // 0,10 USD / MTok
  cacheWrite: 125, // 0,125 USD / MTok (5 dakikalık önbellek yazımı)
  cacheRead: 10, // 0,01 USD / MTok
  output: 500, // 0,50 USD / MTok
};
export const USD = 1e9; // nano-USD
export const BUDGET = {
  month: 10 * USD,
  day: 1 * USD,
};

// İstek sınırları.
export const MAX_BODY_BYTES = 8 * 1024;
export const MAX_USER_WORDS = 25; // kısa soru yeter; brand/chat.js ile aynı olmalı (test denetler)
export const MAX_USER_CHARS = 200;
export const MAX_REPLY_CHARS = 1200;
export const MAX_HISTORY_MESSAGES = 6;
export const MAX_HISTORY_CHARS = 2000;
export const LANGUAGES = ['tr', 'en', 'de'];

// Doğrulama ve oturum.
export const CHALLENGE_MIN_MS = 2800;
export const CHALLENGE_MAX_MS = 2 * 60 * 1000;
export const SESSION_MS = 2 * 60 * 60 * 1000;
export const COOKIE = '__session'; // Firebase Hosting işleve yalnız bu adlı çerezi iletir

// Hız sınırları: sabit pencereler. `id` Firestore belge adının önekidir. `ip` ziyaretçinin, `peer` bağlantıyı açan son
// makinenin adresidir (guard.js: clientIps). `peer` Hosting ziyaretçileri arasında ortak olduğu için sınırı geniştir;
// loglarda scope:'peer' sık görünürse gerçek ziyaretçiler takılıyor demektir, sınır büyütülmeli.
const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
export const CHAT_LIMITS = {
  session: [{ id: 's5', limit: 8, ms: 5 * MINUTE }, { id: 'sd', limit: 30, ms: DAY }],
  ip: [{ id: 'ih', limit: 20, ms: HOUR }, { id: 'id', limit: 60, ms: DAY }],
  peer: [{ id: 'ph', limit: 300, ms: HOUR }, { id: 'pd', limit: 1000, ms: DAY }],
  global: [{ id: 'gm', limit: 30, ms: MINUTE }],
};
export const VERIFY_LIMITS = {
  ip: [{ id: 'vh', limit: 10, ms: HOUR }],
  peer: [{ id: 'vp', limit: 120, ms: HOUR }],
  global: [{ id: 'vm', limit: 20, ms: MINUTE }],
};

// Kendi kökenlerimiz. Yerel emülatör kökenleri yalnız emülatörde kabul edilir.
export const ORIGINS = ['https://am0devs.com', 'https://am0-devs-site.web.app', 'https://am0-devs-site.firebaseapp.com'];
export const EMULATOR_ORIGINS = ['http://localhost:5000', 'http://127.0.0.1:5000'];

export const CONTACT = { id: 'iletisim', tr: 'iletişim sayfası', en: 'the contact page', de: 'die Kontaktseite' }; // yanıttan çıkarılan e-posta adresinin yerine
// Yanıt ekibe yazmayı öneriyorsa iletişim düğmesi her zaman çıkar (model unutabiliyor).
export const MENTIONS_CONTACT = /iletişim (?:sayfa|form|üzerinden)|(?:ekip|ekibimiz)\S* (?:\S+ ){0,3}(?:yanıtla|cevapla|sorabil|yazabil|ulaşabil)|contact (?:page|form)|team can (?:\S+ )?(?:answer|help|confirm|tell)|Kontakt(?:seite|formular)|Team kann (?:\S+ ){0,4}(?:antworten|beantworten|helfen|sagen)/i;
export const MAX_BUTTON_IDS = 2; // yanıt başına düğme kimliği (bir kişinin iki düğmesi olabilir: GitHub ve LinkedIn)
// Süzgeç model yanıtını geri çevirdiğinde ya da model yanıt vermediğinde gösterilen sabit metin.
export const FALLBACK = {
  tr: 'Bu konuda yardımcı olamıyorum. AM0 Devs, ürünlerimiz ya da bu site hakkında bir şey sorabilirsin.',
  en: 'I can’t help with that. You can ask me about AM0 Devs, our products, or this site.',
  de: 'Dabei kann ich nicht helfen. Du kannst mich zu AM0 Devs, unseren Produkten oder dieser Website fragen.',
};
