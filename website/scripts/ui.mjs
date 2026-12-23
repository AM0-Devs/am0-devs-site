// Ortak parçalar: yol ve bağlantı yardımcıları, ikonlar, düğme, durum etiketi, bölüm başlığı, telefon çerçevesi,
// ürün görselleri (TiltMatch eğme demosu, AM0 Engine katmanları) ve sayfa kabuğu (head, üst menü, alt bölüm).
// Görünüm styles/*.css dosyalarında; hangi sınıfın nerede olduğu website/DESIGN.md'de.
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { company, content, email, github, linkedin } from './site-content.mjs';
import { policies } from './policies.mjs';
import { projects } from './projects.mjs';
import { appScreens } from './screens.mjs';
export { hasScreens } from './screens.mjs';

export const siteUrl = 'https://am0-devs-site.web.app/';
export const contributingUrl = 'https://github.com/AM0-Devs/.github/blob/main/CONTRIBUTING.md';
export const repoRoot = fileURLToPath(new URL('../', import.meta.url));
export const sections = ['home', 'games', 'projects', 'about', 'team', 'documents', 'contact'];
export const languageNames = { tr: 'Türkçe', en: 'English', de: 'Deutsch' };
export const languages = Object.keys(languageNames);
export { company, content, email, github, linkedin, policies, projects };

export const href = (root, path) => path ? `${root}${path}/` : root;
export const list = (items, render) => items.map(render).join('');
// lines: e-posta gövdesine satır satır yazılacak, doldurulmaya hazır alanlar.
export const mailto = (subject, lines = []) =>
  `mailto:${email}?subject=${encodeURIComponent(subject)}${lines.length ? `&amp;body=${encodeURIComponent(lines.join('\r\n'))}` : ''}`;
// Test katılımı bağlantısı: JS yoksa doldurulmaya hazır mailto; JS varsa (brand/site.js, data-form) iletişim formu,
// konu ve ürün seçili açılır. Yalnız yayındaki ürünlerde kullanılır.
export function testRequest(project, language, root) {
  const mail = content[language].projects.case.testMail;
  const form = `${href(root, content[language].contact.path)}?konu=test&amp;urun=${project.slug}`;
  return {
    href: mailto(`${mail.subject}: ${project.name}`, [`${mail.fields[0]}: ${project.name}`, ...mail.fields.slice(1).map((field) => `${field}: `)]),
    attrs: ` data-form="${form}"`,
  };
}
export const playUrl = (project, language) =>
  `https://play.google.com/store/apps/details?id=${project.android}&amp;hl=${language}`;
export const isPublished = (project) => Boolean(project.android);
export const etaText = (project, copy) => project.eta ?? copy.projects.case.etaOpen;
export const bySlug = (slug) => projects.find((project) => project.slug === slug);
export const apps = projects.filter((project) => project.type === 'apps');
export const published = apps.filter(isPublished);
export const development = apps.filter((project) => !isPublished(project));
export const games = projects.filter((project) => project.type !== 'apps');
export const casePath = (language, project) => `${content[language].projects.path}/${project.slug}`;
// Almancası olmayan politikalarda Almanca sayfalar İngilizce metne bağlanır. Şirket politikası (policies.mjs) verilirse onun
// kendi dillerine bakılır; uygulama belgelerinin Almancası yoktur.
export const policyLanguage = (language, policy) => language === 'de' && !policy?.de ? 'en' : language;
export const policyLanguages = (policy) => languages.filter((language) => policy[language]);
export const policyPath = (language, policy) => `${content[language].documents.path}/${policy.slug[language]}`;
export const policyHref = (root, language, policy) => href(root, policyPath(policyLanguage(language, policy), policy));
export const fill = (text, root) => text.replaceAll('{root}', root).replaceAll('{company}', company.legalName || 'AM0 Devs');

