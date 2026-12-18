// İsteğin kabuğu: köken, içerik türü, gövde boyutu, istemci IP'si, çerez. Hepsi saf işlev.
import { COOKIE, EMULATOR_ORIGINS, MAX_BODY_BYTES, ORIGINS, SESSION_MS } from './config.js';

// Reddedilecekse { status, error }, geçerse null. CORS açılmaz: yalnız kendi kökenimizden gelen POST kabul edilir.
// Tarayıcılar POST fetch'te Origin'i her zaman yollar; eksikse istek tarayıcıdan gelmiyordur.
export function rejectRequest({ method, headers, bodyBytes }, { emulator = false } = {}) {
  if (method !== 'POST') return { status: 405, error: 'method' };
  const allowed = emulator ? [...ORIGINS, ...EMULATOR_ORIGINS] : ORIGINS;
  if (!allowed.includes(headers.origin)) return { status: 403, error: 'origin' };
  const site = headers['sec-fetch-site'];
  if (site !== undefined && site !== 'same-origin') return { status: 403, error: 'origin' };
  if (!/^application\/json\s*(;|$)/i.test(headers['content-type'] ?? '')) return { status: 415, error: 'content_type' };
  if (bodyBytes > MAX_BODY_BYTES) return { status: 413, error: 'too_large' };
  return null;
}

// İstemci IP'si. X-Forwarded-For'u her vekil sağa ekleyerek uzatır; soldaki girdileri istemci uydurabilir.
// Firebase Hosting üzerinden gelen istekte zincir "<istemcinin yazdıkları>, <istemci IP'si>, <Hosting kenar sunucusu>"
// biçimindedir: en sağdaki girdiyi Google'ın ön yüzü, ondan öncekini Hosting ekler. Bu yüzden sağdan ikinci alınır.
// İstemcinin gönderebildiği `fastly-client-ip` ve en soldaki girdi kullanılmaz. İşlev adresi Hosting atlanarak doğrudan
// çağrılırsa sağdan ikinci girdi istemcinin elindedir; o yolu oturum, küresel sınır ve bütçe tavanı tutar.
export function clientIp(headers) {
  const chain = String(headers['x-forwarded-for'] ?? '').split(',').map((part) => part.trim()).filter(Boolean);
  return chain.at(-2) ?? chain.at(-1) ?? 'unknown';
}

export function readCookie(headers) {
  for (const part of String(headers.cookie ?? '').split(';')) {
    const [name, ...value] = part.trim().split('=');
    if (name === COOKIE) return value.join('=');
  }
  return null;
}

export const sessionCookie = (token) =>
  `${COOKIE}=${token}; Max-Age=${SESSION_MS / 1000}; Path=/api; HttpOnly; Secure; SameSite=Strict`;
