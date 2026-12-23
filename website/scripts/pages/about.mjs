// Hakkımızda: açılış (kim: başlık, giriş; sağda ürün ikonlarından kurulu, imlece göre kayan sahne), ne yapıyoruz
// (uygulamalar rafı, Last Hope çizimli oyunlar paneli, AM0 Engine katmanları), kullandığımız diller, ekip (portre yelpazesi, rütbe sırasıyla) ve iletişim bandı. Görünüm: styles/about.css.
// Yalnız doğrulanmış bilgi: kuruluş 2025, yedi kişi, yayındaki ürünler; tahmini yıl yalnız kaydında yazan üründe.
import { initials, profiles } from '../team.mjs';
import {
  apps, button, bySlug, casePath, content, engineStack, etaText, games, href, icon, isPublished, linkArrow, list, mark, productIcon, tiltMini,
} from '../ui.mjs';
import { phoneSet } from '../product-visuals.mjs';

// Yapay zekâ panelinin görseli: değişiklik satırları (oran, tür) ve altında onu inceleyen ekip.
const diff = [[62, ''], [84, 'add'], [48, 'add'], [71, 'del'], [90, 'add'], [36, '']];

export function about(copy, root, language) {
  const page = copy.about;
  const path = (key) => href(root, content[language][key].path);
  const engine = bySlug('am0-engine');
  const caseHref = href(root, casePath(language, engine));
  // Açılış sahnesi: ürün ikonları farklı derinliklerde (--d) ve boyutlarda; arkada soluk logo.
  const orbit = ['tiltmatch', 'okulnet', 'last-hope', 'sprout', 'blok-bulmaca', 'resvasyon', 'am0-engine', 'katabasis', 'bug-survivor', 'solma', 'optik-net'].map(bySlug);

  return `<header class="container ab-hero">
      <div class="ab-hero-copy">
        <h1>${page.title}</h1>
        <p class="ab-intro">${page.intro}</p>
        <div class="actions">
          ${button({ href: path('projects'), label: page.apps.link, arrow: true })}
          ${button({ href: path('team'), label: page.teamLink, variant: 'secondary' })}
        </div>
      </div>
      <div class="ab-orbit" data-depth aria-hidden="true">
        ${mark('ab-orbit-mark')}
        ${list(orbit, (project, index) => `<span class="ab-tile ab-tile-${index + 1}">${productIcon(project, root, 128)}</span>`)}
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
      <ul class="ab-grid">${list(page.languages, ([logo, name, text]) => `
        <li class="lang-${logo} reveal">
          <div class="ab-symbol"><img src="${root}brand/languages/${logo}.svg" alt="" loading="lazy" width="88" height="88"></div>
          <h3>${name}</h3>
          <p>${text}</p>
        </li>`)}
      </ul>
    </section>

    <section class="container ab-tech" aria-labelledby="ab-tech">
      <h2 id="ab-tech" class="ab-title">${page.techTitle}</h2>
      <div class="ab-tech-grid">${list(page.tech, ([title, text]) => `
        <article class="ab-card ab-ai reveal">
          <div class="ab-card-copy">
            <h3>${title}</h3>
            <p>${text}</p>
          </div>
          <div class="ab-diff" aria-hidden="true">
            <div class="ab-diff-lines">${list(diff, ([width, kind], index) => `<i class="${kind}" style="--w:${width}%;--k:${index}"></i>`)}</div>
            <div class="ab-diff-review">${list(profiles.filter((profile) => profile.photo).slice(0, 4), (profile) => `<img src="${root}brand/team/${profile.photo}" width="224" height="224" alt="" loading="lazy">`)}<b>${icon('check')}</b></div>
          </div>
        </article>`)}
        <article class="ab-card ab-try ab-try-tilt theme-tiltmatch is-dark reveal" style="--delay:80ms">
          <div class="ab-try-visual" aria-hidden="true">${tiltMini(copy)}</div>
          <h3><a href="${href(root, casePath(language, bySlug('tiltmatch')))}">TiltMatch</a></h3>
          <p>${page.examples.tiltmatch}</p>
        </article>
        <article class="ab-card ab-try ab-try-school theme-okulnet reveal" style="--delay:140ms">
          <div class="ab-try-visual" aria-hidden="true" inert>${phoneSet('okulnet', language, ['attendance'])}</div>
          <h3><a href="${href(root, casePath(language, bySlug('okulnet')))}">OkulNet</a></h3>
          <p>${page.examples.okulnet}</p>
        </article>
      </div>
    </section>

    <section class="container ab-team reveal" aria-labelledby="ab-team">
      <ul class="ab-fan" aria-hidden="true">${list(profiles, (profile, index) => {
        // Yelpaze ortadan iki yana açılır; ortadakiler önde.
        const offset = index - (profiles.length - 1) / 2;
        return `
        <li style="--i:${offset};--y:${Math.abs(offset)};--z:${Math.round(10 - Math.abs(offset) * 2)}">${profile.photo ? `<img src="${root}brand/team/${profile.photo}" width="224" height="224" alt=""${profile.focus ? ` style="object-position:${profile.focus}"` : ''} loading="lazy">` : `<span>${initials(profile)}</span>`}</li>`;
      })}
      </ul>
      <div class="ab-team-copy">
        <h2 id="ab-team">${page.teamTitle}</h2>
        <p>${page.teamText}</p>
        <p class="ab-names">${new Intl.ListFormat(language, { type: 'conjunction' }).format(profiles.map((profile) => profile.name))}</p>
        ${linkArrow(path('team'), page.teamLink)}
      </div>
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
