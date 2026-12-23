// AM0 Devs site botu: Firebase Functions (2. nesil) giriş noktası. Hosting /api/** isteklerini buraya yönlendirir
// (firebase.json). Mantık src/app.js'tedir; burada yalnız gerçek bağımlılıklar bağlanır.
// Sırlar Secret Manager'dadır: ANTHROPIC_API_KEY (Claude API) ve AM0_BOT_HMAC (belirteç imzası). Hiçbiri loglanmaz.
import { readFileSync } from 'node:fs';
import Anthropic from '@anthropic-ai/sdk';
import { initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { logger } from 'firebase-functions';
import { defineSecret } from 'firebase-functions/params';
import { onRequest } from 'firebase-functions/v2/https';
import { createApp } from './src/app.js';
import { MAX_OUTPUT_TOKENS, MODEL } from './src/config.js';
import { firestoreStore } from './src/store.js';

const ANTHROPIC_API_KEY = defineSecret('ANTHROPIC_API_KEY');
const AM0_BOT_HMAC = defineSecret('AM0_BOT_HMAC');
const knowledge = readFileSync(new URL('./knowledge.txt', import.meta.url), 'utf8');
const links = JSON.parse(readFileSync(new URL('./links.json', import.meta.url), 'utf8'));

initializeApp();

// Araç yok, sistem istemi önbellekli. Düşünme uyarlamalı ve düşük efforla: kör karşılaştırmada (2026-12-23, 128 yanıt)
// ortalama puanı 3,60'tan 4,08'e çıkardı, kötü yanıtı 23'ten 5'e indirdi (ileti başına +0,00007 $); düşünme bloğu yanıta karışmaz, yalnız metin blokları okunur. Haiku 5.5 varsayılan dışı
// temperature/top_p/top_k değerlerini reddeder; tutarlılık istemle ve düşük effort ile sağlanır.
// Kendiliğinden yeniden deneme kapalı: zaman aşımına düşen ilk deneme ücretlenmiş olabilir ama usage'a yansımaz.
function modelCaller(apiKey) {
  const client = new Anthropic({ apiKey, maxRetries: 0, timeout: 12_000 });
  return async ({ system, messages }) => {
    const response = await client.messages.create({
      model: MODEL,
      max_tokens: MAX_OUTPUT_TOKENS,
      thinking: { type: 'adaptive' },
      output_config: { effort: 'low' },
      system: [{ type: 'text', text: system, cache_control: { type: 'ephemeral' } }],
      messages,
    });
    const { input_tokens, output_tokens, cache_creation_input_tokens, cache_read_input_tokens } = response.usage;
    return {
      text: response.content.filter((block) => block.type === 'text').map((block) => block.text).join(''),
      stopReason: response.stop_reason,
      usage: { input_tokens, output_tokens, cache_creation_input_tokens, cache_read_input_tokens },
    };
  };
}

let handle; // örnek başına bir kez kurulur (sırlar yalnız istek sırasında okunabilir)
function app() {
  handle ??= createApp({
    store: firestoreStore(getFirestore()),
    callModel: modelCaller(ANTHROPIC_API_KEY.value().trim()),
    hmacKey: AM0_BOT_HMAC.value().trim(),
    knowledge,
    links,
    emulator: process.env.FUNCTIONS_EMULATOR === 'true',
    log: (entry) => logger.info('bot', entry),
  });
  return handle;
}

export const api = onRequest({
  region: 'europe-west1',
  secrets: [ANTHROPIC_API_KEY, AM0_BOT_HMAC],
  maxInstances: 3,
  concurrency: 20,
  timeoutSeconds: 30,
  memory: '256MiB',
  cors: false,
  invoker: 'public',
}, async (request, response) => {
  const result = await app()({
    method: request.method,
    path: request.path,
    headers: request.headers,
    body: request.body,
    bodyBytes: request.rawBody?.length ?? 0,
  });
  response.status(result.status).set(result.headers).json(result.body);
});
