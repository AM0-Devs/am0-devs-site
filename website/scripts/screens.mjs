// Uygulama ekranlarının HTML karşılıkları (ekran görüntüsü değil). build-site.mjs içindeki phones() bunları telefon
// çerçevesine koyar; etkileşim brand/screens.js'te, görünüm brand.css'te (.on-*, .rv-*).
// Tasarım uygulamaların kaynak kodundan alındı: OkulNet lib/theme/app_theme.dart, widgets/home_top_block.dart,
// widgets/schedule_tab.dart, booking.dart; ResVasyon lib/core/theme/app_theme.dart, home_page.dart,
// reservation_booking_page.dart, my_reservations_page.dart. Uygulamalarda Almanca yoktur; Almanca sayfada
// ekran içi metin İngilizcedir. Örnek kişi adı her yerde "Ahmet Yılmaz".
import { readFileSync } from 'node:fs';

// Sprout bitki çizeri tarayıcıyla ortak: brand/sprout.js derleme sırasında çalıştırılır (globalThis.SproutPlant).
new Function(readFileSync(new URL('../brand/sprout.js', import.meta.url), 'utf8'))();
const { plantSvg, stageOf } = globalThis.SproutPlant;

// Material Icons yolları (24x24).
const paths = {
  home: 'M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z',
  bell: 'M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z',
  note: 'M17 10H7v2h10v-2zm2-7h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zm-5-5H7v2h7v-2z',
  attendance: 'M9 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h11.5l-.5-2 .5-2.5C11.2 14.1 10 14 9 14zm7.47 6.5L13 17.07l1.4-1.41 2.07 2.08 5.13-5.17 1.4 1.41z',
  more: 'M6 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm12 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-6 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z',
  account: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z',
  calendar: 'M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-2 .9-2 2v14a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zM9 14H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2zm-8 4H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2z',
  attach: 'M16.5 6v11.5c0 2.21-1.79 4-4 4s-4-1.79-4-4V5a2.5 2.5 0 0 1 5 0v10.5c0 .55-.45 1-1 1s-1-.45-1-1V6H10v9.5a2.5 2.5 0 0 0 5 0V5c0-2.21-1.79-4-4-4S7 2.79 7 5v12.5c0 3.04 2.46 5.5 5.5 5.5s5.5-2.46 5.5-5.5V6h-1.5z',
  image: 'M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z',
  pin: 'M16 9V4h1c.55 0 1-.45 1-1s-.45-1-1-1H7c-.55 0-1 .45-1 1s.45 1 1 1h1v5c0 1.66-1.34 3-3 3v2h5.97v7l1 1 1-1v-7H19v-2c-1.66 0-3-1.34-3-3z',
  tune: 'M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z',
  expand: 'M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z',
  chevron: 'M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z',
  back: 'M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z',
  person: 'M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z',
  room: 'M14 6v15H3v-2h2V3h9v1h5v15h2v2h-4V6h-3zm-4 5v2h2v-2h-2z',
  lunch: 'M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z',
  cut: 'M9.64 7.64c.23-.5.36-1.05.36-1.64 0-2.21-1.79-4-4-4S2 3.79 2 6s1.79 4 4 4c.59 0 1.14-.13 1.64-.36L10 12l-2.36 2.36C7.14 14.13 6.59 14 6 14c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4c0-.59-.13-1.14-.36-1.64L12 14l7 7h3v-1L9.64 7.64zM6 8c-1.1 0-2-.89-2-2s.9-2 2-2 2 .89 2 2-.9 2-2 2zm0 12c-1.1 0-2-.89-2-2s.9-2 2-2 2 .89 2 2-.9 2-2 2zM19 3l-6 6 2 2 7-7V3z',
  star: 'M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z',
  heart: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',
  heartLine: 'M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3zm-4.4 15.55-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05z',
  search: 'M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z',
  sort: 'M3 18h6v-2H3v2zM3 6v2h18V6H3zm0 7h12v-2H3v2z',
  check: 'M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z',
  explore: 'M12 10.9c-.61 0-1.1.49-1.1 1.1s.49 1.1 1.1 1.1c.61 0 1.1-.49 1.1-1.1s-.49-1.1-1.1-1.1zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm2.19 12.19L6 18l3.81-8.19L18 6l-3.81 8.19z',
  qr: 'M3 11h8V3H3v8zm2-6h4v4H5V5zM3 21h8v-8H3v8zm2-6h4v4H5v-4zM13 3v8h8V3h-8zm6 6h-4V5h4v4zm0 10h2v2h-2zm-6-6h2v2h-2zm2 2h2v2h-2zm-2 2h2v2h-2zm2 2h2v2h-2zm2-2h2v2h-2zm0-4h2v2h-2zm2 2h2v2h-2z',
  history: 'M13 3a9 9 0 0 0-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42A8.954 8.954 0 0 0 13 21a9 9 0 0 0 0-18zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z',
  poll: 'M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z',
  camera: 'M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4zM9 2 7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9z',
  drop: 'M12 2c-5.33 4.55-8 8.48-8 11.8 0 4.98 3.8 8.2 8 8.2s8-3.22 8-8.2c0-3.32-2.67-7.25-8-11.8zm0 18c-3.35 0-6-2.57-6-6.2 0-2.34 1.95-5.44 6-9.14 4.05 3.7 6 6.79 6 9.14 0 3.63-2.65 6.2-6 6.2z',
  doneCircle: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
  flame: 'M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67z',
  plus: 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z',
  flowerNav: 'M12 22a9 9 0 0 0 9-9 9 9 0 0 0-9 9zM5.6 10.25a2.5 2.5 0 0 0 3.92 2.06l-.02.19a2.5 2.5 0 0 0 5 0l-.02-.19c.4.28.89.44 1.42.44a2.5 2.5 0 0 0 1.48-4.52A2.5 2.5 0 0 0 15.9 3.7c-.53 0-1.02.16-1.42.44l.02-.19a2.5 2.5 0 0 0-5 0l.02.19c-.4-.28-.89-.44-1.42-.44a2.5 2.5 0 0 0-1.48 4.52 2.5 2.5 0 0 0-1.02 2.03zM12 5.5a2.5 2.5 0 0 1 0 5 2.5 2.5 0 0 1 0-5zM3 13a9 9 0 0 0 9 9 9 9 0 0 0-9-9z',
  insights: 'M21 8c-1.45 0-2.26 1.44-1.93 2.51l-3.55 3.56c-.3-.09-.74-.09-1.04 0l-2.55-2.55C12.27 10.45 11.46 9 10 9c-1.45 0-2.27 1.44-1.93 2.52l-4.56 4.55C2.44 15.74 1 16.55 1 18c0 1.1.9 2 2 2 1.45 0 2.26-1.44 1.93-2.51l4.55-4.56c.3.09.74.09 1.04 0l2.55 2.55C12.73 16.55 13.54 18 15 18c1.45 0 2.27-1.44 1.93-2.52l3.56-3.55c1.07.33 2.51-.48 2.51-1.93 0-1.1-.9-2-2-2z',
};
const icon = (name) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[name]}"/></svg>`;

