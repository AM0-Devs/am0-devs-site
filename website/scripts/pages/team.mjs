// Ekip sayfası: kısa giriş, rütbe sırasıyla yedi kişi, ortak projeler, ekip içi kurallar, en altta iletişim bandı.
// Lider üstte geniş kart, öteki altı kişi üç sütunda eş kart. Kartta fotoğraf (yoksa baş harfler), ad, unvan, varsa kısa
// açıklama ve e-posta, varsa GitHub ve LinkedIn düğmeleri (yeni sekme). Kişiye proje yazılmaz; projeler ortak bölümde.
// Veri: scripts/team.mjs. Görünüm: styles/team.css.
import { initials, profiles } from '../team.mjs';
import { button, casePath, href, list, logo, productIcon, projects } from '../ui.mjs';

const portrait = (root, profile, eager) => profile.photo
  ? `<img src="${root}brand/team/${profile.photo}" width="460" height="460" alt=""${profile.focus ? ` style="object-position:${profile.focus}"` : ''}${eager ? '' : ' loading="lazy"'}>`
  : `<span aria-hidden="true">${initials(profile)}</span>`;

// Yan yana yüzler (ana sayfa ve Hakkımızda): fotoğraf, ad, unvan.
export const faces = (root, language) => `<ul class="faces">${list(profiles, (profile) => `
        <li><div class="face">${portrait(root, profile)}</div><b>${profile.name}</b><small>${profile[language]}</small></li>`)}
      </ul>`;

// GitHub ve LinkedIn düğmeleri; adresi olmayan çıkmaz. Yalnız simge görünür, erişilebilir ad aria-label'da.
function socialLinks(page, profile) {
  const link = (kind, url) => (url ? `<a class="social" href="${url}" target="_blank" rel="noopener" aria-label="${profile.name} · ${page[kind]} (${page.newTab})">${logo(kind)}</a>` : '');
  return link('github', profile.handle && `https://github.com/${profile.handle}`) + link('linkedin', profile.linkedin);
}

export function team(copy, root, language) {
  const page = copy.team;
  const card = (profile, index) => {
    const links = socialLinks(page, profile);
    return `
        <li class="crew-item tier-${profile.rank} reveal" style="--delay:${(Math.max(0, index - 1) % 3) * 70}ms">
          <article class="crew-card" aria-labelledby="crew-${profile.slug}">
            <div class="face">${portrait(root, profile, index < 4)}</div>
            <div class="crew-copy">
              <div class="crew-top">
                <div>
                  <h2 id="crew-${profile.slug}">${profile.name}</h2>
                  <p class="crew-role">${profile[language]}</p>
                </div>${links ? `
                <div class="crew-links">${links}</div>` : ''}
              </div>${profile.note ? `
              <p class="crew-note">${profile.note[language]}</p>` : ''}${profile.email ? `
              <a class="crew-mail" href="mailto:${profile.email}">${profile.email.replace('@', '<wbr>@')}</a>` : ''}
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
    <section class="container crew-work reveal" aria-labelledby="crew-work">
      <div>
        <h2 id="crew-work">${page.projectsTitle}</h2>
        <p>${page.projectsText}</p>
      </div>
      <ul>${list(projects.filter(({ slug }) => slug), (project) => `
        <li><a href="${href(root, casePath(language, project))}">${productIcon(project, root, 48)}${project.name}</a></li>`)}
      </ul>
    </section>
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
