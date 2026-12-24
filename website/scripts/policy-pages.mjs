// Uygulama klasörlerindeki politika sayfalarını sitenin ortak politika kabuğuna alır. build-site.mjs her derlemede çağırır;
// elle de çalışır: node scripts/policy-pages.mjs
// 1) scripts/app-policies.mjs taslaklarını yeniden üretir.
// 2) Elle yazılmış sayfalarda (mağaza kayıtlarındaki eski metinler) YALNIZ şunları değiştirir: <head> içindeki
//    am0:head bloğu, <body> etiketi, üst çubuk (am0:top), <main> açılış etiketi ve alt dönüş (am0:bottom).
//    <main> içindeki metin olduğu gibi kalır; adresler değişmez. İşlem tekrarlanabilir (işaretler arası yenilenir).
// 3) Klasör dizin sayfalarını (tiltmatch/, okulnet/, sprout/ ...) belge listesi olarak üretir.
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { writeAppPolicies } from './app-policies.mjs';
import { docRow } from './pages/docs.mjs';
import { documents } from './site-content.mjs';
import { bySlug, casePath, content, docBar, docFooter, docHead, href, icon, languageNames, list, productIcon, repoRoot, statusTag } from './ui.mjs';

const root = '../';

// Klasörler ve belgeleri. file: { tr, en } dil sürümleri ya da tek dosya (many: aynı sayfada birçok dil).
// generated: scripts/app-policies.mjs üretir (burada dokunulmaz). Bayraklar yalnız menü ve dizin içindir.
const folders = {
  tiltmatch: { app: 'TiltMatch', slug: 'tiltmatch', docs: [
    { kind: 'privacy', file: 'privacy-policy.html', many: true },
    { kind: 'privacyNotice', draft: true, generated: true, file: { tr: 'gizlilik.html', en: 'privacy-notice.html' } },
    { kind: 'purchaseRefund', draft: true, generated: true, file: { tr: 'satin-alma-ve-iade.html', en: 'purchases-and-refunds.html' } },
  ] },
  'tiltmatch-premium': { app: 'TiltMatch Premium', slug: 'tiltmatch', redirect: '../tiltmatch/', docs: [
    { kind: 'privacy', file: 'privacy-policy.html', many: true },
  ] },
  'tiltmatch-tournament': { app: 'TiltMatch Tournament', slug: 'tiltmatch', redirect: '../tiltmatch/', docs: [
    { kind: 'privacy', file: 'privacy-policy.html', many: true },
    { kind: 'purchase', file: { tr: 'satin-alma-kosullari-v1.0.html', en: 'purchase-terms-v1.0.html' } },
    { kind: 'refund', file: { tr: 'iade-politikasi.html', en: 'refund-policy.html' } },
    { kind: 'deletion', file: { tr: 'hesap-ve-veri-silme.html', en: 'account-and-data-deletion.html' } },
  ] },
  okulnet: { app: 'OkulNet', slug: 'okulnet', docs: [
    { kind: 'privacy', file: { en: 'privacy-policy.html' } },
    { kind: 'privacyNotice', draft: true, generated: true, file: { tr: 'gizlilik.html', en: 'privacy-notice-draft.html' } },
  ] },
  resvasyon: { app: 'ResVasyon', slug: 'resvasyon', docs: [
    { kind: 'privacy', draft: true, generated: true, file: { tr: 'gizlilik.html', en: 'privacy-policy.html' } },
    { kind: 'kvkk', draft: true, file: { tr: 'kvkk-aydinlatma-metni.html', en: 'kvkk-privacy-notice.html' } },
  ] },
  sprout: { app: 'Sprout', slug: 'sprout', docs: [
    { kind: 'privacy', file: { tr: 'gizlilik.html', en: 'privacy-policy.html' } },
    { kind: 'terms', file: { tr: 'kullanici-sozlesmesi.html', en: 'terms-of-use.html' } },
  ] },
  'optik-net': { app: 'Optik Net', slug: 'optik-net', docs: [
    { kind: 'privacy', generated: true, file: { tr: 'gizlilik.html', en: 'privacy-policy.html' } },
  ] },
  solma: { app: 'Solma', slug: 'solma', docs: [
    { kind: 'privacy', generated: true, file: { tr: 'gizlilik.html', en: 'privacy-policy.html' } },
  ] },
  'block-splash': { app: 'Block Splash', slug: 'blok-bulmaca', docs: [
    { kind: 'privacy', file: { tr: 'gizlilik.html', en: 'privacy-policy.html' } },
  ] },
};

const files = (doc) => typeof doc.file === 'string' ? { many: doc.file } : doc.file;
const text = (html) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

// İşaretli blok: varsa içini yeniler, yoksa `fallback` ile ilk kez yerleştirir.
function block(html, name, inner, fallback) {
  const open = `<!-- am0:${name} -->`;
  const close = `<!-- /am0:${name} -->`;
  const start = html.indexOf(open);
  if (start >= 0) {
    const end = html.indexOf(close, start) + close.length;
    return html.slice(0, start) + open + inner + close + html.slice(end);
  }
  const next = fallback(html, `${open}${inner}${close}`);
  if (next === html) throw new Error(`am0:${name} yerleştirilemedi`);
  return next;
}