// Uygulamanın alt menüsü. Ekranın parçasıdır ama bu sitede çalışmaz; yardımcı teknolojiden gizlenir.
const navigation = (prefix, items, selected) => `<div class="${prefix}-nav" aria-hidden="true">${items.map(([name, label], index) =>
  `<span${index === selected ? ' class="on"' : ''}><b>${icon(name)}</b>${label}</span>`).join('')}</div>`;

const okulnetText = {
  tr: {
    bell: '2 yeni bildirim',
    kicker: "3. ders, 10:10'da başladı",
    strip: ['Edb', 'İng', 'Mat', 'Mat', 'Fiz', 'Kim'],
    announcements: 'Duyurular', fresh: '2 yeni', filter: 'Filtrele',
    filters: [['all', 'Tümü'], ['new', 'Yeni'], ['class', 'Sınıfım'], ['files', 'Dosyalı', 'attach'], ['images', 'Resimli', 'image']],
    pinned: 'Sabit',
    pinnedItem: ['Dönem sonu takvimi', 'Sınav ve karne tarihleri eklendi.'],
    items: [
      ['new', 'Kütüphane çalışma saatleri', 'Kütüphane hafta içi 17:30’a kadar açık.', 'Genel', '1 saat önce'],
      ['class files', 'Fizik deney föyü', 'Perşembe dersinden önce föyü okuyun.', '10-A', 'dün', 1],
      ['new images', 'Bilim fuarından kareler', 'Fuar fotoğrafları eklendi.', 'Öğrenci', '3 gün önce', 0, true],
    ],
    nav: [['home', 'Ana Sayfa'], ['note', 'Program'], ['attendance', 'Devamsızlık'], ['account', 'Hesap']],
    scheduleTitle: 'Ders Programı', homeroom: 'Sınıf öğretmeni: Ahmet Yılmaz',
    days: ['Pzt', 'Sal', 'Çar', 'Per', 'Cum'],
    week: [
      ['Matematik', 'Matematik', 'Tarih', 'Coğrafya', 'İngilizce', 'Biyoloji'],
      ['Edebiyat', 'İngilizce', 'Matematik', 'Matematik', 'Fizik', 'Kimya'],
      ['Fizik', 'Fizik', 'Edebiyat', 'Edebiyat', 'Din Kültürü', 'Beden Eğitimi'],
      ['Kimya', 'Biyoloji', 'Matematik', 'Tarih', 'İngilizce', 'Müzik'],
      ['Coğrafya', 'Edebiyat', 'Matematik', 'Fizik', 'Görsel Sanatlar', 'Rehberlik'],
    ],
    lesson: 'ders', now: 'Şu an', lunch: 'Öğle arası', dayEnd: "Gün 14:00'te bitiyor · 6 ders saati",
    booking: 'Randevu', student: 'Ahmet Yılmaz, 10-A', next: 'Sıradaki randevu', nextWhen: 'Yarın 15:30', nextWho: 'Ahmet Yılmaz · Fizik',
    newBooking: 'Yeni randevu', staff: 'Ahmet Yılmaz · Öğretmenler ve okul yönetimi', teachers: 'ÖĞRETMENLER',
    teacherLine: 'Matematik · 3 boş saat · Perşembe 14:00',
    sheetTitle: 'Ahmet Yılmaz ile Randevu', subject: 'Matematik', available: 'Müsait Saatler', close: 'Kapat',
    slots: [['Perşembe', ['14:00 - 14:20', '14:20 - 14:40']], ['Cuma', ['15:30 - 15:50']]],
    notice: 'Öğretmen onaylayınca bildirim gelir.', book: 'Randevu Al', booked: 'Randevu isteği gönderildi.',
    bookingNav: [['home', 'Ana Sayfa'], ['note', 'Program'], ['attendance', 'Devamsızlık'], ['calendar', 'Randevu'], ['account', 'Hesap']],
  },
  en: {
    bell: '2 new notifications',
    kicker: 'Lesson 3, started at 10:10',
    strip: ['Lit', 'Eng', 'Math', 'Math', 'Phys', 'Chem'],
    announcements: 'Announcements', fresh: '2 new', filter: 'Filter',
    filters: [['all', 'All'], ['new', 'New'], ['class', 'My class'], ['files', 'With files', 'attach'], ['images', 'With images', 'image']],
    pinned: 'Pinned',
    pinnedItem: ['End-of-term calendar', 'Exam and report card dates were added.'],
    items: [
      ['new', 'Library opening hours', 'The library is open until 17:30 on weekdays.', 'General', '1 hour ago'],
      ['class files', 'Physics lab sheet', 'Read the sheet before Thursday’s lesson.', '10-A', 'yesterday', 1],
      ['new images', 'Science fair photos', 'Photos from the fair were added.', 'Student', '3 days ago', 0, true],
    ],
    nav: [['home', 'Home'], ['note', 'Schedule'], ['attendance', 'Absences'], ['account', 'Account']],
    scheduleTitle: 'Schedule', homeroom: 'Homeroom teacher: Ahmet Yılmaz',
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    week: [
      ['Mathematics', 'Mathematics', 'History', 'Geography', 'English', 'Biology'],
      ['Literature', 'English', 'Mathematics', 'Mathematics', 'Physics', 'Chemistry'],
      ['Physics', 'Physics', 'Literature', 'Literature', 'Religious Culture', 'Physical Education'],
      ['Chemistry', 'Biology', 'Mathematics', 'History', 'English', 'Music'],
      ['Geography', 'Literature', 'Mathematics', 'Physics', 'Visual Arts', 'Guidance'],
    ],
    lesson: 'lesson', now: 'Now', lunch: 'Lunch break', dayEnd: 'Day ends at 14:00 · 6 lessons',
    booking: 'Booking', student: 'Ahmet Yılmaz, 10-A', next: 'Next appointment', nextWhen: 'Tomorrow 15:30', nextWho: 'Ahmet Yılmaz · Physics',
    newBooking: 'New appointment', staff: 'Ahmet Yılmaz · Teachers and school administration', teachers: 'TEACHERS',
    teacherLine: 'Mathematics · 3 open slots · Thursday 14:00',
    sheetTitle: 'Ahmet Yılmaz appointment', subject: 'Mathematics', available: 'Available times', close: 'Close',
    slots: [['Thursday', ['14:00 - 14:20', '14:20 - 14:40']], ['Friday', ['15:30 - 15:50']]],
    notice: 'You will be notified when the teacher approves.', book: 'Book Appt.', booked: 'Appointment request sent.',
    bookingNav: [['home', 'Home'], ['note', 'Schedule'], ['attendance', 'Absences'], ['calendar', 'Booking'], ['account', 'Account']],
  },
};

