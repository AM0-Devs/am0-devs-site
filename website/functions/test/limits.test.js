import assert from 'node:assert/strict';
import test from 'node:test';
import { BUDGET, CHAT_LIMITS, PRICE, USD } from '../src/config.js';
import { admit, costOf, settle, useNonce, worstCaseCost } from '../src/limits.js';
import { memoryStore } from './helpers.js';

const T0 = Date.UTC(2026, 11, 18, 10, 0, 0);
const MINUTE = 60_000;
const chat = (store, now, scopes = {}, reserveNano = 1000) =>
  admit(store, { specs: CHAT_LIMITS, scopes: { session: 's1', ip: 'ip1', peer: 'p1', global: '', ...scopes }, now, reserveNano });

test('maliyet: usage alanları Haiku 5.5 fiyatıyla çarpılır', () => {
  assert.deepEqual(PRICE, { input: 100, cacheWrite: 125, cacheRead: 10, output: 500 });
  assert.equal(costOf({ input_tokens: 1_000_000, output_tokens: 0 }), 0.1 * USD);
  assert.equal(costOf({ input_tokens: 0, output_tokens: 1_000_000 }), 0.5 * USD);
  assert.equal(costOf({ cache_creation_input_tokens: 1_000_000 }), 0.125 * USD);
  assert.equal(costOf({ cache_read_input_tokens: 1_000_000, cache_creation_input_tokens: null }), 0.01 * USD);
  assert.equal(costOf({ input_tokens: 800, cache_read_input_tokens: 6000, output_tokens: 120 }), 800 * 100 + 6000 * 10 + 120 * 500);
});

test('en kötü durum maliyeti gerçekçi bir çağrıdan büyük, bir sentten küçük', () => {
  const worst = worstCaseCost(22_000);
  assert.ok(worst > costOf({ cache_creation_input_tokens: 9000, input_tokens: 1500, output_tokens: 350 }));
  assert.ok(worst < 0.01 * USD);
});

test('oturum sınırı: 5 dakikada 8 ileti, pencere değişince yeniden açılır', async () => {
  const store = memoryStore();
  for (let i = 0; i < 8; i++) assert.equal((await chat(store, T0 + i * 1000)).ok, true);
  const blocked = await chat(store, T0 + 9000);
  assert.deepEqual({ ok: blocked.ok, reason: blocked.reason, scope: blocked.scope }, { ok: false, reason: 'rate', scope: 'session' });
  assert.ok(blocked.retryAfter > 0 && blocked.retryAfter <= 300);
  assert.equal((await chat(store, T0 + 9000, { session: 's2' })).ok, true);
  assert.equal((await chat(store, T0 + 5 * MINUTE)).ok, true);
});

test('IP sınırı: saatte 20 ileti, oturum değişse de', async () => {
  const store = memoryStore();
  for (let i = 0; i < 20; i++) assert.equal((await chat(store, T0 + i * 1000, { session: `s${i}` })).ok, true);
  const blocked = await chat(store, T0 + 30_000, { session: 'yeni' });
  assert.equal(blocked.scope, 'ip');
  assert.equal((await chat(store, T0 + 30_000, { session: 'yeni', ip: 'ip2' })).ok, true);
});

test('küresel sınır: dakikada 30 istek', async () => {
  const store = memoryStore();
  for (let i = 0; i < 30; i++) assert.equal((await chat(store, T0 + i, { session: `s${i}`, ip: `ip${i}` })).ok, true);
  assert.equal((await chat(store, T0 + 100, { session: 'x', ip: 'y' })).scope, 'global');
  assert.equal((await chat(store, T0 + MINUTE, { session: 'x', ip: 'y' })).ok, true);
});

test('geri çevrilen istek sayaçları ve bütçeyi değiştirmez', async () => {
  const store = memoryStore();
  for (let i = 0; i < 8; i++) await chat(store, T0);
  const before = JSON.stringify([...store.docs]);
  await chat(store, T0);
  assert.equal(JSON.stringify([...store.docs]), before);
});

test('dolu sayaç bellekte tutulur: sonraki retler depoyu okumaz, pencere bitince yeniden bakılır', async () => {
  const store = memoryStore();
  const refused = new Map();
  const send = (now, session = 's1') => admit(store, { specs: CHAT_LIMITS, scopes: { session, ip: 'ip1', peer: 'p1', global: '' }, now, reserveNano: 1000, refused });
  for (let i = 0; i < 8; i++) await send(T0);
  await send(T0 + 1000);
  const { reads } = store;
  for (let i = 0; i < 50; i++) assert.deepEqual(await send(T0 + 2000), { ok: false, reason: 'rate', scope: 'session', retryAfter: 298 });
  assert.equal(store.reads, reads);
  assert.equal((await send(T0 + 2000, 's2')).ok, true);
  assert.equal((await send(T0 + 5 * MINUTE)).ok, true);
});

