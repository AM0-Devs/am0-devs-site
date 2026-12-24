import assert from 'node:assert/strict';
import test from 'node:test';
import { MAX_BODY_BYTES } from '../src/config.js';
import { clientIps, readCookie, rejectRequest, sessionCookie } from '../src/guard.js';
import { post } from './helpers.js';

const rejected = (change, options) => {
  const request = post('/api/chat');
  change(request);
  return rejectRequest(request, options);
};

test('kendi kökeninden gelen JSON POST geçer', () => {
  assert.equal(rejectRequest(post('/api/chat')), null);
  assert.equal(rejected((r) => { r.headers.origin = 'https://am0devs.com'; }), null);
  assert.equal(rejected((r) => { r.headers.origin = 'https://am0-devs-site.firebaseapp.com'; }), null);
  assert.equal(rejected((r) => { delete r.headers['sec-fetch-site']; }), null);
  assert.equal(rejected((r) => { r.headers['content-type'] = 'application/json; charset=utf-8'; }), null);
});

test('yöntem, köken, içerik türü ve boyut denetimi', () => {
  assert.equal(rejected((r) => { r.method = 'GET'; }).status, 405);
  assert.equal(rejected((r) => { delete r.headers.origin; }).status, 403);
  assert.equal(rejected((r) => { r.headers.origin = 'https://evil.example'; }).status, 403);
  assert.equal(rejected((r) => { r.headers.origin = 'https://am0-devs-site.web.app.evil.example'; }).status, 403);
  assert.equal(rejected((r) => { r.headers.origin = 'https://am0devs.com.evil.example'; }).status, 403);
  assert.equal(rejected((r) => { r.headers.origin = 'http://am0devs.com'; }).status, 403);
  assert.equal(rejected((r) => { r.headers.origin = 'null'; }).status, 403);
  assert.equal(rejected((r) => { r.headers['sec-fetch-site'] = 'cross-site'; }).status, 403);
  assert.equal(rejected((r) => { r.headers['sec-fetch-site'] = 'same-site'; }).status, 403);
  assert.equal(rejected((r) => { r.headers['content-type'] = 'text/plain'; }).status, 415);
  assert.equal(rejected((r) => { r.headers['content-type'] = 'application/jsonx'; }).status, 415);
  assert.equal(rejected((r) => { delete r.headers['content-type']; }).status, 415);
  assert.equal(rejected((r) => { r.bodyBytes = MAX_BODY_BYTES + 1; }).status, 413);
  assert.equal(rejected((r) => { r.bodyBytes = MAX_BODY_BYTES; }), null);
});

test('yerel köken yalnız emülatörde kabul edilir', () => {
  const local = (r) => { r.headers.origin = 'http://localhost:5000'; };
  assert.equal(rejected(local).status, 403);
  assert.equal(rejected(local, { emulator: true }), null);
});

const ips = (chain, extra = {}) => clientIps({ 'x-forwarded-for': chain, ...extra });

test('clientIps: ip sağdan ikinci, peer son girdi; uydurma sol girdiler ve fastly-client-ip yok sayılır', () => {
  assert.deepEqual(ips('203.0.113.7, 151.101.1.1'), { ip: '203.0.113.7', peer: '151.101.1.1' });
  assert.deepEqual(ips('1.1.1.1, 2.2.2.2, 203.0.113.7, 151.101.1.1', { 'fastly-client-ip': '9.9.9.9' }), { ip: '203.0.113.7', peer: '151.101.1.1' });
  assert.deepEqual(ips('203.0.113.7'), { ip: '203.0.113.7', peer: '203.0.113.7' });
  assert.deepEqual(ips('uydurma, 203.0.113.7'), { ip: 'unknown', peer: '203.0.113.7' });
  assert.deepEqual(clientIps({}), { ip: 'unknown', peer: 'unknown' });
});

test('clientIps: IPv6 /64 ağına indirilir, IPv4 karşılığı olan adres IPv4 sayılır', () => {
  const peer = (address) => ips(`1.1.1.1, ${address}`).peer;
  assert.equal(peer('2001:db8:1:2:3:4:5:6'), '2001:db8:1:2::/64');
  assert.equal(peer('2001:0DB8:0001:0002:ffff::9'), '2001:db8:1:2::/64');
  assert.equal(peer('2001:db8::1'), '2001:db8:0:0::/64');
  assert.notEqual(peer('2001:db8:1:3::1'), peer('2001:db8:1:2::1'));
  assert.equal(peer('fe80::1%eth0'), 'fe80:0:0:0::/64');
  assert.equal(peer('::ffff:203.0.113.7'), '203.0.113.7');
});

test('çerez: yalnız __session okunur; verilen çerez HttpOnly, Secure, SameSite=Strict, Path=/api', () => {
  assert.equal(readCookie({ cookie: 'a=1; __session=abc.123.s=g; b=2' }), 'abc.123.s=g');
  assert.equal(readCookie({ cookie: 'session=abc' }), null);
  assert.equal(readCookie({}), null);
  assert.equal(sessionCookie('tok'), '__session=tok; Max-Age=7200; Path=/api; HttpOnly; Secure; SameSite=Strict');
});
