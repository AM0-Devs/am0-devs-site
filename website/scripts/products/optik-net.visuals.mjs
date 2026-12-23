// Optik Net görselleri. Ekranlar uygulamanın kodundan (MainActivity.kt, StudentCard.kt) aynı ölçü, renk ve metinle kurulur;
// net, puan, sıra ve analiz sayıları uygulamadaki kurallarla (Scoring.kt, PracticeScore.kt, ExamAnalysis.kt) burada hesaplanır.
// Öğrenciler ve cevaplar örnektir. Optik kâğıdı AM0'ın kendi çizimidir. Etkileşim: brand/products/optik-net.js, önek `ox-`.
const T = {
  tr: {
    hero: 'Örnek veriyle çalışan önizleme. “Sonucu kaydet”e dokun, sonra “Yeni optik tara” ile baştan dene.',
    sheet: 'Doldurulmuş örnek optik kâğıdı: öğrenci numarası, kitapçık ve dört testin cevap baloncukları.',
    read: 'Kâğıt okundu: {net} net.', saved: 'Sonuç kaydedildi.', stage: 'Örnek optik kâğıdı ve telefonda Optik Net kontrol ekranı: dört testin neti ve net önizlemesi 77,00.',
    kind: 'Deneme türü', kinds: ['TYT · AYT', 'LGS'], key: 'Anahtar', q: 'Soru', bubble: '{q}. soru, {c} şıkkı', cancelled: 'İptal', clear: 'İşaretleri sil',
    say: { right: '{q}. soru doğru: +1 net.', wrong: '{q}. soru yanlış: −{p} net.', double: '{q}. soruda iki işaret var, yanlış sayılır: −{p} net.', blank: '{q}. soru boş, neti etkilemez.', off: '{q}. soru iptal, hiç hesaba katılmaz.', start: 'Dört yanlış bir doğruyu götürür. 7. soruda iki işaret var, yanlış sayılır.', start3: 'Üç yanlış bir doğruyu götürür. 7. soruda iki işaret var, yanlış sayılır.', empty: 'Kâğıt boş. Baloncuklara dokunarak işaretle.' },
    right: 'doğru', wrong: 'yanlış', blank: 'boş', lost: 'yanlışların götürdüğü',
    strip: 'Kâğıttaki Fen Bilimleri sütunu; 7. ve 12. sorunun işareti belirsiz.', again: 'Baştan', screen: 'Optik Net uygulama ekranı',
    sort: ['otomatik kaydedildi', 'zaten kayıtlı, atlandı', 'kontrol ekranına geldi'], sortLabel: 'Örnek: 32 sayfalık bir aktarma',
    lgs: ['Sözel', 'Sayısal'], lgsBtn: 'Sayısal kâğıdı da okut', lgsDone: 'İki kâğıt tek öğrencide birleşti: {net} net.',
    panels: 'Sonuç ekranları: öğrenci sonuçları, öğrenci gelişimi, soru analizi, sınıf ve şube analizi',
    pick: 'Karnede bir testi öne çıkar', cls: 'Sınıf ortalaması', all: 'Genel ortalama', card: 'Örnek öğrenci karnesi, tek A4 sayfa: toplam net 77,00, genel sıra, sınıf sırası, TYT puanı 356,50, ders tablosu ve bütün cevaplar.',
    legend: ['doğru', 'yanlış', 'boş', 'sayılmaz'], extra: '21–25 ek felsefe sorularıdır; yalnız din muafiyeti işaretli öğrencide sayılır.',
  },
  en: {
    hero: 'A preview with sample data. Tap “Sonucu kaydet” (save), then “Yeni optik tara” (scan again). The app itself is in Turkish.',
    sheet: 'A filled-in sample answer sheet: student number, booklet, and the answer bubbles of four tests.',
    read: 'Sheet read: net score {net}.', saved: 'Result saved.', stage: 'A sample answer sheet and a phone with the Optik Net check screen: net scores for four tests and a total of 77.00.',
    kind: 'Exam type', kinds: ['TYT · AYT', 'LGS'], key: 'Key', q: 'Question', bubble: 'Question {q}, choice {c}', cancelled: 'Void', clear: 'Clear marks',
    say: { right: 'Question {q} is correct: +1 net.', wrong: 'Question {q} is wrong: −{p} net.', double: 'Question {q} has two marks and counts as wrong: −{p} net.', blank: 'Question {q} is blank and doesn’t change the net.', off: 'Question {q} is void and isn’t counted at all.', start: 'Four wrong answers cancel one correct one. Question 7 has two marks, so it counts as wrong.', start3: 'Three wrong answers cancel one correct one. Question 7 has two marks, so it counts as wrong.', empty: 'The sheet is empty. Tap the bubbles to mark it.' },
    right: 'correct', wrong: 'wrong', blank: 'blank', lost: 'cancelled by wrong answers',
    strip: 'The science column on the paper; the marks for questions 7 and 12 are unclear.', again: 'Start over', screen: 'Optik Net app screen, in Turkish',
    sort: ['saved automatically', 'already saved, skipped', 'sent to the check screen'], sortLabel: 'Example: importing 32 pages',
    lgs: ['Verbal', 'Numeric'], lgsBtn: 'Read the numeric sheet too', lgsDone: 'Both sheets joined under one student: net {net}.',
    panels: 'Result screens: student results, student progress, question analysis, class analysis',
    pick: 'Highlight a test on the card', cls: 'Class average', all: 'Overall average', card: 'Sample report card on one A4 page: total net 77.00, overall rank, class rank, TYT score 356.50, a table of courses, and every answer.',
    legend: ['correct', 'wrong', 'blank', 'not counted'], extra: 'Questions 21–25 are extra philosophy questions. They count only for students marked as exempt from religion class.',
  },
  de: {
    hero: 'Eine Vorschau mit Beispieldaten. Tippe auf „Sonucu kaydet“ (speichern), dann auf „Yeni optik tara“ (neu scannen). Die App selbst ist auf Türkisch.',
    sheet: 'Ein ausgefüllter Beispiel-Antwortbogen: Schülernummer, Heft und die Antwortkreise von vier Tests.',
    read: 'Bogen gelesen: {net} Nettopunkte.', saved: 'Ergebnis gespeichert.', stage: 'Ein Beispiel-Antwortbogen und ein Smartphone mit der Prüfansicht von Optik Net: Nettopunkte für vier Tests, zusammen 77,00.',
    kind: 'Prüfungsart', kinds: ['TYT · AYT', 'LGS'], key: 'Lösung', q: 'Frage', bubble: 'Frage {q}, Antwort {c}', cancelled: 'Entfällt', clear: 'Alles löschen',
    say: { right: 'Frage {q} ist richtig: +1 Nettopunkt.', wrong: 'Frage {q} ist falsch: −{p} Nettopunkte.', double: 'Frage {q} hat zwei Markierungen und zählt als falsch: −{p} Nettopunkte.', blank: 'Frage {q} ist leer und ändert nichts.', off: 'Frage {q} entfällt und wird nicht gewertet.', start: 'Vier falsche Antworten heben eine richtige auf. Frage 7 hat zwei Markierungen und zählt deshalb als falsch.', start3: 'Drei falsche Antworten heben eine richtige auf. Frage 7 hat zwei Markierungen und zählt deshalb als falsch.', empty: 'Der Bogen ist leer. Tippe auf die Kreise, um zu markieren.' },
    right: 'richtig', wrong: 'falsch', blank: 'leer', lost: 'durch falsche Antworten verloren',
    strip: 'Die Spalte für Naturwissenschaften auf dem Bogen; die Markierungen der Fragen 7 und 12 sind unklar.', again: 'Von vorn', screen: 'App-Ansicht von Optik Net, auf Türkisch',
    sort: ['automatisch gespeichert', 'schon gespeichert, übersprungen', 'zur Prüfansicht geschickt'], sortLabel: 'Beispiel: Import von 32 Seiten',
    lgs: ['Sprachteil', 'Mathe und Natur'], lgsBtn: 'Auch den zweiten Bogen lesen', lgsDone: 'Beide Bögen gehören jetzt zu einer Person: {net} Nettopunkte.',
    panels: 'Ergebnisansichten: Ergebnisse, Entwicklung, Fragenanalyse, Klassenanalyse',
    pick: 'Einen Test auf dem Blatt hervorheben', cls: 'Klassenschnitt', all: 'Gesamtschnitt', card: 'Beispiel-Ergebnisblatt auf einer A4-Seite: 77,00 Nettopunkte, Gesamtrang, Klassenrang, TYT-Punktzahl 356,50, Fächertabelle und alle Antworten.',
    legend: ['richtig', 'falsch', 'leer', 'zählt nicht'], extra: 'Die Fragen 21–25 sind zusätzliche Philosophiefragen. Sie zählen nur bei Befreiung vom Religionsunterricht.',
  },
};
const text = (ctx) => T[ctx.language];
const attr = (value) => JSON.stringify(value).replaceAll('&', '&amp;').replaceAll("'", '&#39;');
const r1 = (v) => Math.round(v * 10) / 10;
const fmt = (v) => v.toFixed(2).replace('.', ',');
const pct = (v) => `%${Math.round(v * 100)}`;
const sum = (list) => list.reduce((a, b) => a + b, 0);
const avg = (list) => sum(list) / list.length;
const range = (n, f = (i) => i) => Array.from({ length: n }, (_, i) => f(i));

