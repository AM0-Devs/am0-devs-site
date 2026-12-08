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
const contactScript = await readFile(join(repoRoot, 'brand/contact.js'));
const contactVersion = createHash('sha256').update(contactScript).digest('hex').slice(0, 10);
const pages = ['home', 'about', 'projects', 'team', 'documents', 'contact'];
const languageNames = { tr: 'Türkçe', en: 'English', de: 'Deutsch' };
const href = (root, path) => path ? `${root}${path}/` : root;
const playUrl = (project, language) =>
  `https://play.google.com/store/apps/details?id=${project.android}&amp;hl=${language}`;
const isPublished = (project) => Boolean(project.android || project.apk);
const published = projects.filter(isPublished);
const development = projects.filter((project) => !isPublished(project));

function projectCard(project, page, root, language) {
  const downloadLabel = project.apk ? page.apk : page.play;
  const download = isPublished(project) ? `<a class="button" href="${project.apk || playUrl(project, language)}" aria-label="${project.name} · ${downloadLabel}">${downloadLabel}</a>` : '';
  const privacy = project.privacy?.[language] || project.privacy?.en;
  const documentPath = privacy || project.documents;
  const documentLabel = privacy ? page.privacy : page.documents;
  const docs = documentPath ? `<a class="button secondary" href="${root}${documentPath}" aria-label="${project.name} · ${documentLabel}">${documentLabel}</a>` : '';
  const actions = download || docs ? `<div class="project-links">${download}${docs}</div>` : '';
  const preview = project.preview
    ? `<img class="project-preview" src="${root}brand/previews/${project.preview}" width="1024" height="500" alt="" loading="lazy">`
    : '';
  return `<article class="project" data-project-type="${project.type}">
    <div class="project-art"><img src="${root}brand/${project.icon}" alt="" width="64" height="64" loading="lazy"></div>
    <div class="project-copy">
      <h3>${project.name}</h3>
      <p>${project[language]}</p>${actions ? `
      ${actions}` : ''}
    </div>${preview ? `
    ${preview}` : ''}
  </article>`;
}

function pageContent(key, copy, root, language) {
  const page = copy[key];

  switch (key) {
    case 'home':
      return `<div class="hero-copy">
        <p class="hero-brand"><img class="hero-mark" src="${root}brand/am0-mark.svg" width="700" height="590" alt=""> <span>AM0 Devs</span></p>
        <h1>${page.title}</h1>
        <p class="lead">${page.description}</p>
        <div class="action-row hero-actions">
          <a class="button" href="${href(root, copy.projects.path)}">${page.action}</a>
          <a class="button secondary" href="${href(root, copy.team.path)}">${copy.team.label}</a>
        </div>
      </div>
      <div class="hero-showcase">
      <section class="app-shelf" aria-labelledby="home-apps">
        <h2 id="home-apps">${page.apps}</h2>
        ${language === 'de'
          ? `<div class="product-banner"><img src="${root}brand/tiltmatch.png" width="96" height="96" alt=""><strong>TiltMatch</strong></div>`
          : `<img class="store-preview" src="${root}brand/previews/tiltmatch-${language}.png" width="1024" height="500" alt="">`}
        <ul>
          ${published.map((project) => `<li>
            <a href="${project.apk || playUrl(project, language)}">
              <img src="${root}brand/${project.icon}" alt="" width="46" height="46">
              <strong>${project.name}</strong><span aria-hidden="true">↗</span>
            </a>
          </li>`).join('')}
        </ul>
      </section>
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
      <section class="project-section" id="published" aria-labelledby="published-title">
        <h2 id="published-title">${page.published}</h2>
        <div class="project-grid">${published.map((project) => projectCard(project, page, root, language)).join('')}</div>
      </section>
      <section class="project-section development" id="development" aria-labelledby="development-title">
        <h2 id="development-title">${page.development}</h2>
        <div class="project-grid">${development.map((project) => projectCard(project, page, root, language)).join('')}</div>
      </section>`;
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
        <section class="contact-email" aria-labelledby="contact-email-title">
          <span class="mail-icon" aria-hidden="true"></span>
          <div class="contact-copy"><span id="contact-email-title">${page.email}</span><strong class="email-address">${email}</strong></div>
          <button class="button copy-email" type="button" data-copied="${page.copiedEmail}" data-failed="${page.copyFailed}" hidden>${page.copyEmail}</button>
          <span class="copy-status" role="status"></span>
        </section>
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
  <meta name="theme-color" content="#f7f5ef">
  <meta name="description" content="${page.description}">
  <title>${isHome ? 'AM0 Devs' : `${page.label} | AM0 Devs`}</title>
  <link rel="icon" href="${root}brand/am0-mark.svg" type="image/svg+xml">
  <link rel="stylesheet" href="${root}brand.css?v=${stylesheetVersion}">${key === 'projects' ? `
  <script defer src="${root}brand/projects.js?v=${scriptVersion}"></script>` : ''}
  ${Object.keys(languageNames).map((code) => `<link rel="alternate" hreflang="${code}" href="${href(root, content[code][key].path)}">`).join('\n  ')}${key === 'contact' ? `
  <script defer src="${root}brand/contact.js?v=${contactVersion}"></script>` : ''}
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
      <a class="footer-brand" href="${href(root, copy.home.path)}"><img src="${root}brand/am0-mark.svg" width="34" height="29" alt="">AM0 Devs</a>
      <nav aria-label="${copy.footer}">
        <a href="${href(root, copy.projects.path)}#development">${copy.projects.development}</a>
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
