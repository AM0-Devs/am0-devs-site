import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { company, content, documents, email, github, linkedin } from './site-content.mjs';
import { policies } from './policies.mjs';
import { projects } from './projects.mjs';
import { profiles } from './team.mjs';

const siteUrl = 'https://am0-devs-site.web.app/';
const contributingUrl = 'https://github.com/AM0-Devs/.github/blob/main/CONTRIBUTING.md';
const repoRoot = fileURLToPath(new URL('../', import.meta.url));
const output = process.argv[2] ? resolve(process.argv[2]) : repoRoot;
const version = async (file) => createHash('sha256').update(await readFile(join(repoRoot, file))).digest('hex').slice(0, 10);
const stylesheetVersion = await version('brand.css');
const contactVersion = await version('brand/contact.js');
const sections = ['home', 'games', 'projects', 'services', 'about', 'team', 'documents', 'contact'];
const languageNames = { tr: 'Türkçe', en: 'English', de: 'Deutsch' };
const languages = Object.keys(languageNames);
const href = (root, path) => path ? `${root}${path}/` : root;
const mailto = (subject) => `mailto:${email}?subject=${encodeURIComponent(subject)}`;
const playUrl = (project, language) =>
  `https://play.google.com/store/apps/details?id=${project.android}&amp;hl=${language}`;
