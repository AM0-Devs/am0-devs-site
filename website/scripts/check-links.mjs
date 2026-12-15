// .firebase-public içindeki bağlantıları ve dosyaları denetler. --external dış adresleri de dener.
import { readdir, readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = new URL('../.firebase-public/', import.meta.url);
const site = 'https://am0-devs-site.web.app/';
const files = (await readdir(fileURLToPath(root), { recursive: true })).filter((file) => file.endsWith('.html'));
const broken = [];
const external = new Map();

for (const file of files) {
  const html = await readFile(new URL(file, root), 'utf8');
  for (const [, raw] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const url = new URL(raw.replaceAll('&amp;', '&'), new URL(file, site));
    if (!url.protocol.startsWith('http')) continue;
    if (!url.href.startsWith(site)) {
      external.set(url.href, file);
      continue;
    }
    let path = decodeURIComponent(url.pathname.slice(1));
    if (!path || path.endsWith('/')) path += 'index.html';
    const exists = await stat(new URL(path, root)).then((info) => info.isFile(), () => false);
    if (!exists) broken.push(`${file}: ${raw}`);
    else if (url.hash && path.endsWith('.html')) {
      const target = await readFile(new URL(path, root), 'utf8');
      if (!target.includes(`id="${url.hash.slice(1)}"`)) broken.push(`${file}: ${raw} (bölüm yok)`);
    }
  }
}

if (process.argv.includes('--external')) {
  for (const [url, file] of external) {
    const status = await fetch(url, { signal: AbortSignal.timeout(20000) }).then((response) => response.status, (error) => error.message);
    if (status === 404 || status === 410 || typeof status === 'string') broken.push(`${file}: ${url} (${status})`);
    else if (status !== 200) console.log(`Elle bak: ${url} (${status})`);
  }
}

console.log(`${files.length} sayfa, ${external.size} dış bağlantı, ${broken.length} kırık.`);
if (broken.length) {
  console.error(broken.join('\n'));
  process.exitCode = 1;
}
