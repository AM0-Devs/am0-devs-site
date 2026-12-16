import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { company, content, documents, email, github, linkedin } from './site-content.mjs';
import { policies } from './policies.mjs';
import { projects } from './projects.mjs';
import { appScreens, hasScreens } from './screens.mjs';
import { profiles } from './team.mjs';

const siteUrl = 'https://am0-devs-site.web.app/';
const contributingUrl = 'https://github.com/AM0-Devs/.github/blob/main/CONTRIBUTING.md';
const repoRoot = fileURLToPath(new URL('../', import.meta.url));
const output = process.argv[2] ? resolve(process.argv[2]) : repoRoot;
const version = async (file) => createHash('sha256').update(await readFile(join(repoRoot, file))).digest('hex').slice(0, 10);
const stylesheetVersion = await version('brand.css');
const contactVersion = await version('brand/contact.js');
const motionVersion = await version('brand/motion.js');
const screensVersion = await version('brand/screens.js');
const sections = ['home', 'games', 'projects', 'about', 'team', 'documents', 'contact'];
const languageNames = { tr: 'Türkçe', en: 'English', de: 'Deutsch' };
const languages = Object.keys(languageNames);
const href = (root, path) => path ? `${root}${path}/` : root;
// lines: e-posta gövdesine satır satır yazılacak, doldurulmaya hazır alanlar.
const mailto = (subject, lines = []) =>
  `mailto:${email}?subject=${encodeURIComponent(subject)}${lines.length ? `&amp;body=${encodeURIComponent(lines.join('\r\n'))}` : ''}`;
const playUrl = (project, language) =>
  `https://play.google.com/store/apps/details?id=${project.android}&amp;hl=${language}`;