test('bütçe reddi 30 saniye bellekte tutulur, sonra yeniden bakılır', async () => {
  const store = memoryStore();
  const refused = new Map();
  const send = (now) => admit(store, { specs: CHAT_LIMITS, scopes: { session: 's1', ip: 'ip1', peer: 'p1', global: '' }, now, reserveNano: 4000, refused });
  store.docs.set('bot/usage-2026-12', { spentNano: BUDGET.day, requests: 9, days: { 18: BUDGET.day } });
  await send(T0);
  const { reads } = store;
  for (let i = 0; i < 50; i++) assert.deepEqual(await send(T0 + 29_000), { ok: false, reason: 'budget', scope: 'day' });
  assert.equal(store.reads, reads);
  store.docs.set('bot/usage-2026-12', { spentNano: 0, requests: 9, days: {} }); // settle tutarı geri verdi
  assert.equal((await send(T0 + 30_000)).ok, true);
});

test('bütçe reddi gün değişince geçerliliğini yitirir', async () => {
  const store = memoryStore();
  const refused = new Map();
  const midnight = Date.UTC(2026, 11, 19);
  const send = (now) => admit(store, { specs: CHAT_LIMITS, scopes: { session: 's1', ip: 'ip1', peer: 'p1', global: '' }, now, reserveNano: 4000, refused });
  store.docs.set('bot/usage-2026-12', { spentNano: BUDGET.day, requests: 9, days: { 18: BUDGET.day } });
  assert.equal((await send(midnight - 1000)).ok, false);
  assert.equal((await send(midnight)).ok, true);
});

test('ret belleği sınırlıdır', async () => {
  const store = memoryStore();
  const refused = new Map();
  const specs = { ip: [{ id: 'x', limit: 0, ms: MINUTE }] };
  for (let i = 0; i < 1500; i++) await admit(store, { specs, scopes: { ip: `ip${i}` }, now: T0, refused });
  assert.equal(refused.size, 1000);
});

test('bütçe: ayrılan tutar gün ve ay toplamına yazılır, settle gerçek maliyetle değiştirir', async () => {
  const store = memoryStore();
  const first = await chat(store, T0, {}, 5000);
  assert.deepEqual(first.usage, { key: 'bot/usage-2026-12', day: '18' });
  assert.deepEqual(store.docs.get('bot/usage-2026-12'), { spentNano: 5000, requests: 1, days: { 18: 5000 } });
  await settle(store, first.usage, 5000, 1200);
  assert.deepEqual(store.docs.get('bot/usage-2026-12'), { spentNano: 1200, requests: 1, days: { 18: 1200 } });
  const second = await chat(store, T0 + 1000, {}, 5000);
  await settle(store, second.usage, 5000, 0);
  assert.deepEqual(store.docs.get('bot/usage-2026-12'), { spentNano: 1200, requests: 2, days: { 18: 1200 } });
});

test('bütçe: günlük tavan dolunca o gün kapanır, ertesi gün açılır', async () => {
  const store = memoryStore();
  store.docs.set('bot/usage-2026-12', { spentNano: 3 * USD, requests: 9, days: { 17: 2 * USD, 18: BUDGET.day - 4000 } });
  assert.equal((await chat(store, T0, {}, 4000)).ok, true);
  assert.deepEqual(await chat(store, T0 + 1, {}, 4000), { ok: false, reason: 'budget', scope: 'day' });
  assert.equal((await chat(store, T0 + 24 * 60 * MINUTE, {}, 4000)).ok, true);
});

test('bütçe: aylık tavan aşılacaksa çağrı yapılmaz, yeni ayda sıfırdan başlar', async () => {
  const store = memoryStore();
  store.docs.set('bot/usage-2026-12', { spentNano: BUDGET.month - 3999, requests: 9, days: {} });
  assert.deepEqual(await chat(store, T0, {}, 4000), { ok: false, reason: 'budget', scope: 'month' });
  const january = await chat(store, Date.UTC(2027, 0, 1, 0, 0, 1), {}, 4000);
  assert.equal(january.ok, true);
  assert.equal(january.usage.key, 'bot/usage-2027-01');
});

test('sayaç belgeleri TTL alanı taşır', async () => {
  const store = memoryStore();
  await chat(store, T0);
  const counters = [...store.docs].filter(([key]) => key.startsWith('botState/'));
  assert.equal(counters.length, 7);
  for (const [, doc] of counters) assert.ok(doc.expireAt > new Date(T0));
});

test('nonce yalnız bir kez kullanılır', async () => {
  const store = memoryStore();
  assert.equal(await useNonce(store, 'abc', T0), true);
  assert.equal(await useNonce(store, 'abc', T0), false);
  assert.ok(store.docs.get('botState/n-abc').expireAt > new Date(T0));
});

test('depo çalışmıyorsa admit hata verir (çağıran kapalı davranır)', async () => {
  const store = memoryStore();
  store.fail();
  await assert.rejects(chat(store, T0));
});
