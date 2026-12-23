// Sohbet botunun bilgi metnini (functions/knowledge.txt) ve düğmelerini (functions/links.json) üretir; build-site.mjs her
// derlemede çağırır.
// Kaynak yalnız sitenin kendi verisidir (projects.mjs + project-stories.mjs, site-content.mjs, team.mjs, policies.mjs);
// elle kopya tutulmaz. Türkçe tek kopya: model ziyaretçinin diline çevirir (İngilizce kopya %15 ucuz ama Türkçe yanıtlarda
// uydurma ve İngilizce terim çıkardı). Metin her iletide ücretlenir: yinelenen bilgi bir kez yazılır, bilgi taşımayan
// bölüm başlıkları atılır. Metinde adres yoktur, yalnız [[kimlik]] vardır: model kimliği yazar, sunucu onu links.json'daki
// ad ve adresle düğmeye çevirir (functions/src/chat.js). Böylece adres ne token tutar ne de yanlış yazılabilir.
// Metne e-posta adresi girmez (girerse derleme durur); gizli projeler `projects` dışa aktarımında zaten yoktur.
import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { documents } from './site-content.mjs';
import { casePath, content, github, isPublished, languages, linkedin, policies, policyLanguage, policyPath, projects, repoRoot, sections } from './ui.mjs';
import { profiles } from './team.mjs';

const MAX_CHARS = 17500; // her karakter her iletide ücretlenir; aşılırsa kaynak metinler kısaltılmalı
const entities = { '&amp;': '&', '&nbsp;': ' ', '&shy;': '', '&lt;': '<', '&gt;': '>', '&quot;': '"' };
const plain = (text) => String(text).replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, (entity) => entities[entity] ?? ' ').replace(/\s+/g, ' ').trim();
const site = (path) => path ? `/${path}/` : '/';
const types = { apps: 'uygulama', games: 'oyun', engine: 'oyun motoru' };
const copy = content.tr;
const t = copy.projects.case;

// Düğmeler: { kimlik: { tr: [{ label, href }], en: [...], de: [...] } }. button() kaydeder ve metne girecek işareti döndürür.
const links = {};
function button(id, pick) {
  if (links[id]) throw new Error(`Bot düğmesi iki kez tanımlandı: ${id}`);
  links[id] = Object.fromEntries(languages.map((language) => [language, [pick(language)].flat()]));
  return `[[${id}]]`;
}
const pageIds = { home: 'ana-sayfa', games: 'oyunlar', projects: 'uygulamalar', about: 'hakkimizda', team: 'ekip', documents: 'politikalar', contact: 'iletisim' };
const productId = (project) => project.name.toLowerCase().replace(/\s+/g, '-');

function money(project) {
  if (project.ads === 'planned' && project.purchases === 'planned') return t.bothPlanned;
  const parts = [project.ads && t.ads[project.ads], project.purchases && t.purchases[project.purchases]].filter(Boolean);
  return parts.length ? parts.join(' ') : t.none;
}

function product(project) {
  const story = project.story?.tr;
  const brief = project.case?.tr;
  const docs = documents.find((entry) => entry.slug === project.slug)?.docs ?? [];
  const published = isPublished(project);
  const stage = ['release', 'development'].includes(project.step) ? '' : ` Aşama: ${t.steps[project.step]}.`; // durumla aynıysa yazılmaz
  const lines = [
    `## ${project.name} (${types[project.type]}) ${button(productId(project), (language) => ({ label: project.name, href: site(casePath(language, project)) }))}`,
    plain(project.tr),
    `${published ? `${t.statusPublished}, test başvurusu açık.` : `${t.statusDevelopment}, henüz yayında değil, test başvurusu kapalı. ${t.eta}: ${project.eta}.`}${stage} ${project.version ? `${t.version}: ${project.version}` : t.noVersion}. ${money(project)} Fiyat: bilinmiyor. ${t.tech}: ${project.tech.join(', ')}.`,
  ];
  if (story) {
    lines.push(plain(story.intro));
    for (const section of Object.values(story.sections)) {
      const items = (section.items ?? []).map(([title, text]) => `${plain(title)}: ${plain(text)}`).join(' ');
      const title = section.title.includes(':') ? `${plain(section.title)} ` : ''; // iki noktalı başlık ad taşır (Yıldız Avı: …)
      lines.push(`- ${title}${plain([section.text, items].filter(Boolean).join(' '))}`);
    }
  } else if (brief) {
    lines.push(plain(brief.solution), ...brief.features.map((feature) => `- ${plain(feature)}`));
  }
  if (docs.length) {
    lines.push(`Belgeler: ${docs.map((doc) => `${copy.documents.kinds[doc.kind]}${doc.draft ? ' (taslak)' : ''} ${button(`${productId(project)}-${doc.kind.toLowerCase()}`, (language) => ({
      label: `${project.name}: ${content[language].documents.kinds[doc.kind]}`,
      href: `/${(doc.links.find(([, code]) => code === language) ?? doc.links.find(([, code]) => code === 'en') ?? doc.links[0])[0]}`,
    }))}`).join(', ')}`);
  }
  return lines.join('\n');
}

