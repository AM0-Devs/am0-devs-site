// Ekip sayfası: kısa giriş, kurucu üstte geniş portre kartında, diğer dört kişi altında eşit portre kartlarında,
// en altta iletişim bandı. Kartta yalnız fotoğraf, ad, unvan ve GitHub; kartın tamamı GitHub profiline gider
// (görünür bağlantı "@kullanıcı", ::after ile kartı kaplar). Veri: scripts/team.mjs. Görünüm: styles/team.css.
import { profiles } from '../team.mjs';
import { button, href, list, logo, mark } from '../ui.mjs';

export function team(copy, root, language) {
  const page = copy.team;
  const [lead, ...members] = profiles;
  // Tüm fotoğraflar aynı çerçevede: 4:5 kırpma, yuvarlak köşe, iç kenar çizgisi ve alttan hafif gölge.
  const photo = (profile, eager) => `<div class="crew-photo"><img src="${root}brand/team/${profile.photo}" width="224" height="224" alt=""${profile.focus ? ` style="object-position:${profile.focus}"` : ''}${eager ? '' : ' loading="lazy"'}></div>`;
  const github = (profile) => `<a class="crew-github" href="https://github.com/${profile.handle}" rel="noopener">${logo('github')}<span>@${profile.handle}</span><span class="sr-only"> · ${profile.name} · ${page.github}</span></a>`;
  return `<header class="container crew-head">
      <h1>${page.heading}</h1>
      <p class="crew-intro">${page.intro}</p>
    </header>
    <div class="container crew">
      <article class="crew-lead reveal" aria-labelledby="crew-${lead.handle}">
        ${mark('crew-mark')}
        ${photo(lead, true)}
        <div class="crew-lead-copy">
          <h2 id="crew-${lead.handle}">${lead.name}</h2>
          <p class="crew-role">${lead[language]}</p>
          ${github(lead)}
        </div>
      </article>
      <ul class="crew-grid">${list(members, (profile, index) => `
        <li class="crew-card reveal" style="--delay:${index * 70}ms">
          <article aria-labelledby="crew-${profile.handle}">
            ${photo(profile)}
            <div class="crew-card-copy">
              <h2 id="crew-${profile.handle}">${profile.name}</h2>
              <p class="crew-role">${profile[language]}</p>
              ${github(profile)}
            </div>
          </article>
        </li>`)}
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