// Logo. pathLength="1" üst menü logosunun çizilerek belirmesi içindir (styles/layout.css: mark-draw).
const markPaths = [...(await readFile(join(repoRoot, 'brand/am0-mark.svg'), 'utf8')).matchAll(/<path d="[^"]+"\/>/g)].map(([path]) => path).join('');
export const mark = (className, draw = false) => `<svg class="${className}" viewBox="70 60 590 470" aria-hidden="true"><g transform="translate(100 68)">${draw ? markPaths.replaceAll('<path ', '<path pathLength="1" ') : markPaths}</g></svg>`;

// Çizgi ikonlar (24x24). Süs için kullanılmaz; yalnız bir eylemin veya durumun yanında.
const iconPaths = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  left: '<path d="M15 5l-7 7 7 7"/>',
  right: '<path d="M9 5l7 7-7 7"/>',
  chevron: '<path d="M6 9l6 6 6-6"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 7l8.5 6 8.5-6"/>',
  external: '<path d="M14 4h6v6M20 4l-9 9M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  send: '<path d="M21 3 10.5 13.5M21 3l-6.5 18-4-7.5L3 9.5 21 3z"/>',
  // Erişilebilirlik menüsü (ax-<seçenek>)
  access: '<circle cx="12" cy="4.5" r="1.8"/><path d="M5 8.5l7 1.5 7-1.5M12 10v4.5M12 14.5 8.5 21M12 14.5l3.5 6.5"/>',
  'ax-read': '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4zM16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/>',
  'ax-links': '<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/>',
  'ax-big': '<path d="M4 7V5h11v2M9.5 5v14M7.5 19h4M15 13v-1.5h6V13M18 11.5V19M17 19h2"/>',
  'ax-cursor': '<path d="M5 3.5l13.5 7.2-6 1.6-2.7 5.7L5 3.5z"/><path d="M12.5 12.3 18 19"/>',
  'ax-guide': '<path d="M3 6h18M3 18h18"/><rect x="2.5" y="10" width="19" height="4" rx="1"/>',
  'ax-mask': '<rect x="2.5" y="4" width="19" height="16" rx="2"/><path d="M2.5 9.5h19M2.5 14.5h19"/>',
  'ax-left': '<path d="M4 6h16M4 10h10M4 14h16M4 18h10"/>',
  'ax-dyslexia': '<path d="M5 19 10 5l5 14M6.8 14h6.4M17 19V9M15 9h4"/>',
  'ax-contrast': '<circle cx="12" cy="12" r="9"/><path d="M12 3v18" /><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/>',
  'ax-gray': '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3v18"/>',
  'ax-lowsat': '<path d="M12 3.5c3 3.6 5.5 6.8 5.5 10a5.5 5.5 0 0 1-11 0c0-3.2 2.5-6.4 5.5-10z"/>',
  'ax-highsat': '<path d="M12 3.5c3 3.6 5.5 6.8 5.5 10a5.5 5.5 0 0 1-11 0c0-3.2 2.5-6.4 5.5-10z" fill="currentColor"/>',
  'ax-noimg': '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 15l5-4 4 3 3-2 6 4M3 3l18 18"/>',
  'ax-motion': '<rect x="6.5" y="5" width="3.5" height="14" rx="1"/><rect x="14" y="5" width="3.5" height="14" rx="1"/>',
  reset: '<path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5"/>',
};
export const icon = (name) => `<svg class="i i-${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name]}</svg>`;
// Dolgulu marka işaretleri (GitHub, LinkedIn); yalnız o hizmete giden bağlantının yanında.
const logoPaths = {
  github: 'M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z',
  linkedin: 'M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z',
};
export const logo = (name) => `<svg class="i i-${name}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${logoPaths[name]}"/></svg>`;

// Düğme. variant: 'primary' (sayfa başına bir ana eylem) | 'secondary'. arrow: sağda ok.
export const button = ({ href: target, label, variant = 'primary', ariaLabel, arrow = false, attrs = '' }) =>
  `<a class="btn btn-${variant}" href="${target}"${ariaLabel ? ` aria-label="${ariaLabel}"` : ''}${attrs}>${label}${arrow ? icon('arrow') : ''}</a>`;
