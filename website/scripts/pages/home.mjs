// Ana sayfa: açılış (başlık ve dört dik karelik ürün vitrini), üç öne çıkan ürün, tüm projelere geçiş, ekip ve iletişim kapanışı.
// Görünüm: styles/home.css.
import { faces } from './team.mjs';
import { phoneSet } from '../product-visuals.mjs';
import {
  apps, button, bySlug, casePath, email, engineStack, games, href, icon, isPublished, linkArrow, list, phones, playUrl,
  noticeLine, productIcon, statusTag, tiltDemo,
} from '../ui.mjs';

// Ürün metni ve eylemleri ayrı iki parça: dar ekranda görsel aralarına girer (başlık, görsel, eylem sırası).
const featureCopy = (project, copy, root, language) => `
        <div class="feature-copy">
          ${productIcon(project, root)}
          <h2 id="${project.slug}">${project.name}</h2>
          <p class="feature-text">${project[language]}</p>
          ${statusTag(project, copy)}${noticeLine(project, language)}
        </div>`;
// Yayındaysa Google Play ana eylem, ürün detayı metin bağlantısı; değilse tek eylem: ürün detayı.
const featureActions = (project, copy, root, language) => {
  const page = copy.projects;
  const detail = href(root, casePath(language, project));
  const label = `${project.name} · ${page.caseStudy}`;
  return `
        <div class="feature-actions actions">${isPublished(project)
    ? `${button({ href: playUrl(project, language), label: page.play, ariaLabel: `${project.name} · ${page.play}`, attrs: ' rel="noopener"' })}${linkArrow(detail, page.caseStudy, label)}`
    : button({ href: detail, label: page.caseStudy, ariaLabel: label, arrow: true })}</div>`;
};

export function home(copy, root, language) {
  const page = copy.home;
  const [okulnet, tiltmatch, engine] = ['okulnet', 'tiltmatch', 'am0-engine'].map(bySlug);
  // .feature-side metin ve eylemleri geniş ekranda tek sütunda toplar; dar ekranda display: contents olur ve görsel araya girer.
  const side = (project) =>
    `<div class="feature-side">${featureCopy(project, copy, root, language)}${featureActions(project, copy, root, language)}
        </div>`;
  const feature = (project, media) =>
    `${side(project)}
        <div class="feature-media">${media}</div>`;

  // Vitrin: solda uygulamalar, sağda oyunlar (başlıkla aynı sıra). Görseller dik ve aynı hizada; aşağıda ayrı bölümü olan ürün burada yinelenmez.
  const art = (file) => `<img src="${root}${file}" alt="">`;
  const shelf = [
    ['resvasyon', phoneSet('resvasyon', language, ['list'])],
    ['sprout', phoneSet('sprout', language, ['garden'])],
    ['last-hope', art('brand/art/last-hope.svg')],
    ['katabasis', art('brand/products/katabasis/sahne.webp')],
  ].map(([slug, visual]) => [bySlug(slug), visual]);

  return `<section class="hero container" aria-labelledby="hero-title">
      <div class="hero-copy">
        <h1 id="hero-title">${list(page.titleLines, (line) => `<span>${line}</span> `).trim()}</h1>
        <div class="hero-side">
          <p class="lead">${page.description}</p>
          <div class="actions">
            ${button({ href: href(root, copy.projects.path), label: page.action, arrow: true })}
            ${button({ href: href(root, copy.games.path), label: copy.games.label, variant: 'secondary' })}
          </div>
        </div>
      </div>
      <ul class="shelf">${list(shelf, ([project, visual], index) => `
        <li class="shelf-item shelf-${project.slug} theme-${project.slug}" style="--i:${index}">
          <div class="shelf-stage" aria-hidden="true" inert>${visual}</div>
          <a href="${href(root, casePath(language, project))}">${productIcon(project, root, 48, true)}<span><b>${project.name}</b><small>${copy.projects.case.statusDevelopment}</small></span>${icon('arrow')}</a>
        </li>`)}
      </ul>
    </section>

    <div class="container features">
      <section class="feature f-okulnet panel theme-okulnet reveal" aria-labelledby="okulnet">${feature(okulnet, phones('okulnet', language, 'phones-fan', 3))}
      </section>
    </div>

    <section class="f-tilt band reveal" aria-labelledby="tiltmatch">
      <div class="container feature band-inner theme-tiltmatch is-dark">${feature(tiltmatch, tiltDemo(copy))}
      </div>
    </section>

    <div class="container features">
      <section class="feature f-engine theme-am0-engine reveal" aria-labelledby="am0-engine">${feature(engine, engineStack(copy))}
      </section>
    </div>

    <section class="container more" aria-labelledby="more-title">
      <h2 id="more-title">${page.more}</h2>
      <div class="more-grid">${list([['projects', apps], ['games', games]], ([key, items]) => `
        <section class="card more-card more-${key} reveal" aria-labelledby="more-${key}">
          <h3 id="more-${key}"><a href="${href(root, copy[key].path)}">${copy[key].label}${icon('arrow')}</a></h3>
          <ul>${list(items, (project) => `
            <li><a class="theme-${project.slug}" href="${href(root, casePath(language, project))}">${productIcon(project, root, 48)}<span><b>${project.name}</b> <small${isPublished(project) ? ' class="is-live"' : ''}>${isPublished(project) ? 'Google Play' : copy.projects.case.statusDevelopment}</small></span></a></li>`)}
          </ul>
        </section>`)}
      </div>
    </section>

    <section class="container closing reveal" aria-label="${copy.team.title} · ${copy.contact.title}">
      <div class="closing-team">
        <div class="closing-head">
          <h2>${copy.team.title}</h2>
          ${linkArrow(href(root, copy.team.path), page.teamLink)}
        </div>
        ${faces(root, language)}
      </div>
      <div class="closing-contact">
        <div>
          <h2>${copy.contact.title}</h2>
          <p>${page.contactText}</p>
        </div>
        <div class="actions">
          ${button({ href: `mailto:${email}`, label: `${icon('mail')}<span>${email}</span>`, variant: 'primary' })}
          ${linkArrow(href(root, copy.contact.path), copy.contact.label)}
        </div>
      </div>
    </section>`;
}
