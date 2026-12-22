// Politikalar sayfası (belgeler listesi), genel politika sayfaları (belgeler/*) ve bütün politika sayfalarının ortak
// makale düzeni (docArticle: başlık, tarih, taslak notu, içindekiler, metin). Görünüm: styles/docs.css.
// Politika metinleri scripts/policies.mjs ve scripts/app-policies.mjs'te; burada yalnız çerçeve var, metin değişmez.
// Uygulama klasörlerindeki sayfalar (tiltmatch/*.html vb.) scripts/policy-pages.mjs ile aynı kabuğa alınır.
import { documents } from '../site-content.mjs';
import { bySlug, casePath, content, contributingUrl, fill, href, icon, isPublished, languageNames, list, mark, policies, policyHref, policyLanguage, policyLanguages, policyPath, productIcon, statusTag } from '../ui.mjs';

// Başlıktan bölüm kimliği (içindekiler bağlantıları için).
export const slugify = (text) => text.toLocaleLowerCase('tr').normalize('NFKD').replace(/[̀-ͯ]/g, '')
  .replace(/ı/g, 'i').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Makale. sections: [{ id, heading, html }]; bodyStart: içindekilerden önce metnin başına giden HTML (giriş paragrafı).
// html ve bodyStart politika metnidir; olduğu gibi yazılır.
export function docArticle({ language, kicker, title, lead = '', meta = '', notice = '', tabs = '', bodyStart = '', sections }) {
  const page = content[language].documents;
  const toc = sections.length >= 3 ? `
        <nav class="doc-toc" aria-labelledby="doc-toc-title">
          <p id="doc-toc-title">${page.onPage}</p>
          <ol>${list(sections, ({ id, heading }) => `
            <li><a href="#${id}">${heading}</a></li>`)}
          </ol>
        </nav>` : '';
  return `<article class="doc-page container">
      <header class="doc-head">
        <p class="doc-kicker">${kicker}</p>
        <h1>${title}</h1>${lead ? `
        <p class="doc-lead">${lead}</p>` : ''}${meta ? `
        <p class="doc-meta">${meta}</p>` : ''}${notice ? `
        <p class="doc-notice">${notice}</p>` : ''}${tabs}
      </header>
      <div class="doc-layout${toc ? '' : ' no-toc'}">${toc}
        <div class="doc-body">${bodyStart}${list(sections, ({ html }) => html)}
        </div>
      </div>
    </article>`;
}

export const draftTag = (language) => `<em class="draft-tag">${content[language].documents.draft}</em>`;
export const formatDate = (language, date) => new Intl.DateTimeFormat(language, { dateStyle: 'long' }).format(new Date(`${date}T12:00:00Z`));

// Dil kısaltması düğmeleri. Site dilindeki sürüm önce gelir.
function languagePills(links, language, root, label, many) {
  const display = new Intl.DisplayNames([language], { type: 'language' });
  const page = content[language].documents;
  const order = (lang) => lang === language ? 0 : lang === policyLanguage(language) ? 1 : 2;
  const sorted = [...links].sort((a, b) => order(a[1]) - order(b[1]));
  return `<p class="dl-langs">${list(sorted, ([path, lang]) =>
    `<a href="${root}${path}" hreflang="${lang}" aria-label="${label} · ${display.of(lang)}">${lang.toUpperCase()}</a>`)}${many ? `<span class="dl-more">${page.moreLanguages(many - links.length)}</span>` : ''}</p>`;
}

export function docRow(doc, language, root, app) {
  const page = content[language].documents;
  const title = page.kinds[doc.kind];
  return `
              <li class="dl-doc">
                <p class="dl-doc-title">${doc.app ? `<small>${doc.app}</small>` : ''}<span>${title}</span>${doc.draft ? draftTag(language) : ''}</p>
                ${languagePills(doc.links, language, root, `${doc.app ?? app} · ${title}`, doc.many)}
              </li>`;
}