const person = (profile) => [
  `- ${profile.name}: ${profile.tr}`,
  profile.note ? `, ${profile.note.tr}` : '',
  profile.handle || profile.linkedin ? ` ${button(profile.slug, () => [
    profile.handle && { label: `${profile.name}: GitHub`, href: `https://github.com/${profile.handle}` },
    profile.linkedin && { label: `${profile.name}: LinkedIn`, href: profile.linkedin },
  ].filter(Boolean))}` : '',
].join('');

export function botKnowledge() {
  for (const id of Object.keys(links)) delete links[id];
  const listed = projects.filter((project) => project.slug);
  const text = [
    '# AM0 Devs',
    plain(copy.about.intro),
    ...['apps', 'games', 'engine'].map((key) => plain(copy.about[key].text)),
    `${copy.about.codeTitle}: ${copy.about.languages.map(([, name]) => name).join(', ')}.`,
    ...copy.about.tech.map(([name, text]) => `${name}: ${plain(text)}`),
    '',
    '# Sayfalar',
    sections.map((key) => `${copy[key].label} ${button(pageIds[key], (language) => ({ label: content[language][key].label, href: site(content[language][key].path) }))}`).join(', '),
    '',
    '# Ürünler',
    `Test başvurusu: iletişim sayfasındaki formdan "${copy.contact.form.topics.test}" konusu seçilir. ${t.testNote}`,
    `Yayında olanlar yalnız: ${listed.filter(isPublished).map(({ name }) => name).join(', ')}. Henüz çıkmayanlar: ${listed.filter((project) => !isPublished(project)).map(({ name }) => name).join(', ')}.`,
    ...listed.map(product),
    '',
    '# Ekip',
    'Kişinin işareti onun herkese açık profil düğmelerini (GitHub, LinkedIn) gösterir.',
    ...profiles.map(person),
    `${copy.team.rulesTitle}: ${copy.team.rules.map((rule, index) => `${index + 1}) ${plain(rule)}`).join(' ')}`,
    '',
    '# Ekibin ve bu sitenin politikaları',
    'Almancası olmayan metinler İngilizce açılır. Taslaklar ekip incelemesinden sonra yürürlüğe girer.',
    ...policies.map((policy) => `- ${policy.tr.title}${policy.draft ? ' (taslak)' : ''} ${button(`site-${policy.key}`, (language) => {
      const code = policyLanguage(language, policy);
      return { label: policy[code].title, href: site(policyPath(code, policy)) };
    })}`),
    '',
    '# İletişim ve destek',
    `Konular: ${Object.values(copy.contact.form.topics).join(', ')}. ${plain(copy.contact.form.note)} E-posta adresi iletişim sayfasında, doğrulamadan sonra görünür.`,
    `${copy.contact.elsewhere}: GitHub ${button('github', () => ({ label: 'GitHub', href: github }))}, LinkedIn grubu ${button('linkedin', () => ({ label: 'LinkedIn', href: linkedin }))}`,
  ].join('\n');

  if (/[\w.+-]+@[\w-]+\.[\w.-]+/.test(text)) throw new Error('Bot bilgisine e-posta adresi girdi: kaynağı düzelt.');
  if (text.length > MAX_CHARS) throw new Error(`Bot bilgisi çok uzun: ${text.length} > ${MAX_CHARS} karakter.`);
  return text;
}

export async function writeBotKnowledge() {
  const text = botKnowledge();
  await writeFile(join(repoRoot, 'functions', 'knowledge.txt'), `${text}\n`);
  await writeFile(join(repoRoot, 'functions', 'links.json'), `${JSON.stringify(links, null, 1)}\n`);
}