// ---------- Kurallar ----------
const TESTS = ['Türkçe', 'Sosyal Bilimler', 'Temel Matematik', 'Fen Bilimleri'];
const ROWS = [40, 25, 40, 20]; // Sosyal'de 21-25 ek felsefe: yalnız muaf öğrencide sayılır
const COURSES = [[1, 1, 5, 'Tarih'], [1, 6, 10, 'Coğrafya'], [1, 11, 15, 'Felsefe'], [1, 16, 20, 'Din Kültürü'], [3, 1, 7, 'Fizik'], [3, 8, 14, 'Kimya'], [3, 15, 20, 'Biyoloji']];
const counts = (test, q) => test !== 1 || q <= 20;
const asked = [40, 20, 40, 20];
const stat = (D, Y, B, penalty = 4) => ({ D, Y, B, net: D - Y / penalty });
const score = (key, marks, test, first = 1, last = key.length) => {
  let D = 0, Y = 0, B = 0;
  for (let i = first - 1; i < last; i++) if (counts(test, i + 1)) { if (marks[i] === '.') B++; else if (marks[i] === key[i]) D++; else Y++; }
  return stat(D, Y, B);
};
const estimate = (nets) => 100 + 4 * sum([33, 17, 33, 17].map((w, i) => w * nets[i] / asked[i]));

// ---------- Örnek sınıf: 32 öğrenci, tohumlu ----------
const rng = (seed) => () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const rand = rng(41);
const pick = (list) => list[Math.floor(rand() * list.length)];
const makeKey = () => ROWS.map((n) => range(n, () => pick([...'ABCDE'])).join(''));
const KEYS = { A: makeKey(), B: makeKey() };
const other = (letter) => pick([...'ABCDE'].filter((c) => c !== letter));
const shuffled = (list) => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// Örnek Öğrenci: 32D 4Y 4B, 14D 4Y 2B, 24D 8Y 8B, 12D 4Y 4B = 77,00 net. Fen 7 ve 12 doğru (kontrol bölümünde okunamayanlar).
const plan = [[32, 4, 4], [14, 4, 2], [24, 8, 8], [12, 4, 4]].map(([D, Y, B], test) => {
  let kinds;
  do kinds = shuffled([...'D'.repeat(D), ...'Y'.repeat(Y), ...'B'.repeat(B)]); while (test === 3 && (kinds[6] !== 'D' || kinds[11] !== 'D'));
  return kinds;
});
const ME = { number: '1204', name: 'Örnek Öğrenci', group: '12 / A', book: 'A', marks: ROWS.map((n, test) => range(n, (i) => ({ D: KEYS.A[test][i], Y: other(KEYS.A[test][i]) })[plan[test][i]] ?? '.').join('')) };
const hard = { A: ROWS.map((n) => range(n, () => rand() * .7 - .35)), B: ROWS.map((n) => range(n, () => rand() * .7 - .35)) };
const trap = { A: KEYS.A.map((k) => [...k].map(other)), B: KEYS.B.map((k) => [...k].map(other)) };
const students = [ME, ...range(31, (i) => {
  const group = ['12 / A', '12 / B', '12 / C'][(i + 1) % 3];
  const book = i % 2 ? 'A' : 'B';
  const level = .5 + rand() * .22 + { '12 / A': .05, '12 / B': .02, '12 / C': -.05 }[group];
  const marks = ROWS.map((n, test) => range(n, (q) => {
    if (test === 1 && q >= 20) return '.';
    if (rand() < level - (test === 2 ? .12 : test === 3 ? .16 : 0) - hard[book][test][q]) return KEYS[book][test][q];
    return rand() < .5 ? '.' : rand() < .55 ? trap[book][test][q] : other(KEYS[book][test][q]);
  }).join(''));
  return { number: String(1181 + i * 3 + (i > 7 ? 1 : 0)), name: '', group, book, marks };
})];
for (const s of students) { s.stats = TESTS.map((_, t) => score(KEYS[s.book][t], s.marks[t], t)); s.nets = s.stats.map((x) => x.net); s.net = sum(s.nets); }
students.sort((a, b) => b.net - a.net);
const overall = TESTS.map((_, t) => avg(students.map((s) => s.nets[t])));
const mean = avg(students.map((s) => s.net));
const groups = [...new Set(students.map((s) => s.group))].map((name) => students.filter((s) => s.group === name)).map((list) => ({ name: list[0].group, size: list.length, net: avg(list.map((s) => s.net)), best: Math.max(...list.map((s) => s.net)), nets: TESTS.map((_, t) => avg(list.map((s) => s.nets[t]))) })).sort((a, b) => b.net - a.net);
const questions = ['A', 'B'].flatMap((book) => { const list = students.filter((s) => s.book === book); return ROWS.flatMap((n, test) => range(n, (i) => {
  if (!counts(test, i + 1)) return null;
  const key = KEYS[book][test][i]; const picked = {}; let D = 0, Y = 0;
  for (const s of list) { const m = s.marks[test][i]; if (m === key) D++; else if (m !== '.') { Y++; picked[m] = (picked[m] ?? 0) + 1; } }
  return { book, test, number: i + 1, key, right: D / list.length, wrong: Y / list.length, common: Object.entries(picked).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0]?.[0] };
}).filter(Boolean)); });
const EXAM = 'Aralık TYT denemesi';

