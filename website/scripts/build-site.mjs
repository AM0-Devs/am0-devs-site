// Siteyi üretir: styles/*.css → brand.css, her dil için sayfalar, 404.html ve sitemap.xml.
// Sayfa içerikleri scripts/pages/*.mjs, ortak parçalar ve kabuk scripts/ui.mjs, metinler scripts/site-content.mjs.
// Çıktı dizini verilirse (stage-hosting.sh) HTML oraya yazılır; brand.css her zaman depoda üretilir.
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { content, href, languages, layout, pageHead, policies, projects, repoRoot, sections, siteUrl } from './ui.mjs';
import { about } from './pages/about.mjs';
import { contact } from './pages/contact.mjs';
import { documentsList, policyPage } from './pages/docs.mjs';
import { home } from './pages/home.mjs';
import { gamesList, notFound, projectsList } from './pages/lists.mjs';
import { casePage } from './pages/product.mjs';
import { team } from './pages/team.mjs';
import { products } from './products/index.mjs';
import { writeBotKnowledge } from './build-bot-knowledge.mjs';
import { syncPolicyPages } from './policy-pages.mjs';

const output = process.argv[2] ? resolve(process.argv[2]) : repoRoot;

// Stil dosyaları bu sırayla birleşir: önce tokenlar ve kabuk, sonra bileşenler, en son sayfalar.
const styles = ['tokens', 'base', 'layout', 'components', 'screens', 'home', 'product', 'visuals', 'lists', 'team', 'verify', 'contact', 'about', 'docs', 'chat'];
const parts = Object.fromEntries(await Promise.all(styles.map(async (name) => [name, `/* ---- styles/${name}.css ---- */\n${(await readFile(join(repoRoot, 'styles', `${name}.css`), 'utf8')).trim()}\n`])));
const css = styles.map((name) => parts[name]).join('\n');
await writeFile(join(repoRoot, 'brand.css'), `/* Bu dosya üretilir: styles/*.css → scripts/build-site.mjs. Elle düzenleme; styles/ altındaki dosyayı değiştir. */\n${css}`);
// Uygulama klasörlerindeki politika sayfaları (tiltmatch/*.html vb.) sabit adlı style.css'i kullanır: aynı kaynaklardan
// yalnız kabuk ve okuma düzeni. Sayfalar ve klasör dizinleri scripts/policy-pages.mjs ile ortak kabuğa alınır.
const policyStyles = ['tokens', 'base', 'layout', 'components', 'docs'];
await writeFile(join(repoRoot, 'style.css'), `/* Bu dosya üretilir: styles/{${policyStyles.join(',')}}.css → scripts/build-site.mjs. Uygulama klasörlerindeki politika sayfaları içindir. */\n${policyStyles.map((name) => parts[name]).join('\n')}`);
await syncPolicyPages();
await writeBotKnowledge();

const version = async (file) => createHash('sha256').update(await readFile(join(repoRoot, file))).digest('hex').slice(0, 10);
const assets = { css: await version('brand.css') };
for (const name of ['site', 'a11y', 'verify', 'contact', 'chat', 'motion', 'tilt', 'screens', 'sprout', 'product']) assets[name] = await version(`brand/${name}.js`);
for (const { project: { slug } } of products) for (const type of ['css', 'js']) assets[`products/${slug}.${type}`] = await version(`brand/products/${slug}.${type}`);

// Kendi sayfa başını kuran bölümler (pageHead eklenmez).
const ownHead = new Set(['home', 'games', 'projects', 'team', 'contact', 'about']);
const sectionBodies = {
  home,
  games: gamesList,
  projects: projectsList,
  about,
  team,
  documents: documentsList,
  contact,
};

function sectionPage(key, language) {
  const copy = content[language];
  const page = copy[key];
  return {
    section: key,
    paths: Object.fromEntries(languages.map((code) => [code, content[code][key].path])),
    title: key === 'home' ? '' : page.label,
    description: page.description,
    body: (root) => `${ownHead.has(key) ? '' : pageHead(page)}
    ${sectionBodies[key](copy, root, language)}`,
  };
}

const pages = [];
for (const language of languages) {
  for (const key of sections) pages.push([language, sectionPage(key, language)]);
  for (const project of projects.filter((item) => item.slug && item.case)) pages.push([language, casePage(project, language)]);
  for (const policy of policies) {
    if (policy[language]) pages.push([language, policyPage(policy, language)]);
  }
}

const sitemap = [];
for (const [language, page] of pages) {
  const file = join(output, page.paths[language], 'index.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, layout(language, page, assets));
  if (!page.noindex) sitemap.push(`  <url><loc>${href(siteUrl, page.paths[language])}</loc></url>`);
}
const [missingTitle, missingText] = content.tr.notFound;
await writeFile(join(output, '404.html'), layout('tr', {
  section: 'missing',
  absolute: true,
  noindex: true,
  paths: { tr: '' },
  title: missingTitle,
  description: missingText,
  body: (root) => notFound(content, root),
}, assets));
await writeFile(join(output, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap.join('\n')}
</urlset>
`);
