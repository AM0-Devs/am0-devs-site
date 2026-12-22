// Gizlilik ve çerez metinleri sitenin gerçekten yaptığıyla uyuşmalı: yeni çerez, tarayıcı kaydı ya da süre metinde de geçer.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { policies } from '../../scripts/policies.mjs';
import { CHAT_LIMITS, COOKIE, MAX_HISTORY_MESSAGES, SESSION_MS, VERIFY_LIMITS } from '../src/config.js';

const HOUR = 60 * 60 * 1000;
const texts = (key) => Object.entries(policies.find((policy) => policy.key === key))
  .filter(([, value]) => value.sections).map(([language, value]) => [language, JSON.stringify(value.sections)]);

test('çerez metni çerezi ve bütün tarayıcı kayıtlarını her dilde sayar', () => {
  const brand = new URL('../../brand/', import.meta.url);
  const code = readdirSync(brand).filter((file) => file.endsWith('.js')).map((file) => readFileSync(new URL(file, brand), 'utf8'))
    .filter((source) => /(local|session)Storage/.test(source)).join('\n');
  const keys = new Set([...code.matchAll(/'(am0-(?!devs)[\w-]+)'/g)].map(([, key]) => key));
  assert.deepEqual([...keys].sort(), ['am0-a11y', 'am0-session', 'am0-theme', 'am0-verified']);
  for (const [language, text] of texts('cookies')) {
    for (const key of [COOKIE, ...keys]) assert.ok(text.includes(`<code>${key}</code>`), `${language}: ${key}`);
    assert.match(text, new RegExp(`\\b${SESSION_MS / HOUR} (saat|hours|Stunden)`), language);
  }
});

test('gizlilik ve KVKK metinleri Anthropic aktarımını ve sayaç süresini her dilde söyler', () => {
  const longest = Math.max(...Object.values({ ...CHAT_LIMITS, verify: VERIFY_LIMITS.ip, verifyPeer: VERIFY_LIMITS.peer }).flat().map(({ ms }) => ms));
  const hours = longest / HOUR + 1; // limits.js: TTL_SLACK_MS
  for (const [language, text] of [...texts('privacy'), ...texts('kvkk')]) {
    assert.ok(text.includes('Anthropic'), language);
    assert.match(text, new RegExp(`\\b${hours} (saat|hours|Stunden)`), language);
  }
  for (const [language, text] of texts('privacy')) assert.match(text, new RegExp(`\\b${MAX_HISTORY_MESSAGES} (ileti|messages|Nachrichten)`), language);
});