// ---------- Uygulama parçaları (360 dp genişlik; --dp) ----------
const btn = (label, kind = '', { tag = 'button', attrs = '' } = {}) => `<${tag}${tag === 'button' ? ' type="button"' : ''} class="ox-b${kind ? ` is-${kind}` : ''}"${attrs}>${label}</${tag}>`;
const fake = (label, kind) => btn(label, kind, { tag: 'span' });
const go = (label, id, kind) => btn(label, kind, { tag: 'a', attrs: ` href="#${id}"` });
const bar = (title, back = true) => `<div class="ox-bar">${back ? '<i aria-hidden="true">‹</i>' : ''}<b>${title}</b></div>`;
const card = (body, kind = '') => `<div class="ox-c${kind ? ` is-${kind}` : ''}">${body}</div>`;
const head = (value, size = 22) => `<p class="ox-h" style="--fs:${size}">${value}</p>`;
const cap = (value) => `<p class="ox-m">${value}</p>`;
const pair = (...items) => `<div class="ox-pair">${items.join('')}</div>`;
const screen = (name, title, body, shown = true) => `<div class="ox-scr" data-scr="${name}"${shown ? '' : ' hidden'}>${bar(title)}<div class="ox-body">${body}</div></div>`;
const line = (name, s, cls = '') => `<p class="ox-line${cls}"><b>${name}</b><span>${s.D}D ${s.Y}Y ${s.B}B  ·  ${fmt(s.net)}</span></p>`;
const meter = (share) => `<i class="ox-meter" style="--v:${r1(share * 100)}%"></i>`;
const phone = (ctx, body, attrs = '') => `<div class="ox-phone phone-frame" role="group" aria-label="${text(ctx).screen}"${attrs}><div class="ox-app" lang="tr">${body}</div></div>`;

const examScreen = (shown) => screen('exam', 'Deneme sınavı', `
  ${card(`${head(EXAM)}${cap('TYT')}<p class="ox-strong">32 öğrenci  ·  2 kitapçık anahtarı</p>`, 'hero')}
  ${card(`${head('Deneme cevap anahtarı')}${cap('Hazır kitapçıklar  ·  A  B')}${go('Fotoğraf veya PDF ekle', 'read', 'main')}${go('Anahtarları düzenle', 'read')}`)}
  ${card(`${btn('Optik tara', 'main', { attrs: ' data-scan' })}${btn('Fotoğraf seç', '', { attrs: ' data-scan' })}${go('Tarayıcıdan aktar (PDF, görüntü, klasör)', 'import')}${cap('Sorunsuz okunan optikler otomatik kaydedilir, şüpheli olanlar incelemene gelir.')}`)}
  ${card(`${btn('Sonuçları görüntüle', '', { attrs: ' data-to="results"' })}`)}`, shown);

const field = (label, value, more = '') => `<div class="ox-f"><b>${label}</b><span${more}>${value}</span></div>`;
const search = card(field('Öğrenci ara', ME.number)); // liste numaraya göre süzülmüş
// Optik kontrolü. unread: okunamayan Fen sorusu sayısı; row: ders satırı üretici (düğme ya da düz).
const reviewScreen = ({ unread = 0, row, save, shown = true }) => screen('review', 'Optik kontrolü', `
  ${card(`${head('Öğrenci ve kitapçık')}${cap('Otomatik bulunan cevap alanları')}
    ${field('Ad soyad', ME.name)}
    <div class="ox-fields">${field('Öğrenci numarası', ME.number)}${field('Sınıf', '12')}${field('Şube', 'A')}</div>
    ${field('Kitapçık', 'A', ' class="is-select"')}`)}
  ${card(`${head('Cevapları kontrol et')}<p class="ox-sum${unread ? ' is-warn' : ''}" data-sum${unread ? ' aria-live="polite"' : ''}>${unread ? `${unread} soru okunamadı. Okunamayan soruları kontrol et.` : `Net önizlemesi ${fmt(ME.net)}`}</p>
    <div class="ox-rows">${TESTS.map((name, t) => row(`${name}  ·  ${unread && t === 3 ? `${unread} soru okunamadı` : `${fmt(ME.nets[t])} net`}`, t)).join('')}</div>`)}
  ${save}`, shown);

const studentCard = (s, rank, actions) => card(`<div class="ox-top"><i data-rank>${rank}.</i><b>${s.name || `Öğrenci ${s.number}`}</b><em data-net>${fmt(s.net)} net</em></div>
  ${cap(`${s.name ? `No ${s.number}  ·  ` : ''}${s.book} kitapçığı`)}${cap(`Sınıf / şube  ${s.group}`)}<p class="ox-m" data-score>TYT tahmini ${fmt(estimate(s.nets))}</p>
  <div class="ox-lines">${TESTS.map((name, t) => line(name, s.stats[t])).join('')}</div>${actions}`);
const studentActions = pair(fake('Ders ayrıntısı'), go('Yanıtları aç', 'review')) + pair(go('Karneyi paylaş', 'card', 'main'), go('Gelişim', 'results'));
const resultsScreen = (shown) => screen('results', 'Öğrenci sonuçları', `
  ${card(`${head(EXAM)}<p class="ox-pale" data-avg>32 öğrenci  ·  Ortalama ${fmt(mean)} net</p>${cap('Tahmini deneme puanları  ·  100–500')}
    ${pair(btn('Yeni optik tara', 'main', { attrs: ' data-scan' }), go('Sonuçları indir', 'card'))}${pair(go('Soru analizi', 'results'), go('Sınıf / şube analizi', 'results'))}`, 'hero')}
  ${search}${studentCard(ME, students.indexOf(ME) + 1, studentActions)}`, shown);

