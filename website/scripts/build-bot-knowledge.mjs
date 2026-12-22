// Sohbet botunun bilgi metnini üretir: functions/knowledge.txt (build-site.mjs her derlemede çağırır).
// Kaynak yalnız sitenin kendi verisidir (projects.mjs + project-stories.mjs, site-content.mjs, team.mjs, policies.mjs);
// elle kopya tutulmaz. Türkçe tek kopya: model ziyaretçinin diline çevirir. Yollar üç dilde verilir.
// Metne e-posta adresi girmez (girerse derleme durur); gizli projeler `projects` dışa aktarımında zaten yoktur.
import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { documents } from './site-content.mjs';
import { bySlug, casePath, company, content, github, isPublished, languages, linkedin, policies, policyLanguages, policyPath, projects, repoRoot, sections } from './ui.mjs';
import { profiles } from './team.mjs';

const MAX_CHARS = 32000; // sistem istemi ucuz kalsın; aşılırsa kaynak metinler kısaltılmalı
const copy = content.tr;
const entities = { '&amp;': '&', '&nbsp;': ' ', '&shy;': '', '&lt;': '<', '&gt;': '>', '&quot;': '"' };
const plain = (text) => String(text).replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, (entity) => entities[entity] ?? ' ').replace(/\s+/g, ' ').trim();
const site = (path) => path ? `/${path}/` : '/';
const paths = (pick) => languages.map((language) => `${language.toUpperCase()} ${pick(language)}`).join(' · ');
const types = { apps: 'Uygulama', games: 'Oyun', engine: 'Oyun motoru' };

function money(project) {
  const t = copy.projects.case;
  if (project.ads === 'planned' && project.purchases === 'planned') return t.bothPlanned;
  const parts = [project.ads && t.ads[project.ads], project.purchases && t.purchases[project.purchases]].filter(Boolean);
  return parts.length ? parts.join(' ') : t.none;
}

function product(project) {
  const t = copy.projects.case;
  const story = project.story?.tr;
  const brief = project.case?.tr;
  const docs = documents.find((entry) => entry.slug === project.slug)?.docs ?? [];
  const lines = [
    `## ${project.name} (${types[project.type]})`,
    `Sayfa: ${paths((language) => site(casePath(language, project)))}`,
    `Özet: ${plain(project.tr)}`,
    `Durum: ${isPublished(project) ? t.statusPublished : `${t.statusDevelopment}; ${t.notYet.toLowerCase()}. ${t.eta}: ${project.eta}`}. Aşama: ${t.steps[project.step]}. ${project.version ? `${t.version}: ${project.version}` : t.noVersion}.`,
    `Test katılımı: ${isPublished(project) ? `İletişim sayfasındaki formdan "Test katılımı" konusu seçilir. ${t.testNote}` : t.testClosed}`,
    `${t.money}: ${money(project)}`,
    `${t.tech}: ${project.tech.join(', ')}`,
  ];
  if (story) {
    lines.push(`Ne işe yarar: ${plain(story.intro)}`);
    for (const section of Object.values(story.sections)) {
      const items = (section.items ?? []).map(([title, text]) => `${plain(title)}: ${plain(text)}`).join(' ');
      lines.push(`- ${plain(section.title)} ${plain([section.text, items].filter(Boolean).join(' '))}`);
    }
  } else if (brief) {
    lines.push(`Ne işe yarar: ${plain(brief.solution)}`, ...brief.features.map((feature) => `- ${plain(feature)}`));
  }
  if (docs.length) {
    lines.push(`Belgeler: ${docs.map((doc) => `${copy.documents.kinds[doc.kind]}${doc.draft ? ' (taslak)' : ''} /${doc.links[0][0]}`).join(' · ')}`);
  }
  return lines.join('\n');
}

const person = (profile) => [
  `- ${profile.name}: ${profile.tr}`,
  profile.note ? ` (${profile.note.tr})` : '',
  profile.handle ? ` · GitHub: https://github.com/${profile.handle}` : '',
  profile.linkedin ? ` · LinkedIn: ${profile.linkedin}` : '',
].join('');

export function botKnowledge() {
  const text = [
    '# AM0 Devs',
    plain(copy.about.intro),
    `Kuruluş: ${company.founded}. Site dilleri: Türkçe, İngilizce, Almanca.`,
    ...['apps', 'games', 'engine'].map((key) => `${copy.about[key].title}: ${plain(copy.about[key].text)}`),
    ...copy.about.languages.map(([, name, text]) => `${name}: ${plain(text)}`),
    ...copy.about.tech.map(([name, text]) => `${name}: ${plain(text)}`),
    ...Object.entries(copy.about.examples).map(([slug, text]) => `${bySlug(slug).name}: ${plain(text)}`),
    '',
    '# Sayfalar',
    ...sections.map((key) => `- ${copy[key].label}: ${paths((language) => site(content[language][key].path))}`),
    '',
    '# Ürünler',
    ...projects.filter((project) => project.slug).map(product),
    '',
    '# Ekip',
    `${plain(copy.team.heading)} ${plain(copy.team.intro)} Sayfa: ${site(copy.team.path)}`,
    ...profiles.map(person),
    `${copy.team.rulesTitle}: ${copy.team.rules.map((rule, index) => `${index + 1}) ${plain(rule)}`).join(' ')}`,
    '',
    '# Politikalar ve belgeler',
    `Tüm politikalar ve uygulama belgeleri: ${paths((language) => site(content[language].documents.path))}. Almancası olmayan metinler İngilizce açılır. "Taslak" yazan metinler ekip incelemesinden sonra yürürlüğe girer.`,
    ...policies.map((policy) => `- ${policy.tr.title}${policy.draft ? ' (taslak)' : ''}: ${policyLanguages(policy).map((language) => `${language.toUpperCase()} ${site(policyPath(language, policy))}`).join(' · ')}. ${plain(policy.tr.description)}`),
    '',
    '# İletişim ve destek',
    `İletişim sayfası: ${paths((language) => site(content[language].contact.path))}. ${plain(copy.contact.description)}`,
    `Konular: ${Object.values(copy.contact.form.topics).join(', ')}. ${plain(copy.contact.form.note)} E-posta adresi iletişim sayfasında, doğrulamadan sonra görünür.`,
    `${copy.contact.elsewhere}: GitHub ${github} (${copy.contact.github}) · LinkedIn ${linkedin} (${copy.contact.linkedin}).`,
    `Güvenlik açığı bildirimi: ${site(policyPath('tr', policies.find((policy) => policy.key === 'security')))}`,
  ].join('\n');

  if (/[\w.+-]+@[\w-]+\.[\w.-]+/.test(text)) throw new Error('Bot bilgisine e-posta adresi girdi: kaynağı düzelt.');
  if (text.length > MAX_CHARS) throw new Error(`Bot bilgisi çok uzun: ${text.length} > ${MAX_CHARS} karakter.`);
  return text;
}

export const writeBotKnowledge = async () => writeFile(join(repoRoot, 'functions', 'knowledge.txt'), `${botKnowledge()}\n`);
