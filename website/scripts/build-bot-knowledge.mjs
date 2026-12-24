// Sohbet botunun bilgi metnini (functions/knowledge.txt) ve düğmelerini (functions/links.json) üretir; build-site.mjs her
// derlemede çağırır.
// Kaynak sitenin kendi verisidir (projects.mjs, site-content.mjs, team.mjs, policies.mjs); ürünlerin özellikleri
// bot-facts.mjs'teki kısa özetten gelir. Türkçe tek kopya: model ziyaretçinin diline çevirir (İngilizce kopya %15 ucuz ama
// Türkçe yanıtlarda uydurma ve İngilizce terim çıkardı). Metinde adres yoktur, yalnız [[kimlik]] vardır: model kimliği yazar,
// sunucu onu links.json'daki ad ve adresle düğmeye çevirir (functions/src/chat.js).
// Metne e-posta adresi girmez (girerse derleme durur); gizli projeler `projects` dışa aktarımında zaten yoktur.
import { createHash } from 'node:crypto';
import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { facts } from './bot-facts.mjs';
import { documents } from './site-content.mjs';
import { casePath, content, etaText, quarter, github, isPublished, languages, linkedin, policies, policyLanguage, policyLanguages, policyPath, projects, repoRoot, sections } from './ui.mjs';
import { profiles } from './team.mjs';

const MAX_CHARS = 22000; // her karakter her iletide ücretlenir; aşılırsa kaynak metinler kısaltılmalı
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
const productId = (project) => project.name.toLowerCase().replace(/ı/g, 'i').normalize('NFD').replace(/\p{M}/gu, '').replace(/\s+/g, '-');

function money(project) {
  if (project.ads === 'planned' && project.purchases === 'planned') return t.bothPlanned;
  const parts = [project.ads && t.ads[project.ads], project.purchases && t.purchases[project.purchases]].filter(Boolean);
  return parts.length ? parts.join(' ') : t.none;
}

// Site anlatımının parmak izi: bot-facts.mjs'teki özet hangi anlatımdan çıktı.
const fingerprint = (project) => createHash('sha256').update(JSON.stringify([project.story?.tr, project.case?.tr])).digest('hex').slice(0, 12);
export const staleFacts = () => projects.filter((project) => project.slug && facts[project.slug]?.source !== fingerprint(project))
  .map((project) => `${project.slug}: ${fingerprint(project)}`);

function product(project) {
  const docs = documents.find((entry) => entry.slug === project.slug)?.docs ?? [];
  const published = isPublished(project);
  const stage = ['release', 'development'].includes(project.step) ? '' : ` Aşama: ${t.steps[project.step]}.`; // durumla aynıysa yazılmaz
  if (!facts[project.slug]) throw new Error(`bot-facts.mjs: ${project.slug} için bilgi yok.`);
  const lines = [
    `## ${project.name} (${types[project.type]}) ${button(productId(project), (language) => ({ label: project.name, href: site(casePath(language, project)) }))}`,
    `${published ? `${t.statusPublished}, test başvurusu açık.${project.iosEta ? ` iPhone sürümü henüz çıkmadı, App Store için tahmini çıkış: ${plain(quarter(project.iosEta, copy))}.` : ''}` : `Henüz çıkmadı, geliştiriliyor; test başvurusu kapalı. ${project.eta ? `${t.eta}: ${plain(etaText(project, copy))}${project.stores ? ` (${project.stores.join(' ve ')})` : ''}` : `${t.noEta}, yılı da belli değil`}.`}${stage} ${project.version ? `${t.version}: ${project.version}` : t.noVersion}. ${money(project)} ${project.free ? 'İndirmesi ücretsiz.' : 'Fiyat: açıklanmadı.'} ${t.tech}: ${project.tech.join(', ')}.`,
    ...(project.notice ? [`Geçici durum: ${project.notice.tr} (EN: ${project.notice.en} DE: ${project.notice.de}) Bitiş tarihi açıklanmadı. Uygulamayı kullanmak, indirmek ya da giriş yapmak isteyene bunu tek cümleyle söyle, sorusunu da yanıtla.`] : []),
    facts[project.slug].text.trim(),
  ];
  if (docs.length) {
    lines.push(`Belgeler: ${docs.map((doc) => `${copy.documents.kinds[doc.kind]}${doc.draft ? ' (taslak)' : ''} ${button(`${productId(project)}-${doc.kind.toLowerCase()}`, (language) => ({
      label: `${project.name}: ${content[language].documents.kinds[doc.kind]}`,
      href: `/${(doc.links.find(([, code]) => code === language) ?? doc.links.find(([, code]) => code === 'en') ?? doc.links[0])[0]}`,
    }))}`).join(', ')}`);
  }
  return lines.join('\n');
}

// Belgelerin dilleri: çoğu Türkçe ve İngilizce, yalnız farklı olanlar sayılır.
function documentLanguages() {
  const all = [
    ...documents.flatMap((entry) => entry.docs.map((doc) => [`${projects.find(({ slug }) => slug === entry.slug)?.name} ${copy.documents.kinds[doc.kind]}`, doc.links.map(([, code]) => code)])),
    ...policies.map((policy) => [`sitenin ${policy.tr.title}`, policyLanguages(policy)]),
  ];
  const named = (list) => list.map(([name]) => name).join(', ');
  return `${named(all.filter(([, codes]) => !codes.includes('tr')))} yalnız İngilizce, öteki belgeler Türkçe ve İngilizce. Almancası da olanlar: ${named(all.filter(([, codes]) => codes.includes('de')))}.`;
}