export const linkArrow = (target, label, ariaLabel) =>
  `<a class="link-arrow" href="${target}"${ariaLabel ? ` aria-label="${ariaLabel}"` : ''}>${label}${icon('arrow')}</a>`;
export const backLink = (target, label) => `<a class="back-link" href="${target}">${icon('back')}${label}</a>`;

// Sayfa başlığı (ana sayfa dışındaki bölümler).
export const pageHead = (page, extra = '') =>
  `<header class="page-head container"><h1>${page.title}</h1>${page.description ? `<p class="lead">${page.description}</p>` : ''}${extra}</header>`;

// Ürün ikonu; ikonu olmayan ürün için ürün renginde baş harf.
export function productIcon(project, root, size = 56, eager = false) {
  const loading = eager ? '' : ' loading="lazy"';
  if (project.icon) return `<img class="app-icon" src="${root}brand/${project.icon}" width="${size}" height="${size}" alt=""${loading}>`;
  // Last Hope'un ikonu yok: konsept çizimden kırpılmış kare.
  if (project.slug === 'last-hope') return `<img class="app-icon app-icon-art" src="${root}brand/art/last-hope.svg" width="${size}" height="${size}" alt=""${loading}>`;
  if (project.slug === 'am0-engine') return `<span class="app-icon app-icon-tile theme-am0-engine">${mark('mark')}</span>`;
  return `<span class="app-icon app-icon-tile theme-${project.slug}" aria-hidden="true">${project.name.split(' ').map((word) => word[0]).join('')}</span>`;
}

// Durum etiketi: "Google Play’de yayında" ya da "Geliştiriliyor · Tahmini çıkış 2027" (yıl yoksa "Çıkış tarihi açıklanmadı").
export function statusTag(project, copy) {
  const page = copy.projects.case;
  const live = isPublished(project);
  const text = live ? page.statusPublished : [page.statusDevelopment, project.eta ? `${page.eta} ${project.eta}` : page.noEta].join(' · ');
  return `<p class="tag${live ? ' is-live' : ''}">${text}</p>`;
}

// Geçici durum duyurusu (projects.mjs: notice).
export const noticeLine = (project, language) => project.notice ? `<p class="notice">${project.notice[language]}</p>` : '';

// Uygulama ekranlarını (scripts/screens.mjs) telefon çerçevesinde gösterir. Etkileşim brand/screens.js'te.
export function phones(slug, language, className = '', count = Infinity, start = 0) {
  return `<div class="phones${className ? ` ${className}` : ''}">${appScreens(slug, language).slice(start, start + count).map(({ caption, lang, className: screen, html }) => `
      <figure class="phone"><div class="phone-frame"><div class="${screen}" lang="${lang}">
    ${html}
      </div></div><figcaption>${caption}</figcaption></figure>`).join('')}
    </div>`;
}

// TiltMatch eğme demosu: karşıdan dik görünen yatay telefon, sağa-sola yatar (3B). Davranış brand/tilt.js'te;
// JS yoksa ya da hareket azaltılmışsa telefon sola eğik ve 1. oyuncunun saati seçili, durağan görünür.
export function tiltDemo(copy) {
  const t = copy.home.tilt;
  const side = (index) => `<button class="tilt-side" type="button" data-side="${index}" aria-pressed="${index === 0}"><span class="tilt-name">${t.players[index]}</span><span class="tilt-time">5:00</span></button>`;
  return `<div class="tilt-demo" data-tilt role="group" aria-label="${t.label}">
        <div class="tilt-stage">
          <div class="tilt-shadow" aria-hidden="true"></div>
          <div class="tilt-phone">
            <span class="tilt-back" aria-hidden="true"></span><span class="tilt-edge is-l" aria-hidden="true"></span><span class="tilt-edge is-r" aria-hidden="true"></span><span class="tilt-edge is-t" aria-hidden="true"></span><span class="tilt-edge is-b" aria-hidden="true"></span>
            <div class="tilt-screen">${side(0)}${side(1)}<span class="tilt-glare" aria-hidden="true"></span></div>
          </div>
        </div>
        <p class="tilt-hint">${icon('left')}<span class="is-mouse">${t.hint}</span><span class="is-touch">${t.touch}</span>${icon('right')}</p>
      </div>`;
}