export function documentsList(copy, root, language) {
  const page = copy.documents;
  const apps = documents.map((entry) => ({ ...entry, project: bySlug(entry.slug) }));
  const jump = `<nav class="dl-jump container" aria-label="${page.jump}">
      <a href="#genel">${mark('mark')}<span>${page.companyTitle}</span></a>${list(apps, ({ project }) => `
      <a href="#${project.slug}">${productIcon(project, root, 28)}<span>${project.name}</span></a>`)}
    </nav>`;
  return `${jump}
    <div class="container docs">
      <section class="dl-section" aria-labelledby="app-documents">
        <header class="dl-section-head">
          <h2 id="app-documents">${page.appsTitle}</h2>
          <p>${page.appsLead}</p>
          <p class="dl-legend">${draftTag(language)}<span>${page.draftLegend.replace(/^[^:]+:\s*(.)/, (match, first) => first.toLocaleUpperCase(language))}</span></p>
        </header>
        <div class="dl-apps">${list(apps, ({ project, docs, older }) => `
          <section class="dl-app theme-${project.slug}" id="${project.slug}" aria-labelledby="dl-${project.slug}">
            <header class="dl-app-head">
              ${productIcon(project, root, 64)}
              <div>
                <h3 id="dl-${project.slug}">${project.name}</h3>
                ${statusTag(project, copy)}
              </div>
              <p class="dl-app-links"><a href="${href(root, casePath(language, project))}">${page.productPage}${icon('arrow')}</a>${['tiltmatch', 'okulnet', 'sprout', 'resvasyon'].includes(project.slug) ? `<a href="${root}${project.slug}/">${page.folder}${icon('arrow')}</a>` : ''}</p>
            </header>
            <ul class="dl-docs">${list(docs, (doc) => docRow(doc, language, root, project.name))}
            </ul>${older ? `
            <details class="dl-older">
              <summary>${icon('chevron')}<span>${page.older}</span></summary>
              <p>${page.olderNote}</p>
              <ul class="dl-docs">${list(older, (doc) => docRow(doc, language, root, project.name))}
              </ul>
            </details>` : ''}
          </section>`)}
        </div>
      </section>

      <section class="dl-section" id="genel" aria-labelledby="company-policies">
        <header class="dl-section-head">
          <h2 id="company-policies">${page.companyTitle}</h2>
          <p>${page.companyLead}</p>
        </header>
        <ul class="dl-general">${list(policies, (policy) => {
          const foreign = policyLanguage(language, policy) !== language;
          const text = policy[policyLanguage(language, policy)];
          return `
          <li class="dl-card">
            <h3><a href="${policyHref(root, language, policy)}"${foreign ? ' hreflang="en" lang="en"' : ''}>${text.title}</a>${foreign ? ' <span class="lang-tag">EN</span>' : ''}</h3>
            <p${foreign ? ' lang="en"' : ''}>${text.description}</p>
            <p class="dl-card-foot">${policy.draft ? draftTag(language) : ''}<span class="dl-langs">${list(policyLanguages(policy), (lang) => `<a href="${href(root, policyPath(lang, policy))}" hreflang="${lang}" aria-label="${text.title} · ${languageNames[lang]}">${lang.toUpperCase()}</a>`)}</span></p>
          </li>`;
        })}
          <li class="dl-card is-external">
            <h3><a href="${contributingUrl}" hreflang="tr">${page.contributing}${icon('external')}</a></h3>
            <p>${page.contributingNote}</p>
          </li>
        </ul>
      </section>
    </div>`;
}

// Genel politika menüsü: bu belgenin dilleri ve diğer genel politikalar.
export function policyMenu(policy, language, root) {
  const page = content[language].documents;
  return [
    { title: page.languageGroup, links: policyLanguages(policy).map((lang) => ({ href: href(root, policyPath(lang, policy)), label: languageNames[lang], lang, hreflang: true, current: lang === language })) },
    { title: page.generalGroup, links: policies.map((item) => {
      const lang = policyLanguage(language, item);
      return { href: policyHref(root, language, item), label: item[lang].title, ...(lang === language ? {} : { lang, hreflang: true }), current: item === policy };
    }) },
  ];
}

export function policyPage(policy, language) {
  const copy = content[language];
  const page = copy.documents;
  const text = policy[language];
  return {
    section: 'documents',
    paths: Object.fromEntries(policyLanguages(policy).map((code) => [code, policyPath(code, policy)])),
    title: text.title,
    description: text.description,
    noindex: policy.draft,
    reading: (root) => ({
      crumb: { app: 'AM0 Devs', title: text.title, draft: policy.draft },
      menu: policyMenu(policy, language, root),
    }),
    body: (root) => docArticle({
      language,
      kicker: `${mark('mark')}<span>AM0 Devs · ${page.general}</span>`,
      title: text.title,
      lead: text.description,
      meta: `${page.updated}: <time datetime="${policy.updated}">${formatDate(language, policy.updated)}</time>${policy.draft ? ` ${draftTag(language)}` : ''}`,
      notice: policy.draft ? page.draftNotice : '',
      sections: text.sections.map(([heading, paragraphs]) => {
        const id = slugify(heading);
        return {
          id,
          heading,
          html: `
          <section aria-labelledby="${id}">
            <h2 id="${id}">${heading}</h2>
            ${paragraphs.length > 1 && paragraphs.every((paragraph) => paragraph.length < 140)
              ? `<ul>${list(paragraphs, (paragraph) => `<li>${fill(paragraph, root)}</li>`)}</ul>`
              : list(paragraphs, (paragraph) => `<p>${fill(paragraph, root)}</p>`)}
          </section>`,
        };
      }),
    }),
  };
}