const isPublished = (project) => Boolean(project.android);
const bySlug = (slug) => projects.find((project) => project.slug === slug);
const apps = projects.filter((project) => project.type === 'apps');
const published = apps.filter(isPublished);
const development = apps.filter((project) => !isPublished(project));
const games = projects.filter((project) => project.type !== 'apps');
const markPaths = [...(await readFile(join(repoRoot, 'brand/am0-mark.svg'), 'utf8')).matchAll(/<path d="[^"]+"\/>/g)].map(([path]) => path).join('');
// pathLength="1" üst menü logosunun çizilerek belirmesi içindir (brand.css: mark-draw).
const mark = (className, draw = false) => `<svg class="${className}" viewBox="70 60 590 470" aria-hidden="true"><g transform="translate(100 68)">${draw ? markPaths.replaceAll('<path ', '<path pathLength="1" ') : markPaths}</g></svg>`;
const casePath = (language, project) => `${content[language].projects.path}/${project.slug}`;
// Almanca politika yoktur; Almanca sayfalar İngilizce metne bağlanır.
const policyLanguage = (language) => language === 'de' ? 'en' : language;
const policyPath = (language, policy) => `${content[language].documents.path}/${policy.slug[language]}`;
const policyHref = (root, language, policy) => href(root, policyPath(policyLanguage(language), policy));
const fill = (text, root) => text.replaceAll('{root}', root).replaceAll('{company}', company.legalName || 'AM0 Devs');
const list = (items, render) => items.map(render).join('');

// Uygulama ekranlarını (scripts/screens.mjs) telefon çerçevesinde gösterir. Eğim ve ekran içi etkileşim brand/screens.js'te.
// count: kaç ekran gösterileceği (ürün detayının açılışında yalnız ilki, galeride hepsi).
function phones(slug, language, className, count = Infinity, start = 0) {
  return `<div class="${className} phones">${appScreens(slug, language).slice(start, start + count).map(({ caption, lang, className: screen, html }) => `
      <figure class="phone"><div class="phone-frame"><div class="${screen}" lang="${lang}">
    ${html}
      </div></div><figcaption>${caption}</figcaption></figure>`).join('')}
    </div>`;
}

// Her ürünün kendi görsel sahnesi. Ekranı HTML olarak kurulan ürünlerde (OkulNet, ResVasyon) phones() kullanılır.
function visual(project, page, root, language, eager = false, single = false) {
  const loading = eager ? '' : ' loading="lazy"';
  const shot = (file, width, height, className = '') =>
    `<img${className && ` class="${className}"`} src="${root}brand/shots/${file}.webp" width="${width}" height="${height}" alt=""${loading}>`;
  const art = (width, height) => `<img src="${root}brand/art/${project.slug}.svg" width="${width}" height="${height}" alt=""${loading}>`;
  const locale = language === 'tr' ? 'tr' : 'en';

  switch (project.slug) {
    case 'tiltmatch':
      return `<div class="visual visual-tilt">${shot(`tiltmatch-masa-${locale}`, 1400, 630, 'device device-wide')}</div>`;
    case 'okulnet':
    case 'resvasyon':
      return phones(project.slug, language, 'visual visual-phones', single ? 1 : 3);
    case 'sprout':
      return `<div class="visual visual-pair">${['bahce', 'istatistik'].map((name) => shot(`sprout-${name}`, 720, 1280, 'device')).join('')}</div>`;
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
  return `<div class="action-row">${links}</div>`;
}

// Liste, ana sayfa ve ürün detayında aynı durum etiketi: "Google Play’de yayında" ya da "Geliştiriliyor · Tahmini çıkış 2027".
function statusLine(project, page) {
  const text = isPublished(project)
    ? page.case.statusPublished
    : [page.case.statusDevelopment, project.eta && `${page.case.eta} ${project.eta}`].filter(Boolean).join(' · ');
  return `<p class="status${isPublished(project) ? ' is-live' : ''}">${text}</p>`;
}

// Ürün detayının durum bölümü: aşama çizgisi, sürüm, nerede yayında, test katılımı, reklam ve satın alma.
function progress(project, copy, root, language) {
  const page = copy.projects.case;
  const live = isPublished(project);
  const steps = ['idea', 'prototype', 'development', 'test', 'release'];
  const current = steps.indexOf(project.step);
  const version = project.version ? `${page.version} ${project.version}` : page.noVersion;
  const track = `<ol class="steps" aria-label="${page.steps.label}">${list(steps, (step, index) => {
    const state = index < current ? 'done' : index === current ? 'current' : 'next';
    return `
          <li class="step is-${state}"${state === 'current' ? ' aria-current="step"' : ''}><span>${page.steps[step]}</span>${state === 'current' ? `<small>${version}</small>` : ''}</li>`;
  })}
        </ol>`;

  const mail = page.testMail;
  const testHref = mailto(`${mail.subject}: ${project.name}`, [`${mail.fields[0]}: ${project.name}`, ...mail.fields.slice(1).map((field) => `${field}: `)]);
  const test = live
    ? `<a class="button" href="${testHref}">${page.testAction}</a><p>${page.testNote}</p>`
    : `<p>${page.testClosed}</p>`;

  let money = '';
  if (project.ads === 'planned' && project.purchases === 'planned') money = page.bothPlanned;
  else if (project.ads || project.purchases) money = [project.ads && page.ads[project.ads], project.purchases && page.purchases[project.purchases]].filter(Boolean).join(' ');
  else if ('ads' in project) money = page.none;
  const foreign = policyLanguage(language) !== language;
  const docs = list(project.policies ?? [], ([kind, paths]) =>
    ` <a href="${root}${paths[policyLanguage(language)]}" hreflang="${policyLanguage(language)}">${page.policies[kind]}${foreign ? ' <span class="lang-tag">EN</span>' : ''}</a>`);

  const facts = [
    [page.where, live ? `<a href="${playUrl(project, language)}">Google Play</a>` : page.notYet],
    !live && project.eta && [page.eta, project.eta],
    [page.test, test],
    money && [page.money, `${money}${docs}`],
  ].filter(Boolean);

  return `<section class="wrap case-status" aria-labelledby="case-status">
      <h2 id="case-status">${page.status}</h2>
      ${track}
      <dl class="case-facts">${list(facts, ([term, detail]) => `
        <div><dt>${term}</dt><dd>${detail}</dd></div>`)}
      </dl>
    </section>`;
}

function stage(project, copy, root, language, { heading = 'h2', detail = true, eager = false } = {}) {
  const icon = project.icon ? `<img class="stage-icon" src="${root}brand/${project.icon}" alt="" width="64" height="64">` : '';
  return `<section class="stage theme-${project.slug}" aria-labelledby="${project.slug}">
      ${visual(project, copy.games, root, language, eager, !detail)}
      <div class="stage-copy">
        ${detail ? '' : `<a class="back-link" href="${href(root, copy[project.type === 'apps' ? 'projects' : 'games'].path)}">← ${project.type === 'apps' ? copy.projects.label : copy.games.label}</a>
        `}${icon}<${heading} id="${project.slug}">${project.name}</${heading}>
        <p>${project[language]}</p>
        ${statusLine(project, copy.projects)}
        ${actions(project, copy, root, language, detail)}
      </div>
    </section>`;
}

const pageHeader = (page) => `<header class="page-title"><div class="wrap"><h1>${page.title}</h1><p class="lead">${page.description}</p></div></header>`;
const groupTitle = (id, title) => `<h2 class="group-title wrap" id="${id}">${title}</h2>`;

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
    <div class="featured">
    ${['okulnet', 'tiltmatch', 'am0-engine', 'last-hope'].map((slug) => stage(bySlug(slug), copy, root, language)).join('\n    ')}
    </div>
    <section class="wrap more-work" aria-labelledby="more-work">
      <h2 id="more-work">${page.more}</h2>
      ${[['projects', apps], ['games', games]].map(([key, items]) => `<a class="more-link" href="${href(root, copy[key].path)}"><strong>${copy[key].label}</strong><span>${items.map((project) => project.name).join(', ')}</span></a>`).join('\n      ')}
    </section>`;
    case 'games':
      return `<div class="stage-list">${list(games, (project) => stage(project, copy, root, language))}</div>`;
    case 'about': {
      // Zaman çizelgesi yalnız bilinen tarihlerden kurulur: kuruluş yılı, bugün yayında olanlar, tahmini çıkış yılları.
      const names = (items) => new Intl.ListFormat(language, { type: 'conjunction' }).format(items.map((project) => project.name));
      const upcoming = Map.groupBy(projects.filter((project) => !isPublished(project) && project.eta), (project) => project.eta);
      const timeline = [
        [`<time datetime="${company.founded}">${company.founded}</time>`, page.timeline.founded],
        [page.timeline.now, `${page.timeline.live}: ${names(projects.filter(isPublished))}`],
        ...Array.from(upcoming, ([year, items]) => [`<time datetime="${year}">${year}</time>`, `${page.timeline.planned}: ${names(items)}`]),
      ];
      const facts = [
        [page.facts.founded, company.founded],
        [page.facts.email, `<a href="mailto:${email}">${email}</a>`],
        [page.facts.github, `<a href="${github}">${github.replace('https://', '')}</a>`],
      ];
      const block = (id, title, body) => `
        <section class="about-block" aria-labelledby="${id}"><h2 id="${id}">${title}</h2>${body}</section>`;
      return `<div class="wrap about">
        <p class="about-detail">${page.detail}</p>${block('about-what', page.whatTitle, `
          <div class="about-text">${list(page.what, (text) => `<p>${text}</p>`)}<p><a href="${href(root, copy.team.path)}">${page.teamLink}</a></p></div>`)}${block('about-how', page.howTitle, `
          <div class="about-text">${list(page.how, (text) => `<p>${text}</p>`)}</div>`)}${block('about-timeline', page.timelineTitle, `
          <ol class="timeline">${list(timeline, ([when, what]) => `<li><span class="timeline-when">${when}</span><span>${what}</span></li>`)}</ol>`)}${block('about-facts', page.factsTitle, `
          <dl class="facts">${list(facts, ([title, text]) => `<div><dt>${title}</dt><dd>${text}</dd></div>`)}</dl>`)}
      </div>`;
    }
    case 'projects':
      return `${groupTitle('published', page.published)}
    <div class="stage-list">${list(published, (project) => stage(project, copy, root, language))}</div>
    ${groupTitle('development', page.development)}
    <div class="stage-list">${list(development, (project) => stage(project, copy, root, language))}</div>`;
    case 'team': {
      // İlk profil kurucudur: üstte tek başına, diğerleri altında eşit kartlarda.
      const [lead, ...members] = profiles;
      const card = (profile, className) => `
        <article class="profile ${className}" aria-labelledby="profile-${profile.handle}">
          <img src="${root}brand/team/${profile.photo}" width="224" height="224" alt=""${className === 'profile-lead' ? '' : ' loading="lazy"'}>
          <div class="profile-copy">
            <h2 id="profile-${profile.handle}">${profile.name}</h2>
            <p class="profile-role">${profile[language]}</p>
            <p class="profile-engine"><span>${page.engine}:</span> ${profile.engine[language]}</p>
            <a class="profile-link" href="https://github.com/${profile.handle}" aria-label="${profile.name} · ${page.github}">@${profile.handle}</a>
          </div>
        </article>`;
      return `<div class="wrap team">${card(lead, 'profile-lead')}
        <ul class="team-grid">${list(members, (profile) => `<li>${card(profile, 'profile-member')}</li>`)}
        </ul>
      </div>`;
    }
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
              ${icon ? `<img src="${root}brand/${icon}" alt="" width="42" height="42" loading="lazy">` : ''}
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
      // Test katılımı yolu, ürün sayfalarındaki test e-postasıyla aynı alanları kullanır.
      const testMail = copy.projects.case.testMail;
      const routeHref = (route) => route.key === 'test'
        ? mailto(testMail.subject, testMail.fields.map((field) => `${field}: `))
        : mailto(route.subject, (route.fields ?? []).map((field) => `${field}: `));
      return `<div class="wrap contact-grid">
        <section class="contact-email" aria-labelledby="contact-email-title">
          <div class="contact-copy"><span id="contact-email-title">${page.email}</span><strong class="email-address">${email}</strong></div>
          <button class="button copy-email" type="button" data-copied="${page.copiedEmail}" data-failed="${page.copyFailed}" hidden>${page.copyEmail}</button>
          <span class="copy-status" role="status"></span>
        </section>
        <section class="contact-routes" aria-labelledby="contact-routes">
          <h2 id="contact-routes">${page.routesTitle}</h2>
          <ul>${list(page.routes, (route) => `
            <li>
              <h3>${route.title}</h3>
              <p>${route.text}</p>
              <a class="route-link" href="${routeHref(route)}" aria-label="${route.title} · ${page.write}">${page.write} <span aria-hidden="true">→</span></a>
            </li>`)}
          </ul>
        </section>
        <section class="contact-elsewhere" aria-labelledby="contact-elsewhere">
          <h2 id="contact-elsewhere">${page.elsewhere}</h2>
          <a class="contact-channel" href="${github}"><strong>GitHub</strong><span>${page.github}</span></a>
          <a class="contact-channel" href="${linkedin}"><strong>LinkedIn</strong><span>${page.linkedin}</span></a>
          <a class="contact-channel" href="${policyHref(root, language, security)}"><strong>${security[policyLanguage(language)].title}</strong><span>${page.security}</span></a>
        </section>
      </div>`;
    }
  }
}

const gallery = {
  tiltmatch: (locale) => [[`tiltmatch-mac-${locale}`, 1400, 560], [`tiltmatch-presetler-${locale}`, 1400, 630]],
};

function casePage(project, language) {
  const copy = content[language];
  const page = copy.projects;
  const story = project.case[language];
  return {
    section: project.type === 'apps' ? 'projects' : 'games',
    theme: project.slug,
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
    </div>
    ${progress(project, copy, root, language)}${shots ? `
    <section class="gallery theme-${project.slug}" aria-label="${copy.games.gallery}"><div class="gallery-track" tabindex="0" role="region" aria-label="${copy.games.gallery}">
      ${shots.map(([file, width, height]) => `<img class="device${width > height ? ' device-wide' : ''}" src="${root}brand/shots/${file}.webp" width="${width}" height="${height}" alt="" loading="lazy">`).join('')}
    </div></section>` : ''}${hasScreens(project.slug) ? `
    <section class="gallery theme-${project.slug}" aria-label="${copy.games.gallery}">
    ${phones(project.slug, language, 'gallery-track gallery-phones', Infinity, 1)}
    </section>` : ''}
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
  const body = page.body(root);
  // Logo derinliği ve TiltMatch telefonu fareyi izler; yalnız bu öğelerin olduğu sayfalarda yüklenir.
  const motion = /class="(hero-mark|visual visual-tilt)"/.test(body);
  const screens = body.includes(' phones">');

  return `<!doctype html>
<!-- Generated by scripts/build-site.mjs. -->
<html lang="${language}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light dark">
  <meta name="theme-color" content="#c4281e" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#a3231b" media="(prefers-color-scheme: dark)">
  <meta name="darkreader-lock">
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
  <script defer src="${root}brand/contact.js?v=${contactVersion}"></script>` : ''}${motion ? `
  <script defer src="${root}brand/motion.js?v=${motionVersion}"></script>` : ''}${screens ? `
  <script defer src="${root}brand/screens.js?v=${screensVersion}"></script>` : ''}
  ${alternates}
</head>
<body class="page-${page.section}${page.theme ? ` theme-${page.theme}` : ''}">
  <a class="skip" href="#main">${copy.skip}</a>
  <header class="masthead">
    <div class="wrap masthead-inner">
      <a class="wordmark" aria-label="AM0 Devs · ${copy.home.label}" href="${href(root, copy.home.path)}"${isHome ? ' aria-current="page"' : ''}>${mark('mark', true)}<span>AM0 Devs</span></a>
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
    ${body}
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