// Açılıştaki küçük TiltMatch telefonu: yalnız CSS ile iki yana eğilip sırayı değiştirir (ana sayfa sahnesi, süs).
export const tiltMini = (copy) => `<div class="tilt-mini"><div class="tilt-mini-phone"><span class="tilt-back"></span><span class="tilt-edge is-b"></span>
          <div class="tilt-mini-screen">${list(copy.home.tilt.players, (name, index) => `<span class="tm-side tm-${index}"><small>${name}</small><b>${index ? '4:12' : '4:37'}</b></span>`)}</div></div></div>`;

// AM0 Engine'in bölümleri, alttan üste. done: kodu yazılmış bölüm; diğerleri sırada.
const engineLayers = [
  ['core · platform · render', true],
  ['scene · physics · audio', true],
  ['assets · ui · save · editor', true],
  ['gameplay · 2D', true],
  ['tools', false],
];
export function engineStack(copy) {
  const t = copy.home.engine;
  return `<div class="engine-stack" data-depth>
        <div class="engine-scene"><ol class="engine-layers" aria-label="${t.label}">${list(engineLayers, ([name, done], index) =>
          `<li class="engine-layer ${done ? 'is-done' : 'is-next'}" style="--i:${index}">${name}<span class="sr-only"> (${done ? t.done : t.next})</span></li>`)}</ol></div>
        <p class="engine-legend" aria-hidden="true"><span class="is-done">${t.done}</span><span class="is-next">${t.next}</span></p>
      </div>`;
}

// Tema: <head> içinde ilk boyamadan önce elle seçilen temayı uygular (brand/site.js ile aynı anahtar: am0-theme).
// Aynı satırda erişilebilirlik seçimleri (brand/a11y.js, anahtar am0-a11y) de sınıf olarak uygulanır; sayfa açılırken yanıp sönmez.
export const themeScript = `<script>(function(d){d.classList.add('js');try{var t=localStorage.getItem('am0-theme');if(t==='light'||t==='dark')d.dataset.theme=t;var a=JSON.parse(localStorage.getItem('am0-a11y')||'[]');for(var i=0;i<a.length;i++)if(/^[a-z]+$/.test(a[i]))d.classList.add('a11y-'+a[i])}catch(e){}})(document.documentElement)</script>`;

// Erişilebilirlik menüsü: üst çubuktaki düğme ve açtığı yan panel (<dialog>). Davranış brand/a11y.js, görünüm styles/layout.css.
const a11yKeys = ['read', 'links', 'big', 'cursor', 'guide', 'mask', 'left', 'dyslexia', 'contrast', 'gray', 'lowsat', 'highsat', 'noimg', 'motion'];
export function a11yMenu(copy) {
  const t = copy.a11y;
  return `<button class="icon-btn a11y-open" type="button" aria-haspopup="dialog" aria-controls="a11y-panel" aria-label="${t.open}" hidden>${icon('access')}</button>
        <dialog class="a11y-panel" id="a11y-panel" aria-labelledby="a11y-title">
          <div class="a11y-head"><h2 id="a11y-title">${t.title}</h2><button class="icon-btn a11y-close" type="button" aria-label="${t.close}">${icon('close')}</button></div>
          <div class="a11y-grid">${list(a11yKeys, (key) => `<button class="a11y-tile" type="button" data-a11y="${key}" aria-pressed="false">${icon(`ax-${key}`)}<span>${t.items[key]}</span></button>`)}</div>
          <button class="btn btn-primary a11y-reset" type="button">${icon('reset')}<span>${t.reset}</span></button>
          <p class="a11y-note">${t.note}</p>
        </dialog>`;
}

