// Proje kataloğu. `slug` olan her proje için TR/EN/DE vaka sayfası oluşturulur.
// Bilgiler proje depolarının README dosyalarından alınır; yeni özellik eklenince burada da güncelleyin.
// `android` olan projeler "Yayında" bölümünde listelenir.
// Yalnız oyuncuya/kullanıcıya dönük ürünler yazılır: iç araçlar ve gizli depolar burada yer almaz.
// `concept: true` görselin oyun içi görüntü değil konsept çizim olduğunu belirtir.
// Ürün detayındaki durum bölümü:
// - `step`: geliştirme aşaması (site-content.mjs: projects.case.steps anahtarlarından biri). Yayında olanlar 'release'.
// - `version`: güncel sürüm numarası; yoksa "sürüm yok" yazılır. Yüzde veya tarih uydurulmaz.
// - `eta`: yayında olmayanlar için tahmini çıkış yılı.
// - `ads` / `purchases`: true (var), 'planned' (planlanıyor) veya yok. İkisi de false ise "reklam ve satın alma yok" yazılır.
// - `policies`: reklam ve satın alma ayrıntılarını anlatan belgeler; [tür, { tr, en }]. Almanca sayfalar İngilizce metne bağlanır.
// - `story` ve `layout` (project-stories.mjs'ten eklenir): ürün sayfasının tr/en/de anlatımı, bölüm sırası ve görselleri.
import { layouts, stories } from './project-stories.mjs';