const times = [['08:30', '09:10'], ['09:20', '10:00'], ['10:10', '10:50'], ['11:00', '11:40'], ['12:30', '13:10'], ['13:20', '14:00']];
const rooms = { Fizik: 'Lab 1', Kimya: 'Lab 1', Physics: 'Lab 1', Chemistry: 'Lab 1' };

function okulnet(ui, id) {
  const t = okulnetText[ui];
  const bell = `<span class="on-cell on-bell" role="img" aria-label="${t.bell}">${icon('bell')}2</span>`;

  const home = `<div class="on-block">
      <div class="on-bar"><strong>OkulNet</strong>${bell}</div>
      <p class="on-kicker">${t.kicker}</p>
      <p class="on-big">${t.week[1][2]}</p>
      <p class="on-sub">Ahmet Yılmaz</p>
      <ol class="on-strip" aria-hidden="true">${t.strip.map((name, index) => `<li class="${index < 2 ? 'past' : index === 2 ? 'now' : ''}">${name}</li>`).join('')}</ol>
    </div>
    <div class="on-body">
      <div class="on-feed-head"><p class="scr-h">${t.announcements}</p><span>${t.fresh}</span><span class="on-tool" role="img" aria-label="${t.filter}">${icon('tune')}</span></div>
      <div class="on-chips" data-filters="${id}-feed" role="group" aria-label="${t.filter}">${t.filters.map(([value, label, name], index) =>
        `<button type="button" data-filter="${value}" aria-pressed="${index === 0}">${name ? icon(name) : ''}${label}</button>`).join('')}</div>
      <ul class="on-feed" id="${id}-feed">
        <li class="on-pinned" data-tags="new"><span class="on-pin">${icon('pin')}${t.pinned}</span><strong>${t.pinnedItem[0]}</strong><p>${t.pinnedItem[1]}</p></li>
        ${t.items.map(([tags, title, text, target, when, files, image]) => `<li data-tags="${tags}"><div><strong${tags.includes('new') ? ' class="new"' : ''}>${title}</strong><p>${text}</p>
          <small><b>${target}</b>, ${when}${files ? `, ${icon('attach')}${files}` : ''}</small></div>${image ? `<span class="on-thumb" aria-hidden="true">${icon('image')}</span>` : ''}</li>`).join('\n        ')}
      </ul>
    </div>
    ${navigation('on', t.nav, 0)}`;

  const dayPanel = (lessons, day) => {
    const rows = lessons.map((name, index) => {
      const today = day === 1;
      const state = today && index < 2 ? ' past' : today && index === 2 ? ' now' : '';
      const [start, end] = times[index];
      return `${index === 4 ? `<li class="on-break">${icon('lunch')}${t.lunch} · 11:40–12:30</li>` : ''}<li class="on-row${state}"><span class="on-time"><b>${start}</b>${end}<small>${index + 1}. ${t.lesson}</small></span>
            <span class="on-lesson"><b>${name}</b><small>${icon('person')}Ahmet Yılmaz ${icon('room')}${rooms[name] ?? 'B-204'}</small></span>${state === ' now' ? `<em>${t.now}</em>` : ''}</li>`;
    }).join('');
    return `<ul class="on-day" role="tabpanel" id="${id}-day${day}" aria-labelledby="${id}-tab${day}"${day === 1 ? '' : ' hidden'}>${rows}<li class="on-end">${t.dayEnd}</li></ul>`;
  };
  const schedule = `<div class="on-block">
      <div class="on-bar"><strong>${t.scheduleTitle}</strong></div>
      <p class="on-big on-pick">10-A${icon('expand')}</p>
      <p class="on-sub">${t.homeroom}</p>
      <div class="on-days" role="tablist" aria-label="${t.scheduleTitle}">${t.days.map((day, index) =>
        `<button type="button" role="tab" id="${id}-tab${index}" aria-controls="${id}-day${index}" aria-selected="${index === 1}" tabindex="${index === 1 ? 0 : -1}"${index === 1 ? ' class="today"' : ''}>${day}</button>`).join('')}</div>
    </div>
    <div class="on-body on-list">${t.week.map(dayPanel).join('')}</div>
    ${navigation('on', t.nav, 1)}`;

  // Randevu ekranı, öğretmen seçilmiş ve müsait saatler penceresi açık hâliyle başlar (ilk saat seçili); Kapat ile ana görünüme dönülür.
  const booking = `<div class="on-block">
      <div class="on-bar"><strong>${t.booking}</strong><span class="on-cell">${t.student}${icon('expand')}</span></div>
      <p class="on-kicker">${t.next}</p>
      <p class="on-big">${t.nextWhen}</p>
      <p class="on-sub">${t.nextWho}</p>
    </div>
    <div class="on-body">
      <p class="scr-h">${t.newBooking}</p>
      <p class="on-muted">${t.staff}</p>
      <p class="on-group">${t.teachers}</p>
      <button type="button" class="on-staff" aria-expanded="true" aria-controls="${id}-sheet"><span class="on-avatar" aria-hidden="true">AY</span>
        <span><b>Ahmet Yılmaz</b><small>${t.teacherLine}</small></span>${icon('chevron')}</button>
    </div>
    <div class="on-sheet" id="${id}-sheet" role="dialog" aria-label="${t.sheetTitle}">
      <div class="on-sheet-head"><p class="scr-h">${t.sheetTitle}</p><button type="button" class="on-close" data-close aria-label="${t.close}">×</button></div>
      <p class="on-muted">${t.subject}</p>
      <p class="on-label">${t.available}</p>
      <div data-choice="slot" role="group" aria-label="${t.available}">${t.slots.map(([day, slots]) =>
        `<p class="on-dayname">${day}</p><div class="on-slots">${slots.map((slot, index) =>
          `<button type="button" aria-pressed="${day === t.slots[0][0] && index === 0}" data-value="${day} ${slot.slice(0, 5)}">${slot}</button>`).join('')}</div>`).join('')}</div>
      <p class="on-muted">${t.notice}</p>
      <button type="button" class="on-submit" data-close data-requires="slot" data-toast="${id}-book-toast"><span data-template="{slot} · ${t.book}" data-empty="${t.book}">${t.book}</span></button>
    </div>
    <p class="rv-toast on-toast" id="${id}-book-toast" role="status" data-text="${t.booked}"></p>
    ${navigation('on', t.bookingNav, 3)}`;

  return [home, schedule, booking, ...okulnetMore(ui, id, t)];
}

