import { isIP } from 'node:net';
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

// Firebase'in ön yüzü doğrudan bağlanan adresi zincirin sağına ekler.
// Hosting üzerinden gelen isteklerde bu adres kenar sunucusuna ait olabilir.
export function ingressIp(headers) {
  const forwarded = String(headers['x-forwarded-for'] ?? '');
  const peer = forwarded.slice(forwarded.lastIndexOf(',') + 1).trim();
  return isIP(peer) ? peer.toLowerCase() : 'unknown';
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
