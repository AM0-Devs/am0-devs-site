// Uygulamalar ve Oyunlar listeleri. Görünüm: styles/lists.css. Kalıp: website/DESIGN.md.
// Sayfa başı: başlık, somut giriş ve ürünlerin kısa dizini (atlama bağlantıları). Ardından gruplar: her grupta iki ürün
// asimetrik bir satırda (7/5 ya da 5/7). Her ürün: kendi renginde canlı görsel sahnesi, ad, tek cümle, durum, eylemler.
// AM0 Engine oyunlardan ayrı, yatay tek satırda durur (oyun değil, motor).
import { phoneSet } from '../product-visuals.mjs';
import {
  bySlug, button, casePath, engineStack, href, isPublished, list, mark, playUrl, productIcon, tiltDemo,
} from '../ui.mjs';

// Kısa durum: "Yayında · Google Play" ya da "Geliştiriliyor · 2027".
const status = (project, copy) => isPublished(project)
  ? `<p class="tag is-live">${copy.projects.published} · Google Play</p>`
  : `<p class="tag">${copy.projects.development} · ${project.eta}</p>`;

// Ürün sahnesi: canlı görsel. Telefonlar sahnenin altından yükselir (alt kısımları kesilir).
function stage(project, copy, root, language) {
  switch (project.slug) {
    case 'tiltmatch': return tiltDemo(copy);
    case 'okulnet': return phoneSet('okulnet', language, ['home'], 'phones-peek');
    case 'resvasyon': return phoneSet('resvasyon', language, ['list'], 'phones-peek');
    case 'sprout': return phoneSet('sprout', language, ['garden', 'stats'], 'phones-peek');
    case 'am0-engine': return engineStack(copy);
    case 'last-hope': return `<img class="ls-art" src="${root}brand/art/last-hope.svg" width="1600" height="1000" alt="" loading="lazy"><span class="ls-note">${copy.games.concept}</span>`;
    default: return `<img class="ls-art" src="${root}brand/art/${project.slug}.svg" width="600" height="760" alt="" loading="lazy">`;
  }
}

function actions(project, copy, root, language) {
  const page = copy.projects;
  const detail = button({ href: href(root, casePath(language, project)), label: page.caseStudy, variant: 'secondary', ariaLabel: `${project.name} · ${page.caseStudy}`, arrow: true });
  const play = isPublished(project) ? button({ href: playUrl(project, language), label: page.play, ariaLabel: `${project.name} · ${page.play}`, attrs: ' rel="noopener"' }) : '';
  return `<div class="actions">${play}${detail}</div>`;
}

function item(project, copy, root, language) {
  const dark = ['tiltmatch', 'last-hope'].includes(project.slug) ? ' is-dark' : '';
  return `
        <article class="ls-item ls-${project.slug} theme-${project.slug} reveal" id="${project.slug}" aria-labelledby="ls-${project.slug}">
          <div class="ls-stage${dark}">${stage(project, copy, root, language)}</div>
          <div class="ls-body">
            <div class="ls-name">${productIcon(project, root, 56)}<h3 id="ls-${project.slug}">${project.name}</h3></div>
            <p class="ls-text">${project[language]}</p>
            ${status(project, copy)}
            ${actions(project, copy, root, language)}
          </div>
        </article>`;
}

// Bir grup: başlık ve iki ürünlük satır. flip: geniş ürün sağda.
const group = (id, title, items, ctx, flip = false) => `
    <section class="container ls-group" aria-labelledby="${id}">
      <h2 id="${id}" class="ls-group-title">${title}</h2>
      <div class="ls-row${flip ? ' is-flip' : ''}">${list(items, (project) => item(project, ...ctx))}
      </div>
    </section>`;

// Sayfa başı (build-site.mjs pageHead yerine): başlık, giriş ve ürün dizini.
function head(page, items, copy, root, label) {
  return `<header class="container ls-head">
      <h1>${page.title}</h1>
      <p class="ls-intro">${page.description}</p>
      <nav class="ls-index" aria-label="${label}">${list(items, (project) => `
        <a href="#${project.slug}" class="theme-${project.slug}">${productIcon(project, root, 40)}<span><b>${project.name}</b><small>${isPublished(project) ? 'Google Play' : project.eta}</small></span></a>`)}
      </nav>
    </header>`;
}

export function projectsList(copy, root, language) {
  const ctx = [copy, root, language];
  const live = ['tiltmatch', 'okulnet'].map(bySlug);
  const soon = ['resvasyon', 'sprout'].map(bySlug);
  return head(copy.projects, [...live, ...soon], copy, root, copy.projects.list.index) +
    group('published', copy.projects.list.live, live, ctx) +
    group('development', copy.projects.development, soon, ctx, true);
}

export function gamesList(copy, root, language) {
  const ctx = [copy, root, language];
  const games = ['last-hope', 'blok-bulmaca'].map(bySlug);
  const engine = bySlug('am0-engine');
  return head(copy.games, [...games, engine], copy, root, copy.projects.list.index) +
    group('games-list', copy.games.list.games, games, ctx) + `
    <section class="container ls-group ls-engine-group" aria-labelledby="engine-list">
      <h2 id="engine-list" class="ls-group-title">${copy.games.list.engine}</h2>${item(engine, ...ctx)}
    </section>`;
}

// 404: tek dosya (her yoldan açılır, tam adres kullanır). Türkçe ana metin; altında İngilizce ve Almanca kısa yol.
export function notFound(content, root) {
  const tr = content.tr;
  const routes = (copy, lang) => [[copy.home.path, copy.notFound[2]], [copy.projects.path, copy.projects.label], [copy.games.path, copy.games.label]]
    .map(([path, label]) => `<a href="${href(root, path)}" hreflang="${lang}">${label}</a>`).join('');
  return `<section class="container nf" aria-labelledby="nf-title">
      ${mark('nf-mark', true)}
      <div class="nf-copy">
      <p class="nf-code" aria-hidden="true">404</p>
      <h1 id="nf-title">${tr.notFound[0]}</h1>
      <p class="nf-text">${tr.notFound[1]}</p>
      <div class="actions">
        ${button({ href: href(root, tr.home.path), label: tr.notFound[2], arrow: true })}
        ${button({ href: href(root, tr.projects.path), label: tr.projects.label, variant: 'secondary' })}
        ${button({ href: href(root, tr.games.path), label: tr.games.label, variant: 'secondary' })}
      </div>
      <div class="nf-other">${list(['en', 'de'], (lang) => `
        <p lang="${lang}"><span>${content[lang].notFound[0]}</span>${routes(content[lang], lang)}</p>`)}
      </div>
      </div>
    </section>`;
}