const resvasyonText = {
  tr: {
    restaurants: 'Restoranlar', sort: 'Sırala', search: 'Mekan, semt veya hizmet ara', intro: 'Mutfağa veya mekana göre ara.',
    filters: [['fav', 'Favoriler'], ['all', 'Tümü'], ['anadolu', 'Anadolu'], ['deniz', 'Deniz ürünleri']],
    places: [
      ['anadolu fav', 'Asma Altı Lokantası', '4,7 (32)', 'Anadolu mutfağı', 'Kadıköy, İstanbul', '₺₺', true],
      ['deniz', 'Liman Balık Evi', '4,5 (18)', 'Deniz ürünleri', 'Karaköy, İstanbul', '₺₺₺'],
      ['anadolu', 'Köz Ocakbaşı', '4,6 (24)', 'Izgara ve meze', 'Beşiktaş, İstanbul', '₺₺'],
    ],
    favorite: 'Favorilere ekle', favorited: 'Favorilerden çıkar',
    nav: [['explore', 'Keşfet'], ['note', 'Rezervasyonlar'], ['person', 'Profil']],
    reservation: 'Rezervasyon', back: 'Geri', bookingIntro: 'Kişi sayısını ve uygun bir saati seç.',
    partySize: 'Kişi sayısı', party: '2 kişi', date: 'Tarih', time: 'Saat', closed: 'Kapalı', booked: '(Dolu)',
    dates: [['Pzt', '11', null], ['Sal', '12', 'Oca'], ['Çar', '13', 'Oca'], ['Per', '14', 'Oca'], ['Cum', '15', 'Oca']],
    note: 'Not (isteğe bağlı)', confirm: 'Rezervasyonu onayla', confirmed: 'Rezervasyonunuz oluşturuldu.',
    mine: 'Rezervasyonlarım', upcoming: 'Yaklaşan', past: 'Geçmiş', ok: 'Onaylandı', done: 'Tamamlandı', card: 'Rezervasyon kartını göster',
    labels: { date: 'Tarih', time: 'Saat', guests: 'Kişi', table: 'Masa', service: 'Hizmet', specialist: 'Usta', duration: 'Süre' },
    upcomingCards: [
      ['lunch', 'Asma Altı Lokantası', [['date', '13 Ocak'], ['time', '19:30'], ['guests', '2 kişi'], ['table', 'Masa 2']]],
      ['cut', 'Kuzey Berber', [['date', '16 Ocak'], ['time', '11:00'], ['service', 'Saç kesimi'], ['specialist', 'Ahmet Yılmaz'], ['duration', '30 dk']]],
    ],
    pastCards: [['lunch', 'Liman Balık Evi', [['date', '2 Ocak'], ['time', '20:00'], ['guests', '4 kişi'], ['table', 'Masa 4']]]],
  },
  en: {
    restaurants: 'Restaurants', sort: 'Sort', search: 'Search for a place, neighborhood, or service', intro: 'Search by cuisine or venue.',
    filters: [['fav', 'Favorites'], ['all', 'All'], ['anadolu', 'Anatolian'], ['deniz', 'Seafood']],
    places: [
      ['anadolu fav', 'Asma Altı Lokantası', '4.7 (32)', 'Anatolian cuisine', 'Kadıköy, Istanbul', '₺₺', true],
      ['deniz', 'Liman Balık Evi', '4.5 (18)', 'Seafood', 'Karaköy, Istanbul', '₺₺₺'],
      ['anadolu', 'Köz Ocakbaşı', '4.6 (24)', 'Grill and meze', 'Beşiktaş, Istanbul', '₺₺'],
    ],
    favorite: 'Add to favorites', favorited: 'Remove from favorites',
    nav: [['explore', 'Explore'], ['note', 'Reservations'], ['person', 'Profile']],
    reservation: 'Reservation', back: 'Back', bookingIntro: 'Choose your party size and an available time.',
    partySize: 'Party size', party: 'Party of 2', date: 'Date', time: 'Time', closed: 'Closed', booked: '(Booked)',
    dates: [['Mon', '11', null], ['Tue', '12', 'Jan'], ['Wed', '13', 'Jan'], ['Thu', '14', 'Jan'], ['Fri', '15', 'Jan']],
    note: 'Note (optional)', confirm: 'Confirm reservation', confirmed: 'Your reservation is confirmed.',
    mine: 'My reservations', upcoming: 'Upcoming', past: 'Past', ok: 'Confirmed', done: 'Completed', card: 'Show reservation card',
    labels: { date: 'Date', time: 'Time', guests: 'Guests', table: 'Table', service: 'Service', specialist: 'Specialist', duration: 'Duration' },
    upcomingCards: [
      ['lunch', 'Asma Altı Lokantası', [['date', 'January 13'], ['time', '19:30'], ['guests', 'Party of 2'], ['table', 'Table 2']]],
      ['cut', 'Kuzey Berber', [['date', 'January 16'], ['time', '11:00'], ['service', 'Haircut'], ['specialist', 'Ahmet Yılmaz'], ['duration', '30 min']]],
    ],
    pastCards: [['lunch', 'Liman Balık Evi', [['date', 'January 2'], ['time', '20:00'], ['guests', 'Party of 4'], ['table', 'Table 4']]]],
  },
};

