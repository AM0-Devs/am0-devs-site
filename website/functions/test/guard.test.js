import assert from 'node:assert/strict';
import test from 'node:test';
import { MAX_BODY_BYTES } from '../src/config.js';
import { ingressIp, readCookie, rejectRequest, sessionCookie } from '../src/guard.js';
import { post } from './helpers.js';

const rejected = (change, options) => {
  const request = post('/api/chat');
  change(request);
  return rejectRequest(request, options);
};

test('kendi kökeninden gelen JSON POST geçer', () => {
  assert.equal(rejectRequest(post('/api/chat')), null);
  assert.equal(rejected((r) => { r.headers.origin = 'https://am0-devs-site.firebaseapp.com'; }), null);
  assert.equal(rejected((r) => { delete r.headers['sec-fetch-site']; }), null);
  assert.equal(rejected((r) => { r.headers['content-type'] = 'application/json; charset=utf-8'; }), null);
});

test('yöntem, köken, içerik türü ve boyut denetimi', () => {
  assert.equal(rejected((r) => { r.method = 'GET'; }).status, 405);
  assert.equal(rejected((r) => { delete r.headers.origin; }).status, 403);
  assert.equal(rejected((r) => { r.headers.origin = 'https://evil.example'; }).status, 403);
  assert.equal(rejected((r) => { r.headers.origin = 'https://am0-devs-site.web.app.evil.example'; }).status, 403);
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

test('ingressIp: platformun eklediği son adresi kullanır', () => {
  assert.equal(ingressIp({ 'x-forwarded-for': '203.0.113.7, 151.101.1.1' }), '151.101.1.1');
  assert.equal(ingressIp({ 'x-forwarded-for': '1.1.1.1, 2.2.2.2, 203.0.113.7, 151.101.1.1', 'fastly-client-ip': '9.9.9.9' }), '151.101.1.1');
  assert.equal(ingressIp({ 'x-forwarded-for': '203.0.113.7' }), '203.0.113.7');
  assert.equal(ingressIp({ 'x-forwarded-for': '203.0.113.7, invalid' }), 'unknown');
  assert.equal(ingressIp({}), 'unknown');
});

test('çerez: yalnız __session okunur; verilen çerez HttpOnly, Secure, SameSite=Strict, Path=/api', () => {
  assert.equal(readCookie({ cookie: 'a=1; __session=abc.123.s=g; b=2' }), 'abc.123.s=g');
  assert.equal(readCookie({ cookie: 'session=abc' }), null);
  assert.equal(readCookie({}), null);
  assert.equal(sessionCookie('tok'), '__session=tok; Max-Age=7200; Path=/api; HttpOnly; Secure; SameSite=Strict');
});
