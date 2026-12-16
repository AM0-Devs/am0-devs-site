// Kişi sayfası (/ekip/<slug>/, /en/team/<slug>/, /de/team/<slug>/). Sayfa kişinin rütbe rengine bürünür
// (<body class="theme-rank-N">). Bölümler: açılış (portre, ad, unvan, tek cümle, GitHub/LinkedIn), [kurucuda kısa rakamlar],
// AM0'da (ürün kartları, ekip içinde, AM0 Engine'de üstlendiği bölüm), [kurucuda ürünlerin arkasındaki işler], deneyim ve
// yan sütunda sertifikalar/dil, [açık kaynak], teknolojiler, önceki/sonraki kişi. Veri olmayan bölüm hiç çıkmaz.
// Metinler: scripts/team-stories.mjs. Görünüm: styles/person.css.
import { profiles } from '../team.mjs';
import { stories } from '../team-stories.mjs';
import { backLink, bySlug, casePath, content, href, icon, languages, list, logo, mark, productIcon } from '../ui.mjs';
import { crewPhoto, personPath, socialLinks } from './team.mjs';

// AM0 Engine bölümleri, üstten alta (en altta motorun iskeleti). Her bölümü üstlenen kişi.
const engineAreas = [['tools', 'mehmet-akif-ugur'], ['sim', 'egehan-kara'], ['render', 'omer-faruk-kaya'], ['core', 'yusuf-karatepe'], ['lead', 'ahmet-asan']];

const glyphs = {
  doc: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>',
  tool: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3.5 17.5l3 3 5.8-5.8a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.6-.4-.4-2.6z"/>',
  cards: '<rect x="3" y="7" width="11" height="14" rx="2"/><path d="M8 3.5h10.5a2 2 0 0 1 2 2V17"/><path d="M6.5 12.5l2-2 2 2-2 2z"/>',
  site: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>',
  store: '<path d="M5 8h14l-1.2 12H6.2z"/><path d="M9 10V6.5a3 3 0 0 1 6 0V10"/>',
  tools: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3.5 17.5l3 3 5.8-5.8a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.6-.4-.4-2.6z"/>',
  branch: '<circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="7" r="2"/><path d="M6 7v10M18 9c0 5-7 4-11 8.5"/>',
};
const glyph = (name) => `<svg class="pp-glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${glyphs[name]}</svg>`;
const text = (value, language) => typeof value === 'string' ? value : value[language];

function hero(profile, story, ctx) {
  const { copy, root, language } = ctx;
  return `<section class="container pp-hero" aria-labelledby="pp-name">
      ${backLink(href(root, copy.team.path), copy.team.label)}
      <div class="pp-hero-panel">
        ${mark('pp-mark')}
        <div class="pp-hero-copy">
          <p class="crew-role pp-role">${profile[language]}</p>
          <h1 id="pp-name">${profile.name}</h1>
          <p class="pp-lede">${story.summary[language]}</p>
          <div class="pp-social">${socialLinks(copy, profile)}</div>
        </div>
        ${crewPhoto(root, profile, true, 'pp-photo')}
      </div>
    </section>`;
}

function facts(story, ctx) {
  if (!story.facts) return '';
  return `<section class="container pp-facts reveal" aria-label="${ctx.pp.facts}">
      <ul>${list(story.facts, ([value, label]) => `<li><b>${value}</b><span>${label[ctx.language]}</span></li>`)}</ul>
    </section>`;
}