function resvasyon(ui, id) {
  const t = resvasyonText[ui];
  const appBar = (title, back = false, tool = '') => `<div class="rv-bar">${back ? `<span class="rv-icon" role="img" aria-label="${t.back}">${icon('back')}</span>` : ''}<strong>${title}</strong>${tool}</div>`;

  const list = `${appBar(t.restaurants, true, `<span class="rv-icon" role="img" aria-label="${t.sort}">${icon('sort')}</span>`)}
    <div class="rv-body">
      <p class="rv-muted">${t.intro}</p>
      <p class="rv-search">${icon('search')}${t.search}</p>
      <div class="rv-chips" data-filters="${id}-places" role="group" aria-label="${t.restaurants}">${t.filters.map(([value, label]) =>
        `<button type="button" data-filter="${value}" aria-pressed="${value === 'all'}">${value === 'fav' ? icon('heartLine') : ''}${label}</button>`).join('')}</div>
      <ul class="rv-places" id="${id}-places">${t.places.map(([tags, name, rating, specialty, area, price, favorite]) => `
        <li data-tags="${tags}"><span class="rv-photo" aria-hidden="true">${icon('lunch')}<i>${icon(favorite ? 'heart' : 'heartLine')}</i></span>
          <span class="rv-place"><span class="rv-title"><b>${name}</b><small>${icon('star')}${rating}</small></span><span class="rv-muted">${specialty}</span><small>${area}<em>${price}</em></small></span></li>`).join('')}
      </ul>
    </div>
    ${navigation('rv', t.nav, 0)}`;

  const booking = `${appBar(t.reservation, true)}
    <div class="rv-body">
      <p class="scr-h rv-display">${t.places[0][1]}</p>
      <p class="rv-muted">${t.bookingIntro}</p>
      <p class="rv-field"><small>${t.partySize}</small>${t.party}${icon('expand')}</p>
      <p class="rv-label">${t.date}</p>
      <div class="rv-dates" data-choice="date" role="group" aria-label="${t.date}">${t.dates.map(([day, number, month]) =>
        `<button type="button" aria-pressed="${number === '13'}" data-value="${month ? `${number} ${month}` : number}"${month ? '' : ' disabled'}><small>${day}</small><b>${number}</b><small>${month ?? t.closed}</small></button>`).join('')}</div>
      <p class="rv-label">${t.time}</p>
      <div class="rv-times" data-choice="time" role="group" aria-label="${t.time}">${['19:00', '19:30', '20:00', '20:30', '21:00'].map((time) =>
        `<button type="button" aria-pressed="false" data-value="${time}"${time === '20:00' ? ' disabled' : ''}>${time}${time === '20:00' ? ` ${t.booked}` : ''}</button>`).join('')}</div>
      <p class="rv-field rv-note">${t.note}</p>
    </div>
    <div class="rv-dock">
      <p data-template="{date} · {time} · ${t.party}" data-empty=""></p>
      <button type="button" data-requires="date time" data-toast="${id}-toast" disabled>${icon('check')}${t.confirm}</button>
    </div>
    <p class="rv-toast" id="${id}-toast" role="status" data-text="${t.confirmed}"></p>`;

  const card = ([name, place, rows], status, done) => `<li class="rv-card"><span class="rv-card-head"><span class="rv-badge ${name === 'cut' ? 'barber' : 'dining'}" aria-hidden="true">${icon(name)}</span><b>${place}</b><em class="${done ? 'done' : ''}">${status}</em></span>
          <dl>${rows.map(([key, value]) => `<div><dt>${t.labels[key]}</dt><dd>${value}</dd></div>`).join('')}</dl>${done ? '' : `<span class="rv-link">${icon('qr')}${t.card}</span>`}</li>`;
  const mine = `${appBar(t.mine)}
    <div class="rv-tabs" role="tablist" aria-label="${t.mine}">${[t.upcoming, t.past].map((label, index) =>
      `<button type="button" role="tab" id="${id}-rtab${index}" aria-controls="${id}-rpanel${index}" aria-selected="${index === 0}" tabindex="${index === 0 ? 0 : -1}">${label}</button>`).join('')}</div>
    <div class="rv-body rv-cards">
      <ul role="tabpanel" id="${id}-rpanel0" aria-labelledby="${id}-rtab0">${t.upcomingCards.map((item) => card(item, t.ok)).join('')}</ul>
      <ul role="tabpanel" id="${id}-rpanel1" aria-labelledby="${id}-rtab1" hidden>${t.pastCards.map((item) => card(item, t.done, true)).join('')}</ul>
    </div>
    ${navigation('rv', t.nav, 1)}`;

  return [list, booking, mine, resvasyonService(ui, id, t, appBar)];
}

// OkulNet: yoklama, duyuru yazma ve hesap etkinleştirme ekranları (attendance.dart, create_announcement_page.dart,
// login.dart; metinler lib/i18n/en_strings.dart). Öğrenci adları örnektir.
const okulnetMoreText = {
  tr: {
    attendance: 'Yoklama', history: 'Geçmiş Yoklamalar', lessonLine: 'Bugün · 3. ders, 10:10', lessonName: 'Fizik · Ahmet Yılmaz',
    students: '8 öğrenci', allPresent: 'Hepsi geldi', present: 'Geldi', absent: 'Yok',
    names: ['Ayşe Kaya', 'Can Demir', 'Elif Şahin', 'Mert Arslan', 'Zeynep Çelik', 'Deniz Aydın', 'Selin Koç', 'Ahmet Yılmaz'],
    notify: 'Velisine bildirim gidecek', save: 'Yoklamayı kaydet', saved: 'Yoklama kaydedildi.',
    nav: [['home', 'Ana Sayfa'], ['note', 'Program'], ['attendance', 'Yoklama'], ['account', 'Hesap']],
    compose: 'Duyuru Oluştur', publish: 'Yayınla', titleLabel: 'Başlık', titleValue: 'Veli toplantısı',
    who: 'Kime gidecek?', whoOptions: ['Herkes', 'Öğrenciler', 'Veliler'], scope: 'Hangi kapsam?', scopeOptions: ['Tüm okul', 'Sınıf düzeyi: 10', 'Şube: 10-A'],
    goes: 'Gidecek', text: 'Metin', textValue: 'Cuma 15:30’da sınıfta veli toplantısı yapılacak.',
    images: 'Resimler', files: 'Dosyalar', poll: 'Anket', optional: 'isteğe bağlı', keep: 'Duyurular 30 gün sonra kendiliğinden silinir.',
    activate: 'Hesabımı etkinleştir', activateText: 'Kartınızdaki QR’ı okutun ya da altındaki kodu yazın.', frame: 'QR’ı çerçevenin içine getirin',
    scan: 'QR okut', scanned: 'QR okundu, hesap etkinleştirildi.', code: 'Kod', typeCode: 'Kodu yaz',
    question: 'Soru', questionValue: 'Toplantıya katılacak mısınız?', options: ['Evet', 'Hayır'], preview: 'Önizle', languages: ['Türkçe', 'English'],
  },
  en: {
    attendance: 'Attendance', history: 'Attendance History', lessonLine: 'Today · Lesson 3, 10:10', lessonName: 'Physics · Ahmet Yılmaz',
    students: '8 students', allPresent: 'All present', present: 'Present', absent: 'Absent',
    names: ['Ayşe Kaya', 'Can Demir', 'Elif Şahin', 'Mert Arslan', 'Zeynep Çelik', 'Deniz Aydın', 'Selin Koç', 'Ahmet Yılmaz'],
    notify: 'Parents will be notified for', save: 'Save attendance', saved: 'Attendance saved.',
    nav: [['home', 'Home'], ['note', 'Schedule'], ['attendance', 'Attendance'], ['account', 'Account']],
    compose: 'Create Announcement', publish: 'Publish', titleLabel: 'Title', titleValue: 'Parent meeting',
    who: 'Who receives this?', whoOptions: ['Everyone', 'Students', 'Parents'], scope: 'Which scope?', scopeOptions: ['All school', 'Grade Level: 10', 'Class: 10-A'],
    goes: 'Goes to', text: 'Text', textValue: 'Parent meeting in the classroom on Friday at 15:30.',
    images: 'Images', files: 'Files', poll: 'Poll', optional: 'optional', keep: 'Announcements are deleted automatically after 30 days.',
    activate: 'Activate my account', activateText: 'Scan the QR on your card or type the code under it.', frame: 'Fit the QR inside the frame',
    scan: 'Scan QR', scanned: 'QR read, account activated.', code: 'Code', typeCode: 'Type code',
    question: 'Question', questionValue: 'Will you attend the meeting?', options: ['Yes', 'No'], preview: 'Preview', languages: ['Türkçe', 'English'],
  },
};

