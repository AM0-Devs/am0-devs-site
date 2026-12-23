// Ana sayfa: açılış (ürün sahnesi), dört öne çıkan ürün (her biri kendi düzeninde), tüm projelere geçiş, ekip ve iletişim kapanışı.
// Görünüm: styles/home.css.
import { initials, profiles } from '../team.mjs';
import {
  apps, button, bySlug, casePath, email, engineStack, games, href, icon, isPublished, linkArrow, list, mark, phones, playUrl,
  noticeLine, productIcon, statusTag, tiltDemo, tiltMini,
} from '../ui.mjs';

// Ürün metni ve eylemleri ayrı iki parça: dar ekranda görsel aralarına girer (başlık, görsel, eylem sırası).
const featureCopy = (project, copy, root, language, { withIcon = true } = {}) => `
        <div class="feature-copy">
          ${withIcon ? productIcon(project, root) : ''}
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
  const [okulnet, tiltmatch, engine, lastHope] = ['okulnet', 'tiltmatch', 'am0-engine', 'last-hope'].map(bySlug);
  // .feature-side metin ve eylemleri geniş ekranda tek sütunda toplar; dar ekranda display: contents olur ve görsel araya girer.
  const side = (project, options) =>
    `<div class="feature-side">${featureCopy(project, copy, root, language, options)}${featureActions(project, copy, root, language)}
        </div>`;
  const feature = (project, media, options) =>
    `${side(project, options)}
        <div class="feature-media">${media}</div>`;

  return `<section class="hero container" aria-labelledby="hero-title">
      <div class="hero-copy">
        <h1 id="hero-title">${list(page.titleLines, (line) => `<span>${line}</span> `).trim()}</h1>
        <p class="lead">${page.description}</p>
        <div class="actions">
          ${button({ href: href(root, copy.projects.path), label: page.action, arrow: true })}
          ${button({ href: href(root, copy.games.path), label: copy.games.label, variant: 'secondary' })}
        </div>
      </div>
      <div class="hero-scene" data-depth aria-hidden="true" inert>
        <div class="hero-stage">${mark('hero-mark', true)}</div>
        <img class="hs-layer hs-hope" src="${root}brand/art/last-hope.svg" width="1600" height="1000" alt="">
        <div class="hs-layer hs-okulnet">${phones('okulnet', language, '', 1)}</div>
        <div class="hs-layer hs-tilt">${tiltMini(copy)}</div>
      </div>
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

      <section class="feature f-hope panel theme-last-hope is-dark reveal" aria-labelledby="last-hope">
        <figure class="feature-media"><img src="${root}brand/art/last-hope.svg" width="1600" height="1000" alt="" loading="lazy"><figcaption>${copy.games.concept}</figcaption></figure>
        ${side(lastHope, { withIcon: false })}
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
        <ul class="avatars" aria-hidden="true">${list(profiles, (profile) => `<li>${profile.photo ? `<img src="${root}brand/team/${profile.photo}" width="96" height="96" alt="" loading="lazy">` : `<span>${initials(profile)}</span>`}</li>`)}</ul>
        <div>
          <h2>${copy.team.title}</h2>
          <p>${copy.about.description}</p>
          ${linkArrow(href(root, copy.team.path), page.teamLink)}
        </div>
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
