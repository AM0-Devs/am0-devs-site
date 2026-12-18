// Hız sınırı ve bütçe. Durum bir depo arayüzünün arkasındadır (store.js: Firestore; testte bellek içi sahte):
//   store.transact(fn)      fn({ get(key), set(key, data) }) tek transaction içinde çalışır; önce okur, sonra yazar
//   store.create(key, data) belge yoksa yazar ve true döner; varsa false
// Depo hata verirse çağıran istek reddedilir (kapalı davranış): sayaç tutulamıyorken model çağrılmaz.
//
// Belgeler:
//   botState/<önek>-<kapsam>-<pencere no>  { count, expireAt }   hız sayaçları (TTL: expireAt)
//   botState/n-<nonce>                     { expireAt }          kullanılmış doğrulama nonce'ları
//   bot/usage-YYYY-MM                      { spentNano, requests, days: { GG: nano } }
import { BUDGET, MAX_HISTORY_CHARS, MAX_OUTPUT_TOKENS, MAX_USER_CHARS, PRICE } from './config.js';

const TTL_SLACK_MS = 60 * 60 * 1000;

// specs: { ip: [{ id, limit, ms }], ... }, scopes: { ip: '<anahtar>', global: '' } → sayaç listesi.
function counters(specs, scopes, now) {
  return Object.entries(specs).flatMap(([scope, list]) => list.map(({ id, limit, ms }) => {
    const index = Math.floor(now / ms);
    const end = (index + 1) * ms;
    return { scope, limit, key: `botState/${id}-${scopes[scope]}-${index}`, retryAfter: Math.ceil((end - now) / 1000), expireAt: new Date(end + TTL_SLACK_MS) };
  }));
}

const usageKey = (now) => `bot/usage-${new Date(now).toISOString().slice(0, 7)}`;
const dayOf = (now) => new Date(now).toISOString().slice(8, 10);

// Bir isteği kabul eder ya da geri çevirir. Sayaçlar ve (reserveNano verilirse) bütçe tek transaction'da denetlenir;
// kabul edilirse sayaçlar artar ve isteğin en kötü durum maliyeti bütçeden ayrılır. Geri çevrilen istek sayılmaz.
// Dönen: { ok: true, usage } ya da { ok: false, reason: 'rate' | 'budget', scope, retryAfter }.
export function admit(store, { specs, scopes, now, reserveNano = 0 }) {
  const list = counters(specs, scopes, now);
  const usage = { key: usageKey(now), day: dayOf(now) };
  return store.transact(async (tx) => {
    const counts = await Promise.all(list.map(async (counter) => (await tx.get(counter.key))?.count ?? 0));
    const spent = reserveNano ? (await tx.get(usage.key)) ?? { spentNano: 0, requests: 0, days: {} } : null;

    const full = list.find((counter, index) => counts[index] >= counter.limit);
    if (full) return { ok: false, reason: 'rate', scope: full.scope, retryAfter: full.retryAfter };
    if (spent) {
      const today = spent.days[usage.day] ?? 0;
      if (spent.spentNano + reserveNano > BUDGET.month) return { ok: false, reason: 'budget', scope: 'month' };
      if (today + reserveNano > BUDGET.day) return { ok: false, reason: 'budget', scope: 'day' };
      tx.set(usage.key, { spentNano: spent.spentNano + reserveNano, requests: spent.requests + 1, days: { ...spent.days, [usage.day]: today + reserveNano } });
    }
    list.forEach((counter, index) => tx.set(counter.key, { count: counts[index] + 1, expireAt: counter.expireAt }));
    return { ok: true, usage };
  });
}

// Çağrı bitince ayrılan tutarı gerçek maliyetle değiştirir. Çağrı hiç yapılamadıysa actualNano 0 verilir.
// Bu adım çalışmazsa ayrılan tutar bütçede kalır: hata harcamayı fazla sayar, eksik saymaz.
export function settle(store, usage, reserveNano, actualNano) {
  const delta = actualNano - reserveNano;
  return store.transact(async (tx) => {
    const spent = await tx.get(usage.key);
    if (!spent) return;
    tx.set(usage.key, { ...spent, spentNano: Math.max(0, spent.spentNano + delta), days: { ...spent.days, [usage.day]: Math.max(0, (spent.days[usage.day] ?? 0) + delta) } });
  });
}

// Nonce'u kullanılmış olarak işaretler; daha önce kullanıldıysa false.
export const useNonce = (store, nonce, expiresAt) => store.create(`botState/n-${nonce}`, { expireAt: new Date(expiresAt + TTL_SLACK_MS) });

// Yanıttaki usage değerinden maliyet (nano-USD).
export const costOf = (usage) =>
  (usage.input_tokens ?? 0) * PRICE.input
  + (usage.cache_creation_input_tokens ?? 0) * PRICE.cacheWrite
  + (usage.cache_read_input_tokens ?? 0) * PRICE.cacheRead
  + (usage.output_tokens ?? 0) * PRICE.output;

// Bir isteğin en kötü durum maliyeti. Token sayısı karakter sayısından kaba ama güvenli bir üst sınırla kestirilir
// (sistem istemi: karakter başına 1 token; ileti: karakter başına 2 token + sabit pay) ve girdinin tamamı en pahalı
// girdi fiyatıyla (önbellek yazımı), çıktı tam max_tokens ile hesaplanır.
export const worstCaseCost = (systemChars) =>
  (systemChars + 2 * (MAX_HISTORY_CHARS + MAX_USER_CHARS) + 500) * PRICE.cacheWrite + MAX_OUTPUT_TOKENS * PRICE.output;
