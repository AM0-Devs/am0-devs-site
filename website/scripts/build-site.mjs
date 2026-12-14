import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { company, content, documents, email, github, linkedin } from './site-content.mjs';
import { policies } from './policies.mjs';
import { projects } from './projects.mjs';
import { profiles } from './team.mjs';

const siteUrl = 'https://am0-devs.github.io/app-policies/';
const contributingUrl = 'https://github.com/AM0-Devs/.github/blob/main/CONTRIBUTING.md';
const repoRoot = fileURLToPath(new URL('../', import.meta.url));
const output = process.argv[2] ? resolve(process.argv[2]) : repoRoot;
const version = async (file) => createHash('sha256').update(await readFile(join(repoRoot, file))).digest('hex').slice(0, 10);
const stylesheetVersion = await version('brand.css');
const scriptVersion = await version('brand/projects.js');
const contactVersion = await version('brand/contact.js');
const sections = ['home', 'about', 'services', 'projects', 'team', 'careers', 'documents', 'contact'];
const languageNames = { tr: 'Türkçe', en: 'English', de: 'Deutsch' };
const languages = Object.keys(languageNames);
const href = (root, path) => path ? `${root}${path}/` : root;
const mailto = (subject) => `mailto:${email}?subject=${encodeURIComponent(subject)}`;
const playUrl = (project, language) =>
  `https://play.google.com/store/apps/details?id=${project.android}&amp;hl=${language}`;
const isPublished = (project) => Boolean(project.android || project.apk);
const products = projects.filter((project) => project.type !== 'tools');
const published = products.filter(isPublished);
const development = products.filter((project) => !isPublished(project));
const tools = projects.filter((project) => project.type === 'tools');
const casePath = (language, project) => `${content[language].projects.path}/${project.slug}`;
// Almanca politika yoktur; Almanca sayfalar İngilizce metne bağlanır.
const policyLanguage = (language) => language === 'de' ? 'en' : language;
const policyPath = (language, policy) => `${content[language].documents.path}/${policy.slug[language]}`;
const policyHref = (root, language, policy) => href(root, policyPath(policyLanguage(language), policy));
const fill = (text, root) => text.replaceAll('{root}', root).replaceAll('{company}', company.legalName || 'AM0 Devs');
const list = (items, render) => items.map(render).join('');

function projectCard(project, page, root, language) {
  const downloadLabel = project.apk ? page.apk : page.play;
  const download = isPublished(project) ? `<a class="button" href="${project.apk || playUrl(project, language)}" aria-label="${project.name} · ${downloadLabel}">${downloadLabel}</a>` : '';
  const details = project.case ? `<a class="button secondary" href="${href(root, casePath(language, project))}" aria-label="${project.name} · ${page.caseStudy}">${page.caseStudy}</a>` : '';
  const docs = project.documents ? `<a class="button secondary" href="${root}${project.documents}" aria-label="${project.name} · ${page.documents}">${page.documents}</a>` : '';
  const more = project.link ? `<a class="button secondary" href="${project.link}" aria-label="${project.name} · ${page.more}">${page.more}</a>` : '';
  const links = download + details + docs + more;
  const preview = project.preview
    ? `<img class="project-preview" src="${root}brand/previews/${project.preview}" width="1024" height="500" alt="" loading="lazy">`
    : '';
  return `<article class="project" data-project-type="${project.type}">
    <div class="project-art"><img src="${root}brand/${project.icon}" alt="" width="64" height="64" loading="lazy"></div>
    <div class="project-copy">
      <h3>${project.name}</h3>
      <p>${project[language]}</p>
      <ul class="tech-list" aria-label="${page.case.tech}">${list(project.tech, (item) => `<li>${item}</li>`)}</ul>${links ? `
      <div class="project-links">${links}</div>` : ''}
    </div>${preview ? `
    ${preview}` : ''}
  </article>`;
}

