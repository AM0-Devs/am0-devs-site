// Sohbet botunun bilgi metnini üretir: functions/knowledge.txt (build-site.mjs her derlemede çağırır).
// Kaynak yalnız sitenin kendi verisidir (projects.mjs + project-stories.mjs, site-content.mjs, team.mjs, policies.mjs);
// elle kopya tutulmaz. Türkçe tek kopya: model ziyaretçinin diline çevirir (İngilizce kopya %15 ucuz ama Türkçe yanıtlarda
// uydurma ve İngilizce terim çıkardı). Metin her iletide ücretlenir: yinelenen bilgi bir kez yazılır, bilgi taşımayan
// bölüm başlıkları atılır. Yollar üç dilde ve tam verilir; kalıptan türetince model yanlış yol yazabiliyor.
// Metne e-posta adresi girmez (girerse derleme durur); gizli projeler `projects` dışa aktarımında zaten yoktur.
import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { documents } from './site-content.mjs';
import { casePath, content, github, isPublished, languages, linkedin, policies, policyLanguages, policyPath, projects, repoRoot, sections } from './ui.mjs';
import { profiles } from './team.mjs';

const MAX_CHARS = 20000; // her karakter her iletide ücretlenir; aşılırsa kaynak metinler kısaltılmalı
const entities = { '&amp;': '&', '&nbsp;': ' ', '&shy;': '', '&lt;': '<', '&gt;': '>', '&quot;': '"' };
const plain = (text) => String(text).replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, (entity) => entities[entity] ?? ' ').replace(/\s+/g, ' ').trim();
const site = (path) => path ? `/${path}/` : '/';
const paths = (pick) => languages.map((language) => `${language.toUpperCase()} ${pick(language)}`).join(' · ');
const types = { apps: 'uygulama', games: 'oyun', engine: 'oyun motoru' };
const copy = content.tr;
const t = copy.projects.case;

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
    `## ${project.name} (${types[project.type]})`,
    `Sayfa: ${paths((language) => site(casePath(language, project)))}`,
    plain(project.tr),
    `${published ? `${t.statusPublished}, test başvurusu açık.` : `${t.statusDevelopment}, henüz yayında değil, test başvurusu kapalı. ${t.eta}: ${project.eta}.`}${stage} ${project.version ? `${t.version}: ${project.version}` : t.noVersion}. ${money(project)} Fiyat: sitede yazmıyor. ${t.tech}: ${project.tech.join(', ')}.`,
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
    lines.push(`Belgeler: ${docs.map((doc) => `${copy.documents.kinds[doc.kind]}${doc.draft ? ' (taslak)' : ''} /${doc.links[0][0]}`).join(' · ')}`);
  }
  return lines.join('\n');
}

const person = (profile) => [
  `- ${profile.name}: ${profile.tr}`,
  profile.note ? `, ${profile.note.tr}` : '',
  profile.handle ? ` · https://github.com/${profile.handle}` : '',
  profile.linkedin ? ` · ${decodeURI(profile.linkedin)}` : '',
].join('');

export function botKnowledge() {
  const text = [
    '# AM0 Devs',
    plain(copy.about.intro),
    ...['apps', 'games', 'engine'].map((key) => plain(copy.about[key].text)),
    `${copy.about.codeTitle}: ${copy.about.languages.map(([, name]) => name).join(', ')}.`,
    ...copy.about.tech.map(([name, text]) => `${name}: ${plain(text)}`),
    '',
    '# Sayfalar',
    ...sections.map((key) => `- ${copy[key].label}: ${paths((language) => site(content[language][key].path))}`),
    '',
    '# Ürünler',
    `Test başvurusu: iletişim sayfasındaki formdan "${copy.contact.form.topics.test}" konusu seçilir. ${t.testNote}`,
    ...projects.filter((project) => project.slug).map(product),
    '',
    '# Ekip',
    ...profiles.map(person),
    `${copy.team.rulesTitle}: ${copy.team.rules.map((rule, index) => `${index + 1}) ${plain(rule)}`).join(' ')}`,
    '',
    '# Ekibin ve bu sitenin politikaları',
    'Almancası olmayan metinler İngilizce açılır. Taslaklar ekip incelemesinden sonra yürürlüğe girer.',
    ...policies.map((policy) => `- ${policy.tr.title}${policy.draft ? ' (taslak)' : ''}: ${policyLanguages(policy).map((language) => `${language.toUpperCase()} ${site(policyPath(language, policy))}`).join(' · ')}`),
    '',
    '# İletişim ve destek',
    `Konular: ${Object.values(copy.contact.form.topics).join(', ')}. ${plain(copy.contact.form.note)} E-posta adresi iletişim sayfasında, doğrulamadan sonra görünür.`,
    `${copy.contact.elsewhere}: GitHub ${github} · LinkedIn grubu ${linkedin}`,
  ].join('\n');

  if (/[\w.+-]+@[\w-]+\.[\w.-]+/.test(text)) throw new Error('Bot bilgisine e-posta adresi girdi: kaynağı düzelt.');
  if (text.length > MAX_CHARS) throw new Error(`Bot bilgisi çok uzun: ${text.length} > ${MAX_CHARS} karakter.`);
  return text;
}

export const writeBotKnowledge = async () => writeFile(join(repoRoot, 'functions', 'knowledge.txt'), `${botKnowledge()}\n`);
