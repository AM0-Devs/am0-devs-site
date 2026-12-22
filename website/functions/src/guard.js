// İsteğin kabuğu: köken, içerik türü, gövde boyutu, istemci adresleri, çerez. Hepsi saf işlev.
import { isIP } from 'node:net';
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

// Hız sınırında kullanılan iki adres. X-Forwarded-For'u her vekil sağa ekleyerek uzatır; soldakileri istemci uydurabilir.
//   ip    sağdan ikinci girdi. Firebase Hosting üzerinden gelen istekte zincir "<istemcinin yazdıkları>, <istemci IP'si>,
//         <Hosting kenar sunucusu>" biçimindedir, yani bu ziyaretçinin adresidir. Dar sınır buna bağlıdır.
//   peer  son girdi; Google'ın ön yüzü ekler, uydurulamaz. İşlev adresi Hosting atlanarak doğrudan çağrılırsa `ip`
//         istemcinin elindedir ama `peer` çağıranın gerçek adresidir. Hosting trafiğinde ise kenar sunucusudur ve
//         ziyaretçiler arasında ortaktır; bu yüzden sınırı geniştir (config.js).
export function clientIps(headers) {
  const chain = String(headers['x-forwarded-for'] ?? '').split(',').map((part) => part.trim()).filter(Boolean);
  const peer = chain.at(-1);
  return { ip: network(chain.at(-2) ?? peer), peer: network(peer) };
}

// Sınırın sayıldığı ağ: IPv4 adresin kendisi, IPv6'da /64 (bir abone /64 içinde adresini istediği gibi değiştirebilir).
function network(address = '') {
  const mapped = /^::ffff:([\d.]+)$/i.exec(address)?.[1] ?? address;
  if (isIP(mapped) === 4) return mapped;
  if (isIP(address) !== 6) return 'unknown';
  // URL ayrıştırıcısı adresi tek biçime getirir (küçük harf, baştaki sıfırlar atılmış, noktalı son ek onaltılık).
  const [head, tail] = new URL(`http://[${address.split('%')[0]}]`).hostname.slice(1, -1).split('::').map((part) => part ? part.split(':') : []);
  const groups = tail ? [...head, ...Array(8 - head.length - tail.length).fill('0'), ...tail] : head;
  return `${groups.slice(0, 4).join(':')}::/64`;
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
