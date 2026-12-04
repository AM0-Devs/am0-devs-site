import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { content, documents, github, linkedin } from './site-content.mjs';
import { projects } from './projects.mjs';

const repoRoot = fileURLToPath(new URL('../', import.meta.url));
const output = process.argv[2] ? resolve(process.argv[2]) : repoRoot;
const stylesheet = await readFile(join(repoRoot, 'brand.css'));
const stylesheetVersion = createHash('sha256').update(stylesheet).digest('hex').slice(0, 10);
const projectScript = await readFile(join(repoRoot, 'brand/projects.js'));
const scriptVersion = createHash('sha256').update(projectScript).digest('hex').slice(0, 10);
const pages = ['home', 'about', 'projects', 'team', 'documents', 'contact'];
const languageNames = { tr: 'Türkçe', en: 'English' };
const href = (root, path) => path ? `${root}${path}/` : root;

function pageContent(key, copy, root, language) {
  const page = copy[key];

  switch (key) {
    case 'home':
      return `<div class="hero-copy">
        <p class="hero-brand">AM0 Devs</p>
        <h1>${page.title}</h1>
        <p class="lead">${page.description}</p>
        <a class="button" href="${href(root, copy.projects.path)}">${page.action}</a>
      </div>
      <div class="hero-art" aria-hidden="true">
        <span class="hero-ring"></span>
        <div class="hero-logo"><img src="${root}brand/am0.png" width="460" height="460" alt=""></div>
      </div>`;
    case 'about':
      return `<div class="section-note"><p>${page.detail}</p><a href="${github}">GitHub</a> <a href="${linkedin}">LinkedIn</a></div>`;
    case 'projects':
      return `<div class="project-filters" role="group" aria-label="${page.filter}" hidden>
        ${Object.entries(page.labels).map(([type, label]) => `<button type="button" data-filter="${type}" aria-pressed="${type === 'all'}">${label}</button>`).join('')}
      </div>
      <div class="project-grid">
        ${projects.map((project) => {
          const play = project.android ? `<a class="button" href="https://play.google.com/store/apps/details?id=${project.android}&amp;hl=${language}" aria-label="${project.name} · ${page.play}">${page.play}</a>` : '';
          const docs = project.documents ? `<a class="button secondary" href="${root}${project.documents}" aria-label="${project.name} · ${page.documents}">${page.documents}</a>` : '';
          const actions = play || docs ? `<div class="project-links">${play}${docs}</div>` : '';
          const visual = project.icon
            ? `<img src="${root}brand/${project.icon}" alt="" width="96" height="96" loading="lazy">`
            : '<span class="answer-sheet" aria-hidden="true"></span>';
          return `<article class="project" data-project-type="${project.type}">
          <div class="project-art ${project.accent}">${visual}</div>
          <div class="project-copy">
            <h2>${project.name}</h2>
            <p>${project[language]}</p>${actions ? `
            ${actions}` : ''}
          </div>
        </article>`;
        }).join('')}
      </div>`;
    case 'team':
      return `<div class="team-grid">
        <section class="section-note"><h2>${page.members}</h2>
          <a href="https://github.com/egehankara">Egehan Kara <span>@egehankara</span></a>
        </section>
        <section class="section-note"><h2>${page.contributors}</h2>
          <ul class="people">
            <li><a href="https://github.com/Ahmet-Asan">@Ahmet-Asan</a></li>
            <li><a href="https://github.com/MehmetAkifUgur">@MehmetAkifUgur</a></li>
            <li><a href="https://github.com/Omerkyy">@Omerkyy</a></li>
          </ul>
        </section>
      </div>`;
    case 'documents': {
      const priority = { [language]: 0, 'tr-en': 1, [language === 'tr' ? 'en' : 'tr']: 2 };
      return `<div class="document-list">${documents.map(({ app, items }) => {
        const links = [...items].sort((first, second) => priority[first[2]] - priority[second[2]]);
        return `
        <details class="document-row">
          <summary><h2>${app}</h2><span class="disclosure-icon" aria-hidden="true"></span></summary>
          <ul>${links.map(([path, kind, lang]) => `<li><a href="${root}${path}"${lang === 'tr-en' ? '' : ` hreflang="${lang}"`}><span>${page.kinds[kind]}</span><span class="document-language">${lang === 'tr-en' ? 'TR / EN' : lang.toUpperCase()}</span></a></li>`).join('')}</ul>
        </details>`;
      }).join('')}
      </div>`;
    }
    case 'contact':
      return `<div class="contact-links"><a class="button" href="${linkedin}">${page.linkedin}</a><a class="button secondary" href="${github}">${page.github}</a></div>`;
  }
}

function render(language, key) {
  const copy = content[language];
  const page = copy[key];
  const depth = page.path ? page.path.split('/').length : 0;
  const root = '../'.repeat(depth) || './';
  const isHome = key === 'home';
  const navigation = pages.filter((name) => name !== 'home').map((name) =>
    `<a href="${href(root, copy[name].path)}"${name === key ? ' aria-current="page"' : ''}>${copy[name].label}</a>`
  ).join('\n        ');
  const languageLinks = Object.entries(languageNames).map(([code, label]) =>
    `<a href="${href(root, content[code][key].path)}" lang="${code}" hreflang="${code}"${code === language ? ' aria-current="true"' : ''}>${label}</a>`
  ).join('\n        ');

  return `<!doctype html>
<!-- Generated by scripts/build-site.mjs. -->
<html lang="${language}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#181312">
  <meta name="description" content="${page.description}">
  <title>${isHome ? 'AM0 Devs' : `${page.label} | AM0 Devs`}</title>
  <link rel="icon" href="${root}brand/am0.png" type="image/png">
  <link rel="stylesheet" href="${root}brand.css?v=${stylesheetVersion}">${key === 'projects' ? `
  <script defer src="${root}brand/projects.js?v=${scriptVersion}"></script>` : ''}
  <link rel="alternate" hreflang="tr" href="${href(root, content.tr[key].path)}">
  <link rel="alternate" hreflang="en" href="${href(root, content.en[key].path)}">
</head>
<body${isHome ? ' class="page-home"' : ''}>
  <a class="skip" href="#main">${copy.skip}</a>
  <header class="masthead">
    <div class="wrap masthead-inner">
      <a class="wordmark" aria-label="AM0 Devs · ${copy.home.label}" href="${href(root, copy.home.path)}"${isHome ? ' aria-current="page"' : ''}><img src="${root}brand/am0.png" alt="" width="32" height="32"><span>AM0 Devs</span></a>
      <nav class="menu desktop-menu" aria-label="${copy.nav}">
        ${navigation}
      </nav>
      <nav class="languages" aria-label="${copy.languages}">
        ${languageLinks}
      </nav>
      <details class="mobile-menu">
        <summary>${copy.menu}</summary>
        <nav class="menu" aria-label="${copy.nav}">
          ${navigation}
        </nav>
      </details>
    </div>
  </header>
  <main id="main" class="wrap ${isHome ? 'hero' : 'inner'}" tabindex="-1">
    ${isHome ? '' : `<header class="page-title"><h1>${page.title}</h1><p class="lead">${page.description}</p></header>\n    `}${pageContent(key, copy, root, language)}
  </main>
</body>
</html>
`;
}

for (const [language, copy] of Object.entries(content)) {
  for (const key of pages) {
    const file = join(output, copy[key].path, 'index.html');
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, render(language, key));
  }
}
