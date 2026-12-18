import assert from 'node:assert/strict';
import test from 'node:test';
import { CHALLENGE_MAX_MS, CHALLENGE_MIN_MS, SESSION_MS } from '../src/config.js';
import { checkChallenge, ipKey, issueChallenge, issueSession, readSession } from '../src/tokens.js';
import { KEY } from './helpers.js';

const T0 = 1_800_000_000_000;

test('challenge: süre dolmadan erken, penceresinde geçerli, 2 dakikadan sonra süresi dolmuş', () => {
  const challenge = issueChallenge(KEY, T0);
  assert.equal(checkChallenge(KEY, challenge, T0 + CHALLENGE_MIN_MS - 1).status, 'early');
  assert.equal(checkChallenge(KEY, challenge, T0 + CHALLENGE_MIN_MS).status, 'ok');
  assert.equal(checkChallenge(KEY, challenge, T0 + CHALLENGE_MAX_MS).status, 'ok');
  assert.equal(checkChallenge(KEY, challenge, T0 + CHALLENGE_MAX_MS + 1).status, 'expired');
  assert.match(checkChallenge(KEY, challenge, T0 + 3000).nonce, /^[\w-]{22}$/);
});

test('challenge: değiştirilmiş, başka anahtarla imzalanmış ya da bozuk belirteç geçersiz', () => {
  const [nonce, time, signature] = issueChallenge(KEY, T0).split('.');
  const later = T0 + 3000;
  assert.equal(checkChallenge(KEY, `${nonce}.${Number(time) - 60_000}.${signature}`, later).status, 'invalid');
  assert.equal(checkChallenge(`${KEY}x`, `${nonce}.${time}.${signature}`, later).status, 'invalid');
  for (const bad of [undefined, null, 42, '', 'a.b.c', `${nonce}.${time}`, `${nonce}.${time}.${signature}.x`, 'x'.repeat(500)]) {
    assert.equal(checkChallenge(KEY, bad, later).status, 'invalid');
  }
});

test('oturum: süresi içinde kimliği verir, süre bitince ve imza bozulunca vermez', () => {
  const session = issueSession(KEY, T0);
  assert.equal(session.expires, T0 + SESSION_MS);
  assert.equal(readSession(KEY, session.token, T0 + SESSION_MS - 1), session.id);
  assert.equal(readSession(KEY, session.token, T0 + SESSION_MS), null);
  const [id, , signature] = session.token.split('.');
  assert.equal(readSession(KEY, `${id}.${T0 + 10 * SESSION_MS}.${signature}`, T0), null);
  assert.equal(readSession(KEY, null, T0), null);
});

test('challenge oturum yerine, oturum challenge yerine kullanılamaz', () => {
  assert.equal(readSession(KEY, issueChallenge(KEY, T0 + SESSION_MS), T0), null);
  assert.equal(checkChallenge(KEY, issueSession(KEY, T0 - SESSION_MS - 3000).token, T0).status, 'invalid');
});

test('ipKey: aynı IP aynı anahtar, düz IP içermez', () => {
  assert.equal(ipKey(KEY, '203.0.113.7'), ipKey(KEY, '203.0.113.7'));
  assert.notEqual(ipKey(KEY, '203.0.113.7'), ipKey(KEY, '203.0.113.8'));
  assert.ok(!ipKey(KEY, '203.0.113.7').includes('203'));
});