const isPublished = (project) => Boolean(project.android);
const bySlug = (slug) => projects.find((project) => project.slug === slug);
const apps = projects.filter((project) => project.type === 'apps');
const published = apps.filter(isPublished);
const development = apps.filter((project) => !isPublished(project));
const games = projects.filter((project) => project.type !== 'apps');
const markPaths = [...(await readFile(join(repoRoot, 'brand/am0-mark.svg'), 'utf8')).matchAll(/<path d="[^"]+"\/>/g)].map(([path]) => path).join('');
const mark = (className) => `<svg class="${className}" viewBox="70 60 590 470" aria-hidden="true"><g transform="translate(100 68)">${markPaths}</g></svg>`;
const casePath = (language, project) => `${content[language].projects.path}/${project.slug}`;
// Almanca politika yoktur; Almanca sayfalar İngilizce metne bağlanır.
const policyLanguage = (language) => language === 'de' ? 'en' : language;
const policyPath = (language, policy) => `${content[language].documents.path}/${policy.slug[language]}`;
const policyHref = (root, language, policy) => href(root, policyPath(policyLanguage(language), policy));
const fill = (text, root) => text.replaceAll('{root}', root).replaceAll('{company}', company.legalName || 'AM0 Devs');
const list = (items, render) => items.map(render).join('');

// Her ürünün kendi görsel sahnesi. Ekran görüntüsü olan ürünlerde gerçek ekranlar kullanılır.
function visual(project, page, root, language, eager = false) {
  const loading = eager ? '' : ' loading="lazy"';
  const shot = (file, width, height, className = '') =>
    `<img${className && ` class="${className}"`} src="${root}brand/shots/${file}.webp" width="${width}" height="${height}" alt=""${loading}>`;
  const art = (width, height) => `<img src="${root}brand/art/${project.slug}.svg" width="${width}" height="${height}" alt=""${loading}>`;
  const locale = language === 'tr' ? 'tr' : 'en';

  switch (project.slug) {
    case 'tiltmatch':
      return `<div class="visual visual-tilt">${shot(`tiltmatch-zar-${locale}`, 1400, 630, 'device device-wide')}</div>`;
    case 'okulnet':
      return `<div class="visual visual-fan">${['program', 'ogretmen', 'randevu'].map((name) => shot(`okulnet-${name}`, 360, 780, 'device')).join('')}</div>`;
    case 'sprout':
      return `<div class="visual visual-pair">${['bahce', 'istatistik'].map((name) => shot(`sprout-${name}`, 720, 1280, 'device')).join('')}</div>`;
    case 'resvasyon':
      return `<div class="visual visual-photos">${['dining', 'barber', 'care'].map((name) => shot(`resvasyon-${name}`, 1000, 750)).join('')}</div>`;
    case 'last-hope':
      return `<div class="visual visual-scene">${art(1600, 1000)}<small>${page.concept}</small></div>`;
    case 'blok-bulmaca':
      return `<div class="visual visual-board">${art(600, 760)}</div>`;
    default:
      return `<div class="visual visual-engine">${art(780, 800)}</div>`;
  }
}

function actions(project, copy, root, language, detail = true) {
  const page = copy.projects;
  const links = [
    isPublished(project) && `<a class="button" href="${playUrl(project, language)}" aria-label="${project.name} · ${page.play}">${page.play}</a>`,
    detail && `<a class="button${isPublished(project) ? ' secondary' : ''}" href="${href(root, casePath(language, project))}" aria-label="${project.name} · ${page.caseStudy}">${page.caseStudy}</a>`,
    !detail && project.documents && `<a class="button secondary" href="${root}${project.documents}">${page.documents}</a>`,
  ].filter(Boolean).join('');
  const status = isPublished(project) ? '' : `<span class="status">${page.case.statusDevelopment}</span>`;
  return `<div class="action-row">${links}${status}</div>`;
}

function stage(project, copy, root, language, { heading = 'h2', detail = true, eager = false } = {}) {
  const icon = project.icon ? `<img class="stage-icon" src="${root}brand/${project.icon}" alt="" width="64" height="64">` : '';
  return `<section class="stage theme-${project.slug}" aria-labelledby="${project.slug}">
      ${visual(project, copy.games, root, language, eager)}
      <div class="stage-copy">
        ${detail ? '' : `<a class="back-link" href="${href(root, copy[project.type === 'apps' ? 'projects' : 'games'].path)}">← ${project.type === 'apps' ? copy.projects.label : copy.games.label}</a>
        `}${icon}<${heading} id="${project.slug}">${project.name}</${heading}>
        <p>${project[language]}</p>
        ${actions(project, copy, root, language, detail)}
      </div>
    </section>`;
}

const pageHeader = (page) => `<header class="page-title"><div class="wrap"><h1>${page.title}</h1><p class="lead">${page.description}</p></div></header>`;
const groupTitle = (id, title) => `<h2 class="group-title wrap" id="${id}">${title}</h2>`;

function exampleLinks(names, root, language) {
  return names.map((name) => {
    const project = projects.find((item) => item.case && (item.name === name || item.name.startsWith(`${name} `)));
    return project ? `<a href="${href(root, casePath(language, project))}">${name}</a>` : name;
  }).join(', ');
}

function sectionContent(key, copy, root, language) {
  const page = copy[key];

  switch (key) {
    case 'home':
      return `<div class="hero">
      ${mark('hero-mark')}
      <div class="wrap hero-copy">
        <h1>${page.title}</h1>
        <p class="lead">${page.description}</p>
        <div class="action-row">
          <a class="button" href="${href(root, copy.games.path)}">${page.action}</a>
          <a class="button secondary" href="${href(root, copy.projects.path)}">${copy.projects.title}</a>
        </div>
      </div>
    </div>
    ${['last-hope', 'tiltmatch', 'okulnet', 'blok-bulmaca'].map((slug) => stage(bySlug(slug), copy, root, language)).join('\n    ')}
    <div class="stage-split">
    ${['sprout', 'resvasyon'].map((slug) => stage(bySlug(slug), copy, root, language)).join('\n    ')}
    </div>
    ${stage(bySlug('am0-engine'), copy, root, language)}`;
    case 'games':
      return list(games, (project) => stage(project, copy, root, language));
    case 'about':
      return `<div class="wrap prose-columns">
        <p class="about-detail">${page.detail}</p>
        <section aria-labelledby="about-what"><h2 id="about-what">${page.whatTitle}</h2>
          <dl>${list(page.what, ([title, text]) => `<div><dt>${title}</dt><dd>${text}</dd></div>`)}</dl></section>
        <section aria-labelledby="about-how"><h2 id="about-how">${page.howTitle}</h2>
          <dl>${list(page.how, ([title, text]) => `<div><dt>${title}</dt><dd>${text}</dd></div>`)}</dl></section>
      </div>`;
    case 'services':
      return `<div class="wrap"><ul class="service-grid">${list(page.items, ([title, text, examples]) => `
        <li>
          <h2>${title}</h2>
          <p>${text}</p>
          <p class="service-examples">${page.examples} ${exampleLinks(examples, root, language)}</p>
        </li>`)}
      </ul>
      <section class="content-section" aria-labelledby="services-process">
        <h2 id="services-process" class="section-heading">${page.processTitle}</h2>
        <ol class="process-list">${list(page.process, ([title, text]) => `
          <li><h3>${title}</h3><p>${text}</p></li>`)}
        </ol>
      </section>
      <section class="cta-panel">
        <p>${page.cta}</p>
        <a class="button" href="${mailto(page.mailSubject)}">${page.ctaAction}</a>
      </section></div>`;
    case 'projects':
      return `${groupTitle('published', page.published)}
    ${list(published, (project) => stage(project, copy, root, language))}
    ${groupTitle('development', page.development)}
    ${list(development, (project) => stage(project, copy, root, language))}`;
    case 'team':
      return `<ul class="wrap team-grid">
        ${list(profiles, (profile) => {
          const { name, handle, photo } = profile;
          return `<li>
          <a class="profile-card" href="https://github.com/${handle}">
            <img src="${root}brand/team/${photo}" width="320" height="320" alt="">
            <strong>${name}</strong>
            <span class="profile-handle">@${handle}</span>
            <span class="profile-role">${profile[language]}</span>
          </a>
        </li>`;
        })}
      </ul>`;
    case 'documents': {
      const priority = { [language]: 0, 'tr-en': 1, [language === 'tr' ? 'en' : 'tr']: 2 };
      const languageDisplay = new Intl.DisplayNames([language], { type: 'language' });
      const foreign = policyLanguage(language) !== language;
      return `<div class="wrap"><section class="content-section" aria-labelledby="app-documents">
        <h2 id="app-documents" class="section-heading">${page.appsTitle}</h2>
        <div class="document-list">${documents.map(({ app, icon, draft, items }) => {
          const byKind = new Map();
          for (const [path, kind, lang] of items) {
            if (!byKind.has(kind)) byKind.set(kind, []);
            byKind.get(kind).push({ path, lang });
          }

          return `
          <section class="document-card">
            <header>
              <img src="${root}brand/${icon}" alt="" width="42" height="42" loading="lazy">
              <h3>${app}</h3>${draft ? `<span class="draft-badge">${page.draft}</span>` : ''}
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
        </div>
      </section>
      <section class="content-section" aria-labelledby="company-policies">
        <h2 id="company-policies" class="section-heading">${page.companyTitle}</h2>
        <ul class="policy-list">${list(policies, (policy) => {
          const text = policy[policyLanguage(language)];
          return `
          <li>
            <a href="${policyHref(root, language, policy)}"${foreign ? ' hreflang="en"' : ''}>${text.title}${foreign ? ' <span class="lang-tag">EN</span>' : ''}</a>${policy.draft ? `<span class="draft-badge">${page.draft}</span>` : ''}
            <p>${text.description}</p>
          </li>`;
        })}
          <li>
            <a href="${contributingUrl}" hreflang="tr">${page.contributing}</a>
            <p>${page.contributingNote}</p>
          </li>
        </ul>
      </section></div>`;
    }
    case 'contact': {
      const security = policies.find((policy) => policy.key === 'security');
      return `<div class="wrap contact-grid">
        <section class="contact-email" aria-labelledby="contact-email-title">
          <div class="contact-copy"><span id="contact-email-title">${page.email}</span><strong class="email-address">${email}</strong></div>
          <button class="button copy-email" type="button" data-copied="${page.copiedEmail}" data-failed="${page.copyFailed}" hidden>${page.copyEmail}</button>
          <span class="copy-status" role="status"></span>
        </section>
        <a class="contact-channel" href="${github}"><strong>GitHub</strong><span>${page.github}</span></a>
        <a class="contact-channel" href="${linkedin}"><strong>LinkedIn</strong><span>${page.linkedin}</span></a>
        <a class="contact-channel" href="${policyHref(root, language, security)}"><strong>${security[policyLanguage(language)].title}</strong><span>${page.security}</span></a>
      </div>`;
    }
  }
}

const gallery = {
  tiltmatch: (locale) => ['mac', 'masa', 'presetler'].map((name) => [`tiltmatch-${name}-${locale}`, 1400, 630]),
  okulnet: () => ['ogrenci', 'program', 'veli', 'ogretmen', 'randevu'].map((name) => [`okulnet-${name}`, 360, 780]),
};

function casePage(project, language) {
  const copy = content[language];
  const page = copy.projects;
  const story = project.case[language];
  return {
    section: project.type === 'apps' ? 'projects' : 'games',
    paths: Object.fromEntries(languages.map((code) => [code, casePath(code, project)])),
    title: project.name,
    description: project[language],
    body: (root) => {
      const type = project.type === 'games';
      const shots = gallery[project.slug]?.(language === 'tr' ? 'tr' : 'en');
      return `<article>
    ${stage(project, copy, root, language, { heading: 'h1', detail: false, eager: true })}
    <div class="wrap case-story">
      <section><h2>${type ? page.case.world : page.case.problem}</h2><p>${story.problem}</p></section>
      <section><h2>${type ? page.case.game : page.case.solution}</h2><p>${story.solution}</p></section>
      <section class="case-features"><h2>${page.case.features}</h2><ul>${list(story.features, (item) => `<li>${item}</li>`)}</ul></section>
      <p class="case-tech"><strong>${page.case.tech}</strong> ${project.tech.join(', ')}</p>
    </div>${shots ? `
    <section class="gallery theme-${project.slug}" aria-label="${copy.games.gallery}"><div class="gallery-track" tabindex="0" role="region" aria-label="${copy.games.gallery}">
      ${shots.map(([file, width, height]) => `<img class="device${width > height ? ' device-wide' : ''}" src="${root}brand/shots/${file}.webp" width="${width}" height="${height}" alt="" loading="lazy">`).join('')}
    </div></section>` : ''}
    </article>`;
    },
  };
}

function policyPage(policy, language) {
  const copy = content[language];
  const page = copy.documents;
  const text = policy[language];
  const date = new Intl.DateTimeFormat(language, { dateStyle: 'long' }).format(new Date(`${policy.updated}T12:00:00Z`));
  return {
    section: 'documents',
    paths: { tr: policyPath('tr', policy), en: policyPath('en', policy) },
    title: text.title,
    description: text.description,
    noindex: policy.draft,
    body: (root) => `<article class="policy wrap">
      <header>
        <a class="back-link" href="${href(root, page.path)}">← ${page.back}</a>
        <h1>${text.title}</h1>
        <p class="lead">${text.description}</p>
        <p class="policy-meta">${page.updated}: <time datetime="${policy.updated}">${date}</time>${policy.draft ? ` <span class="draft-badge">${page.draft}</span>` : ''}</p>
      </header>${policy.draft ? `
      <p class="notice">${page.draftNotice}</p>` : ''}
      <div class="policy-body">${list(text.sections, ([heading, paragraphs]) => `
        <section>
          <h2>${heading}</h2>
          ${paragraphs.length > 1 && paragraphs.every((paragraph) => paragraph.length < 140)
            ? `<ul>${list(paragraphs, (paragraph) => `<li>${fill(paragraph, root)}</li>`)}</ul>`
            : list(paragraphs, (paragraph) => `<p>${fill(paragraph, root)}</p>`)}
        </section>`)}
      </div>
    </article>`,
  };
}

function sectionPage(key, language) {
  const copy = content[language];
  const page = copy[key];
  return {
    section: key,
    paths: Object.fromEntries(languages.map((code) => [code, content[code][key].path])),
    title: key === 'home' ? '' : page.label,
    description: page.description,
    body: (root) => `${key === 'home' ? '' : pageHeader(page)}
    ${sectionContent(key, copy, root, language)}`,
  };
}

function render(language, page) {
  const copy = content[language];
  const path = page.paths[language];
  const depth = path ? path.split('/').length : 0;
  // 404 sayfası her derinlikten açılabildiği için tam adres kullanır.
  const root = page.absolute ? siteUrl : '../'.repeat(depth) || './';
  const isHome = page.section === 'home';
  const navigation = sections.filter((name) => name !== 'home').map((name) =>
    `<a href="${href(root, copy[name].path)}"${name === page.section ? ` aria-current="${isHome || page.paths[language] === copy[name].path ? 'page' : 'true'}"` : ''}>${copy[name].label}</a>`
  ).join('\n        ');
  const languageLinks = languages.map((code) =>
    `<a href="${href(root, page.paths[code] ?? (content[code][page.section] ?? content[code].home).path)}" lang="${code}" hreflang="${code}"${code === language ? ' aria-current="true"' : ''}>${languageNames[code]}</a>`
  ).join('\n        ');
  const alternates = Object.entries(page.paths).map(([code, alternate]) =>
    `<link rel="alternate" hreflang="${code}" href="${href(siteUrl, alternate)}">`).join('\n  ');
  const title = page.title ? `${page.title} | AM0 Devs` : 'AM0 Devs';
  const canonical = href(siteUrl, path);
  const policyLinks = list(policies, (policy) =>
    `<a href="${policyHref(root, language, policy)}">${policy[policyLanguage(language)].title}</a>`);

  return `<!doctype html>
<!-- Generated by scripts/build-site.mjs. -->
<html lang="${language}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#c4281e">
  <meta name="description" content="${page.description}">${page.noindex ? `
  <meta name="robots" content="noindex">` : ''}
  <title>${title}</title>
  <link rel="canonical" href="${canonical}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="AM0 Devs">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${page.description}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${siteUrl}brand/og.png">
  <link rel="icon" href="${root}brand/am0-mark.svg" type="image/svg+xml">
  <link rel="stylesheet" href="${root}brand.css?v=${stylesheetVersion}">${page.section === 'contact' ? `
  <script defer src="${root}brand/contact.js?v=${contactVersion}"></script>` : ''}
  ${alternates}
</head>
<body class="page-${page.section}">
  <a class="skip" href="#main">${copy.skip}</a>
  <header class="masthead">
    <div class="wrap masthead-inner">
      <a class="wordmark" aria-label="AM0 Devs · ${copy.home.label}" href="${href(root, copy.home.path)}"${isHome ? ' aria-current="page"' : ''}>${mark('mark')}<span>AM0 Devs</span></a>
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
  <main id="main" tabindex="-1">
    ${page.body(root)}
  </main>
  <footer class="site-footer">
    <div class="wrap footer-inner">
      <a class="footer-brand" href="${href(root, copy.home.path)}">${mark('mark')}AM0 Devs</a>
      <nav aria-label="${copy.footer}">
        ${navigation}
      </nav>
    </div>
    <div class="wrap footer-legal">
      <nav aria-label="${copy.footerPolicies}">
        <a href="${href(root, copy.documents.path)}">${copy.documents.title}</a>
        ${policyLinks}
      </nav>
      <p>© ${new Date().getFullYear()} AM0 Devs</p>
    </div>
  </footer>
</body>
</html>
`;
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
  await writeFile(file, render(language, page));
  if (!page.noindex) sitemap.push(`  <url><loc>${href(siteUrl, page.paths[language])}</loc></url>`);
}
const [missingTitle, missingText, missingAction] = content.tr.notFound;
await writeFile(join(output, '404.html'), render('tr', {
  section: 'missing',
  absolute: true,
  noindex: true,
  paths: { tr: '' },
  title: missingTitle,
  description: missingText,
  body: (root) => `${pageHeader({ title: missingTitle, description: missingText })}
    <p class="wrap missing"><a class="button" href="${root}">${missingAction}</a></p>`,
}));
await writeFile(join(output, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap.join('\n')}
</urlset>
`);