const catalog = [
  {
    slug: 'tiltmatch',
    name: 'TiltMatch',
    type: 'apps',
    icon: 'tiltmatch.png',
    android: 'com.am0.tiltmatch.premium',
    documents: 'tiltmatch/',
    step: 'release',
    version: '1.2.0',
    ads: true,
    purchases: true,
    policies: [
      ['privacyDraft', { tr: 'tiltmatch/gizlilik.html#reklamlar', en: 'tiltmatch/privacy-notice.html#ads' }],
      ['purchaseDraft', { tr: 'tiltmatch/satin-alma-ve-iade.html', en: 'tiltmatch/purchases-and-refunds.html' }],
    ],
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
          'Sağdan sola yazılan Arapça ve Farsça dahil 11 dil',
        ],
      },
      en: {
        problem: 'Reaching for a clock breaks the flow of board games like backgammon and chess, and most game clock apps don’t know backgammon rules.',
        solution: 'We built a game clock you lay flat on the table and tilt left or right to switch turns, with dedicated modes for backgammon, chess, and 2–4 player table games.',
        features: [
          'Backgammon delay timing, match-to-N, the doubling cube, and Crawford detection',
          'Chess with Fischer increment, Bronstein and US delay, and multi-stage controls',
          'Table mode for 2–4 players with per-seat scores',
          '11 languages, including right-to-left Arabic and Persian',
        ],
      },
      de: {
        problem: 'Bei Brettspielen wie Backgammon und Schach unterbricht der Griff zur Uhr das Spiel, und die meisten Spieluhr-Apps kennen die Backgammon-Regeln nicht.',
        solution: 'Wir haben eine Spieluhr entwickelt, die flach auf dem Tisch liegt. Du neigst das Smartphone nach links oder rechts, um den Zug zu wechseln. Es gibt eigene Modi für Backgammon, Schach und Tischspiele mit 2–4 Personen.',
        features: [
          'Backgammon mit Verzögerung, Matchpunkten, Dopplerwürfel und Crawford-Regel',
          'Schach mit Fischer-Inkrement, Bronstein- und US-Verzögerung sowie mehrstufigen Bedenkzeiten',
          'Tischmodus für 2–4 Personen mit Punkten pro Platz',
          '11 Sprachen, darunter Arabisch und Persisch von rechts nach links',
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
    step: 'release',
    version: '2.0.0',
    ads: false,
    purchases: false,
    policies: [['privacyDraft', { tr: 'okulnet/gizlilik.html', en: 'okulnet/privacy-notice-draft.html' }]],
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
    step: 'development',
    version: '1.0.0',
    eta: '2027',
    ads: 'planned',
    policies: [['privacyDraft', { tr: 'resvasyon/gizlilik.html', en: 'resvasyon/privacy-policy.html' }]],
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
    documents: 'sprout/',
    step: 'development',
    version: '1.0.2',
    eta: '2027',
    ads: true,
    policies: [['privacy', { tr: 'sprout/gizlilik.html', en: 'sprout/privacy-policy.html' }]],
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
    step: 'development',
    version: '1.12.0',
    eta: '2027',
    ads: 'planned',
    purchases: 'planned',
    policies: [['privacyDraft', { tr: 'blok-bulmaca/gizlilik.html', en: 'blok-bulmaca/privacy-policy.html' }]],
    tech: ['Godot 4', 'GDScript', 'Android'],
    tr: '8 × 8 tahtaya blok yerleştirip satır ve sütun temizlediğin bulmaca oyunu.',
    en: 'Place blocks on an 8 × 8 board and clear rows and columns.',
    de: 'Setze Blöcke auf ein 8 × 8 großes Spielfeld und räume Reihen und Spalten ab.',
    case: {
      tr: {
        problem: 'Blokları 8 × 8 tahtaya yerleştiriyor, dolan satır ve sütunları temizliyorsun.',
        solution: 'Godot 4 ile kısa molalarda açılıp kapanabilen bir blok bulmaca oyunu geliştiriyoruz.',
        features: [
          'Sonsuz, Macera, Günlük bulmaca ve Zamana Karşı modları',
          'Oda koduyla arkadaşına karşı 1’e 1 VS',
          'Sonsuz ve Zamana Karşı’da 9 × 9 ve 10 × 10 tahta seçeneği',
          'Gece, Orman ve Şafak temaları, ses ve titreşim ayarları',
        ],
      },
      en: {
        problem: 'You place blocks on an 8 × 8 board and clear the rows and columns you fill.',
        solution: 'We’re building a block puzzle with Godot 4 that fits into short breaks.',
        features: [
          'Endless, Adventure, Daily puzzle, and Time Attack modes',
          '1v1 matches against a friend with a room code',
          'Optional 9 × 9 and 10 × 10 boards in Endless and Time Attack',
          'Night, Forest, and Dawn themes, plus sound and vibration settings',
        ],
      },
      de: {
        problem: 'Du setzt Blöcke auf ein 8 × 8 großes Spielfeld und räumst volle Reihen und Spalten ab.',
        solution: 'Wir entwickeln mit Godot 4 ein Block-Puzzle für kurze Pausen.',
        features: [
          'Endlos, Abenteuer, tägliches Rätsel und Zeitmodus',
          '1-gegen-1-Partien mit Raumcode',
          'Wahlweise 9 × 9 und 10 × 10 Felder im Endlos- und Zeitmodus',
          'Themen Nacht, Wald und Morgengrauen sowie Ton- und Vibrationseinstellungen',
        ],
      },
    },
  },
  {
    slug: 'last-hope',
    name: 'Last Hope',
    type: 'games',
    concept: true,
    step: 'development',
    version: '0.6.0-on9',
    eta: '2027',
    ads: 'planned',
    purchases: 'planned',
    policies: [['privacyDraft', { tr: 'last-hope/gizlilik.html', en: 'last-hope/privacy-policy.html' }]],
    tech: ['Unreal Engine 5', 'C++', 'Android'],
    tr: 'Salgının kopardığı bir dünyada hayatta kalanları taşıyan zırhlı konvoyu havadan koru.',
    en: 'Guard an armored convoy of survivors from the air in a world torn apart by an outbreak.',
    de: 'Beschütze aus der Luft einen gepanzerten Konvoi mit Überlebenden in einer von einer Seuche zerrissenen Welt.',
    case: {
      tr: {
        problem: 'Salgın şehirleri birbirinden koparmış. Hayatta kalanların sığınağı, sokaklarda ilerleyen tank boyutunda zırhlı bir kara üssü.',
        solution: 'Üstten kameralı 3B hayatta kalma ve üs savunma oyunu. Savaş uçağıyla konvoya eşlik ediyor, sürüler yaklaşırken yolu açık tutuyorsun. Sefer Tokyo’da başlıyor; Viyana, Prag ve Rotterdam’dan geçip Boston’da bitiyor.',
        features: [
          'Aynı anda kullanılan iki silah: ısınan seri top ve gecikmeli alan atışı',
          'Beş şehir, sekiz rota ve iki farklı son',
          'Dört düşman türü; Prag ve Boston’da iki evreli büyük mutantlar',
          'Görev içinde kart seçerek, hangarda kalıcı yükseltme ve ekipmanla gelişim',
        ],
      },
      en: {
        problem: 'An outbreak has cut cities off from each other. The survivors’ shelter is a tank-sized armored base that moves through the streets.',
        solution: 'A top-down 3D survival and base defense game. You escort the convoy in a fighter jet and keep the road clear as the hordes close in. The campaign starts in Tokyo and runs through Vienna, Prague, and Rotterdam to Boston.',
        features: [
          'Two weapons at once: an autocannon that heats up and a delayed area strike',
          'Five cities, eight routes, and two endings',
          'Four enemy types, plus two-phase giant mutants in Prague and Boston',
          'Upgrade cards during a mission, permanent upgrades and equipment in the hangar',
        ],
      },
      de: {
        problem: 'Eine Seuche hat die Städte voneinander abgeschnitten. Zuflucht bietet den Überlebenden eine gepanzerte Basis von der Größe eines Panzers, die durch die Straßen fährt.',
        solution: 'Ein 3D-Spiel aus der Vogelperspektive über Überleben und Basisverteidigung. Du begleitest den Konvoi im Kampfjet und hältst die Straße frei, während die Horden näher kommen. Die Kampagne beginnt in Tokio und führt über Wien, Prag und Rotterdam nach Boston.',
        features: [
          'Zwei Waffen gleichzeitig: eine Maschinenkanone, die heiß läuft, und ein verzögerter Flächenschlag',
          'Fünf Städte, acht Routen und zwei Enden',
          'Vier Gegnertypen, dazu zweiphasige Riesenmutanten in Prag und Boston',
          'Verbesserungskarten im Einsatz, dauerhafte Upgrades und Ausrüstung im Hangar',
        ],
      },
    },
  },
  {
    slug: 'am0-engine',
    name: 'AM0 Engine',
    type: 'engine',
    step: 'development',
    // Sürüm numarası yok: erken geliştirme. Motor, örnek oyun Yıldız Avı ile deneniyor.
    eta: '2027',
    tech: ['C++20', 'SDL3', 'Android', 'PC'],
    tr: 'Gelecek 2D ve 2.5D oyunlarımız için sıfırdan yazdığımız oyun motoru.',
    en: 'The game engine we’re writing from scratch for our upcoming 2D and 2.5D games.',
    de: 'Die Spiel-Engine, die wir für unsere kommenden 2D- und 2.5D-Spiele von Grund auf schreiben.',
    case: {
      tr: {
        problem: 'Oyunlarımızın mobilde ve PC’de aynı şekilde çalışmasını, motorun da yalnızca ihtiyacımız olanı taşımasını istiyoruz.',
        solution: 'C++20 ve SDL3 üzerine kendi motorumuzu kuruyoruz. Motor, onu deneyen küçük bir oyunla birlikte ilerliyor: yıldız toplayıp bloklardan kaçtığın Yıldız Avı.',
        features: [
          'Sabit 60 Hz oyun döngüsü, klavye ve dokunmatik girdi',
          'Farklı ekran oranlarına uyan mantıksal çözünürlük',
          'Sırada 2.5D kamera, sahne sistemi, fizik ve ses var',
          'Hedef platformlar mobil ve PC',
        ],
      },
      en: {
        problem: 'We want our games to run the same way on mobile and PC, on an engine that carries only what we need.',
        solution: 'We’re building our own engine on C++20 and SDL3. It grows alongside a small game that puts it to the test: Yıldız Avı, where you catch stars and dodge blocks.',
        features: [
          'A fixed 60 Hz game loop with keyboard and touch input',
          'Logical resolution that fits different screen ratios',
          'Next up: a 2.5D camera, scene system, physics, and audio',
          'Targeting mobile and PC',
        ],
      },
      de: {
        problem: 'Unsere Spiele sollen auf Mobilgeräten und PC gleich laufen, mit einer Engine, die nur enthält, was wir brauchen.',
        solution: 'Wir bauen unsere eigene Engine auf C++20 und SDL3. Sie wächst zusammen mit einem kleinen Spiel, das sie auf die Probe stellt: In Yıldız Avı fängst du Sterne und weichst Blöcken aus.',
        features: [
          'Feste Spielschleife mit 60 Hz, Tastatur- und Touch-Eingabe',
          'Logische Auflösung für verschiedene Bildschirmformate',
          'Als Nächstes: 2.5D-Kamera, Szenensystem, Physik und Audio',
          'Zielplattformen: Mobilgeräte und PC',
        ],
      },
    },
  },
];

export const projects = catalog
  .filter((project) => !project.hidden)
  .map((project) => ({ ...project, layout: layouts[project.slug], story: stories[project.slug] }));
