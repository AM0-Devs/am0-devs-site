// Ürün detay sayfası: açılış, ne işe yarar / kimin için, özellik özellik görsel anlatım, geliştirme durumu, sıradaki ürün.
// Sayfa ürünün rengine bürünür (<body class="theme-…">). Bölüm sırası ve kalıbı scripts/project-stories.mjs (layout),
// görseller scripts/product-visuals.mjs, görünüm styles/product.css + styles/visuals.css. Kalıp: website/DESIGN.md.
import {
  backLink, button, casePath, content, etaText, href, icon, isPublished, languages, linkArrow, list, noticeLine, playUrl, quarter,
  policyLanguage, productIcon, projects, statusTag, testRequest,
} from '../ui.mjs';
import { contextFor, heroVisual, phoneSet, productVisuals, screenZoom, visuals } from '../product-visuals.mjs';

const steps = ['idea', 'prototype', 'development', 'test', 'release'];

function hero(project, ctx) {
  const { copy, root, language } = ctx;
  const page = copy.projects;
  const live = isPublished(project);
  const listCopy = copy[project.type === 'apps' ? 'projects' : 'games'];
  const actions = live
    ? `${button({ href: playUrl(project, language), label: page.play, attrs: ' rel="noopener"' })}${button({ ...testRequest(project, language, root), label: page.case.testAction, variant: 'secondary' })}`
    : linkArrow('#status', ctx.pc.statusTitle);
  const copyBlock = `<div class="p-hero-copy">
          ${backLink(href(root, listCopy.path), listCopy.label)}
          <div class="p-name" style="--len: ${Math.max(...project.name.split(/\s+/).map((w) => w.length))}">${productIcon(project, root, 72, true)}<h1 id="product-title">${project.name}</h1></div>
          <p class="p-lede">${project[language]}</p>
          ${statusTag(project, copy)}${noticeLine(project, language)}
          <div class="actions">${actions}</div>
        </div>`;
  const kind = project.layout.hero;
  if (kind === 'scene') {
    return `<section class="p-hero p-hero-scene theme-${project.slug} is-dark" aria-labelledby="product-title">
      <figure class="p-hero-media"><img src="${root}brand/art/${project.slug}.svg" width="1600" height="1000" alt=""><figcaption>${copy.games.concept}</figcaption></figure>
      <div class="container">${copyBlock}</div>
    </section>`;
  }
  if (kind === 'full') { // kendi görseli bütün açılışı kaplar, metin üstünde durur
    return `<section class="p-hero p-hero-scene p-hero-full theme-${project.slug} is-dark" aria-labelledby="product-title">
      <div class="p-hero-media">${heroVisual(project, ctx)}</div>
      <div class="container">${copyBlock}</div>
    </section>`;
  }
  if (kind === 'tilt') {
    return `<section class="p-hero p-hero-tilt" aria-labelledby="product-title">
      <div class="container p-hero-grid theme-${project.slug} is-dark">${copyBlock}
        <div class="p-hero-media">${heroVisual(project, ctx)}</div>
      </div>
    </section>`;
  }
  return `<section class="p-hero p-hero-${kind}" aria-labelledby="product-title">
      <div class="container p-hero-grid">${copyBlock}
        <div class="p-hero-media">${heroVisual(project, ctx)}</div>
      </div>
    </section>`;
}

function intro(ctx) {
  const { story, pc } = ctx;
  return `<section class="container p-intro reveal" aria-labelledby="p-what">
      <div class="p-intro-text">
        <h2 id="p-what" class="p-kicker">${pc.what}</h2>
        <p class="p-statement">${story.intro}</p>
      </div>
      <div class="p-who">
        <h3 class="p-kicker">${story.whoTitle}</h3>
        <ul>${list(story.who, ([title, text], index) => `<li style="--i:${index}"><b>${title}</b><span>${text}</span></li>`)}</ul>
      </div>
    </section>`;
}

// Görsel adları: 'screen:<ekran>' tek telefon, 'screens:<a>,<b>' yan yana iki telefon, 'zoom:<ekran>' telefonsuz büyütülmüş ekran
// parçası; diğerleri product-visuals.mjs: visuals.
function visualFor(name, ctx) {
  const own = productVisuals[ctx.project.slug]?.visuals[name];
  if (own) return own(ctx);
  if (name.startsWith('screen:')) return phoneSet(ctx.project.slug, ctx.language, [name.slice(7)], 'phones-solo');
  if (name.startsWith('screens:')) return phoneSet(ctx.project.slug, ctx.language, name.slice(8).split(','), 'phones-duo');
  if (name.startsWith('zoom:')) return screenZoom(ctx.project.slug, ctx.language, name.slice(5));
  return visuals[name](ctx);
}

