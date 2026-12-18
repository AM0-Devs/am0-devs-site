// Ekip sayfası: kısa giriş, rütbe sırasıyla yedi kart, ekip içi kurallar, en altta iletişim bandı. Düzen rütbeyi yansıtır:
// lider üstte geniş kart, altında yardımcı lider (daha küçük geniş kart), altında iki kıdemli geliştirici, en altta üçlü sıra.
// Her kartta fotoğraf (yoksa baş harfler), ad, unvan, varsa kısa açıklama ve e-posta, varsa GitHub ve LinkedIn düğmeleri
// (yeni sekme). Kartın arkasında rütbe renginde AM0 logosu (.theme-rank-N, styles/tokens.css).
// Veri: scripts/team.mjs. Görünüm: styles/team.css.
import { initials, profiles } from '../team.mjs';
import { button, href, list, logo, mark } from '../ui.mjs';

// Tüm fotoğraflar aynı çerçevede: 4:5 kırpma, yuvarlak köşe, iç kenar çizgisi ve alttan hafif gölge.
const crewPhoto = (root, profile, eager) => profile.photo
  ? `<div class="crew-photo"><img src="${root}brand/team/${profile.photo}" width="224" height="224" alt=""${profile.focus ? ` style="object-position:${profile.focus}"` : ''}${eager ? '' : ' loading="lazy"'}></div>`
  : `<div class="crew-photo is-empty" aria-hidden="true"><span>${initials(profile)}</span></div>`;

// GitHub ve LinkedIn düğmeleri; adresi olmayan çıkmaz. Yazı dar kartta gizlenir, erişilebilir ad aria-label'da.
function socialLinks(page, profile) {
  const link = (kind, url, text) => (url ? `<a class="social" href="${url}" target="_blank" rel="noopener" aria-label="${profile.name} · ${page[kind]} (${page.newTab})">${logo(kind)}<span>${text}</span></a>` : '');
  return link('github', profile.handle && `https://github.com/${profile.handle}`, 'GitHub') + link('linkedin', profile.linkedin, 'LinkedIn');
}

export function team(copy, root, language) {
  const page = copy.team;
  const card = (profile, index) => {
    const links = socialLinks(page, profile);
    return `
        <li class="crew-item tier-${profile.rank} reveal" style="--delay:${Math.max(0, index - 1) * 60}ms">
          <article class="crew-card theme-rank-${profile.rank}" aria-labelledby="crew-${profile.slug}">
            ${mark('crew-mark')}
            ${crewPhoto(root, profile, index < 2)}
            <div class="crew-copy">
              <h2 id="crew-${profile.slug}">${profile.name}</h2>
              <p class="crew-role">${profile[language]}</p>${profile.note ? `
              <p class="crew-note">${profile.note[language]}</p>` : ''}${profile.email ? `
              <a class="crew-mail" href="mailto:${profile.email}">${profile.email.replace('@', '<wbr>@')}</a>` : ''}${links ? `
              <div class="crew-actions">${links}</div>` : ''}
            </div>
          </article>
        </li>`;
  };
  return `<header class="container crew-head">
      <h1>${page.heading}</h1>
      <p class="crew-intro">${page.intro}</p>
    </header>
    <div class="container">
      <ul class="crew">${list(profiles, card)}
      </ul>
    </div>
    <section class="container crew-rules reveal" aria-labelledby="crew-rules">
      <h2 id="crew-rules">${page.rulesTitle}</h2>
      <ol role="list">${list(page.rules, (rule, index) => `
        <li><span class="crew-rule-no" aria-hidden="true">${index + 1}</span><p>${rule}</p></li>`)}
      </ol>
    </section>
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
