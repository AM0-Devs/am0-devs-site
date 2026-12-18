// HMAC imzalı, durumsuz belirteçler: doğrulama challenge'ı ve oturum çerezi.
//   challenge: <nonce>.<verildiği an, ms>.<imza>
//   oturum:    <oturum kimliği>.<son kullanma, ms>.<imza>
// İmzaya tür öneki girer; bir türün belirteci öbürünün yerine kullanılamaz.
import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { CHALLENGE_MAX_MS, CHALLENGE_MIN_MS, SESSION_MS } from './config.js';

const sign = (key, kind, id, time) => createHmac('sha256', key).update(`${kind}|${id}|${time}`).digest('base64url');
const issue = (key, kind, time) => {
  const id = randomBytes(16).toString('base64url');
  return { id, token: `${id}.${time}.${sign(key, kind, id, time)}` };
};

// İmzası geçerliyse { id, time }, değilse null.
function open(key, kind, token) {
  if (typeof token !== 'string' || token.length > 200) return null;
  const [id, time, signature, ...rest] = token.split('.');
  if (rest.length || !/^[\w-]{22}$/.test(id ?? '') || !/^\d{13}$/.test(time ?? '') || !signature) return null;
  const expected = Buffer.from(sign(key, kind, id, time));
  const given = Buffer.from(signature);
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return null;
  return { id, time: Number(time) };
}

export const issueChallenge = (key, now) => issue(key, 'challenge', now).token;

// 'ok' ise nonce döner. 'early': basılı tutma süresi dolmadan gelmiş; 'expired': 2 dakikayı geçmiş.
export function checkChallenge(key, token, now) {
  const challenge = open(key, 'challenge', token);
  if (!challenge) return { status: 'invalid' };
  const age = now - challenge.time;
  if (age < CHALLENGE_MIN_MS) return { status: 'early' };
  if (age > CHALLENGE_MAX_MS) return { status: 'expired' };
  return { status: 'ok', nonce: challenge.id };
}

export function issueSession(key, now) {
  const expires = now + SESSION_MS;
  return { ...issue(key, 'session', expires), expires };
}

// Geçerli ve süresi dolmamış oturumun kimliği, yoksa null.
export function readSession(key, token, now) {
  const session = open(key, 'session', token);
  return session && session.time > now ? session.id : null;
}

// Hız sınırı anahtarı: IP adresi Firestore'a düz yazılmaz.
export const ipKey = (key, ip) => createHmac('sha256', key).update(`ip|${ip}`).digest('base64url').slice(0, 22);