// QR çerçevesi için sabit bir desen (okunabilir bir kod değildir; yalnız görünüm).
const qrPattern = (() => {
  const cells = [];
  const finder = (x, y) => (x >= 0 && x < 7 && y >= 0 && y < 7) && (x === 0 || y === 0 || x === 6 || y === 6 || (x > 1 && x < 5 && y > 1 && y < 5));
  for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) {
    const inFinder = [[0, 0], [14, 0], [0, 14]].some(([fx, fy]) => x >= fx && x < fx + 7 && y >= fy && y < fy + 7);
    const on = inFinder ? [[0, 0], [14, 0], [0, 14]].some(([fx, fy]) => finder(x - fx, y - fy)) : ((x * 7 + y * 13 + x * y) % 5 < 2);
    if (on) cells.push(`M${x} ${y}h1v1h-1z`);
  }
  return `<svg class="on-qr-code" viewBox="-2 -2 25 25" aria-hidden="true"><rect x="-2" y="-2" width="25" height="25" fill="#fff"/><path d="${cells.join('')}" fill="#18171d"/></svg>`;
})();

function okulnetMore(ui, id, base) {
  const t = okulnetMoreText[ui];
  const absent = 1;
  const attendance = `<div class="on-block on-block-slim">
      <div class="on-bar"><strong>${t.attendance}</strong><span class="on-cell" role="img" aria-label="${t.history}">${icon('history')}</span></div>
      <p class="on-kicker">${t.lessonLine}</p>
      <p class="on-big">10-A</p>
      <p class="on-sub">${t.lessonName}</p>
    </div>
    <div class="on-body on-att-body" data-attendance data-notify-label="${t.notify}">
      <div class="on-att-head"><span>${t.students}</span><button type="button" data-all>${icon('check')}${t.allPresent}</button></div>
      <ul class="on-att">${t.names.map((name, index) => `
        <li><span class="on-no">${112 + index * 7}</span><span class="on-name">${name}</span><span class="on-seg" role="group" aria-label="${name}"><button type="button" data-mark="1" aria-pressed="${index !== absent}">${t.present}</button><button type="button" data-mark="0" aria-pressed="${index === absent}">${t.absent}</button></span></li>`).join('')}
      </ul>
    </div>
    <div class="on-dock">
      <p class="on-notify" data-notify>${t.notify}: ${t.names[absent]}</p>
      <button type="button" class="on-submit" data-toast="${id}-att-toast">${t.save}</button>
    </div>
    <p class="rv-toast on-toast" id="${id}-att-toast" role="status" data-text="${t.saved}"></p>
    ${navigation('on', t.nav, 2)}`;

  const compose = `<div class="on-bar on-bar-plain"><span class="on-icon" aria-hidden="true">${icon('back')}</span><strong>${t.compose}</strong><span class="on-publish">${t.publish}</span></div>
    <div class="on-body on-compose">
      <p class="on-field"><small>${t.titleLabel}</small>${t.titleValue}</p>
      <p class="on-label">${t.who}</p>
      <div class="on-pills" data-choice="who" role="group" aria-label="${t.who}">${t.whoOptions.map((label, index) =>
        `<button type="button" aria-pressed="${index === 2}" data-value="${label}">${label}</button>`).join('')}</div>
      <p class="on-label">${t.scope}</p>
      <div class="on-pills" data-choice="scope" role="group" aria-label="${t.scope}">${t.scopeOptions.map((label, index) =>
        `<button type="button" aria-pressed="${index === 2}" data-value="${label}">${label}</button>`).join('')}</div>
      <p class="on-goes">${icon('person')}<span>${t.goes}: </span><b data-template="{who} · {scope}" data-empty="">${t.whoOptions[2]} · ${t.scopeOptions[2]}</b></p>
      <p class="on-field on-field-tall"><small>${t.text}</small>${t.textValue}</p>
      <div class="on-attach" aria-hidden="true"><span>${icon('image')}${t.images}</span><span>${icon('attach')}${t.files}</span></div>
      <div class="on-poll"><p class="on-label">${icon('poll')} ${t.poll} <small>${t.optional}</small></p><p class="on-field"><small>${t.question}</small>${t.questionValue}</p>${t.options.map((option) => `<p class="on-option">${option}</p>`).join('')}</div>
      <p class="on-muted">${t.keep}</p>
    </div>
    <div class="on-dock on-dock-row"><span class="on-ghost">${t.preview}</span><span class="on-submit">${t.publish}</span></div>`;

  const activate = `<div class="on-block on-block-hero">
      <div class="on-bar"><strong>OkulNet</strong></div>
      <p class="on-big">${t.activate}</p>
      <p class="on-sub">${t.activateText}</p>
    </div>
    <div class="on-body on-scan">
      <div class="on-viewfinder" aria-hidden="true">${qrPattern}<span class="on-scanline"></span><i></i><i></i><i></i><i></i></div>
      <p class="on-muted on-center">${t.frame}</p>
      <button type="button" class="on-submit" data-toast="${id}-scan-toast">${icon('qr')} ${t.scan}</button>
      <p class="on-field"><small>${t.code}</small><span class="on-placeholder">${t.typeCode}</span></p>
      <p class="on-langs" aria-hidden="true">${t.languages.map((name, index) => `<span${index === (ui === 'tr' ? 0 : 1) ? ' class="on"' : ''}>${name}</span>`).join('')}</p>
    </div>
    <p class="rv-toast on-toast" id="${id}-scan-toast" role="status" data-text="${t.scanned}"></p>`;
  return [attendance, compose, activate];
}