// ---------- Optik kâğıdı: AM0'ın genel çizimi ----------
const PX = 20, PITCH = 13, RH = 10;
const dot = (x, y, r = 4) => `M${r1(x - r)} ${r1(y)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
const bubblePattern = (id, letters = 'ABCDE') => `<pattern id="${id}" width="${PX + letters.length * PITCH + 20}" height="${RH}" patternUnits="userSpaceOnUse">${[...letters].map((c, i) => `<circle cx="${PX + i * PITCH}" cy="5" r="3.9"/><text x="${PX + i * PITCH}" y="7">${c}</text>`).join('')}</pattern>`;
const numbers = (n) => { const xs = [], ys = []; let out = ''; for (let i = 1; i <= n; i++) for (const [k, ch] of [...String(i).padStart(2, ' ')].entries()) if (ch !== ' ') { out += ch; xs.push(k ? 7 : 3); ys.push(i * RH - 2.6); } return `<text class="ox-no" x="${xs.join(' ')}" y="${ys.join(' ')}">${out}</text>`; };
const markX = (letter) => PX + 'ABCDE'.indexOf(letter) * PITCH;
const jitter = (i, k) => ((i * 7 + k * 13) % 9 - 4) / 10;
const column = (test, id, marks, skip = []) => `${range(Math.floor(ROWS[test] / 10), (i) => `<rect class="ox-tint" y="${i * 100 + 50}" width="86" height="50"/>`).join('')}${numbers(ROWS[test])}<rect width="86" height="${ROWS[test] * RH}" fill="url(#${id})"/><path class="ox-pen" d="${[...marks].map((m, i) => (m === '.' || skip.includes(i + 1) ? '' : dot(markX(m) + jitter(i, 1), i * RH + 5 + jitter(i, 2), 3.8))).join('')}"/>`;
const small = (x, y, items, on, pitch = 12, down = false) => items.map((c, i) => { const cx = x + (down ? 0 : i * pitch), cy = y + (down ? i * pitch : 0); return `<circle class="${c === on ? 'ox-pen' : 'ox-ring'}" cx="${cx}" cy="${cy}" r="3.9"/>${c === on ? '' : `<text class="ox-let" x="${cx}" y="${cy + 2}">${c}</text>`}`; }).join('');

const sheet = (ctx, id) => `<svg class="ox-sheet" viewBox="0 0 420 600" role="img" aria-label="${text(ctx).sheet}">
  <defs>${bubblePattern(id)}</defs>
  <path class="ox-reg" d="M12 12h9v9h-9zM399 12h9v9h-9zM12 579h9v9h-9zM399 579h9v9h-9z"/>
  <text class="ox-t1" x="30" y="32">TYT DENEME SINAVI</text><text class="ox-t2" x="30" y="44">Cevap kâğıdı</text>
  <text class="ox-t3" x="30" y="63">AD SOYAD</text><rect class="ox-box" x="30" y="67" width="214" height="20" rx="3"/><text class="ox-hand" x="38" y="82">${ME.name}</text>
  <text class="ox-t3" x="30" y="103">SINIF</text><g>${small(35, 113, ['9', '10', '11', '12'], '12', 13)}</g>
  <text class="ox-t3" x="98" y="103">ŞUBE</text><g>${small(103, 113, [...'ABCDE'], 'A', 13)}</g>
  <text class="ox-t3" x="180" y="103">KİTAPÇIK</text><g>${small(185, 113, [...'ABCD'], 'A', 13)}</g>
  <text class="ox-t3" x="30" y="136">Kurşun kalem kullan. Baloncuğu taşırmadan doldur.</text>
  <text class="ox-t3" x="330" y="26">ÖĞRENCİ NO</text>${[...ME.number].map((d, i) => `<rect class="ox-box" x="${328 + i * 15}" y="30" width="13" height="13" rx="2"/><text class="ox-hand" x="${331.5 + i * 15}" y="40.5" font-size="10">${d}</text>${small(334.5 + i * 15, 51, range(10, String), d, 10, true)}`).join('')}
  ${TESTS.map((name, t) => `<g transform="translate(${26 + t * 95} 176)"><text class="ox-col" x="1" y="-7">${name.toLocaleUpperCase('tr')}</text><path class="ox-rule" d="M0-3H86"/>${column(t, id, ME.marks[t])}</g>`).join('')}
  <rect class="ox-box" x="311" y="396" width="86" height="56" rx="4"/><text class="ox-t3" x="317" y="407">ÖRNEK</text><path class="ox-pen" d="${dot(324, 421)}"/><text class="ox-t3" x="334" y="423.5">Doğru işaret</text><circle class="ox-ring" cx="324" cy="438" r="3.9"/><path class="ox-x" d="M321 435l6 6M327 435l-6 6"/><text class="ox-t3" x="334" y="440.5">Yanlış işaret</text>
  <rect class="ox-box" x="121" y="446" width="86" height="40" rx="4"/><text class="ox-t3" x="127" y="457">İMZA</text>
  <g class="ox-verdict">${TESTS.map((_, t) => { const at = (ok) => [...ME.marks[t]].map((m, i) => (m === '.' || !counts(t, i + 1) || (m === KEYS.A[t][i]) !== ok ? '' : dot(markX(m), i * RH + 5, 5))).join(''); return `<g transform="translate(${26 + t * 95} 176)"><path class="is-ok" d="${at(true)}"/><path class="is-no" d="${at(false)}"/></g>`; }).join('')}</g>
</svg>`;
const paper = (ctx, id) => `<div class="ox-paper">${sheet(ctx, id)}<i class="ox-beam" aria-hidden="true"></i><svg class="ox-corners" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 9V0H12M88 0H100V9M100 91V100H88M12 100H0V91"/></svg></div>`;

// ---------- Açılış ve liste ----------
function hero(ctx) {
  const t = text(ctx);
  return `<div class="ox ox-hero" data-px="optik-net" data-ox-hero data-text='${attr({ read: t.read.replace('{net}', ctx.language === 'en' ? '77.00' : '77,00'), saved: t.saved })}'>
    <div class="ox-scene">${paper(ctx, 'oxh')}
      ${phone(ctx, `${examScreen(false)}
        ${reviewScreen({ row: fake, save: btn('Sonucu kaydet', 'main', { attrs: ' data-to="results"' }) })}
        ${resultsScreen(false)}
        <div class="ox-veil" data-wait hidden><p class="ox-dialog ox-wait"><i></i>Optik okunuyor</p></div>`)}
    </div>
    <p class="ox-note">${t.hero}</p><p class="sr-only" aria-live="polite" data-live></p>
  </div>`;
}
function stage(ctx) {
  return `<div class="ox ox-stage" data-px="optik-net" role="img" aria-label="${text(ctx).stage}">${paper(ctx, 'oxs')}<div class="ox-phone phone-frame"><div class="ox-app" lang="tr">${reviewScreen({ row: fake, save: fake('Sonucu kaydet', 'main') })}</div></div></div>`;
}