function projectSection(id, title, items, page, root, language, note = '') {
  return `<section class="project-section${id === 'published' ? '' : ' development'}" id="${id}" aria-labelledby="${id}-title">
        <h2 id="${id}-title">${title}</h2>${note ? `
        <p class="section-note">${note}</p>` : ''}
        <div class="project-grid">${list(items, (project) => projectCard(project, page, root, language))}</div>
      </section>`;
}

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
      return `<div class="wrap hero">
      <div class="hero-copy">
        <p class="hero-brand"><img class="hero-mark" src="${root}brand/am0-mark.svg" width="700" height="590" alt=""> <span>AM0 Devs</span></p>
        <h1>${page.title}</h1>
        <p class="lead">${page.description}</p>
        <div class="action-row hero-actions">
          <a class="button" href="${href(root, copy.projects.path)}">${page.action}</a>
          <a class="button secondary" href="${href(root, copy.services.path)}">${page.servicesAction}</a>
        </div>
      </div>
      <div class="hero-showcase">
      <section class="app-shelf" aria-labelledby="home-apps">
        <h2 id="home-apps">${page.apps}</h2>
        ${language === 'de'
          ? `<div class="product-banner"><img src="${root}brand/tiltmatch.png" width="96" height="96" alt=""><strong>TiltMatch</strong></div>`
          : `<img class="store-preview" src="${root}brand/previews/tiltmatch-${language}.png" width="1024" height="500" alt="">`}
        <ul>
          ${list(published, (project) => `<li>
            <a href="${project.apk || playUrl(project, language)}">
              <img src="${root}brand/${project.icon}" alt="" width="46" height="46">
              <strong>${project.name}</strong><span aria-hidden="true">↗</span>
            </a>
          </li>`)}
        </ul>
      </section>
      </div>
    </div>
    <section class="wrap home-services" aria-labelledby="home-services">
      <h2 id="home-services">${page.servicesTitle}</h2>
      <ul class="pillar-grid">${list(copy.about.what, ([title, text]) => `
        <li><h3>${title}</h3><p>${text}</p></li>`)}
      </ul>
      <a class="text-link" href="${href(root, copy.services.path)}">${page.servicesAction} →</a>
    </section>`;
    case 'about': {
      const numbers = [
        [products.length, page.numbers.projects],
        [published.length, page.numbers.released],
        [profiles.length, page.numbers.team],
        [languages.length, page.numbers.languages],
      ];
      const facts = [
        [page.facts.legal, company.legalName],
        [page.facts.founded, company.founded],
        [page.facts.location, company.location[language]],
      ].filter(([, value]) => value);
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
      </section>
      <section class="content-section" aria-labelledby="about-numbers">
        <h2 id="about-numbers" class="section-heading">${page.numbersTitle}</h2>
        <dl class="stat-grid">${list(numbers, ([value, label]) => `
          <div><dt>${label}</dt><dd>${value}</dd></div>`)}
        </dl>${facts.length ? `
        <h3 class="facts-title">${page.factsTitle}</h3>
        <dl class="fact-list">${list(facts, ([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`)}</dl>` : ''}
      </section>
      <section class="content-section" aria-labelledby="about-what">
        <h2 id="about-what" class="section-heading">${page.whatTitle}</h2>
        <ul class="pillar-grid">${list(page.what, ([title, text]) => `
          <li><h3>${title}</h3><p>${text}</p></li>`)}
        </ul>
      </section>
      <section class="content-section" aria-labelledby="about-how">
        <h2 id="about-how" class="section-heading">${page.howTitle}</h2>
        <ul class="principle-list">${list(page.how, ([title, text]) => `
          <li><h3>${title}</h3><p>${text}</p></li>`)}
        </ul>
        <div class="action-row">
          <a class="button" href="${href(root, copy.services.path)}">${copy.services.label}</a>
          <a class="button secondary" href="${href(root, copy.careers.path)}">${copy.careers.label}</a>
        </div>
      </section>`;
    }
    case 'services':
      return `<ul class="service-grid">${list(page.items, ([title, text, examples]) => `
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
      </section>`;
    case 'projects':
      return `<div class="project-filters" role="group" aria-label="${page.filter}" hidden>
        ${Object.entries(page.labels).map(([type, label]) => `<button type="button" data-filter="${type}" aria-pressed="${type === 'all'}">${label}</button>`).join('')}
      </div>
      ${projectSection('published', page.published, published, page, root, language)}
      ${projectSection('development', page.development, development, page, root, language)}
      ${projectSection('tools', page.tools, tools, page, root, language, page.toolsNote)}`;
    case 'team':
      return `<ul class="team-grid">
        ${list(profiles, (profile) => {
          const { name, handle, photo } = profile;
          return `<li>
          <a class="profile-card" href="https://github.com/${handle}">
            <img src="${root}brand/team/${photo}" width="112" height="112" alt="" loading="lazy">
            <strong>${name}</strong>
            <span class="profile-handle">@${handle}</span>
            <span class="profile-role">${profile[language]}</span>
          </a>
        </li>`;
        })}
      </ul>
      <p class="team-join"><a class="text-link" href="${href(root, copy.careers.path)}">${page.join} →</a></p>`;
    case 'careers': {
      const conduct = policies.find((policy) => policy.key === 'conduct');
      return `<section class="content-section first" aria-labelledby="careers-open">
        <h2 id="careers-open" class="section-heading">${page.openTitle}</h2>
        <p class="notice">${page.none}</p>
      </section>
      <section class="content-section" aria-labelledby="careers-tracks">
        <h2 id="careers-tracks" class="section-heading">${page.tracksTitle}</h2>
        <ul class="pillar-grid">${list(page.tracks, ([title, text]) => `
          <li><h3>${title}</h3><p>${text}</p></li>`)}
        </ul>
      </section>
      <section class="cta-panel" aria-labelledby="careers-how">
        <div>
          <h2 id="careers-how">${page.howTitle}</h2>
          <p>${page.how}</p>
          <p class="cta-note"><a href="${policyHref(root, language, conduct)}">${page.conduct}</a></p>
        </div>
        <a class="button" href="${mailto(page.mailSubject)}">${page.action}</a>
      </section>`;
    }
    case 'documents': {
      const priority = { [language]: 0, 'tr-en': 1, [language === 'tr' ? 'en' : 'tr']: 2 };
      const languageDisplay = new Intl.DisplayNames([language], { type: 'language' });
      const foreign = policyLanguage(language) !== language;
      return `<section class="content-section first" aria-labelledby="company-policies">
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
      </section>
      <section class="content-section" aria-labelledby="app-documents">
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
      </section>`;
    }
    case 'contact': {
      const security = policies.find((policy) => policy.key === 'security');
      return `<div class="contact-grid">
        <section class="contact-email" aria-labelledby="contact-email-title">
          <span class="mail-icon" aria-hidden="true"></span>
          <div class="contact-copy"><span id="contact-email-title">${page.email}</span><strong class="email-address">${email}</strong></div>
          <button class="button copy-email" type="button" data-copied="${page.copiedEmail}" data-failed="${page.copyFailed}" hidden>${page.copyEmail}</button>
          <span class="copy-status" role="status"></span>
        </section>
        <a class="contact-channel" href="${github}"><strong>GitHub</strong><span>${page.github}</span></a>
        <a class="contact-channel" href="${linkedin}"><strong>LinkedIn</strong><span>${page.linkedin}</span></a>
        <a class="contact-channel" href="${href(root, copy.careers.path)}"><strong>${copy.careers.label}</strong><span>${copy.careers.title}</span></a>
        <a class="contact-channel" href="${policyHref(root, language, security)}"><strong>${security[policyLanguage(language)].title}</strong><span>${page.security}</span></a>
      </div>`;
    }
  }
}

function casePage(project, language) {
  const copy = content[language];
  const page = copy.projects;
  const story = project.case[language];
  return {
    section: 'projects',
    paths: Object.fromEntries(languages.map((code) => [code, casePath(code, project)])),
    title: project.name,
    description: project[language],
    body: (root) => `<article class="case">
      <header class="page-title case-title">
        <a class="back-link" href="${href(root, page.path)}">← ${page.case.back}</a>
        <div class="case-heading">
          <img src="${root}brand/${project.icon}" alt="" width="72" height="72">
          <div>
            <h1>${project.name}</h1>
            <p class="lead">${project[language]}</p>
          </div>
        </div>
      </header>
      <div class="case-layout">
        <div class="case-story">
          <section><h2>${page.case.problem}</h2><p>${story.problem}</p></section>
          <section><h2>${page.case.solution}</h2><p>${story.solution}</p></section>
          <section><h2>${page.case.features}</h2><ul>${list(story.features, (item) => `<li>${item}</li>`)}</ul></section>
        </div>
        <aside class="case-facts">
          <dl>
            <div><dt>${page.case.status}</dt><dd>${isPublished(project) ? page.case.statusPublished : page.case.statusDevelopment}</dd></div>
            <div><dt>${page.case.tech}</dt><dd><ul class="tech-list">${list(project.tech, (item) => `<li>${item}</li>`)}</ul></dd></div>
          </dl>
          <div class="project-links">${isPublished(project) ? `<a class="button" href="${project.apk || playUrl(project, language)}">${project.apk ? page.apk : page.play}</a>` : ''}${project.documents ? `<a class="button secondary" href="${root}${project.documents}">${page.documents}</a>` : ''}</div>
        </aside>
      </div>
      ${project.preview ? `<img class="case-preview" src="${root}brand/previews/${project.preview}" width="1024" height="500" alt="" loading="lazy">` : ''}
    </article>`,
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
    body: (root) => `<article class="policy">
      <header class="page-title">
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
  const hasHeader = key !== 'home' && key !== 'about';
  return {
    section: key,
    paths: Object.fromEntries(languages.map((code) => [code, content[code][key].path])),
    title: key === 'home' ? '' : page.label,
    description: page.description,
    bare: key === 'home',
    body: (root) => `${hasHeader ? `<header class="page-title"><h1>${page.title}</h1><p class="lead">${page.description}</p></header>\n    ` : ''}${sectionContent(key, copy, root, language)}`,
  };
}

