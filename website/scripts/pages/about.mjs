// Hakkımızda: açılış (kim: başlık, giriş; sağda AM0 işaretinin çevresinde ürün simgeleri), ne yapıyoruz (uygulamalar rafı,
// Last Hope çizimli oyunlar paneli, AM0 Engine katmanları), kullandığımız diller ve araçlar, ekip ve iletişim bandı.
// Görünüm: styles/about.css. Yalnız doğrulanmış bilgi: kuruluş 2025, yedi kişi, yayındaki ürünler; tahmini yıl yalnız kaydında yazan üründe.
import { faces } from './team.mjs';
import {
  apps, button, bySlug, casePath, content, engineStack, etaText, games, href, isPublished, linkArrow, list, mark, productIcon,
} from '../ui.mjs';

// Her dilin kullanıldığı ürünler (projects.mjs ve products/*: tech). Boş liste: yalnız bu site.
const usedIn = {
  dart: ['tiltmatch', 'okulnet', 'resvasyon', 'sprout'],
  kotlin: ['optik-net', 'solma'],
  godot: ['blok-bulmaca', 'bug-survivor'],
  cplusplus: ['last-hope', 'am0-engine'],
  javascript: ['katabasis'],
  html5: [],
};

export function about(copy, root, language) {
  const page = copy.about;
  const path = (key) => href(root, content[language][key].path);
  const engine = bySlug('am0-engine');
  const caseHref = href(root, casePath(language, engine));
  // Açılış sahnesi: ortada tek AM0 işareti, çevresinde eşit aralıklı ürün simgeleri (--a: açı).
  const orbit = ['tiltmatch', 'last-hope', 'okulnet', 'katabasis', 'sprout', 'bug-survivor', 'resvasyon', 'blok-bulmaca', 'optik-net', 'solma'].map(bySlug);

  return `<header class="container ab-hero">
      <div class="ab-hero-copy">
        <h1>${page.title}</h1>
        <p class="ab-intro">${page.intro}</p>
        <div class="actions">
          ${button({ href: path('projects'), label: page.apps.link, arrow: true })}
          ${button({ href: path('team'), label: page.teamLink, variant: 'secondary' })}
        </div>
      </div>
      <div class="ab-orbit" aria-hidden="true">
        ${mark('ab-orbit-mark', true)}
        ${list(orbit, (project, index) => `<span class="ab-tile" style="--a:${(index * 360) / orbit.length}deg;--i:${index}">${productIcon(project, root, 128, true)}</span>`)}
      </div>
    </header>

    <section class="container ab-what" aria-labelledby="ab-what">
      <h2 id="ab-what" class="ab-title">${page.whatTitle}</h2>
      <div class="ab-bento">
        <article class="ab-card ab-apps reveal" aria-labelledby="ab-apps">
          <div class="ab-card-copy">
            <p class="ab-kicker">${copy.projects.label}</p>
            <h3 id="ab-apps">${page.apps.title}</h3>
            <p>${page.apps.text}</p>
            ${linkArrow(path('projects'), page.apps.link)}
          </div>
          <ul class="ab-shelf">${list(apps, (project) => `
            <li class="theme-${project.slug}">${productIcon(project, root, 96)}<b>${project.name}</b> <small${isPublished(project) ? ' class="is-live"' : ''}>${isPublished(project) ? 'Google Play' : etaText(project, copy)}</small></li>`)}
          </ul>
        </article>
        <article class="ab-card ab-games theme-last-hope is-dark reveal" style="--delay:80ms" aria-labelledby="ab-games">
          <img class="ab-games-art" src="${root}brand/art/last-hope.svg" width="1600" height="1000" alt="" loading="lazy">
          <div class="ab-card-copy">
            <div class="ab-icons">${list(games.filter((project) => project.slug !== 'am0-engine'), (project) => productIcon(project, root, 64))}</div>
            <p class="ab-kicker">${copy.games.label}</p>
            <h3 id="ab-games">${page.games.title}</h3>
            <p>${page.games.text}</p>
            ${linkArrow(path('games'), page.games.link)}
          </div>
        </article>
        <article class="ab-card ab-engine theme-am0-engine reveal" aria-labelledby="ab-engine">
          <div class="ab-card-copy">
            <p class="ab-kicker">AM0 Engine</p>
            <h3 id="ab-engine">${page.engine.title}</h3>
            <p>${page.engine.text}</p>
            ${linkArrow(caseHref, page.engine.link)}
          </div>
          <div class="ab-engine-visual">${engineStack(copy)}</div>
        </article>
      </div>
    </section>

    <section class="container ab-languages" aria-labelledby="ab-languages">
      <h2 id="ab-languages" class="ab-title">${page.codeTitle}</h2>
      <ul class="ab-grid">${list(page.languages, ([key, name, tool, text], index) => `
        <li class="reveal" style="--delay:${(index % 3) * 70}ms">
          <div class="ab-lang-top"><img src="${root}brand/languages/${key}.svg" alt="" loading="lazy" width="56" height="56"><span>${tool}</span></div>
          <h3>${name}</h3>
          <p>${text}</p>
          <ul class="ab-used">${usedIn[key].length ? list(usedIn[key].map(bySlug), (project) => `
            <li><a href="${href(root, casePath(language, project))}">${productIcon(project, root, 32)}${project.name}</a></li>`) : `
            <li><span>${page.site}</span></li>`}
          </ul>
        </li>`)}
      </ul>
      <div class="ab-ai reveal">
        <h3>${page.ai[0]}</h3>
        <p>${page.ai[1]}</p>
      </div>
    </section>

    <section class="container ab-team reveal" aria-labelledby="ab-team">
      <div class="ab-team-copy">
        <div>
          <h2 id="ab-team">${page.teamTitle}</h2>
          <p>${page.teamText}</p>
        </div>
        ${linkArrow(path('team'), page.teamLink)}
      </div>
      ${faces(root, language)}
    </section>

    <section class="container crew-next reveal" aria-labelledby="ab-next">
      <div class="crew-next-box">
        <div>
          <h2 id="ab-next">${copy.team.nextTitle}</h2>
          <p>${copy.team.nextText}</p>
        </div>
        <div class="actions">${button({ href: path('contact'), label: copy.contact.label, arrow: true })}</div>
      </div>
    </section>`;
}