// ---------- 1. İşaretle, net değişsin ----------
function read(ctx) {
  const t = text(ctx);
  const sets = [{ penalty: 4, choices: 'ABCDE', key: 'CADEBACB-D', marks: ['C', 'A', 'D', 'E', 'A', '', 'CE', 'B', 'B', 'D'] }, { penalty: 3, choices: 'ABCD', key: 'BDACBADC-A', marks: ['B', 'D', 'A', 'C', 'A', '', 'BD', 'C', 'B', 'A'] }];
  const set = sets[0];
  const verdict = (i) => { const m = set.marks[i]; return set.key[i] === '-' ? 'off' : !m ? 'blank' : m === set.key[i] ? 'right' : 'wrong'; };
  return `<div class="ox ox-read" data-px="optik-net" data-ox-read data-sets='${attr(sets)}' data-text='${attr({ say: t.say, bubble: t.bubble, cancelled: t.cancelled, line: `{r} ${t.right} · {w} ${t.wrong} · {b} ${t.blank}`, dec: ctx.language === 'en' ? '.' : ',' })}'>
    <div class="ox-tabs" role="group" aria-label="${t.kind}">${t.kinds.map((label, i) => `<button type="button" data-kind="${i}" aria-pressed="${!i}">${label}</button>`).join('')}</div>
    <div class="ox-form">
      <p class="ox-form-head"><span>${t.q}</span><span></span><span>${t.key}</span></p>
      <div class="ox-grid" role="group" aria-label="${t.q} 1–10">${set.marks.map((m, i) => `
        <div class="ox-row is-${verdict(i)}" data-row="${i}"><b>${i + 1}</b><span>${[...set.choices].map((c) => `<button type="button" data-c="${c}" aria-pressed="${m.includes(c)}" aria-label="${t.bubble.replace('{q}', i + 1).replace('{c}', c)}"${i || c !== 'A' ? ' tabindex="-1"' : ''}><i>${c}</i></button>`).join('')}</span><em>${set.key[i] === '-' ? t.cancelled : set.key[i]}</em></div>`).join('')}
      </div>
    </div>
    <div class="ox-out">
      <div class="ox-app ox-chip"><div class="ox-c is-hero"><p class="ox-m">Net</p><p class="ox-net" data-net>${ctx.language === 'en' ? '5.50' : '5,50'}</p><p class="ox-pale" data-line>6 ${t.right} · 2 ${t.wrong} · 1 ${t.blank}</p></div></div>
      <p class="ox-sumline" data-formula>6 − 2 / 4 = ${ctx.language === 'en' ? '5.50' : '5,50'}</p>
      <div class="ox-bank" aria-hidden="true">${range(10, (i) => `<i style="--at:${i}"></i>`).join('')}<b data-lost style="--from:55%;--to:60%"></b><b data-kept style="--from:0%;--to:55%"></b></div>
      <ul class="ox-legend"><li class="is-right">${t.right}</li><li class="is-lost">${t.lost}</li></ul>
      <p class="ox-say" aria-live="polite" data-say>${t.say.start}</p>
      <button type="button" class="btn btn-secondary" data-clear>${t.clear}</button>
    </div>
  </div>`;
}

// ---------- 2. Okunamayan soru ----------
function review(ctx) {
  const t = text(ctx);
  const fen = ME.marks[3];
  const [k7, k12] = [KEYS.A[3][6], KEYS.A[3][11]];
  const ghost = 'ABCDE'[('ABCDE'.indexOf(k7) + 2) % 5];
  // 7: dolu ama yanında silinmiş iz; 12: kalem ucuyla hafifçe karalanmış.
  const scratch = (x, y) => `M${x - 3} ${y + 1.5}l2.5-3.5 .5 4 2-4 .8 3.5`;
  const unclear = `<path class="ox-pen" opacity=".8" d="${dot(markX(k7), 65, 3.4)}"/><path class="ox-pen" opacity=".34" d="${dot(markX(ghost), 65.3, 3.8)}"/><path class="ox-scr-line" d="${scratch(markX(k12), 115)}"/>`;
  const col = (id) => `<defs>${bubblePattern(id)}</defs>${column(3, id, fen, [7, 12])}${unclear}`;
  const row = (label, i) => i === 3 ? btn(label, 'warn', { attrs: ' data-open="marks" data-fen' }) : fake(label);
  const marks = `<div class="ox-scr" data-scr="marks" hidden>${bar('Fen Bilimleri')}<div class="ox-body is-tight">
      ${cap('Bir soruya dokunup baloncukları kontrol et ve gerekirse okunan cevabı düzelt.')}${btn('Tüm soruları göster', '', { attrs: ' data-all' })}<div class="ox-marks" data-marks></div>${btn('Optik kontrolüne dön', 'main', { attrs: ' data-open="review"' })}</div></div>`;
  const choice = `<div class="ox-veil" data-dialog="choice" hidden><div class="ox-dialog" role="dialog" aria-label="Fen Bilimleri">${head('12. soru').replace('<p', '<p data-title')}
      <svg class="ox-crop" viewBox="11 60 70 10" role="img" aria-label="${t.strip}">${col('oxd')}</svg>
      <div class="ox-choices">${[...'ABCDE', 'Boş', 'Birden fazla işaret (yanlış)'].map((label, i) => `<button type="button" data-v="${'ABCDE.X'[i]}"><i></i>${label}</button>`).join('')}</div>
      <p class="ox-foot"><button type="button" data-close>Vazgeç</button></p></div></div>`;
  const stop = `<div class="ox-veil" data-dialog="stop" hidden><div class="ox-dialog" role="dialog" aria-label="Fen Bilimleri"><p>Fen Bilimleri testinde okunamayan cevap var.</p><p class="ox-foot"><button type="button" data-close>Kapat</button><button type="button" data-open="marks">Soruları aç</button></p></div></div>`;
  return `<div class="ox ox-review" data-px="optik-net" data-ox-review data-fen='${attr({ key: KEYS.A[3], marks: [...fen].map((m, i) => (i === 6 || i === 11 ? '?' : m)).join('') })}' data-nets='${attr({ own: ME.nets.slice(0, 3), others: students.filter((s) => s !== ME).map((s) => s.net) })}'>
    <figure class="ox-strip" role="img" aria-label="${t.strip}"><svg viewBox="-4 -16 94 220" aria-hidden="true"><text class="ox-col" x="1" y="-6">FEN BİLİMLERİ</text><path class="ox-rule" d="M0-2.5H86"/>${col('oxr')}<rect class="ox-flag" data-flag="6" x="-1" y="60" width="88" height="10" rx="2"/><rect class="ox-flag" data-flag="11" x="-1" y="110" width="88" height="10" rx="2"/></svg></figure>
    <div class="ox-side">${phone(ctx, `${reviewScreen({ unread: 2, row, save: btn('Sonucu kaydet', 'main', { attrs: ' data-save' }) })}${marks}
      ${screen('results', 'Öğrenci sonuçları', `${card(`${head(EXAM)}<p class="ox-pale" data-avg></p>${cap('Tahmini deneme puanları  ·  100–500')}`, 'hero')}${search}${studentCard(ME, 1, pair(fake('Ders ayrıntısı'), btn('Yanıtları aç', '', { attrs: ' data-open="review"' })) + pair(go('Karneyi paylaş', 'card', 'main'), go('Gelişim', 'results')))}`, false)}
      ${choice}${stop}<p class="ox-toast" role="status" data-toast hidden>Sonuç kaydedildi</p>`)}
      <button type="button" class="btn btn-secondary ox-again" data-again>${t.again}</button></div>
  </div>`;
}

