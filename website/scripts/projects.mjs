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
        solution: 'Telefonu sağa sola eğerek ya da kendi tarafına dokunarak sırayı değiştiren bir oyun saati geliştirdik. Tavla, satranç ve 2–4 kişilik masa oyunları için ayrı modları var.',
        features: [
          'Tavla için gecikmeli süre, maç puanı, katlama küpü ve Crawford kuralı',
          'Satranç için Fischer, Bronstein, ABD gecikmesi ve Hibrit mod ile çok aşamalı süreler',
          'Eğmek yerine kendi tarafına dokunarak sıra değiştirme (varsayılan açık)',
          '2–4 oyunculu masa modu ve oyuncu bazında skor',
          'Sağdan sola yazılan Arapça ve Farsça dahil 11 dil',
        ],
      },
      en: {
        problem: 'Reaching for a clock breaks the flow of board games like backgammon and chess, and most game clock apps don’t know backgammon rules.',
        solution: 'We built a game clock that switches turns when you tilt the phone left or right or tap your own side, with dedicated modes for backgammon, chess, and 2–4 player table games.',
        features: [
          'Backgammon delay timing, match-to-N, the doubling cube, and Crawford detection',
          'Chess with Fischer increment, Bronstein and US delay, Hybrid mode, and multi-stage controls',
          'Tap your own side to switch turns instead of tilting (on by default)',
          'Table mode for 2–4 players with per-seat scores',
          '11 languages, including right-to-left Arabic and Persian',
        ],
      },
      de: {
        problem: 'Bei Brettspielen wie Backgammon und Schach unterbricht der Griff zur Uhr das Spiel, und die meisten Spieluhr-Apps kennen die Backgammon-Regeln nicht.',
        solution: 'Wir haben eine Spieluhr entwickelt, bei der du das Smartphone nach links oder rechts neigst oder auf deine Seite tippst, um den Zug zu wechseln. Es gibt eigene Modi für Backgammon, Schach und Tischspiele mit 2–4 Personen.',
        features: [
          'Backgammon mit Verzögerung, Matchpunkten, Dopplerwürfel und Crawford-Regel',
          'Schach mit Fischer-Inkrement, Bronstein- und US-Verzögerung, Hybrid-Modus sowie mehrstufigen Bedenkzeiten',
          'Zugwechsel durch Tippen auf die eigene Seite statt Neigen (standardmäßig an)',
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
          'Ders programı, anlık ders bilgisi, yoklama ve deftere geçirme takibi',
          'Veli randevusu isteme ve onaylama',
          'e-Okul listesinden toplu öğrenci ekleme, PDF ders programı yükleme ve yeni eğitim yılına geçiş',
          'Öğrenci, öğretmen, veli ve yönetici için QR veya kodla hesap etkinleştirme; Türkçe ve İngilizce arayüz',
          'Erişilebilirlik ayarları; internet yokken son verilerle açılış',
        ],
      },
      en: {
        problem: 'At school, announcements, timetables, attendance, and parent meetings are spread across different channels.',
        solution: 'We built one school app where students, teachers, parents, and administrators each see their own screens.',
        features: [
          'Announcements with attachments, polls, and audience targeting',
          'Class schedules, the current lesson at a glance, attendance, and class register tracking',
          'Requesting and approving parent appointments',
          'Bulk student import from the e-Okul list, PDF timetable upload, and moving to a new school year',
          'Account activation with a QR code or a short code for students, teachers, parents, and administrators; Turkish and English interface',
          'Accessibility settings; opens with the latest data when offline',
        ],
      },
      de: {
        problem: 'In der Schule verteilen sich Mitteilungen, Stundenpläne, Anwesenheit und Elterngespräche auf verschiedene Kanäle.',
        solution: 'Wir haben eine Schul-App entwickelt, in der Schüler, Lehrkräfte, Eltern und die Schulleitung jeweils eigene Ansichten haben.',
        features: [
          'Mitteilungen mit Anhängen, Umfragen und Zielgruppen',
          'Stundenplan, aktuelle Unterrichtsstunde, Anwesenheit und Klassenbuch-Abgleich',
          'Elterntermine anfragen und bestätigen',
          'Schüler gesammelt aus der e-Okul-Liste anlegen, Stundenplan als PDF hochladen, ins neue Schuljahr wechseln',
          'Kontoaktivierung per QR-Code oder Kurzcode für Schüler, Lehrkräfte, Eltern und Schulleitung; Oberfläche auf Türkisch und Englisch',
          'Einstellungen zur Barrierefreiheit; öffnet ohne Internet mit den zuletzt geladenen Daten',
        ],
      },
    },
  },
  {
    slug: 'optik-net',
    policies: [['privacy', { tr: 'optik-net/gizlilik.html', en: 'optik-net/privacy-policy.html' }]],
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
          'TYT, AYT ve LGS denemeleri için kitapçık bazında cevap anahtarı; LGS’nin iki oturum kâğıdı öğrenci bazında birleşir',
          'Okunamayan alanları elle düzeltme ve tekrar okutma uyarısı',
          'Tarayıcının kaydettiği çok sayfalı PDF’i, görüntüleri veya tarama klasörünü toplu aktarma; sınıf listesi Excel veya CSV’den gelir',
          'Nete göre sıralama, tahmini puan, soru ve sınıf/şube analizi',
          'Öğrenci karnesi PDF’i; Excel ve yatay A4 PDF rapor kaydedilir veya paylaşılır, kimlik ve telefon alanı dışa aktarılmaz',
        ],
      },
      en: {
        problem: 'Schools and prep centers need an optical mark reader to grade practice exams, and results are copied over by hand.',
        solution: 'We’re building an Android app that reads answer sheets with the phone camera and keeps results on the device.',
        features: [
          'Answer keys per booklet for TYT, AYT, and LGS practice exams; the two LGS session sheets are joined per student',
          'Manual correction of unreadable fields and a warning on rescans',
          'Batch import of a scanner’s multi-page PDF, images, or scan folder; class list from Excel or CSV',
          'Ranking by net score, estimated scores, and question and class analysis',
          'Student report card PDF; Excel and landscape A4 PDF reports you can save or share, without ID and phone fields',
        ],
      },
      de: {
        problem: 'Schulen und Nachhilfezentren brauchen für Probeprüfungen ein Belegleser-Gerät, und die Ergebnisse werden von Hand übertragen.',
        solution: 'Wir entwickeln eine Android-App, die Antwortbögen mit der Smartphone-Kamera liest und die Ergebnisse auf dem Gerät speichert.',
        features: [
          'Lösungsschlüssel pro Testheft für TYT-, AYT- und LGS-Probeprüfungen; die zwei LGS-Sitzungsbögen werden pro Schüler zusammengeführt',
          'Manuelle Korrektur unlesbarer Felder und Warnung bei erneutem Scannen',
          'Sammelimport von mehrseitigen Scanner-PDFs, Bildern oder dem Scan-Ordner; Klassenliste aus Excel oder CSV',
          'Rangliste nach Nettopunkten, geschätzte Punktzahl, Fragen- und Klassenanalyse',
          'Schülerzeugnis als PDF; Berichte als Excel und A4-PDF im Querformat zum Speichern oder Teilen, ohne Ausweis- und Telefonfelder',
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
          'Kategoriye göre işletme arama, puana göre sıralama, menü, hizmet ve yorumlar',
          'Kişi sayısına uygun boş masayı otomatik atama',
          'Hizmet süresine göre ustanın boş saatlerini gösterme',
          'QR kartlı rezervasyon yönetimi, iptal ve hesap açmadan deneme modu',
          'Türkçe ve İngilizce arayüz; açık, koyu ya da sistem görünümü',
        ],
      },
      en: {
        problem: 'Restaurant bookings and salon appointments are often made by phone or message, with no record kept.',
        solution: 'We’re building a Flutter app that brings table reservations and stylist appointments together in one place.',
        features: [
          'Browse businesses by category, sort by rating, and see menus, services, and reviews',
          'Automatic assignment of the smallest free table for your party',
          'Open slots based on each service’s duration and the stylist’s hours',
          'Bookings with QR cards, cancellation, and a demo mode that needs no account',
          'Turkish and English interface; light, dark, or system appearance',
        ],
      },
      de: {
        problem: 'Tischreservierungen und Friseurtermine laufen oft per Telefon oder Nachricht, ohne dass etwas festgehalten wird.',
        solution: 'Wir entwickeln eine Flutter-App, die Tischreservierungen und Termine bei Friseuren an einem Ort zusammenführt.',
        features: [
          'Betriebe nach Kategorie durchsuchen, nach Bewertung sortieren, mit Speisekarten, Leistungen und Rezensionen',
          'Automatische Zuweisung des kleinsten freien Tisches für deine Gruppe',
          'Freie Zeiten passend zur Dauer der Leistung und zu den Arbeitszeiten',
          'Reservierungen mit QR-Karte, Stornierung und ein Demomodus ohne Konto',
          'Oberfläche auf Türkisch und Englisch; helle, dunkle oder System-Darstellung',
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
          'Her gün, haftada 1–7 kez ya da seçili günler için hedef, seri bonusu',
          'Geçmiş bir günü sonradan düzeltme; puan ve seri yeniden hesaplanır',
          'Her alışkanlık için ayrı yerel hatırlatma',
          'İnternetsiz çalışma; kayıtlar cihazdaki SQLite veritabanında',
          'Türkçe ve İngilizce arayüz, telefonun açık ya da karanlık temasına uyum',
        ],
      },
      en: {
        problem: 'Most habit trackers are plain checklists that people stop opening after a few days.',
        solution: 'We turned each habit into a potted plant that grows as you keep it up and wilts when you skip it.',
        features: [
          'Five growth stages from seed to full bloom and four plant species',
          'Goals for every day, 1–7 times a week, or chosen days, with streak bonuses',
          'Fix a past day later; score and streak are recalculated',
          'A separate local reminder for each habit',
          'Works offline, with data stored in an on-device SQLite database',
          'Turkish and English interface that follows the phone’s light or dark theme',
        ],
      },
      de: {
        problem: 'Die meisten Gewohnheits-Tracker sind einfache Checklisten, die man nach ein paar Tagen nicht mehr öffnet.',
        solution: 'Wir haben jede Gewohnheit in eine Topfpflanze verwandelt, die wächst, wenn du dranbleibst, und welkt, wenn du sie vernachlässigst.',
        features: [
          'Fünf Wachstumsstufen vom Samen bis zur Blüte und vier Pflanzenarten',
          'Ziele für jeden Tag, 1- bis 7-mal pro Woche oder ausgewählte Tage, mit Serienbonus',
          'Vergangene Tage nachträglich korrigieren; Punkte und Serie werden neu berechnet',
          'Eine eigene lokale Erinnerung für jede Gewohnheit',
          'Funktioniert offline, die Daten liegen in einer SQLite-Datenbank auf dem Gerät',
          'Oberfläche auf Türkisch und Englisch, folgt dem hellen oder dunklen Design des Smartphones',
        ],
      },
    },
  },
  {
    slug: 'blok-bulmaca',
    name: 'Block Splash',
    type: 'games',
    icon: 'blok-bulmaca.svg',
    step: 'development',
    version: '1.12.0',
    eta: '2027',
    ads: true,
    purchases: 'planned',
    policies: [['privacy', { tr: 'block-splash/gizlilik.html', en: 'block-splash/privacy-policy.html' }]],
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
          'Gece, Orman, Şafak ve Banyo temaları, tahta fotoğrafı, ses ve titreşim ayarları',
          'Banyo Bulmaca: aynı oyunun yalnızca Banyo temalı, ayrı kurulan ve kaydı ayrı ikinci uygulaması',
        ],
      },
      en: {
        problem: 'You place blocks on an 8 × 8 board and clear the rows and columns you fill.',
        solution: 'We’re building a block puzzle with Godot 4 that fits into short breaks.',
        features: [
          'Endless, Adventure, Daily puzzle, and Time Attack modes',
          '1v1 matches against a friend with a room code',
          'Optional 9 × 9 and 10 × 10 boards in Endless and Time Attack',
          'Night, Forest, Dawn, and Bathroom themes, a board photo, plus sound and vibration settings',
          'Banyo Bulmaca: a second app of the same game, Bathroom theme only, installed separately with its own save',
        ],
      },
      de: {
        problem: 'Du setzt Blöcke auf ein 8 × 8 großes Spielfeld und räumst volle Reihen und Spalten ab.',
        solution: 'Wir entwickeln mit Godot 4 ein Block-Puzzle für kurze Pausen.',
        features: [
          'Endlos, Abenteuer, tägliches Rätsel und Zeitmodus',
          '1-gegen-1-Partien mit Raumcode',
          'Wahlweise 9 × 9 und 10 × 10 Felder im Endlos- und Zeitmodus',
          'Themen Nacht, Wald, Morgengrauen und Badezimmer, ein Spielfeldfoto sowie Ton- und Vibrationseinstellungen',
          'Banyo Bulmaca: eine zweite App desselben Spiels, nur mit dem Thema Badezimmer, separat installiert und mit eigenem Spielstand',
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
          'İki silah arasında geçiş: ısınan seri top ve gecikmeli alan atışı',
          'Beş şehir, sekiz rota ve iki farklı son',
          'Dört düşman türü; Prag ve Boston’da iki evreli büyük mutantlar',
          'Görev içinde nadirlikli kartlar, hangarda kalıcı yükseltmeler',
          'Hikâye, Standart ve Kâbus zorlukları',
        ],
      },
      en: {
        problem: 'An outbreak has cut cities off from each other. The survivors’ shelter is a tank-sized armored base that moves through the streets.',
        solution: 'A top-down 3D survival and base defense game. You escort the convoy in a fighter jet and keep the road clear as the hordes close in. The campaign starts in Tokyo and runs through Vienna, Prague, and Rotterdam to Boston.',
        features: [
          'Switch between two weapons: an autocannon that heats up and a delayed area strike',
          'Five cities, eight routes, and two endings',
          'Four enemy types, plus two-phase giant mutants in Prague and Boston',
          'Upgrade cards with rarities during a mission, permanent upgrades in the hangar',
          'Story, Standard, and Nightmare difficulty',
        ],
      },
      de: {
        problem: 'Eine Seuche hat die Städte voneinander abgeschnitten. Zuflucht bietet den Überlebenden eine gepanzerte Basis von der Größe eines Panzers, die durch die Straßen fährt.',
        solution: 'Ein 3D-Spiel aus der Vogelperspektive über Überleben und Basisverteidigung. Du begleitest den Konvoi im Kampfjet und hältst die Straße frei, während die Horden näher kommen. Die Kampagne beginnt in Tokio und führt über Wien, Prag und Rotterdam nach Boston.',
        features: [
          'Wechsel zwischen zwei Waffen: eine Maschinenkanone, die heiß läuft, und ein verzögerter Flächenschlag',
          'Fünf Städte, acht Routen und zwei Enden',
          'Vier Gegnertypen, dazu zweiphasige Riesenmutanten in Prag und Boston',
          'Verbesserungskarten mit Seltenheitsstufen im Einsatz, dauerhafte Upgrades im Hangar',
          'Schwierigkeitsgrade Geschichte, Standard und Albtraum',
        ],
      },
    },
  },
  {
    slug: 'am0-engine',
    name: 'AM0 Engine',
    type: 'engine',
    step: 'development',
    // Motor üç örnek oyunla deneniyor: Yıldız Avı, Kutu Kulesi, Küp Koşusu.
    version: '0.1.0',
    eta: '2027',
    tech: ['C++20', 'SDL3', 'Android', 'PC'],
    tr: 'Gelecek 2D, 2.5D ve 3D oyunlarımız için sıfırdan yazdığımız oyun motoru.',
    en: 'The game engine we’re writing from scratch for our upcoming 2D, 2.5D, and 3D games.',
    de: 'Die Spiel-Engine, die wir für unsere kommenden 2D-, 2.5D- und 3D-Spiele von Grund auf schreiben.',
    case: {
      tr: {
        problem: 'Oyunlarımızın mobilde ve PC’de aynı şekilde çalışmasını, motorun da yalnızca ihtiyacımız olanı taşımasını istiyoruz.',
        solution: 'C++20 ve SDL3 üzerine kendi motorumuzu kuruyoruz. Motoru üç örnek oyunla deniyoruz: yıldız toplayıp meteorlardan kaçtığın Yıldız Avı, Kutu Kulesi ve Küp Koşusu.',
        features: [
          'Sabit 60 Hz oyun döngüsü; klavye, fare, oyun kumandası ve çoklu dokunuş girdisi',
          'Farklı ekran oranlarına uyan mantıksal çözünürlük',
          '2D, 2.5D ve ışıklı 3D mesh çizimi; SDL_GPU arka ucu',
          'Sahne, fizik, ses, arayüz, kayıt ve sahne editörü yazıldı; sırada oyun yardımcıları, 2D animasyon, tilemap ve parçacıklar var',
          'Hedef platformlar mobil ve PC',
        ],
      },
      en: {
        problem: 'We want our games to run the same way on mobile and PC, on an engine that carries only what we need.',
        solution: 'We’re building our own engine on C++20 and SDL3. We test it with three sample games: Yıldız Avı, where you catch stars and dodge meteors, Kutu Kulesi, and Küp Koşusu.',
        features: [
          'A fixed 60 Hz game loop with keyboard, mouse, gamepad, and multi-touch input',
          'Logical resolution that fits different screen ratios',
          '2D, 2.5D, and lit 3D mesh rendering on an SDL_GPU backend',
          'Scene, physics, audio, UI, saving, and a scene editor are written; gameplay helpers, 2D animation, tilemaps, and particles are next',
          'Targeting mobile and PC',
        ],
      },
      de: {
        problem: 'Unsere Spiele sollen auf Mobilgeräten und PC gleich laufen, mit einer Engine, die nur enthält, was wir brauchen.',
        solution: 'Wir bauen unsere eigene Engine auf C++20 und SDL3. Wir testen sie mit drei Beispielspielen: Yıldız Avı, in dem du Sterne fängst und Meteoren ausweichst, Kutu Kulesi und Küp Koşusu.',
        features: [
          'Feste Spielschleife mit 60 Hz; Eingabe per Tastatur, Maus, Gamepad und Multitouch',
          'Logische Auflösung für verschiedene Bildschirmformate',
          '2D, 2.5D und beleuchtete 3D-Meshes auf einem SDL_GPU-Backend',
          'Szene, Physik, Audio, Oberfläche, Speichern und ein Szeneneditor sind geschrieben; als Nächstes Gameplay-Helfer, 2D-Animation, Tilemaps und Partikel',
          'Zielplattformen: Mobilgeräte und PC',
        ],
      },
    },
  },
];

export const projects = catalog
  .filter((project) => !project.hidden)
  .map((project) => ({ ...project, layout: layouts[project.slug], story: stories[project.slug] }));