function workItem(item, ctx) {
  const { root, language, pp, copy } = ctx;
  const project = item.product && bySlug(item.product);
  const name = project ? project.name : item.name[language];
  const badge = project ? productIcon(project, root, 64) : `<span class="pp-tile">${glyph(item.tile)}</span>`;
  const target = project ? href(root, casePath(language, project)) : item.link && href(root, copy[item.link].path);
  const go = project ? pp.productPage : item.link && pp.policies;
  const inner = `
            <span class="pp-product-head">${badge}<span><b>${name}</b><small>${item.role[language]}</small></span></span>
            <p>${item.text[language]}</p>${target ? `
            <span class="pp-product-go">${go}${icon('arrow')}</span>` : ''}`;
  return `
          <li class="pp-product size-${item.size}${project ? ` theme-${project.slug}` : ''}">${target
            ? `<a class="pp-product-card" href="${target}">${inner}</a>`
            : `<div class="pp-product-card">${inner}</div>`}
          </li>`;
}

function engineBlock(profile, story, ctx) {
  const { root, language, pp } = ctx;
  const row = ([area, slug]) => {
    const owner = profiles.find((item) => item.slug === slug);
    const self = owner === profile;
    return `<li class="pp-layer${self ? ' is-self' : ''}${area === 'lead' ? ' is-base' : ''}"><span class="pp-layer-name">${pp.areas[area]}</span>${self
      ? `<strong class="pp-layer-who" aria-current="page">${owner.name}<span class="sr-only"> (${pp.you})</span></strong>`
      : `<a class="pp-layer-who" href="${href(root, personPath(content[language], owner))}">${owner.name}</a>`}</li>`;
  };
  return `<div class="pp-engine">
          <h3 class="pp-kicker">${pp.engine}</h3>
          <p>${story.engine.text[language]}</p>
          <ol class="pp-stack" aria-label="${pp.engineLabel}">${list(engineAreas, row)}</ol>
        </div>`;
}

function work(profile, story, ctx) {
  const { language, pp } = ctx;
  return `<section class="container pp-sec pp-work" aria-labelledby="pp-work">
      <h2 id="pp-work" class="pp-h">${pp.work}</h2>
      <ul class="pp-products reveal" aria-label="${pp.products}">${list(story.work, (item) => workItem(item, ctx))}
      </ul>
      <div class="pp-pair${story.engine ? '' : ' is-single'} reveal">
        <div class="pp-team">
          <h3 class="pp-kicker">${pp.team}</h3>
          <p>${story.team[language]}</p>
        </div>${story.engine ? `
        ${engineBlock(profile, story, ctx)}` : ''}
      </div>
    </section>`;
}

function behind(story, ctx) {
  if (!story.behind) return '';
  const { language, pp } = ctx;
  return `<section class="container pp-sec pp-behind reveal" aria-labelledby="pp-behind">
      <div class="pp-behind-panel">
        <h2 id="pp-behind" class="pp-h">${pp.behind}</h2>
        <ul>${list(story.behind, (item) => `
          <li><span class="pp-tile">${glyph(item.icon)}</span><h3>${item.title[language]}</h3><p>${item.text[language]}</p></li>`)}
        </ul>
      </div>
    </section>`;
}

function career(story, ctx) {
  const { language, pp } = ctx;
  const side = [
    story.certs && `<div class="pp-side-block">
          <h2 id="pp-certs" class="pp-h pp-h-s">${pp.certs}</h2>
          ${list(story.certs, (group) => `<div class="pp-cert">
            <p class="pp-cert-head"><b>${group.provider}</b><span>${group.items.length} · ${group.when[language]}</span></p>
            <ul>${list(group.items, (item) => `<li>${text(item, language)}</li>`)}</ul>
          </div>`)}
        </div>`,
    story.languages && `<div class="pp-side-block">
          <h2 class="pp-h pp-h-s">${pp.languages}</h2>
          <ul class="pp-langs">${list(story.languages, (item) => `<li>${item[language]}</li>`)}</ul>
        </div>`,
  ].filter(Boolean);
  if (!story.experience && !side.length) return '';
  const jobs = story.experience && `<div class="pp-exp">
        <h2 class="pp-h">${pp.experience}</h2>
        <ol class="pp-jobs">${list(story.experience, (job) => `
          <li class="pp-job">
            <p class="pp-when">${job.when[language]}</p>
            <h3>${job.org}</h3>
            <p class="pp-job-title">${job.title[language]}</p>${job.full ? `
            <p class="pp-job-full">${text(job.full, language)}</p>` : ''}${job.text ? `
            <p class="pp-job-text">${job.text[language]}</p>` : ''}
          </li>`)}
        </ol>
      </div>`;
  return `<section class="container pp-sec pp-career${jobs && side.length ? '' : ' is-single'} reveal" aria-label="${[story.experience && pp.experience, story.certs && pp.certs, story.languages && pp.languages].filter(Boolean).join(' · ')}">
      ${jobs || ''}${side.length ? `
      <aside class="pp-side">
        ${side.join('\n        ')}
      </aside>` : ''}
    </section>`;
}