// ---------- 3. Toplu aktarma: üç küçük görsel ----------
function importing(ctx) {
  const t = text(ctx);
  const kind = (i) => (i === 11 ? 'dup' : [5, 17, 26].includes(i) ? 'ask' : 'ok');
  const sorter = `<div class="ox ox-mini" data-px="optik-net"><p class="ox-mini-t">${t.sortLabel}</p>
    <div class="ox-pages" aria-hidden="true">${range(32, (i) => `<i class="is-${kind(i)}" style="--i:${i}"></i>`).join('')}</div>
    <ul class="ox-count">${[['ok', 28], ['dup', 1], ['ask', 3]].map(([k, n], i) => `<li class="is-${k}"><b>${n}</b>${t.sort[i]}</li>`).join('')}</ul></div>`;
  const names = [['1204', 'ÖRNEK ÖĞRENCİ', 'A'], ['1181', 'ÖRNEK BİR', 'B'], ['1184', 'ÖRNEK İKİ', 'A'], ['1187', 'ÖRNEK ÜÇ', 'B'], ['1190', 'ÖRNEK DÖRT', 'A']];
  // Sabit sütunlu dosya: numara, ad, sınıf, kitapçık ve hemen ardından cevaplar (ReaderFile.kt bu düzeni böyle çözer).
  const file = `<div class="ox ox-mini" data-px="optik-net"><p class="ox-mini-t">aralik.txt</p>
    <pre class="ox-file" aria-hidden="true">${names.map(([no, name, book], i) => { const s = i ? students.filter((x) => x.book === book && x !== ME)[i] : ME; return `<span><i class="n">${no}</i> <i class="a">${name.padEnd(15)}</i>12<i class="k">${book}</i><i class="c">${s.marks.join('').replaceAll('.', ' ').slice(0, 44)}</i></span>`; }).join('\n')}</pre>
    <div class="ox-app ox-chip" lang="tr"><div class="ox-dialog"><p class="ox-h" style="--fs:19">32 öğrenci bulundu</p>
      <p class="ox-cols"><span class="n">Numara: 1-4. sütun</span><span class="a">Ad soyad: 5-20. sütun</span><span class="k">Kitapçık: 23. sütun</span><span class="c">Cevaplar: 24. sütundan başlıyor</span></p><p class="ox-foot"><span>Vazgeç</span><span>Aktar</span></p></div></div></div>`;
  const cols = (list, x0) => list.map((n, c) => range(n, (i) => dot(x0 + c * 21 + 'ABCD'.indexOf('BDACCABDAB'[(i * 3 + c) % 10]) * 4.4, 13 + i * 4.4, 1.7)).join('')).join('');
  const rings = (list, x0) => list.map((n, c) => range(n, (i) => range(4, (k) => dot(x0 + c * 21 + k * 4.4, 13 + i * 4.4, 1.5)).join('')).join('')).join('');
  const slip = (name, list) => `<div class="ox-slip"><svg viewBox="0 0 ${list.length * 21 + 6} 104" aria-hidden="true"><path class="ox-ring" d="${rings(list, 6)}"/><path class="ox-pen" d="${cols(list, 6)}"/></svg><b>${name}</b></div>`;
  const lgs = `<div class="ox ox-mini ox-lgs" data-px="optik-net" data-ox-lgs data-done="${t.lgsDone.replace('{net}', ctx.language === 'en' ? '60.67' : '60,67')}"><div class="ox-slips">${slip(t.lgs[0], [20, 10, 10, 10])}${slip(t.lgs[1], [20, 20])}</div>
    <div class="ox-app ox-chip" lang="tr">${card(`<div class="ox-top"><b>Örnek Öğrenci<span data-wait> (sayısal optiği bekleniyor)</span></b><em data-net>37,67 net</em></div>${cap('No 1204  ·  A kitapçığı')}`)}</div>
    <button type="button" class="btn btn-secondary" data-join>${t.lgsBtn}</button><p class="sr-only" aria-live="polite" data-live></p></div>`;
  return [sorter, file, lgs];
}

