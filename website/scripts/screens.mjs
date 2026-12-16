// Uygulama ekranlarının HTML karşılıkları (ekran görüntüsü değil). build-site.mjs içindeki phones() bunları telefon
// çerçevesine koyar; etkileşim brand/screens.js'te, görünüm brand.css'te (.on-*, .rv-*).
// Tasarım uygulamaların kaynak kodundan alındı: OkulNet lib/theme/app_theme.dart, widgets/home_top_block.dart,
// widgets/schedule_tab.dart, booking.dart; ResVasyon lib/core/theme/app_theme.dart, home_page.dart,
// reservation_booking_page.dart, my_reservations_page.dart. Uygulamalarda Almanca yoktur; Almanca sayfada
// ekran içi metin İngilizcedir. Örnek kişi adı her yerde "Ahmet Yılmaz".

// Material Icons yolları (24x24).
const paths = {
  home: 'M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z',
  bell: 'M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z',
  note: 'M17 10H7v2h10v-2zm2-7h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zm-5-5H7v2h7v-2z',
  attendance: 'M9 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h11.5l-.5-2 .5-2.5C11.2 14.1 10 14 9 14zm7.47 6.5L13 17.07l1.4-1.41 2.07 2.08 5.13-5.17 1.4 1.41z',
  more: 'M6 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm12 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-6 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z',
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
    nav: [['home', 'Ana Sayfa'], ['note', 'Program'], ['attendance', 'Devamsızlık'], ['more', 'Diğer']],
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
    notice: 'Öğretmen onaylayınca bildirim gelir.', book: 'Randevu Al',
    bookingNav: [['home', 'Ana Sayfa'], ['note', 'Program'], ['attendance', 'Devamsızlık'], ['calendar', 'Randevu'], ['more', 'Diğer']],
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
    nav: [['home', 'Home'], ['note', 'Schedule'], ['attendance', 'Absences'], ['more', 'More']],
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
    notice: 'You will be notified when the teacher approves.', book: 'Book Appt.',
    bookingNav: [['home', 'Home'], ['note', 'Schedule'], ['attendance', 'Absences'], ['calendar', 'Booking'], ['more', 'More']],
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
      <div class="on-feed-head"><h3>${t.announcements}</h3><span>${t.fresh}</span><span class="on-tool" role="img" aria-label="${t.filter}">${icon('tune')}</span></div>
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

  const booking = `<div class="on-block">
      <div class="on-bar"><strong>${t.booking}</strong><span class="on-cell">${t.student}${icon('expand')}</span></div>
      <p class="on-kicker">${t.next}</p>
      <p class="on-big">${t.nextWhen}</p>
      <p class="on-sub">${t.nextWho}</p>
    </div>
    <div class="on-body">
      <h3>${t.newBooking}</h3>
      <p class="on-muted">${t.staff}</p>
      <p class="on-group">${t.teachers}</p>
      <button type="button" class="on-staff" aria-expanded="false" aria-controls="${id}-sheet"><span class="on-avatar" aria-hidden="true">AY</span>
        <span><b>Ahmet Yılmaz</b><small>${t.teacherLine}</small></span>${icon('chevron')}</button>
    </div>
    <div class="on-sheet" id="${id}-sheet" role="dialog" aria-label="${t.sheetTitle}" hidden>
      <div class="on-sheet-head"><h3>${t.sheetTitle}</h3><button type="button" class="on-close" data-close aria-label="${t.close}">×</button></div>
      <p class="on-muted">${t.subject}</p>
      <p class="on-label">${t.available}</p>
      <div data-choice="slot" role="group" aria-label="${t.available}">${t.slots.map(([day, slots]) =>
        `<p class="on-dayname">${day}</p><div class="on-slots">${slots.map((slot) =>
          `<button type="button" aria-pressed="false" data-value="${day} ${slot.slice(0, 5)}">${slot}</button>`).join('')}</div>`).join('')}</div>
      <p class="on-muted">${t.notice}</p>
      <button type="button" class="on-submit" data-close data-requires="slot" disabled><span data-template="{slot} · ${t.book}" data-empty="${t.book}">${t.book}</span></button>
    </div>
    ${navigation('on', t.bookingNav, 3)}`;

  return [home, schedule, booking];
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
      <h3 class="rv-display">${t.places[0][1]}</h3>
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

  return [list, booking, mine];
}

const captions = {
  okulnet: {
    tr: ['Ana ekran', 'Ders programı', 'Öğretmen randevusu'],
    en: ['Home screen', 'Timetable', 'Teacher appointment'],
    de: ['Startbildschirm', 'Stundenplan', 'Lehrertermin'],
  },
  resvasyon: {
    tr: ['İşletme listesi', 'Rezervasyon oluşturma', 'Rezervasyonlarım'],
    en: ['Places', 'New reservation', 'My reservations'],
    de: ['Betriebe', 'Neue Reservierung', 'Meine Reservierungen'],
  },
};
const builders = { okulnet, resvasyon };
export const hasScreens = (slug) => slug in builders;

let counter = 0;
// Ürünün ekranları: [{ caption, lang, className, html }]. Ürünün ekranı yoksa null.
export function appScreens(slug, language) {
  const build = builders[slug];
  if (!build) return null;
  const ui = language === 'tr' ? 'tr' : 'en';
  const id = `${slug}-${++counter}`;
  return build(ui, id).map((html, index) => ({
    caption: captions[slug][language][index],
    lang: ui,
    className: `screen screen-${slug}`,
    html,
  }));
}