function menuFor(folder, doc, language, main) {
  const page = content[language].documents;
  let languages;
  if (doc.many) {
    // Sayfadaki dil gezintisi (metnin parçası, değişmez) menüye de alınır.
    const nav = main.match(/<nav class="policy-languages"[\s\S]*?<\/nav>/)?.[0] ?? '';
    languages = [...nav.matchAll(/<a href="([^"]+)" lang="([^"]+)">([^<]+)<\/a>/g)].map(([, target, lang, label]) =>
      ({ href: target, label, lang }));
  } else {
    languages = Object.entries(files(doc)).map(([lang, file]) =>
      ({ href: file, label: languageNames[lang], lang, hreflang: true, current: lang === language }));
  }
  const others = folder.docs.map((item) => {
    const versions = files(item);
    const file = versions[language] ?? versions.many ?? Object.values(versions)[0];
    return { href: file, label: `${page.kinds[item.kind]}${item.draft ? ` (${page.draft.toLocaleLowerCase(language)})` : ''}`, current: item === doc };
  });
  return [
    { title: page.languageGroup, links: languages.length > 1 ? languages : [] },
    { title: page.docsGroup(folder.app), links: others.length > 1 ? others : [] },
  ];
}

async function patchLegacy(dir, folder, doc, file) {
  const path = join(repoRoot, dir, file);
  let html = await readFile(path, 'utf8');
  const language = html.match(/<html lang="([a-z]+)"/)[1];
  const page = content[language].documents;
  const main = html.match(/<main[^>]*>[\s\S]*<\/main>/)[0];
  const title = text(main.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1]);
  const draft = /<meta name="robots" content="noindex">/.test(html);

  html = block(html, 'head', `\n${docHead(root)}\n  `, (source, value) => source
    .replace(/^ {2}<meta name="(?:color-scheme|theme-color|darkreader-lock)"[^>]*>\n/gm, '')
    .replace(/(<meta name="viewport"[^>]*>\n)/, `$1  ${value}\n`));
  html = html.replace(/<body[^>]*>/, '<body class="page-documents">');
  const top = `\n${docBar(language, root, { crumb: { app: folder.app, title, draft }, menu: menuFor(folder, doc, language, main) })}  <div class="doc-frame container">
    <nav class="doc-toc" data-toc aria-labelledby="doc-toc-title" hidden>
      <p id="doc-toc-title">${page.onPage}</p>
      <ol></ol>
    </nav>
  `;
  html = block(html, 'top', top, (source, value) => source.replace(/ {2}<header class="site-header">[\s\S]*?<\/header>\n {2}/, `${value}\n  `));
  html = html.replace(/<main[^>]*>/, '<main id="main" class="doc doc-legacy" tabindex="-1">');
  html = block(html, 'bottom', `\n  </div>\n${docFooter(language, root)}`, (source, value) => source.replace(/<\/main>\n/, `</main>\n  ${value}\n`));
  await writeFile(path, html);
}

// Klasör dizini: o ürünün belge listesi (Politikalar sayfasındaki satırlarla aynı).
function folderIndex(dir, folder) {
  const language = 'tr';
  const copy = content[language];
  const page = copy.documents;
  const project = bySlug(folder.slug);
  const entry = documents.find((item) => item.slug === folder.slug);
  const older = folder.redirect ? entry.older.filter((doc) => doc.app === folder.app) : entry.older ?? [];
  const docs = folder.redirect ? older : entry.docs;
  const title = page.docsGroup(folder.app);
  return `<!doctype html>
<!-- Generated by scripts/policy-pages.mjs. -->
<html lang="${language}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
${docHead(root)}${folder.redirect ? `
  <meta http-equiv="refresh" content="0; url=${folder.redirect}">
  <link rel="canonical" href="${folder.redirect}">` : ''}
  <title>${title} | AM0 Devs</title>
  <link rel="stylesheet" href="../style.css">
</head>
<body class="page-documents">
${docBar(language, root, { crumb: { title } })}  <main id="main" class="doc" tabindex="-1">
    <article class="doc-page container doc-folder theme-${project.slug}">
      <header class="doc-head">
        <p class="doc-kicker">${productIcon(project, root, 32)}<span>${folder.app}</span></p>
        <h1>${title}</h1>
        <p class="doc-lead">${folder.redirect ? page.olderNote : page.appsLead}</p>
        ${statusTag(project, copy)}
      </header>
      <div class="dl-app doc-folder-list">
        <ul class="dl-docs">${list(docs, (doc) => docRow(doc, language, root, folder.app))}
        </ul>${!folder.redirect && older.length ? `
        <details class="dl-older">
          <summary>${icon('chevron')}<span>${page.older}</span></summary>
          <p>${page.olderNote}</p>
          <ul class="dl-docs">${list(older, (doc) => docRow(doc, language, root, folder.app))}
          </ul>
        </details>` : ''}
      </div>
      <p class="doc-folder-links"><a class="link-arrow" href="${href(root, casePath(language, project))}">${page.productPage}${icon('arrow')}</a></p>
    </article>
  </main>
${docFooter(language, root)}</body>
</html>
`;
}

export async function syncPolicyPages() {
  const generated = await writeAppPolicies();
  let legacy = 0;
  for (const [dir, folder] of Object.entries(folders)) {
    for (const doc of folder.docs.filter((item) => !item.generated)) {
      for (const file of Object.values(files(doc))) {
        await patchLegacy(dir, folder, doc, file);
        legacy += 1;
      }
    }
    await writeFile(join(repoRoot, dir, 'index.html'), folderIndex(dir, folder));
  }
  return { generated, legacy, indexes: Object.keys(folders).length };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { generated, legacy, indexes } = await syncPolicyPages();
  console.log(`Politika sayfaları: ${generated} üretilen, ${legacy} elle yazılmış, ${indexes} dizin.`);
}