function section({ id, visual, layout }, ctx) {
  const text = ctx.story.sections[id];
  const head = `<p class="p-kicker">${text.kicker}</p><h2 id="s-${id}">${text.title}</h2>`;
  const facts = text.facts ? `<dl class="p-facts-row">${list(text.facts, ([value, label]) => `<div><dt>${value}</dt><dd>${label}</dd></div>`)}</dl>` : '';
  const hint = text.hint ? `<p class="p-hint">${icon('arrow')}<span>${text.hint}</span></p>` : '';
  const sectionClass = `p-sec p-${layout}${layout === 'band' ? ` p-band-${ctx.project.slug}` : ''}`;
  if (layout === 'trio') {
    const pictures = visualFor(visual, ctx);
    return `<section class="${sectionClass} container reveal" id="${id}" aria-labelledby="s-${id}">
      <header class="p-copy">${head}</header>
      <ul class="p-trio">${list(text.items, ([title, body], index) => `<li style="--i:${index}">${pictures[index]}<h3>${title}</h3><p>${body}</p></li>`)}</ul>
    </section>`;
  }
  if (layout === 'wide' || layout === 'duo') {
    return `<section class="${sectionClass} container reveal" id="${id}" aria-labelledby="s-${id}">
      <div class="p-copy p-copy-wide"><div>${head}</div><div><p class="p-text">${text.text}</p>${facts}${hint}</div></div>
      <div class="p-visual">${visualFor(visual, ctx)}</div>
    </section>`;
  }
  const inner = `<div class="p-copy">${head}<p class="p-text">${text.text}</p>${facts}${hint}</div>
        <div class="p-visual">${visualFor(visual, ctx)}</div>`;
  if (layout === 'band') {
    return `<section class="${sectionClass} reveal" id="${id}" aria-labelledby="s-${id}">
      <div class="container p-sec-grid${ctx.project.dark ? ` theme-${ctx.project.slug} is-dark` : ''}">${inner}</div>
    </section>`;
  }
  return `<section class="${sectionClass} container p-sec-grid reveal" id="${id}" aria-labelledby="s-${id}">
      ${inner}
    </section>`;
}

// Durum: aşama çizgisi (yüzde değil), sürüm, nerede / ne zaman, test katılımı, reklam ve satın alma, teknoloji.
function status(project, ctx) {
  const { copy, root, language, pc } = ctx;
  const page = copy.projects.case;
  const live = isPublished(project);
  const current = steps.indexOf(project.step);
  const version = project.version ? `${page.version} ${project.version}` : page.noVersion;
  const track = `<ol class="p-steps" aria-label="${page.steps.label}">${list(steps, (step, index) => {
    const state = index < current ? 'done' : index === current ? 'current' : 'next';
    return `<li class="is-${state}"${state === 'current' ? ' aria-current="step"' : ''}><i aria-hidden="true"></i><b>${page.steps[step]}</b>${state === 'current' ? `<small>${pc.now} · ${version}</small>` : ''}</li>`;
  })}</ol>`;

  const test = live ? `<p>${page.testNote}</p>${button({ ...testRequest(project, language, root), label: `${icon('mail')}<span>${page.testAction}</span>`, variant: 'secondary' })}` : `<p>${page.testClosed}</p>`;

  let money = '';
  if (project.ads === 'planned' && project.purchases === 'planned') money = page.bothPlanned;
  else if (project.ads || project.purchases) money = [project.ads && page.ads[project.ads], project.purchases && page.purchases[project.purchases]].filter(Boolean).join(' ');
  else if ('ads' in project) money = page.none;
  const foreign = policyLanguage(language) !== language;
  const docs = list(project.policies ?? [], ([kind, paths]) =>
    `<a class="link-arrow" href="${root}${paths[policyLanguage(language)]}" hreflang="${policyLanguage(language)}">${page.policies[kind]}${foreign ? ' <span class="lang-tag">EN</span>' : ''}${icon('arrow')}</a>`);
  const documents = project.documents ? `<a class="link-arrow" href="${root}${project.documents}">${copy.projects.documents}${icon('arrow')}</a>` : '';

  const where = live
    ? `<p class="p-big"><a href="${playUrl(project, language)}" rel="noopener">Google Play</a></p><p>${page.statusPublished}</p>${project.iosEta ? `<p>${page.iosEta.replace('{eta}', quarter(project.iosEta, copy))}</p>` : ''}${noticeLine(project, language)}`
    : `<p class="p-big${project.eta ? '' : ' is-open'}">${etaText(project, copy)}</p>${project.eta && project.stores ? `<p>${project.stores.join(' · ')}</p>` : ''}<p>${page.notYet}.</p>`;
  const blocks = [
    [live ? page.where : page.eta, where],
    [page.test, test],
    money && [page.money, `<p>${money}</p>${docs || documents ? `<p class="p-links">${docs}${documents}</p>` : ''}`],
    !money && (docs || documents) && [copy.projects.documents, `<p class="p-links">${docs}${documents}</p>`],
    [page.tech, `<p class="chips">${list(project.tech, (item) => `<span class="chip">${item}</span>`)}</p>`],
  ].filter(Boolean);

  return `<section class="container p-status reveal" id="status" aria-labelledby="s-status">
      <div class="p-status-panel">
        <header class="p-status-head"><h2 id="s-status">${pc.statusTitle}</h2></header>
        ${track}
        <div class="p-status-grid">${list(blocks, ([title, body]) => `
          <div class="p-status-block"><h3>${title}</h3>${body}</div>`)}
        </div>
      </div>
    </section>`;
}

function next(project, ctx) {
  const index = projects.indexOf(project);
  const following = projects[(index + 1) % projects.length];
  return `<nav class="container p-next reveal" aria-label="${ctx.pc.next}">
      <a class="p-next-link theme-${following.slug}" href="${href(ctx.root, casePath(ctx.language, following))}">
        ${productIcon(following, ctx.root, 64)}
        <span class="p-next-text"><small>${ctx.pc.next}</small><b>${following.name}</b><span>${following[ctx.language]}</span></span>
        ${icon('arrow')}
      </a>
    </nav>`;
}

export function casePage(project, language) {
  const copy = content[language];
  const isApp = project.type === 'apps';
  return {
    section: isApp ? 'projects' : 'games',
    theme: project.slug,
    paths: Object.fromEntries(languages.map((code) => [code, casePath(code, project)])),
    title: project.name,
    description: project[language],
    body: (root) => {
      const ctx = contextFor(project, copy, root, language);
      return `<article class="product product-${project.slug}">
    ${hero(project, ctx)}
    ${intro(ctx)}
    ${list(project.layout.sections, (item) => section(item, ctx))}
    ${status(project, ctx)}
    ${next(project, ctx)}
    </article>`;
    },
  };
}