// ResVasyon: hizmet ve usta randevusu (reservation_booking_page.dart; örnek işletme example_place.dart).
// Açık saatler hizmet süresine göre hesaplanır: ustanın penceresi 10:00-12:30, 15 dakikalık başlangıçlar, dolu aralıklar çakışmaz.
const resvasyonServiceText = {
  tr: { appointment: 'Randevu', place: 'Kuzey Berber', intro: 'Hizmetini, ustanı ve uygun bir saati seç.', service: 'Hizmet', specialist: 'Usta', time: 'Saat', day: 'Perşembe, 14 Ocak',
    services: [['Saç kesimi', 30, 650], ['Sakal tıraşı', 20, 300], ['Saç ve sakal', 50, 850]], min: 'dk', staff: [['Usta 1', 'Saç ve sakal'], ['Usta 2', 'Saç tasarımı']],
    confirm: 'Randevuyu onayla', confirmed: 'Randevunuz oluşturuldu.' },
  en: { appointment: 'Appointment', place: 'Kuzey Berber', intro: 'Choose a service, a specialist, and an available time.', service: 'Service', specialist: 'Specialist', time: 'Time', day: 'Thursday, January 14',
    services: [['Haircut', 30, 650], ['Beard trim', 20, 300], ['Haircut and beard', 50, 850]], min: 'min', staff: [['Specialist 1', 'Hair and beard'], ['Specialist 2', 'Hair design']],
    confirm: 'Confirm appointment', confirmed: 'Your appointment is confirmed.' },
};
const busy = [[[60, 90]], [[30, 75]]]; // dakika, 10:00'dan itibaren; usta başına dolu aralıklar
const clock = (minutes) => `${String(10 + Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
const openStarts = (duration, staff) => Array.from({ length: 10 }, (_, i) => i * 15)
  .filter((start) => start + duration <= 150 && busy[staff].every(([from, to]) => start + duration <= from || start >= to));

function resvasyonService(ui, id, base, appBar) {
  const t = resvasyonServiceText[ui];
  const table = {};
  t.services.forEach(([, duration], s) => t.staff.forEach((_, p) => { table[`${s}-${p}`] = openStarts(duration, p).map(clock); }));
  const open = table['0-0'];
  return `${appBar(t.appointment, true)}
    <div class="rv-body" data-slots='${JSON.stringify(table)}'>
      <p class="scr-h rv-display">${t.place}</p>
      <p class="rv-muted">${t.intro}</p>
      <p class="rv-label">${t.service}</p>
      <div class="rv-services" data-slot-key="service" role="group" aria-label="${t.service}">${t.services.map(([name, duration, price], index) =>
        `<button type="button" aria-pressed="${index === 0}" data-index="${index}"><b>${name}</b><small>${duration} ${t.min} · ${price} ₺</small></button>`).join('')}</div>
      <p class="rv-label">${t.specialist}</p>
      <div class="rv-chips rv-staff" data-slot-key="staff" role="group" aria-label="${t.specialist}">${t.staff.map(([name, title], index) =>
        `<button type="button" aria-pressed="${index === 0}" data-index="${index}">${icon('person')}${name}<small>${title}</small></button>`).join('')}</div>
      <p class="rv-label">${t.time} <small>${t.day}</small></p>
      <div class="rv-times rv-slots" data-choice="time" role="group" aria-label="${t.time}">${Array.from({ length: 10 }, (_, i) => clock(i * 15)).map((time) =>
        `<button type="button" aria-pressed="false" data-value="${time}"${open.includes(time) ? '' : ' disabled'}>${time}</button>`).join('')}</div>
    </div>
    <div class="rv-dock">
      <p data-template="{time} · ${t.day}" data-empty=""></p>
      <button type="button" data-requires="time" data-toast="${id}-svc-toast" disabled>${icon('check')}${t.confirm}</button>
    </div>
    <p class="rv-toast" id="${id}-svc-toast" role="status" data-text="${t.confirmed}"></p>`;
}

// Sprout: Bahçem ve İstatistik ekranları (home_screen.dart, habit_card.dart, stats_screen; renkler app_theme.dart).
// Bitkiler brand/sprout.js'teki çizerle; etkileşim aynı dosyada ([data-sprout-garden], [data-sprout-stats]).
const sproutText = {
  tr: { garden: 'Bahçem', date: '1 Aralık Salı', allWatered: 'Harika! Bugün tüm bitkilerini suladın.', thirsty: '{n} bitkin bugün su bekliyor.',
    water: 'Sula', done: 'Tamamlandı', addSeed: 'Tohum ek', nav: ['Bahçe', 'İstatistik'], habits: ['Kitap oku', 'Su iç', 'Yürüyüş', 'Esneme'],
    advanced: '{name} artık bir {stage}!', stages: ['Tohum', 'Filiz', 'Fidan', 'Çiçek', 'Tam Büyümüş'], more: 'Menü',
    stats: 'İstatistikler', weeklyRate: 'Haftalık oran', longest: 'En uzun seri', total: 'Toplam sulama', last7: 'Son 7 gün', last30: 'Son 30 gün',
    daily: 'Günlük tamamlanma oranı', habitsTitle: 'Alışkanlıklar', habitLine: 'Her gün · seri {s} · en uzun {l}',
    days: ['Çar', 'Per', 'Cum', 'Cmt', 'Paz', 'Pzt', 'Sal'], pct: (n) => `%${n}` },
  en: { garden: 'My Garden', date: 'Tuesday, December 1', allWatered: 'Great job! You watered all your plants today.', thirsty: '{n} plants need water today.',
    water: 'Water', done: 'Completed', addSeed: 'Plant a seed', nav: ['Garden', 'Statistics'], habits: ['Read', 'Drink water', 'Walk', 'Stretch'],
    advanced: '{name} reached a new stage: {stage}!', stages: ['Seed', 'Sprout', 'Sapling', 'Blooming', 'Fully Grown'], more: 'Menu',
    stats: 'Statistics', weeklyRate: 'Weekly rate', longest: 'Longest streak', total: 'Total waterings', last7: 'Last 7 days', last30: 'Last 30 days',
    daily: 'Daily completion rate', habitsTitle: 'Habits', habitLine: 'Daily · streak {s} · best {l}',
    days: ['Wed', 'Thu', 'Fri', 'Sat', 'Sun', 'Mon', 'Tue'], pct: (n) => `${n}%` },
};
// Örnek bahçe: [tür, puan, seri]. Kitap oku sulanınca Filiz'den Fidan'a, Esneme Tam Büyümüş'e geçer.
const garden = [['flower', 42, 4], ['sunflower', 78, 9], ['tree', 60, 6], ['cactus', 88, 12]];
const sproutNav = (t, selected) => `<div class="sp-nav" aria-hidden="true">${[['flowerNav', t.nav[0]], ['insights', t.nav[1]]].map(([name, label], index) =>
  `<span${index === selected ? ' class="on"' : ''}><b>${icon(name)}</b>${label}</span>`).join('')}</div>`;
export const sproutStatus = (stage, streak) => `<p class="sp-status"><span>${stage}</span> · ${icon('flame')}<b>${streak}</b></p>`;

function sprout(ui) {
  const t = sproutText[ui];
  const text = JSON.stringify({ allWatered: t.allWatered, thirsty: t.thirsty, water: t.water, done: t.done, advanced: t.advanced, stages: t.stages }).replaceAll("'", '&#39;');
  const home = `<div class="sp-app" data-sprout-garden data-text='${text}'>
      <div class="sp-top"><p class="scr-h">${t.garden}</p><span class="sp-menu" role="img" aria-label="${t.more}">${icon('more')}</span></div>
      <div class="sp-banner"><span class="sp-ring" style="--p:0" aria-hidden="true"><b>0/${garden.length}</b></span><div><strong>${t.date}</strong><p>${t.thirsty.replace('{n}', garden.length)}</p></div></div>
      <ul class="sp-grid">${garden.map(([type, score, streak], index) => `
        <li class="sp-card" data-habit data-done="false" data-streak="${streak}">
          <div class="sp-pot" data-type="${type}" data-score="${score}">${plantSvg(score, type)}</div>
          <p class="scr-h">${t.habits[index]}</p>${sproutStatus(t.stages[stageOf(score)], streak)}
          <button type="button" aria-pressed="false">${icon('drop')}${icon('doneCircle')}<span>${t.water}</span></button>
        </li>`).join('')}
      </ul>
      <span class="sp-fab" aria-hidden="true">${icon('plus')}${t.addSeed}</span>
      <p class="sp-toast" role="status"></p>
      ${sproutNav(t, 0)}
    </div>`;

  const week = [100, 100, 0, 100, 100, 75, 100];
  const month = [75, 100, 100, 50, 100, 100, 75, 100, 100, 100, 25, 100, 100, 75, 100, 100, 100, 50, 100, 100, 100, 75, 100, 0, 100, 100, 100, 75, 100, 100];
  const bars = (values, range) => `<div class="sp-bars sp-bars-${range}" aria-hidden="true">${values.map((value, index) =>
    `<span style="--h:${value / 100};--i:${index}">${range === 7 ? `<small>${t.days[index]}</small>` : ''}</span>`).join('')}</div>`;
  const stats = `<div class="sp-app sp-stats" data-sprout-stats data-show="7">
      <div class="sp-top"><p class="scr-h">${t.stats}</p></div>
      <div class="sp-kpis">${[[t.pct(86), t.weeklyRate], ['12', t.longest], ['148', t.total]].map(([value, label]) => `<p><b>${value}</b><small>${label}</small></p>`).join('')}</div>
      <div class="sp-segment" role="group" aria-label="${t.daily}"><button type="button" data-range="7" aria-pressed="true">${icon('check')}${t.last7}</button><button type="button" data-range="30" aria-pressed="false">${icon('check')}${t.last30}</button></div>
      <div class="sp-chart">
        <p>${t.daily}</p>
        <div class="sp-axis" aria-hidden="true">${[100, 75, 50, 25, 0].map((n) => `<small>${t.pct(n)}</small>`).join('')}</div>
        ${bars(week, 7)}${bars(month, 30)}
      </div>
      <p class="sp-section">${t.habitsTitle}</p>
      <ul class="sp-list">${[[0, 'flower', 47, 5, 5, 86], [2, 'tree', 60, 6, 9, 79], [3, 'cactus', 96, 13, 13, 93]].map(([index, type, score, s, l, rate]) =>
        `<li><span class="sp-mini">${plantSvg(score, type)}</span><span><b>${t.habits[index]}</b><small>${t.habitLine.replace('{s}', s).replace('{l}', l)}</small></span><span class="sp-ring sp-ring-s" style="--p:${rate / 100}"><b>${rate}</b></span></li>`).join('')}</ul>
      ${sproutNav(t, 1)}
    </div>`;
  return [home, stats];
}

const captions = {
  okulnet: {
    tr: ['Ana ekran', 'Ders programı', 'Öğretmen randevusu', 'Yoklama', 'Duyuru yazmak', 'Hesap etkinleştirme'],
    en: ['Home screen', 'Timetable', 'Teacher appointment', 'Attendance', 'New announcement', 'Account activation'],
    de: ['Startbildschirm', 'Stundenplan', 'Lehrertermin', 'Anwesenheit', 'Neue Mitteilung', 'Kontoaktivierung'],
  },
  resvasyon: {
    tr: ['İşletme listesi', 'Rezervasyon oluşturma', 'Rezervasyonlarım', 'Usta randevusu'],
    en: ['Places', 'New reservation', 'My reservations', 'Salon appointment'],
    de: ['Betriebe', 'Neue Reservierung', 'Meine Reservierungen', 'Termin im Salon'],
  },
  sprout: {
    tr: ['Bahçem', 'İstatistik'],
    en: ['My Garden', 'Statistics'],
    de: ['Mein Garten', 'Statistik'],
  },
};
// Ekranların adları (ürün sayfası bölümleri ekranı adıyla ister: ui.mjs phoneScreen).
export const screenKeys = {
  okulnet: ['home', 'schedule', 'booking', 'attendance', 'compose', 'activate'],
  resvasyon: ['list', 'booking', 'mine', 'service'],
  sprout: ['garden', 'stats'],
};
const builders = { okulnet, resvasyon, sprout };
export const hasScreens = (slug) => slug in builders;

let counter = 0;
// Ürünün ekranları: [{ key, caption, lang, className, html }]. Ürünün ekranı yoksa null.
export function appScreens(slug, language) {
  const build = builders[slug];
  if (!build) return null;
  const ui = language === 'tr' ? 'tr' : 'en';
  const id = `${slug}-${++counter}`;
  return build(ui, id).map((html, index) => ({
    key: screenKeys[slug][index],
    caption: captions[slug][language][index],
    lang: ui,
    className: `screen screen-${slug} screen-${slug}-${screenKeys[slug][index]}`,
    html,
  }));
}