// Politika okuma kabuğu: bütün politika sayfalarında (belgeler/*, uygulama klasörlerindeki üretilen ve elle yazılmış
// sayfalar) aynı üst çubuk ve alt dönüş. Solda logo (o dilin ana sayfası) ve "← Politikalar" (belgeler sayfası),
// ortada geniş ekranda belge adı, sağda dil/belge menüsü ve tema düğmesi. Görünüm styles/docs.css.
// reading: { crumb: { app, title, draft }, menu: [{ title, links: [{ href, label, lang, hreflang, current }] }] }
export function docBar(language, root, { crumb = {}, menu = [] } = {}) {
  const copy = content[language];
  const page = copy.documents;
  const groups = menu.filter((group) => group.links.length);
  const current = groups.flatMap((group) => group.links).find((link) => link.current && link.lang);
  const code = (current?.lang ?? language).slice(0, 2).toUpperCase();
  const item = (link) => `<a href="${link.href}"${link.lang ? ` lang="${link.lang}"` : ''}${link.hreflang ? ` hreflang="${link.lang}"` : ''}${link.current ? ' aria-current="page"' : ''}>${link.label}</a>`;
  return `  <a class="skip" href="#main">${copy.skip}</a>
  <header class="site-header doc-bar">
    <div class="container header-bar">
      <a class="brand" aria-label="AM0 Devs · ${copy.home.label}" href="${href(root, copy.home.path)}">${mark('mark', true)}<span>AM0 Devs</span></a>
      <a class="doc-back" href="${href(root, page.path)}">${icon('back')}<span>${page.label}</span></a>${crumb.title ? `
      <p class="doc-crumb" aria-hidden="true">${crumb.app ? `<span>${crumb.app}</span>` : ''}<b>${crumb.title}</b>${crumb.draft ? `<em class="draft-tag">${page.draft}</em>` : ''}</p>` : ''}
      <div class="header-tools">${groups.length ? `
        <details class="lang-menu doc-menu">
          <summary aria-label="${page.menu}: ${code}">${icon('globe')}<span aria-hidden="true">${code}</span>${icon('chevron')}</summary>
          <div class="popover">${list(groups, (group) => `
            <p class="popover-label">${group.title}</p>
            ${list(group.links, item)}`)}
          </div>
        </details>` : ''}
        ${a11yMenu(copy)}
        <button class="icon-btn theme-toggle" type="button" data-to-dark="${copy.theme.toDark}" data-to-light="${copy.theme.toLight}" aria-label="${copy.theme.toDark}" hidden>${icon('moon')}${icon('sun')}</button>
      </div>
    </div>
    <span class="doc-progress" aria-hidden="true"></span>
  </header>
`;
}
// Uygulama klasörlerindeki politika sayfalarının <head> parçası. Adresler sürümsüz: bu sayfaların baytları onay
// parmak izine girer (scripts/policy-approval.mjs); stil değişince sayfa değişmesin diye style.css ve site.js sabit adla bağlanır.
export const docHead = (root) => `  <meta name="color-scheme" content="light dark">
  <meta name="theme-color" content="#fbfaf8" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#0f0d0d" media="(prefers-color-scheme: dark)">
  <meta name="darkreader-lock">
  ${themeScript}
  <link rel="icon" href="${root}brand/am0-mark.svg" type="image/svg+xml">
  <script defer src="${root}brand/site.js"></script>
  <script defer src="${root}brand/a11y.js"></script>`;
export function docFooter(language, root) {
  const copy = content[language];
  const page = copy.documents;
  return `  <footer class="doc-foot container">
    <nav class="doc-foot-nav" aria-label="${copy.footer}">
      <a class="doc-foot-link" href="${href(root, page.path)}">${icon('back')}<span><small>${page.all}</small>${page.label}</span></a>
      <a class="doc-foot-link is-home" href="${href(root, copy.home.path)}">${mark('mark')}<span><small>AM0 Devs</small>${page.home}</span></a>
    </nav>
  </footer>
`;
}

