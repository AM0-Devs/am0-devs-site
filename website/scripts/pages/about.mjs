// Hakkımızda: açılış (kim: başlık, giriş; sağda ürün ikonlarından kurulu, imlece göre kayan sahne), ne yapıyoruz
// (uygulamalar rafı, Last Hope çizimli oyunlar paneli, AM0 Engine katmanları), nasıl çalışıyoruz (üç kısa ilke, her biri
// küçük bir görselle), ekip (portre yelpazesi, rütbe sırasıyla) ve iletişim bandı. Görünüm: styles/about.css.
// Yalnız doğrulanmış bilgi: kuruluş 2025, yedi kişi, yayındaki ürünler, tahmini çıkış 2027.
import { initials, profiles } from '../team.mjs';
import {
  apps, button, bySlug, casePath, content, engineStack, games, href, icon, isPublished, linkArrow, list, mark, policies, policyLanguage, productIcon,
} from '../ui.mjs';

export function about(copy, root, language) {
  const page = copy.about;
  const path = (key) => href(root, content[language][key].path);
  const engine = bySlug('am0-engine');
  const caseHref = href(root, casePath(language, engine));
  // Açılış sahnesi: ürün ikonları farklı derinliklerde (--d) ve boyutlarda; arkada soluk logo.
  const orbit = ['tiltmatch', 'okulnet', 'last-hope', 'sprout', 'blok-bulmaca', 'resvasyon', 'am0-engine'].map(bySlug);
  const privacy = policies.find((policy) => policy.key === 'privacy');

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
            <li class="theme-${project.slug}">${productIcon(project, root, 96)}<b>${project.name}</b><small${isPublished(project) ? ' class="is-live"' : ''}>${isPublished(project) ? 'Google Play' : project.eta}</small></li>`)}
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

    <section class="container ab-tech" aria-labelledby="ab-tech">
      <h2 id="ab-tech" class="ab-title">${page.techTitle}</h2>
      <dl>${list(page.tech, ([title, text]) => `
        <div>
          <dt>${title}</dt>
          <dd>${text}</dd>
        </div>`)}
      </dl>
    </section>

    <section class="ab-how" aria-labelledby="ab-how">
      <div class="container">
        <h2 id="ab-how" class="ab-title">${page.howTitle}</h2>
        <ol class="ab-rules">
          <li class="reveal">
            <div class="ab-visual ab-pr" aria-hidden="true">
              <p class="ab-pr-head">${icon('arrow')}<span>pull request</span></p>
              <ul>${list(page.checks, (label) => `<li>${icon('check')}${label}</li>`)}</ul>
              <p class="ab-pr-out">${page.release}</p>
            </div>
            <h3>${page.how[0].title}</h3>
            <p>${page.how[0].text}</p>
          </li>
          <li class="reveal" style="--delay:80ms">
            <div class="ab-visual ab-doc" aria-hidden="true">
              <div class="ab-doc-page"><b>${privacy[policyLanguage(language)].title}</b><i></i><i></i><i></i><i></i></div>
              <p class="ab-doc-roles">${list(page.roles, (role, index) => `<span class="is-${index ? 'reader' : 'writer'}"><i></i>${role}</span>`)}</p>
            </div>
            <h3>${page.how[1].title}</h3>
            <p>${page.how[1].text}</p>
          </li>
          <li class="reveal" style="--delay:160ms">
            <div class="ab-visual ab-lang" aria-hidden="true">
              <p class="ab-lang-chips"><span>Türkçe</span><span>English</span><span>Deutsch</span></p>
              <p class="ab-lang-count"><b>11</b><span>${page.languagesLabel}<small>TiltMatch</small></span></p>
            </div>
            <h3>${page.how[2].title}</h3>
            <p>${page.how[2].text}</p>
          </li>
        </ol>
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