function render(language, page) {
  const copy = content[language];
  const path = page.paths[language];
  const depth = path ? path.split('/').length : 0;
  const root = '../'.repeat(depth) || './';
  const isHome = page.section === 'home';
  const navigation = sections.filter((name) => name !== 'home').map((name) =>
    `<a href="${href(root, copy[name].path)}"${name === page.section ? ` aria-current="${isHome || page.paths[language] === copy[name].path ? 'page' : 'true'}"` : ''}>${copy[name].label}</a>`
  ).join('\n        ');
  const languageLinks = languages.map((code) =>
    `<a href="${href(root, page.paths[code] ?? content[code][page.section].path)}" lang="${code}" hreflang="${code}"${code === language ? ' aria-current="true"' : ''}>${languageNames[code]}</a>`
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
  <meta name="theme-color" content="#f7f5ef">
  <meta name="description" content="${page.description}">${page.noindex ? `
  <meta name="robots" content="noindex">` : ''}
  <title>${title}</title>
  <link rel="canonical" href="${canonical}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="AM0 Devs">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${page.description}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${siteUrl}brand/am0.png">
  <link rel="icon" href="${root}brand/am0-mark.svg" type="image/svg+xml">
  <link rel="stylesheet" href="${root}brand.css?v=${stylesheetVersion}">${page.section === 'projects' && page.paths[language] === copy.projects.path ? `
  <script defer src="${root}brand/projects.js?v=${scriptVersion}"></script>` : ''}${page.section === 'contact' ? `
  <script defer src="${root}brand/contact.js?v=${contactVersion}"></script>` : ''}
  ${alternates}
</head>
<body class="page-${page.section}">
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
  <main id="main" class="${page.bare ? 'home-main' : 'wrap inner'}" tabindex="-1">
    ${page.body(root)}
  </main>
  <footer class="site-footer">
    <div class="wrap footer-inner">
      <a class="footer-brand" href="${href(root, copy.home.path)}"><img src="${root}brand/am0-mark.svg" width="34" height="29" alt="">AM0 Devs</a>
      <nav aria-label="${copy.footer}">
        <a href="${href(root, copy.services.path)}">${copy.services.label}</a>
        <a href="${href(root, copy.projects.path)}#development">${copy.projects.development}</a>
        <a href="${href(root, copy.careers.path)}">${copy.careers.label}</a>
        <a href="${href(root, copy.contact.path)}">${copy.contact.label}</a>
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
await writeFile(join(output, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap.join('\n')}
</urlset>
`);