function open(story, ctx) {
  if (!story.open) return '';
  const { language, pp, copy } = ctx;
  return `<section class="container pp-sec pp-open reveal" aria-labelledby="pp-open">
      <h2 id="pp-open" class="pp-h">${pp.open}</h2>
      <ul class="pp-open-list">${list(story.open, (item) => `
        <li><a class="pp-open-card" href="${item.url}" target="_blank" rel="noopener">
          <span class="pp-open-head">${logo('github')}<b>${item.name}</b>${icon('external')}</span>
          <span class="pp-open-text">${item.text[language]}</span>
          <span class="chips">${list(item.tags, (tag) => `<span class="chip">${tag}</span>`)}</span>
          <span class="sr-only">(${copy.team.newTab})</span>
        </a></li>`)}
      </ul>
    </section>`;
}

function skills(story, ctx) {
  const { language, pp } = ctx;
  return `<section class="container pp-sec pp-skills reveal" aria-labelledby="pp-skills">
      <h2 id="pp-skills" class="pp-h">${pp.skills}</h2>
      <ul class="pp-skill-grid">${list(story.skills, (group) => `
        <li class="pp-skill">
          <h3>${group.title[language]}</h3>
          <ul class="chips">${list(group.items, (item) => `<li class="chip">${text(item, language)}</li>`)}</ul>${group.where ? `
          <p class="pp-where">${group.where[language]}</p>` : ''}
        </li>`)}
      </ul>
    </section>`;
}

function neighbours(profile, ctx) {
  const { root, language, pp, copy } = ctx;
  const index = profiles.indexOf(profile);
  const link = (other, kind) => `<a class="pp-nav-link is-${kind} theme-rank-${other.rank}" href="${href(root, personPath(copy, other))}" rel="${kind}">
        ${kind === 'prev' ? icon('back') : ''}${crewPhoto(root, other)}<span class="pp-nav-text"><small>${pp[kind]}</small><b>${other.name}</b><span>${other[language]}</span></span>${kind === 'next' ? icon('arrow') : ''}
      </a>`;
  return `<nav class="container pp-nav reveal" aria-label="${pp.nav}">
      ${link(profiles[(index - 1 + profiles.length) % profiles.length], 'prev')}
      ${link(profiles[(index + 1) % profiles.length], 'next')}
    </nav>`;
}

export const personPages = (language) => profiles.map((profile) => {
  const copy = content[language];
  const story = stories[profile.slug];
  return {
    section: 'team',
    theme: `rank-${profile.rank}`,
    paths: Object.fromEntries(languages.map((code) => [code, personPath(content[code], profile)])),
    title: `${profile.name} · ${profile[language]}`,
    description: story.summary[language],
    body: (root) => {
      const ctx = { copy, root, language, pp: copy.team.person };
      return `<article class="pp pp-${profile.slug}">
    ${hero(profile, story, ctx)}
    ${facts(story, ctx)}
    ${work(profile, story, ctx)}
    ${behind(story, ctx)}
    ${career(story, ctx)}
    ${open(story, ctx)}
    ${skills(story, ctx)}
    ${neighbours(profile, ctx)}
    </article>`;
    },
  };
});