const person = (profile) => [
  `- ${profile.name}: ${profile.tr}`,
  profile.note ? `, ${profile.note.tr}` : '',
  profile.handle || profile.linkedin ? '' : ` [[${pageIds.team}]]`,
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
    `${copy.about.codeTitle}: ${copy.about.languages.map(([, name, tool]) => `${name} (${tool})`).join(', ')}.`,
    `Kodu yapay zekâ mı yazıyor: ${plain(copy.about.ai[1])}`,
    '',
    '# Sayfalar',
    sections.map((key) => `${copy[key].label} ${button(pageIds[key], (language) => ({ label: content[language][key].label, href: site(content[language][key].path) }))}`).join(', '),
    '',
    '# Ürünler',
    `Test başvurusu: iletişim sayfasındaki formdan "${copy.contact.form.topics.test}" konusu seçilir. ${t.testNote}`,
    'Çıkış çeyrekleri tahmindir, kesin gün yok. App Store’da henüz ürünümüz yok; iPhone sürümü yalnız maddesinde App Store yazanlara gelecek. Uygulamalar, Block Splash ve Last Hope için iPad, bilgisayar ya da web sürümü duyurulmadı. Öteki oyunların platformu biliniyorsa maddesinde yazar.',
    ...Object.entries({ apps: 'uygulamalar', games: 'oyunlar', engine: 'oyun motoru' }).map(([type, label]) => {
      const names = (published) => listed.filter((project) => project.type === type && isPublished(project) === published).map(({ name }) => name).join(', ') || 'yok';
      return `Çıkmış ${label}: ${names(true)}. Henüz çıkmamış: ${names(false)}.`;
    }),
    'Bilgi yok, ekip yanıtlar: dışarıya iş yapma ve ücreti, staj ve iş başvurusu, iş birliği, bağış, hediyelik ürün, ön sipariş, kullanıcı ve okul sayısı, OkulNet’in okula maliyeti, OkulNet’te not ve karne, ResVasyon’da kapora ve gelmeyenden ücret alınıp alınmadığı, bir hatanın bilinip bilinmediği, güvenlik açığı bildirene ödül verilip verilmediği.',
    'TiltMatch ve OkulNet oyun değil, uygulamadır.',
    ...listed.map(product),
    '',
    '# Ekip',
    'Kişinin işareti onun herkese açık profil düğmelerini (GitHub, LinkedIn) gösterir.',
    'Bütün projeleri AM0 ekibi yapar. “Bunu kim yaptı?” sorusuna AM0 ekibi de; hiçbir projeyi bir kişiye bağlama.',
    ...profiles.map(person),
    `Unvanlar (EN / DE): ${[...new Map(profiles.map((profile) => [profile.tr, `${profile.tr} = ${profile.en} / ${profile.de}`])).values()].join('; ')}.`,
    `${copy.team.rulesTitle}: ${copy.team.rules.map((rule, index) => `${index + 1}) ${plain(rule)}`).join(' ')}`,
    '',
    '# Ekibin ve bu sitenin politikaları',
    documentLanguages(),
    'Almancası olmayan metinler İngilizce açılır. Taslaklar ekip incelemesinden sonra yürürlüğe girer; taslak yazmayanlar yürürlüktedir.',
    ...policies.map((policy) => `- ${policy.tr.title}${policy.draft ? ' (taslak)' : ''} ${button(`site-${policy.key}`, (language) => {
      const code = policyLanguage(language, policy);
      return { label: policy[code].title, href: site(policyPath(code, policy)) };
    })}`),
    '',
    '# İletişim ve destek',
    `Konular: ${Object.values(copy.contact.form.topics).join(', ')}. ${plain(copy.contact.form.note)} Oradan gönderilmeyen mesaj bize ulaşmaz; yanıt gelmediyse önce gönderilmiş postalarına bak. E-posta adresi iletişim sayfasında, doğrulamadan sonra görünür. Form çalışmazsa o adrese ya da LinkedIn grubundan yazılır.`,
    `${copy.contact.elsewhere}: GitHub ${button('github', () => ({ label: 'GitHub', href: github }))}, LinkedIn grubu ${button('linkedin', () => ({ label: 'LinkedIn', href: linkedin }))}`,
  ].join('\n');

  if (/[\w.+-]+@[\w-]+\.[\w.-]+/.test(text)) throw new Error('Bot bilgisine e-posta adresi girdi: kaynağı düzelt.');
  if (text.length > MAX_CHARS) throw new Error(`Bot bilgisi çok uzun: ${text.length} > ${MAX_CHARS} karakter.`);
  return text;
}

export async function writeBotKnowledge() {
  for (const entry of staleFacts()) console.warn(`UYARI: site anlatımı değişti, bot-facts.mjs özetini gözden geçir → ${entry}`);
  const text = botKnowledge();
  await writeFile(join(repoRoot, 'functions', 'knowledge.txt'), `${text}\n`);
  await writeFile(join(repoRoot, 'functions', 'links.json'), `${JSON.stringify(links, null, 1)}\n`);
}
