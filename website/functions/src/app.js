// Uç noktalar. Bağımlılıklar dışarıdan verilir (depo, model çağrısı, saat, log); index.js gerçeklerini, testler
// sahtelerini bağlar. handle(istek) → { status, headers, body }. İstemciye yalnız sabit hata kodları döner.
//   POST /api/verify/start   → { challenge }
//   POST /api/verify/finish  { challenge, mode, heldMs } → oturum çerezi + { expires, session }
//   POST /api/chat           { messages, lang, session } → { reply, links: [{ label, href }], cookie }
// Oturum belirteci hem çerezde hem gövdede gelir: çerezi saklamayan ya da geri yollamayan tarayıcılarda (2026-12-24'te bir
// Android ziyaretçisi üç kez doğrulanıp her sorusunda 401 aldı) sohbet gövdedekiyle çalışır. Belirteç kimlik taşımaz, yalnız
// hız sınırının sayıldığı anonim oturumdur; köken denetimi ikisinde de geçerlidir.
import { detectLanguage, filterReply, parseChat } from './chat.js';
import { CHALLENGE_MAX_MS, CHALLENGE_MIN_MS, CHAT_LIMITS, FALLBACK, VERIFY_LIMITS } from './config.js';
import { clientIps, readCookie, rejectRequest, sessionCookie } from './guard.js';
import { admit, costOf, settle, useNonce, worstCaseCost } from './limits.js';
import { languageNote, RULES, systemPrompt } from './prompt.js';
import { checkChallenge, ipKey, issueChallenge, issueSession, readSession } from './tokens.js';

const reply = (status, body, headers = {}) => ({ status, body, headers: { 'Cache-Control': 'no-store', ...headers } });
const fail = (status, error, extra) => reply(status, { error, ...extra });

export function createApp({ store, callModel, hmacKey, knowledge, links = {}, emulator = false, now = Date.now, log = () => {} }) {
  if (typeof hmacKey !== 'string' || hmacKey.length < 32) throw new Error('AM0_BOT_HMAC en az 32 karakter olmalı.');
  const system = systemPrompt(knowledge);
  const reserveNano = worstCaseCost(system.length);
  const refused = new Map(); // verilmiş retler (limits.js: admit)

  // Sayaçları (ve verilirse bütçeyi) denetler; geçerse { usage }, geçmezse { response }.
  async function gate(event, specs, scopes, reserve) {
    let result;
    try {
      result = await admit(store, { specs, scopes, now: now(), reserveNano: reserve, refused });
    } catch {
      log({ event, decision: 'store_error' });
      return { response: fail(503, 'unavailable') };
    }
    if (result.ok) return { usage: result.usage };
    log({ event, decision: result.reason, scope: result.scope });
    return { response: result.reason === 'budget' ? fail(503, `closed_${result.scope}`) : fail(429, 'rate_limited', { scope: result.scope, retryAfter: result.retryAfter }) };
  }

  const ipScopes = (request) => {
    const { ip, peer } = clientIps(request.headers);
    return { ip: ipKey(hmacKey, ip), peer: ipKey(hmacKey, peer) };
  };

  function start() {
    return reply(200, { challenge: issueChallenge(hmacKey, now()) });
  }

  async function finish(request) {
    const { challenge, mode, heldMs } = request.body ?? {};
    const check = checkChallenge(hmacKey, challenge, now());
    if (check.status !== 'ok') return fail(400, `challenge_${check.status}`);
    // İstemcinin bildirdiği süre tek başına kanıt değildir; asıl ölçü challenge'ın sunucudaki yaşıdır.
    const held = mode === 'tap' || (mode === 'hold' && Number.isFinite(heldMs) && heldMs >= CHALLENGE_MIN_MS && heldMs <= CHALLENGE_MAX_MS);
    if (!held) return fail(400, 'challenge_invalid');

    const gated = await gate('verify', VERIFY_LIMITS, { ...ipScopes(request), global: '' });
    if (gated.response) return gated.response;
    let fresh;
    try {
      fresh = await useNonce(store, check.nonce, now() + CHALLENGE_MAX_MS);
    } catch {
      log({ event: 'verify', decision: 'store_error' });
      return fail(503, 'unavailable');
    }
    if (!fresh) return fail(400, 'challenge_used');

    const session = issueSession(hmacKey, now());
    log({ event: 'verify', decision: 'ok', mode });
    return reply(200, { expires: session.expires, session: session.token }, { 'Set-Cookie': sessionCookie(session.token) });
  }

  async function chat(request) {
    const cookie = readCookie(request.headers);
    const cookieSession = readSession(hmacKey, cookie, now());
    const sessionId = cookieSession ?? readSession(hmacKey, request.body?.session, now());
    if (!sessionId) {
      log({ event: 'chat', decision: 'unauthorized', cookie: Boolean(cookie), body: Boolean(request.body?.session) });
      return fail(401, 'unauthorized');
    }
    const input = parseChat(request.body);
    if (!input) return fail(400, 'bad_request');
    // Kısa bir devam iletisinin ("link?") dili anlaşılmaz; önceki iletilerinki geçerlidir.
    const asked = input.messages.filter(({ role }) => role === 'user').map(({ content }) => content);
    input.lang = asked.reduce((lang, text) => detectLanguage(text, lang), input.lang);

    const gated = await gate('chat', CHAT_LIMITS, { session: sessionId, ...ipScopes(request), global: '' }, reserveNano);
    if (gated.response) return gated.response;

    const shape = { lang: input.lang, messages: input.messages.length, chars: input.messages.at(-1).content.length };
    let result;
    try {
      result = await callModel({ system, messages: [...input.messages, { role: 'system', content: languageNote(input.lang) }] });
    } catch (error) {
      // Claude API hata kodu döndüyse çağrı ücretlendirilmemiştir, ayrılan tutar geri verilir. Durum kodu yoksa (zaman
      // aşımı, kopan bağlantı) istek sunucuda tamamlanmış olabilir, tutar bütçede kalır. Yalnız tür ve kod loglanır.
      if (error?.status) await settle(store, gated.usage, reserveNano, 0).catch(() => {});
      log({ event: 'chat', decision: 'model_error', status: error?.status, name: error?.name, ...shape });
      return fail(502, 'unavailable');
    }

    const costNano = costOf(result.usage);
    const settled = await settle(store, gated.usage, reserveNano, costNano).then(() => true, () => false);
    const filtered = result.stopReason === 'refusal'
      ? { reply: FALLBACK[input.lang], links: [], filtered: 'refusal' }
      : filterReply(result.text, { lang: input.lang, rules: RULES, links, truncated: result.stopReason === 'max_tokens' });
    log({ event: 'chat', decision: 'ok', ...shape, stop: result.stopReason, filtered: filtered.filtered, costNano, settled, usage: result.usage });
    return reply(200, { reply: filtered.reply, links: filtered.links, cookie: Boolean(cookieSession) });
  }

  const routes = { '/api/verify/start': start, '/api/verify/finish': finish, '/api/chat': chat };

  return async function handle(request) {
    const route = routes[request.path];
    if (!route) return fail(404, 'not_found');
    const rejected = rejectRequest(request, { emulator });
    if (rejected) return fail(rejected.status, rejected.error);
    try {
      return await route(request);
    } catch {
      log({ event: 'error', path: request.path });
      return fail(500, 'unavailable');
    }
  };
}