// Sayfa kabuğu. page: { section, paths, title, description, noindex, theme, absolute, reading, body(root) }.
// reading verilirse sayfa politika okuma kabuğunu (docBar, docFooter) kullanır.
// assets: build-site.mjs'in hesapladığı dosya sürümleri (önbellek kırıcı).
// Kendi dosyasında duran ürünlerin stil ve betiği (products/index.mjs): yalnız görselini kullanan sayfada.
const ownAssets = (body, root, assets) => [...new Set([...body.matchAll(/data-px="([a-z0-9-]+)"/g)].map(([, slug]) => slug))].map((slug) => `
  <link rel="stylesheet" href="${root}brand/products/${slug}.css?v=${assets[`products/${slug}.css`]}">
  <script defer src="${root}brand/products/${slug}.js?v=${assets[`products/${slug}.js`]}"></script>`).join('');

export function layout(language, page, assets) {
  const copy = content[language];
  const path = page.paths[language];
  const depth = path ? path.split('/').length : 0;
  // 404 sayfası her derinlikten açılabildiği için tam adres kullanır.
  const root = page.absolute ? siteUrl : '../'.repeat(depth) || './';
  const isHome = page.section === 'home';
  const navItems = sections.filter((name) => name !== 'home').map((name) => [name,
    `<a href="${href(root, copy[name].path)}"${name === page.section ? ` aria-current="${isHome || page.paths[language] === copy[name].path ? 'page' : 'true'}"` : ''}>${copy[name].label}</a>`]);
  const languageLinks = languages.map((code) =>
    `<a href="${href(root, page.paths[code] ?? (content[code][page.section] ?? content[code].home).path)}" lang="${code}" hreflang="${code}"${code === language ? ' aria-current="true"' : ''}>${languageNames[code]}</a>`
  ).join('\n          ');
  const alternates = Object.entries(page.paths).map(([code, alternate]) =>
    `<link rel="alternate" hreflang="${code}" href="${href(siteUrl, alternate)}">`).join('\n  ');
  const title = page.title ? `${page.title} | AM0 Devs` : 'AM0 Devs';
  const canonical = href(siteUrl, path);
  const body = page.body(root);
  const reading = typeof page.reading === 'function' ? page.reading(root) : page.reading;
  // Sohbet botunun metinleri (brand/chat.js okur). Doğrulama düğmesi iletişim formununkiyle aynı, açıklaması sohbete özgü.
  const chat = JSON.stringify({ lang: language, newTab: copy.team.newTab, ...copy.chat, verify: { ...copy.contact.verify, ...copy.chat.verify, noscript: undefined } }).replaceAll('&', '&amp;').replaceAll('"', '&quot;');
  const script = (name, test) => test ? `\n  <script defer src="${root}brand/${name}.js?v=${assets[name]}"></script>` : '';

  return `<!doctype html>
<!-- Generated by scripts/build-site.mjs. -->
<html lang="${language}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light dark">
  <meta name="theme-color" content="#fbfaf8" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#0f0d0d" media="(prefers-color-scheme: dark)">
  <meta name="darkreader-lock">
  ${themeScript}
  <meta name="description" content="${page.description}">${page.noindex ? `
  <meta name="robots" content="noindex">` : ''}
  <title>${title}</title>
  <link rel="canonical" href="${canonical}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="AM0 Devs">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${page.description}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${siteUrl}brand/og.png">
  <link rel="icon" href="${root}brand/am0-mark.svg" type="image/svg+xml">
  <link rel="preload" href="${root}brand/fonts/archivo-latin-wdth-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${root}brand.css?v=${assets.css}">
  <script defer src="${root}brand/site.js?v=${assets.site}"></script>${script('a11y', true)}${script('verify', true)}${script('contact', page.section === 'contact')}${script('chat', true)}${script('motion', body.includes('data-depth'))}${script('tilt', body.includes('data-tilt'))}${script('screens', body.includes('class="phones'))}${script('sprout', body.includes('data-sprout'))}${ownAssets(body, root, assets)}${script('product', /data-(bb|hope|engine)/.test(body))}
  ${alternates}
</head>
<body class="page-${page.section}${page.theme ? ` theme-${page.theme}` : ''}" data-chat="${chat}">
${reading ? docBar(language, root, reading) : `  <a class="skip" href="#main">${copy.skip}</a>
  <header class="site-header">
    <div class="container header-bar">
      <a class="brand" aria-label="AM0 Devs · ${copy.home.label}" href="${href(root, copy.home.path)}"${isHome ? ' aria-current="page"' : ''}>${mark('mark', true)}<span>AM0 Devs</span></a>
      <nav class="nav" aria-label="${copy.nav}">
        <ul>${list(navItems, ([, link]) => `<li>${link}</li>`)}</ul>
      </nav>
      <div class="header-tools">
        <details class="lang-menu">
          <summary aria-label="${copy.languages}: ${languageNames[language]}">${icon('globe')}<span aria-hidden="true">${language.toUpperCase()}</span>${icon('chevron')}</summary>
          <nav class="popover" aria-label="${copy.languages}">
          ${languageLinks}
          </nav>
        </details>
        ${a11yMenu(copy)}
        <button class="icon-btn theme-toggle" type="button" data-to-dark="${copy.theme.toDark}" data-to-light="${copy.theme.toLight}" aria-label="${copy.theme.toDark}" hidden>${icon('moon')}${icon('sun')}</button>
        <details class="menu-toggle">
          <summary class="icon-btn" aria-label="${copy.menu}">${icon('menu')}${icon('close')}</summary>
          <nav class="nav-sheet" aria-label="${copy.nav}">
            ${list(navItems, ([, link]) => link)}
          </nav>
        </details>
      </div>
    </div>
  </header>
`}  <main id="main" tabindex="-1"${reading ? ' class="doc"' : ''}>
    ${body}
  </main>
${reading ? docFooter(language, root) : `  <footer class="site-footer is-dark">
    ${mark('footer-mark')}
    <div class="container">
      <div class="footer-top">
        <div class="footer-brand">
          <a class="brand" href="${href(root, copy.home.path)}">${mark('mark')}<span>AM0 Devs</span></a>${isHome ? '' : `
          <a class="footer-mail" href="mailto:${email}">${email}</a>`}
        </div>
        ${list([[copy.projects, apps], [copy.games, games]], ([group, items]) => `<nav class="footer-col" aria-label="${group.label}">
          <h2><a href="${href(root, group.path)}">${group.label}${icon('arrow')}</a></h2>
          ${list(items, (project) => `<a href="${href(root, casePath(language, project))}">${project.name}</a>`)}
        </nav>
        `)}<nav class="footer-col" aria-label="${copy.footer}">
          <h2>${copy.footerSite}</h2>
          ${list(navItems.filter(([name]) => !['documents', 'projects', 'games'].includes(name)), ([, link]) => link.replace(/ aria-current="[^"]+"/, ''))}
        </nav>
        <nav class="footer-col" aria-label="${copy.footerPolicies}">
          <h2><a href="${href(root, copy.documents.path)}">${copy.footerPolicies}${icon('arrow')}</a></h2>
          ${list(policies, (policy) => policyLanguage(language, policy) === language
            ? `<a href="${policyHref(root, language, policy)}">${policy[language].title}</a>`
            : `<a href="${policyHref(root, language, policy)}" hreflang="en"><span lang="en">${policy.en.title}</span> <span class="lang-tag">EN</span></a>`)}
        </nav>
      </div>
      <div class="footer-bottom">
        <p>© ${new Date().getFullYear()} AM0 Devs</p>
        <nav aria-label="${copy.footerSocial}"><a href="${github}">GitHub</a><a href="${linkedin}">LinkedIn</a></nav>
      </div>
    </div>
  </footer>
`}</body>
</html>
`;
}