// ---------- 4. Sonuç ekranları ----------
const past = (rows) => rows.map((r) => r.map(([D, Y, B]) => stat(D, Y, B)));
function results(ctx) {
  const t = text(ctx);
  const top = students.slice(0, 3);
  // Önceki iki deneme (örnek); sonuncusu listedeki sınav.
  const before = [
    past([[[27, 7, 6], [12, 5, 3], [18, 9, 13], [9, 6, 5]], [[30, 6, 4], [13, 4, 3], [21, 8, 11], [10, 5, 5]]]),
    past([[[29, 6, 5], [13, 4, 3], [15, 10, 15], [8, 5, 7]], [[28, 8, 4], [12, 6, 2], [17, 9, 14], [8, 6, 6]]]),
    past([[[24, 9, 7], [11, 6, 3], [19, 8, 13], [7, 7, 6]], [[28, 7, 5], [12, 5, 3], [20, 9, 11], [9, 6, 5]]]),
  ];
  const progress = top.map((s, i) => {
    const history = [['Ekim TYT denemesi', before[i][0]], ['Kasım TYT denemesi', before[i][1]], [EXAM, s.stats]].map(([name, stats]) => [name, stats, sum(stats.map((x) => x.net))]);
    const best = Math.max(...history.map((h) => h[2]));
    return `<div data-progress="${i}"${i ? ' hidden' : ''}>${card(`${head(s.name || `Öğrenci ${s.number}`)}${cap(`${s.name ? `No ${s.number}  ·  ` : ''}3 TYT denemesi`)}`, 'hero')}${history.map(([name, stats, net], k) => {
      const diff = k ? net - history[k - 1][2] : 0;
      return card(`<div class="ox-top"><b style="--fs:17">${name}</b><em>${fmt(net)} net</em></div>${k ? cap(`Önceki denemeye göre ${diff >= 0 ? '+' : ''}${fmt(diff)} net`) : ''}${meter(net / best)}<div class="ox-lines">${stats.map((x, j) => line(TESTS[j], x)).join('')}</div>`);
    }).join('')}</div>`;
  }).join('');
  const list = top.map((s, i) => studentCard(s, i + 1, `${pair(btn('Ders ayrıntısı', '', { attrs: ' data-more aria-expanded="false"' }), go('Yanıtları aç', 'review'))}
    <div class="ox-lines" data-courses hidden>${COURSES.map(([test, a, b, name]) => line(name, score(KEYS[s.book][test], s.marks[test], test, a, b))).join('')}</div>${pair(go('Karneyi paylaş', 'card', 'main'), btn('Gelişim', '', { attrs: ` data-show="${i}" aria-pressed="${!i}" aria-label="${s.name || `Öğrenci ${s.number}`}: Gelişim"` }))}`)).join('');
  const hardest = [...questions].sort((a, b) => a.right - b.right).slice(0, 10);
  const maths = questions.filter((q) => q.book === 'A' && q.test === 2);
  const analysis = card(`${head('En zor sorular', 17)}<div class="ox-lines">${hardest.map((q) => `<p class="ox-line is-hard"><span>${q.book} · ${TESTS[q.test]} ${q.number}. soru</span><b>doğru ${pct(q.right)}</b></p>`).join('')}</div>`) +
    card(`${head('A kitapçığı · Temel Matematik', 17)}${cap(`Ortalama doğru oranı ${pct(avg(maths.map((q) => q.right)))}`)}<div class="ox-qs">${maths.map((q) => `<p><i>${q.number}.</i><b>${q.key}</b><s style="--d:${r1(q.right * 100)}%;--y:${r1((q.right + q.wrong) * 100)}%"></s><span${q.right < .4 ? ' class="is-low"' : ''}>${pct(q.right)}${q.common ? `  ·  ${q.common}` : ''}</span></p>`).join('')}</div>${cap('Yeşil doğru, kırmızı yanlış, gri boş. Sağda doğru oranı ve en çok seçilen yanlış şık.')}`);
  const byGroup = card(`${head(EXAM)}${cap(`${groups.length} sınıf / şube  ·  Genel ortalama ${fmt(mean)} net`)}`, 'hero') + groups.map((g, i) => card(`<div class="ox-top"><b>${i + 1}. ${g.name}</b><em>${fmt(g.net)} net</em></div>${cap(`${g.size} öğrenci  ·  En yüksek ${fmt(g.best)} net`)}${meter(g.net / groups[0].net)}<div class="ox-lines">${TESTS.map((name, k) => { const d = g.nets[k] - overall[k]; return `<p class="ox-line"><span>${name}</span><i class="${d >= 0 ? 'is-up' : 'is-down'}">${fmt(g.nets[k])}  (${d >= 0 ? '+' : ''}${fmt(d)})</i></p>`; }).join('')}</div>`)).join('');
  const panel = (title, body, cls) => `<div class="ox-app ox-panel ${cls}" lang="tr"><div class="ox-scr">${bar(title)}<div class="ox-body">${body}</div></div></div>`;
  return `<div class="ox ox-scroll" data-px="optik-net" data-ox-results role="group" aria-label="${t.panels}" tabindex="0">
    ${panel('Öğrenci sonuçları', list, 'is-list')}${panel('Öğrenci gelişimi', progress, 'is-progress')}${panel('Soru analizi', analysis, 'is-questions')}${panel('Sınıf / şube analizi', byGroup, 'is-groups')}<p class="sr-only" lang="tr" aria-live="polite" data-live></p>
  </div>`;
}

