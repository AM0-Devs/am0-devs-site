// Ekip sayfası: kısa giriş, rütbe sırasıyla altı kart, en altta iletişim bandı. Düzen rütbeyi yansıtır: lider üstte geniş
// kart, altında yardımcı lider (daha küçük geniş kart), altında iki kıdemli geliştirici, en altta iki geliştirici.
// Her kartta fotoğraf, ad, unvan, GitHub ve LinkedIn düğmeleri (yeni sekme) ve "Ayrıntı" (kişi sayfası; ::after ile
// kartın tamamını kaplar). Kartın arkasında rütbe renginde AM0 logosu (.theme-rank-N, styles/tokens.css).
// Veri: scripts/team.mjs. Görünüm: styles/team.css. Kişi sayfası: scripts/pages/person.mjs.
import { profiles } from '../team.mjs';
import { button, href, icon, list, logo, mark } from '../ui.mjs';

export const personPath = (copy, profile) => `${copy.team.path}/${profile.slug}`;

// Tüm fotoğraflar aynı çerçevede: 4:5 kırpma, yuvarlak köşe, iç kenar çizgisi ve alttan hafif gölge.
export const crewPhoto = (root, profile, eager = false, className = '') =>
  `<div class="crew-photo${className ? ` ${className}` : ''}"><img src="${root}brand/team/${profile.photo}" width="224" height="224" alt=""${profile.focus ? ` style="object-position:${profile.focus}"` : ''}${eager ? '' : ' loading="lazy"'}></div>`;

// GitHub ve LinkedIn düğmeleri. compact: yalnız ikon (erişilebilir ad aria-label'da).
export function socialLinks(copy, profile, compact = false) {
  const page = copy.team;
  const link = (kind, url, label, text) => `<a class="social social-${kind}" href="${url}" target="_blank" rel="noopener"${compact ? ` aria-label="${profile.name} · ${label} (${page.newTab})"` : ''}>${logo(kind)}${compact ? '' : `<span>${text}</span><span class="sr-only"> · ${label} (${page.newTab})</span>`}</a>`;
  return link('github', `https://github.com/${profile.handle}`, page.github, `@${profile.handle}`)
    + (profile.linkedin ? link('linkedin', profile.linkedin, page.linkedin, 'LinkedIn') : '');
}

export function team(copy, root, language) {
  const page = copy.team;
  const card = (profile, index) => `
        <li class="crew-item tier-${profile.rank} reveal" style="--delay:${Math.max(0, index - 1) * 60}ms">
          <article class="crew-card theme-rank-${profile.rank}" aria-labelledby="crew-${profile.slug}">
            ${mark('crew-mark')}
            ${crewPhoto(root, profile, index < 2)}
            <div class="crew-copy">
              <h2 id="crew-${profile.slug}">${profile.name}</h2>
              <p class="crew-role">${profile[language]}</p>
              <div class="crew-actions">
                ${socialLinks(copy, profile, true)}
                <a class="crew-more" href="${href(root, personPath(copy, profile))}">${page.more}<span class="sr-only">: ${profile.name}</span>${icon('arrow')}</a>
              </div>
            </div>
          </article>
        </li>`;
  return `<header class="container crew-head">
      <h1>${page.heading}</h1>
      <p class="crew-intro">${page.intro}</p>
    </header>
    <div class="container">
      <ul class="crew">${list(profiles, card)}
      </ul>
    </div>
    <section class="container crew-next reveal" aria-labelledby="crew-next">
      <div class="crew-next-box">
        <div>
          <h2 id="crew-next">${page.nextTitle}</h2>
          <p>${page.nextText}</p>
        </div>
        <div class="actions">
          ${button({ href: href(root, copy.contact.path), label: copy.contact.label, arrow: true })}
          ${button({ href: href(root, copy.about.path), label: copy.about.label, variant: 'secondary' })}
        </div>
      </div>
    </section>`;
}
