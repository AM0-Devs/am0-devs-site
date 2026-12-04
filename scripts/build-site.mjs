import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { content, documents, email, github, linkedin } from './site-content.mjs';
import { projects } from './projects.mjs';
import { profiles } from './team.mjs';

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
        <div class="action-row hero-actions">
          <a class="button" href="${href(root, copy.projects.path)}">${page.action}</a>
          <a class="button secondary" href="${href(root, copy.team.path)}">${copy.team.label}</a>
        </div>
      </div>
      <div class="hero-art" aria-hidden="true">
        <span class="hero-ring"></span>
        <img class="hero-logo" src="${root}brand/am0-mark.svg" width="700" height="590" alt="">
      </div>`;
    case 'about':
      return `<section class="about-feature">
        <div class="about-copy">
          <p class="section-label">AM0 Devs</p>
          <h1>${page.title}</h1>
          <p class="lead">${page.description}</p>
          <p class="about-detail">${page.detail}</p>
          <div class="action-row">
            <a class="button" href="${href(root, copy.projects.path)}">${copy.projects.label}</a>
            <a class="button secondary" href="${href(root, copy.team.path)}">${copy.team.label}</a>
          </div>
        </div>
        <div class="about-art" aria-hidden="true"><img src="${root}brand/am0-mark.svg" width="700" height="590" alt=""></div>
      </section>`;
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
      return `<ul class="team-grid">
        ${profiles.map((profile) => {
          const { name, handle, photo } = profile;
          return `<li>
          <a class="profile-card" href="https://github.com/${handle}">
            <img src="${root}brand/team/${photo}" width="112" height="112" alt="" loading="lazy">
            <strong>${name}</strong>
            <span class="profile-handle">@${handle}</span>
            <span class="profile-role">${profile[language]}</span>
          </a>
        </li>`;
        }).join('')}
      </ul>`;
    case 'documents': {
      const priority = { [language]: 0, 'tr-en': 1, [language === 'tr' ? 'en' : 'tr']: 2 };
      const languageDisplay = new Intl.DisplayNames([language], { type: 'language' });
      return `<div class="document-list">${documents.map(({ app, icon, draft, items }) => {
        const byKind = new Map();
        for (const [path, kind, lang] of items) {
          if (!byKind.has(kind)) byKind.set(kind, []);
          byKind.get(kind).push({ path, lang });
        }

        return `
        <section class="document-card">
          <header>
            <img src="${root}brand/${icon}" alt="" width="42" height="42" loading="lazy">
            <h2>${app}</h2>${draft ? `<span class="draft-badge">${page.draft}</span>` : ''}
          </header>
          <ul>${Array.from(byKind, ([kind, translations]) => {
            const links = translations.sort((first, second) => (priority[first.lang] ?? 3) - (priority[second.lang] ?? 3));
            return `<li>
              <span>${page.kinds[kind]}</span>
              <div>${links.map(({ path, lang }) => {
                const label = lang === 'tr-en' ? 'TR / EN' : lang.toUpperCase();
                const name = lang === 'tr-en' ? 'Türkçe / English' : languageDisplay.of(lang);
                return `<a href="${root}${path}"${lang === 'tr-en' ? '' : ` hreflang="${lang}"`} aria-label="${app} · ${page.kinds[kind]} · ${name}">${label}</a>`;
              }).join('')}</div>
            </li>`;
          }).join('')}</ul>
        </section>`;
      }).join('')}
      </div>`;
    }
    case 'contact':
      return `<div class="contact-grid">
        <a class="contact-email" href="mailto:${email}">
          <span class="mail-icon" aria-hidden="true"></span>
          <span class="contact-copy"><span>${page.email}</span><strong>${email}</strong></span>
        </a>
        <a class="contact-channel" href="${github}"><strong>GitHub</strong><span>${page.github}</span></a>
        <a class="contact-channel" href="${linkedin}"><strong>LinkedIn</strong><span>${page.linkedin}</span></a>
      </div>`;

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
  <link rel="icon" href="${root}brand/am0-mark.svg" type="image/svg+xml">
  <link rel="stylesheet" href="${root}brand.css?v=${stylesheetVersion}">${key === 'projects' ? `
  <script defer src="${root}brand/projects.js?v=${scriptVersion}"></script>` : ''}
  <link rel="alternate" hreflang="tr" href="${href(root, content.tr[key].path)}">
  <link rel="alternate" hreflang="en" href="${href(root, content.en[key].path)}">
</head>
<body class="page-${key}">
  <a class="skip" href="#main">${copy.skip}</a>
  <header class="masthead">
    <div class="wrap masthead-inner">
      <a class="wordmark" aria-label="AM0 Devs · ${copy.home.label}" href="${href(root, copy.home.path)}"${isHome ? ' aria-current="page"' : ''}><img src="${root}brand/am0-mark.svg" alt="" width="36" height="36"><span>AM0 Devs</span></a>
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
    ${isHome || key === 'about' ? '' : `<header class="page-title"><h1>${page.title}</h1><p class="lead">${page.description}</p></header>\n    `}${pageContent(key, copy, root, language)}
  </main>
  <footer class="site-footer">
    <div class="wrap footer-inner">
      <a href="${href(root, copy.home.path)}">AM0 Devs</a>
      <nav aria-label="${copy.footer}">
        <a href="${href(root, copy.documents.path)}">${copy.documents.label}</a>
        <a href="${href(root, copy.contact.path)}">${copy.contact.label}</a>
      </nav>
    </div>
  </footer>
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
