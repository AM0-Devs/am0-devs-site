// Proje kataloğu. `slug` olan her proje için TR/EN/DE vaka sayfası oluşturulur.
// Bilgiler proje depolarının README dosyalarından alınır; yeni özellik eklenince burada da güncelleyin.
// `android` veya `apk` olan projeler "Yayında" bölümünde listelenir. APK bağlantısı herkese açık olmalıdır.
const catalog = [
  {
    slug: 'tiltmatch',
    name: 'TiltMatch',
    type: 'apps',
    icon: 'tiltmatch.png',
    android: 'com.am0.tiltmatch.premium',
    documents: 'tiltmatch-premium/',
    tech: ['Flutter', 'Dart', 'Android'],
    tr: 'Oyuncu sürelerini tut. Telefonu eğerek sırayı değiştir.',
    en: 'A player timer. Tilt your phone to switch turns.',
    de: 'Ein Timer für Spiele mit abwechselnden Zügen. Neige dein Smartphone, um den nächsten Zug zu starten.',
    case: {
      tr: {
        problem: 'Tavla ve satranç gibi masa oyunlarında saate dokunmak oyunun akışını bozuyor, hazır oyun saati uygulamaları da tavlanın kurallarını bilmiyor.',
        solution: 'Telefonu masaya koyup sağa sola eğerek sırayı değiştiren bir oyun saati geliştirdik. Tavla, satranç ve 2–4 kişilik masa oyunları için ayrı modları var.',
        features: [
          'Tavla için gecikmeli süre, maç puanı, katlama küpü ve Crawford kuralı',
          'Satranç için Fischer, Bronstein ve ABD gecikmesi ile çok aşamalı süreler',
          '2–4 oyunculu masa modu ve oyuncu bazında skor',
          'Sağdan sola yazılan Arapça ve Farsça dahil 11 dil, internetsiz ve reklamsız',
        ],
      },
      en: {
        problem: 'Reaching for a clock breaks the flow of board games like backgammon and chess, and most game clock apps don’t know backgammon rules.',
        solution: 'We built a game clock you lay flat on the table and tilt left or right to switch turns, with dedicated modes for backgammon, chess, and 2–4 player table games.',
        features: [
          'Backgammon delay timing, match-to-N, the doubling cube, and Crawford detection',
          'Chess with Fischer increment, Bronstein and US delay, and multi-stage controls',
          'Table mode for 2–4 players with per-seat scores',
          '11 languages including right-to-left Arabic and Persian, offline and ad-free',
        ],
      },
      de: {
        problem: 'Bei Brettspielen wie Backgammon und Schach unterbricht der Griff zur Uhr das Spiel, und die meisten Spieluhr-Apps kennen die Backgammon-Regeln nicht.',
        solution: 'Wir haben eine Spieluhr entwickelt, die flach auf dem Tisch liegt. Du neigst das Smartphone nach links oder rechts, um den Zug zu wechseln. Es gibt eigene Modi für Backgammon, Schach und Tischspiele mit 2–4 Personen.',
        features: [
          'Backgammon mit Verzögerung, Matchpunkten, Dopplerwürfel und Crawford-Regel',
          'Schach mit Fischer-Inkrement, Bronstein- und US-Verzögerung sowie mehrstufigen Bedenkzeiten',
          'Tischmodus für 2–4 Personen mit Punkten pro Platz',
          '11 Sprachen einschließlich Arabisch und Persisch von rechts nach links, offline und werbefrei',
        ],
      },
    },
  },
  {
    slug: 'okulnet',
    name: 'OkulNet',
    type: 'apps',
    icon: 'okulnet.png',
    android: 'com.am0.okulnet',
    documents: 'okulnet/privacy-policy.html',
    tech: ['Flutter', 'Dart', 'Firebase', 'Android'],
    tr: 'Duyuru, ders programı, yoklama ve veli randevularını bir araya getiren okul uygulaması.',
    en: 'Keep school announcements, class schedules, attendance, and parent appointments in one place.',
    de: 'Schulmitteilungen, Stundenpläne, Anwesenheit und Elterntermine an einem Ort.',
    case: {
      tr: {
        problem: 'Okullarda duyurular, ders programı, yoklama ve veli görüşmeleri farklı kanallara dağılıyor.',
        solution: 'Öğrenci, öğretmen, veli ve yöneticinin kendi ekranlarını gördüğü tek bir okul uygulaması geliştirdik.',
        features: [
          'Ek dosya, anket ve hedef kitle seçimiyle duyurular',
          'Ders programı, anlık ders bilgisi ve yoklama',
          'Veli randevusu isteme ve onaylama',
          'Okulun verdiği QR veya kodla hesap etkinleştirme, Türkçe ve İngilizce arayüz',
        ],
      },
      en: {
        problem: 'At school, announcements, timetables, attendance, and parent meetings are spread across different channels.',
        solution: 'We built one school app where students, teachers, parents, and administrators each see their own screens.',
        features: [
          'Announcements with attachments, polls, and audience targeting',
          'Class schedules, the current lesson at a glance, and attendance',
          'Requesting and approving parent appointments',
          'Account activation with a school-issued QR code, in Turkish and English',
        ],
      },
      de: {
        problem: 'In der Schule verteilen sich Mitteilungen, Stundenpläne, Anwesenheit und Elterngespräche auf verschiedene Kanäle.',
        solution: 'Wir haben eine Schul-App entwickelt, in der Schüler, Lehrkräfte, Eltern und die Schulleitung jeweils eigene Ansichten haben.',
        features: [
          'Mitteilungen mit Anhängen, Umfragen und Zielgruppen',
          'Stundenplan, aktuelle Unterrichtsstunde und Anwesenheit',
          'Elterntermine anfragen und bestätigen',
          'Kontoaktivierung per QR-Code der Schule, auf Türkisch und Englisch',
        ],
      },
    },
  },
  {
    slug: 'optik-net',
    name: 'Optik Net',
    hidden: true, // Açık sitede gösterilmez.
    type: 'apps',
    icon: 'optik-net.svg',
    tech: ['Kotlin', 'Android'],
    tr: 'TYT, AYT ve LGS optik formlarını Android’de oku, deneme sonuçlarını Excel veya PDF olarak indir.',
    en: 'Scan TYT, AYT, and LGS answer sheets on Android and export practice exam results to Excel or PDF.',
    de: 'Scanne TYT-, AYT- und LGS-Antwortbögen unter Android und exportiere die Ergebnisse als Excel-Datei oder PDF.',
    case: {
      tr: {
        problem: 'Dershane ve okullarda deneme sınavı okumak için optik okuyucu cihaz gerekiyor ve sonuçlar elle aktarılıyor.',
        solution: 'Optik formu telefon kamerasıyla okuyan, sonuçları cihazda saklayan bir Android uygulaması geliştiriyoruz.',
        features: [
          'TYT, AYT ve LGS denemeleri için kitapçık bazında cevap anahtarı',
          'Okunamayan alanları elle düzeltme ve tekrar okutma uyarısı',
          'Nete göre sıralama ve tahmini puan',
          'Excel ve yatay A4 PDF rapor; kimlik ve telefon alanı dışa aktarılmaz',
        ],
      },
      en: {
        problem: 'Schools and prep centers need an optical mark reader to grade practice exams, and results are copied over by hand.',
        solution: 'We’re building an Android app that reads answer sheets with the phone camera and keeps results on the device.',
        features: [
          'Answer keys per booklet for TYT, AYT, and LGS practice exams',
          'Manual correction of unreadable fields and a warning on rescans',
          'Ranking by net score with estimated exam scores',
          'Excel and landscape A4 PDF reports that leave out ID and phone fields',
        ],
      },
      de: {
        problem: 'Schulen und Nachhilfezentren brauchen für Probeprüfungen ein Belegleser-Gerät, und die Ergebnisse werden von Hand übertragen.',
        solution: 'Wir entwickeln eine Android-App, die Antwortbögen mit der Smartphone-Kamera liest und die Ergebnisse auf dem Gerät speichert.',
        features: [
          'Lösungsschlüssel pro Testheft für TYT-, AYT- und LGS-Probeprüfungen',
          'Manuelle Korrektur unlesbarer Felder und Warnung bei erneutem Scannen',
          'Rangliste nach Nettopunkten mit geschätzter Prüfungspunktzahl',
          'Berichte als Excel und A4-PDF im Querformat ohne Ausweis- und Telefonfelder',
        ],
      },
    },
  },
  {
    slug: 'resvasyon',
    name: 'ResVasyon',
    type: 'apps',
    icon: 'resvasyon.png',
    documents: 'resvasyon/',
    tech: ['Flutter', 'Dart', 'Firebase'],
    tr: 'Restoranlarda masa ayırtmak, berber ve güzellik salonlarında randevu almak için bir uygulama.',
    en: 'Book a table at a restaurant or make an appointment at a barbershop or beauty salon.',
    de: 'Reserviere einen Tisch im Restaurant oder buche einen Termin beim Friseur oder im Kosmetikstudio.',
    case: {
      tr: {
        problem: 'Restoran rezervasyonu ve kuaför randevusu çoğu zaman telefonla ya da mesajla, kayıt tutulmadan yapılıyor.',
        solution: 'Masa rezervasyonu ve usta randevusunu tek uygulamada toplayan bir Flutter uygulaması geliştiriyoruz.',
        features: [
          'Kategoriye göre işletme arama, menü, hizmet ve yorumlar',
          'Kişi sayısına uygun boş masayı otomatik atama',
          'Hizmet süresine göre ustanın boş saatlerini gösterme',
          'QR kartlı rezervasyon yönetimi ve hesap açmadan deneme modu',
        ],
      },
      en: {
        problem: 'Restaurant bookings and salon appointments are often made by phone or message, with no record kept.',
        solution: 'We’re building a Flutter app that brings table reservations and stylist appointments together in one place.',
        features: [
          'Browse businesses by category with menus, services, and reviews',
          'Automatic assignment of the smallest free table for your party',
          'Open slots based on each service’s duration and the stylist’s hours',
          'Bookings with QR cards and a demo mode that needs no account',
        ],
      },
      de: {
        problem: 'Tischreservierungen und Friseurtermine laufen oft per Telefon oder Nachricht, ohne dass etwas festgehalten wird.',
        solution: 'Wir entwickeln eine Flutter-App, die Tischreservierungen und Termine bei Friseuren an einem Ort zusammenführt.',
        features: [
          'Betriebe nach Kategorie durchsuchen, mit Speisekarten, Leistungen und Bewertungen',
          'Automatische Zuweisung des kleinsten freien Tisches für deine Gruppe',
          'Freie Zeiten passend zur Dauer der Leistung und zu den Arbeitszeiten',
          'Reservierungen mit QR-Karte und ein Demomodus ohne Konto',
        ],
      },
    },
  },
  {
    slug: 'sprout',
    name: 'Sprout',
    type: 'apps',
    icon: 'sprout.png',
    preview: 'sprout.png',
    documents: 'sprout/',
    tech: ['Flutter', 'Dart', 'SQLite'],
    tr: 'Alışkanlıklarını tamamladıkça saksı bitkilerini büyüttüğün bir alışkanlık takip uygulaması.',
    en: 'Track your habits and grow a virtual garden as you keep them up.',
    de: 'Behalte deine Gewohnheiten im Blick und lass dabei einen virtuellen Garten wachsen.',
    case: {
      tr: {
        problem: 'Alışkanlık takip uygulamaları çoğu zaman sıkıcı listelerden ibaret ve birkaç gün sonra bırakılıyor.',
        solution: 'Her alışkanlığı tamamladıkça büyüyen, ihmal edilince solan bir saksı bitkisine dönüştürdük.',
        features: [
          'Tohumdan tam büyümüş bitkiye beş evre ve dört bitki türü',
          'Günlük, haftalık ve özel gün hedefleri, seri bonusu',
          'Her alışkanlık için ayrı yerel hatırlatma',
          'İnternetsiz çalışma; kayıtlar cihazdaki SQLite veritabanında',
        ],
      },
      en: {
        problem: 'Most habit trackers are plain checklists that people stop opening after a few days.',
        solution: 'We turned each habit into a potted plant that grows as you keep it up and wilts when you skip it.',
        features: [
          'Five growth stages from seed to full bloom and four plant species',
          'Daily, weekly, and custom-day goals with streak bonuses',
          'A separate local reminder for each habit',
          'Works offline, with data stored in an on-device SQLite database',
        ],
      },
      de: {
        problem: 'Die meisten Gewohnheits-Tracker sind einfache Checklisten, die man nach ein paar Tagen nicht mehr öffnet.',
        solution: 'Wir haben jede Gewohnheit in eine Topfpflanze verwandelt, die wächst, wenn du dranbleibst, und welkt, wenn du sie vernachlässigst.',
        features: [
          'Fünf Wachstumsstufen vom Samen bis zur Blüte und vier Pflanzenarten',
          'Tägliche, wöchentliche und individuelle Ziele mit Serienbonus',
          'Eine eigene lokale Erinnerung für jede Gewohnheit',
          'Funktioniert offline, die Daten liegen in einer SQLite-Datenbank auf dem Gerät',
        ],
      },
    },
  },
  {
    slug: 'blok-bulmaca',
    name: 'Blok Bulmaca',
    type: 'games',
    icon: 'blok-bulmaca.svg',
    tech: ['Godot 4', 'GDScript', 'Android'],
    tr: '8 × 8 tahtada bloklarla satır ve sütun temizlediğin, sonsuz ve macera modları olan bulmaca oyunu.',
    en: 'Clear rows and columns on an 8 × 8 board in Endless or Adventure mode.',
    de: 'Räume Reihen und Spalten auf einem 8 × 8 großen Spielfeld ab – im Endlos- oder Abenteuermodus.',
    case: {
      tr: {
        problem: 'Blok bulmaca türündeki oyunların çoğu her birkaç hamlede bir reklam gösteriyor.',
        solution: 'Godot 4 ile reklamsız, kısa molalarda açılıp kapanabilen bir blok bulmaca oyunu geliştiriyoruz.',
        features: [
          'Rekor için sonsuz mod ve yarım kalan oyuna devam',
          'Bölüm hedefli macera modu',
          'Parçanın yerini önceden gösteren silüet',
          'Gece, Orman ve Şafak temaları, ses ve titreşim ayarları',
        ],
      },
      en: {
        problem: 'Most block puzzle games interrupt play with an ad every few moves.',
        solution: 'We’re building an ad-free block puzzle with Godot 4 that fits into short breaks.',
        features: [
          'Endless mode for high scores, with resume',
          'Adventure mode with a goal for each level',
          'A silhouette that previews where a piece will land',
          'Night, Forest, and Dawn themes, plus sound and vibration settings',
        ],
      },
      de: {
        problem: 'Die meisten Block-Puzzles unterbrechen das Spiel alle paar Züge mit Werbung.',
        solution: 'Wir entwickeln mit Godot 4 ein werbefreies Block-Puzzle für kurze Pausen.',
        features: [
          'Endlosmodus für Rekorde, mit Fortsetzen',
          'Abenteuermodus mit einem Ziel pro Level',
          'Eine Silhouette zeigt, wo ein Teil landet',
          'Themen Nacht, Wald und Morgengrauen sowie Ton- und Vibrationseinstellungen',
        ],
      },
    },
  },
  {
    name: 'AM0 Devs Plugins',
    type: 'tools',
    icon: 'am0-mark.svg',
    tech: ['Node.js', 'MCP', 'Claude Code', 'Codex'],
    tr: 'Ekibin ortak geliştirme kütüphanesi: Claude Code ve Codex için eklentiler, ekip profili ve masaüstü paneli.',
    en: 'Our shared development library: plugins for Claude Code and Codex, a team profile, and a desktop panel.',
    de: 'Unsere gemeinsame Entwicklungsbibliothek: Plugins für Claude Code und Codex, ein Teamprofil und ein Desktop-Panel.',
  },
  {
    name: 'AM0 Engine',
    type: 'tools',
    icon: 'am0-mark.svg',
    tech: ['C++20', 'SDL3', 'Android', 'iOS', 'PC'],
    tr: 'Oyunlarımız için geliştirdiğimiz 2D ve 2.5D oyun motoru. Mobil ve PC hedefli.',
    en: 'Our own 2D and 2.5D game engine for our games, targeting mobile and PC.',
    de: 'Unsere eigene 2D- und 2.5D-Spiel-Engine für unsere Spiele, für Mobilgeräte und PC.',
  },
  {
    name: 'AM0 Günlük Program',
    type: 'tools',
    icon: 'am0-mark.svg',
    tech: ['HTML'],
    tr: 'Ekibin günlük program afişini hazırlayan tek dosyalık araç.',
    en: 'A single-file tool that builds the team’s daily schedule poster.',
    de: 'Ein Werkzeug aus einer einzigen Datei, das den Tagesplan des Teams als Poster erstellt.',
  },
  {
    name: 'Politika onay akışı',
    type: 'tools',
    icon: 'am0-mark.svg',
    tech: ['GitHub Actions', 'Node.js'],
    tr: 'Mağazaya sürüm gönderilmeden önce uygulama politikalarının bağımsız incelemeden geçtiğini doğrulayan kontrol.',
    en: 'A check that confirms app policies passed an independent review before a release goes to the store.',
    de: 'Eine Prüfung, die bestätigt, dass App-Richtlinien unabhängig geprüft wurden, bevor ein Release in den Store geht.',
    link: 'https://github.com/AM0-Devs/am0-devs-site/blob/main/website/scripts/POLICY-APPROVAL.md',
  },
];

export const projects = catalog.filter((project) => !project.hidden);
