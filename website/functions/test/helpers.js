// Testler için bellek içi depo (limits.js'in beklediği arayüz) ve istek kurucu.
export function memoryStore() {
  const docs = new Map();
  let reads = 0;
  let broken = false;
  const check = () => { if (broken) throw new Error('store down'); };
  return {
    docs,
    get reads() { return reads; },
    fail(value = true) { broken = value; },
    async transact(fn) {
      check();
      const writes = [];
      const result = await fn({ get: async (key) => { reads++; return structuredClone(docs.get(key)); }, set: (key, data) => writes.push([key, data]) });
      for (const [key, data] of writes) docs.set(key, structuredClone(data));
      return result;
    },
    async create(key, data) {
      check();
      if (docs.has(key)) return false;
      docs.set(key, structuredClone(data));
      return true;
    },
  };
}

export const KEY = 'test-key-test-key-test-key-test-key-0123';
export const ORIGIN = 'https://am0-devs-site.web.app';
export const post = (path, body = {}, headers = {}) => ({
  method: 'POST',
  path,
  body,
  bodyBytes: Buffer.byteLength(JSON.stringify(body)),
  headers: { origin: ORIGIN, 'sec-fetch-site': 'same-origin', 'content-type': 'application/json', 'x-forwarded-for': '203.0.113.7, 151.101.1.1', ...headers },
});