// ---------- 5. Karne: StudentCard.kt ile aynı yerleşim (595 x 842 pt) ----------
const C = { ink: '#243747', muted: '#6b7c8c', navy: '#20394b', rule: '#d4dfe6', head: '#eaf1f5', stripe: '#f5f8fa', teal: '#16685f', green: '#1f8a5b', red: '#c8463d', blank: '#b3bec8', off: '#e3e8ec' };
function cardSvg(ctx) {
  const L = 34, R = 561, W = R - L, out = [];
  const box = (x, y, w, h, fill, stroke) => out.push(`<path d="M${r1(x)} ${r1(y)}h${r1(w)}v${r1(h)}h${r1(-w)}z" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width=".7"` : ''}/>`);
  const put = (value, x, y, w, h, size, fill, { bold, mid } = {}) => out.push(`<text x="${r1(mid ? x + w / 2 : x)}" y="${r1(y + h / 2 + size * .36)}" font-size="${size}" fill="${fill}"${bold ? ' font-weight="700"' : ''}${mid ? ' text-anchor="middle"' : ''}>${value}</text>`);
  const mates = students.filter((s) => s.group === ME.group);
  const place = (list) => 1 + list.filter((s) => s.net > ME.net + 1e-9).length;
  box(0, 0, 595, 84, C.navy); box(L, 20, 3, 46, '#1de9b6');
  put('ÖĞRENCİ KARNESİ', L + 10, 16, 0, 14, 8.5, '#b9c9e9', { bold: 1 }); put(EXAM, L + 10, 31, 0, 24, 17, '#fff', { bold: 1 }); put('TYT deneme sınavı  •  12 Aralık 2026', L + 10, 56, 0, 14, 9, '#b9c9e9'); put('Optik Net', R - 90, 31, 90, 24, 11, '#fff', { bold: 1, mid: 1 });
  box(L, 98, W, 46, C.head, C.rule);
  let x = L;
  for (const [label, value, w] of [['Ad soyad', ME.name, .42], ['Öğrenci no', ME.number, .2], ['Sınıf / şube', ME.group, .22], ['Kitapçık', ME.book, .16]]) { put(label, x + 6, 104, 0, 11, 7.5, C.muted); put(value, x + 6, 117, 0, 20, 12, C.ink, { bold: 1 }); x += W * w; }
  const tile = (W - 24) / 4;
  [['Toplam net', fmt(ME.net)], ['Genel sıra', `${place(students)} / ${students.length}`], ['Sınıf sırası', `${place(mates)} / ${mates.length}`], ['TYT puanı', fmt(estimate(ME.nets))]].forEach(([label, value], i) => { const tx = L + i * (tile + 8); box(tx, 156, tile, 50, i ? '#fff' : C.teal, i ? C.rule : ''); put(label, tx, 163, tile, 11, 7.5, i ? C.muted : '#d8f3ec', { mid: 1 }); put(value, tx, 177, tile, 22, 15, i ? C.navy : '#fff', { bold: 1, mid: 1 }); });
  const edges = [34, 184, 218, 248, 278, 308, 350, 400, 450, 561];
  box(L, 220, W, 17, C.navy);
  ['Test / ders', 'Soru', 'D', 'Y', 'B', 'Net', 'Sınıf ort.', 'Genel ort.', 'Net / soru  (▌genel ort.)'].forEach((label, i) => put(label, edges[i] + (i ? 0 : 4), 220, edges[i + 1] - edges[i], 17, 7.5, '#fff', { bold: 1, mid: i }));
  let y = 237;
  const bands = [];
  const mean2 = (list, test, a, b) => avg(list.map((s) => score(KEYS[s.book][test], s.marks[test], test, a, b).net));
  let n = 0;
  TESTS.forEach((name, test) => {
    const top = y;
    for (const [label, a, b, course] of [[name, 1, ROWS[test], 0], ...COURSES.filter((c) => c[0] === test).map((c) => [c[3], c[1], c[2], 1])]) {
      const s = score(KEYS.A[test], ME.marks[test], test, a, b), size = course ? b - a + 1 : asked[test], all = mean2(students, test, a, b);
      box(L, y, W, 14.5, !course ? C.head : n % 2 ? C.stripe : '#fff');
      [label, size, s.D, s.Y, s.B, fmt(s.net), fmt(mean2(mates, test, a, b)), fmt(all)].forEach((v, i) => put(v, edges[i] + (i ? 0 : course ? 14 : 4), y, edges[i + 1] - edges[i], 14.5, course ? 7.5 : 8, i === 5 ? C.teal : C.ink, { bold: !course || i === 5, mid: i }));
      box(456, y + 4, 99, 6.5, '#edf1f4'); box(456, y + 4, 99 * Math.max(0, s.net / size), 6.5, s.net >= all ? C.teal : '#e0a04a'); box(456 + 99 * all / size - .8, y + 2.5, 1.6, 9.5, C.navy);
      y += 14.5; n++;
    }
    bands.push({ table: [top, y - top], own: ME.nets[test], cls: avg(mates.map((s) => s.nets[test])), all: overall[test] });
  });
  y += 14; put('Cevaplar', L, y, 0, 14, 10.5, C.navy, { bold: 1 });
  [['Doğru', C.green], ['Yanlış', C.red], ['Boş', C.blank], ['Sayılmaz', C.off]].forEach(([label, fill], i) => { box(R - 250 + i * 62, y + 4, 8, 8, fill); put(label, R - 239 + i * 62, y, 0, 14, 7.5, C.muted); });
  y += 18;
  const cell = (W - 40) / 25;
  TESTS.forEach((name, test) => {
    const top = y;
    put(name, L, y, 0, 12, 8, C.navy, { bold: 1 }); y += 13;
    for (let start = 0; start < ROWS[test]; start += 25) {
      ['Soru', 'Anahtar', 'Öğrenci'].forEach((label, i) => put(label, L, y + i * 10, 0, 10, 6.5, C.muted));
      const at = range(Math.min(25, ROWS[test] - start), (i) => start + i);
      const cx = (i) => L + 40 + (i - start) * cell + cell / 2;
      const letters = (value, dy, extra, on = at) => out.push(`<text y="${r1(y + dy)}" x="${on.map((i) => r1(cx(i) - 2.6)).join(' ')}" font-size="7.5"${extra}>${value}</text>`);
      const digits = at.flatMap((i) => [...String(i + 1)].map((d, k, a) => [d, cx(i) + (k - a.length / 2) * 3.7]));
      out.push(`<text y="${r1(y + 7.3)}" x="${digits.map((d) => r1(d[1])).join(' ')}" font-size="6.5" fill="${C.muted}">${digits.map((d) => d[0]).join('')}</text>`);
      letters(at.map((i) => KEYS.A[test][i]).join(''), 17.7, ` fill="${C.ink}"`);
      const tone = (i) => !counts(test, i + 1) ? 'off' : ME.marks[test][i] === '.' ? 'blank' : ME.marks[test][i] === KEYS.A[test][i] ? 'green' : 'red';
      for (const c of ['green', 'red', 'blank', 'off']) { const d = at.filter((i) => tone(i) === c).map((i) => `M${r1(cx(i) - cell / 2 + 1)} ${r1(y + 20.5)}h${r1(cell - 2)}v9h${r1(2 - cell)}z`).join(''); if (d) out.push(`<path d="${d}" fill="${C[c]}"/>`); }
      for (const [yes, fill] of [[true, '#fff'], [false, C.muted]]) { const on = at.filter((i) => counts(test, i + 1) === yes); if (on.length) letters(on.map((i) => ME.marks[test][i].replace('.', '–')).join(''), 27.7, ` fill="${fill}" font-weight="700"`, on); }
      y += 32;
    }
    bands[test].answers = [top, y - top];
  });
  box(L, 812, W, .5, C.rule); put('D Doğru   Y Yanlış   B Boş   Net = Doğru − Yanlış / 4   •   Puanlar tahminidir.', L, 816, 0, 14, 7.5, C.muted); put('Optik Net ile hazırlandı', R - 110, 816, 110, 14, 7.5, C.muted, { mid: 1 });
  const marks = bands.map((b, i) => `<path class="ox-hl${i === 2 ? ' is-on' : ''}" data-hl="${i}" d="${[b.table, b.answers].map(([top, h]) => `M28 ${r1(top + .5)}H567V${r1(top + h - .5)}H28z`).join('')}"/>`).join('');
  return { bands, svg: `<svg class="ox-a4" viewBox="0 0 595 842" role="img" aria-label="${text(ctx).card}"><path d="M0 0H595V842H0z" fill="#fff"/>${out.join('')}${marks}</svg>` };
}
function report(ctx) {
  const t = text(ctx);
  const { bands, svg } = cardSvg(ctx);
  const local = (v) => (ctx.language === 'en' ? v.toFixed(2) : fmt(v));
  const tone = (test, i) => !counts(test, i + 1) ? 'off' : ME.marks[test][i] === '.' ? 'blank' : ME.marks[test][i] === KEYS.A[test][i] ? 'right' : 'wrong';
  return `<div class="ox ox-card" data-px="optik-net" data-ox-card>${svg}
    <div class="ox-lens">
      <div class="ox-tabs is-wrap" role="group" aria-label="${t.pick}">${TESTS.map((name, i) => `<button type="button" lang="tr" data-test="${i}" aria-pressed="${i === 2}">${name}</button>`).join('')}</div>
      <div class="ox-lens-in" aria-live="polite">${bands.map((b, i) => `<div data-lens="${i}"${i === 2 ? '' : ' class="is-off" aria-hidden="true"'}>
        <p class="ox-vs"><b>${local(b.own)} net</b><span>${t.cls} ${local(b.cls)}</span><span>${t.all} ${local(b.all)}</span></p>
        <div class="ox-ans" aria-hidden="true">${range(ROWS[i], (q) => `<p><small>${q + 1}</small><b>${KEYS.A[i][q]}</b><i class="is-${tone(i, q)}">${ME.marks[i][q].replace('.', '–')}</i></p>`).join('')}</div>${i === 1 ? `<p class="ox-extra">${t.extra}</p>` : ''}</div>`).join('')}</div>
      <ul class="ox-legend" aria-hidden="true">${['right', 'wrong', 'blank', 'off'].map((k, i) => `<li class="is-${k}">${t.legend[i]}</li>`).join('')}</ul>
    </div></div>`;
}

export default { hero, stage, visuals: { oxRead: read, oxReview: review, oxImport: importing, oxResults: results, oxCard: report } };
