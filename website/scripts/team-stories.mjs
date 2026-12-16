// Kişi sayfası metinleri (scripts/pages/person.mjs). Kaynak: LinkedIn profilleri ve AM0-Devs GitHub depoları (Aralık 2026),
// ekip yöneticisinin beyanları. Yazılmayanlar: okul/eğitim bilgisi, yaş, iletişim bilgisi, yazılım dışı işler,
// duyurulmamış ürün adları, depo içi ayrıntılar (issue numarası, kural ayrıntısı). Sayılar yalnız kurucunun sayfasında.
//
// work: AM0'daki işler. product: ürün slug'ı (ürün sayfasına bağlanır) ya da tile + name (ürün sayfası yok).
//   size: s (3/12), m (4/12), l (6/12), w (8/12), xl (12/12); bir satır 12'yi doldurur.
// engine: AM0 Engine'de üstlendiği bölüm (person.mjs: engineAreas). experience: yalnız yazılım/teknoloji işleri.
// skills: anlamlı gruplar; where: grubu nerede kullandığı. certs: sağlayıcıya göre. open: açık kaynak projeler.
const t = (tr, en = tr, de = en) => ({ tr, en, de });
const since = {
  jun2025: t('Haziran 2025’ten beri', 'Since June 2025', 'Seit Juni 2025'),
  dec2025: t('Aralık 2025’ten beri', 'Since December 2025', 'Seit Dezember 2025'),
  sep2026: t('Eylül 2026’dan beri', 'Since September 2026', 'Seit September 2026'),
  nov2026: t('Kasım 2026’dan beri', 'Since November 2026', 'Seit November 2026'),
};
const dec2026 = t('Aralık 2026', 'December 2026', 'Dezember 2026');
const english = t('İngilizce · profesyonel çalışma yetkinliği', 'English · professional working proficiency', 'Englisch · fließend im Beruf');
const tubitak = t('TÜBİTAK Marmara Araştırma Merkezi', 'TÜBİTAK Marmara Research Center', 'TÜBİTAK Marmara-Forschungszentrum');
const lead = {
  role: t('Liderlik ve geliştirme', 'Lead and development', 'Leitung und Entwicklung'),
};
const itIntern = t('BT stajyeri', 'IT intern', 'IT-Praktikant');

export const stories = {
  'ahmet-asan': {
    summary: t(
      'AM0 Devs’i Aralık 2025’te kurdu ve yönetiyor. TiltMatch’i tek başına geliştirdi; ekibin planlamasını, testlerini ve Google Play yayınlarını o yürütüyor.',
      'He founded AM0 Devs in December 2025 and leads it. He built TiltMatch on his own and runs the team’s planning, testing, and Google Play releases.',
      'Er hat AM0 Devs im Dezember 2025 gegründet und leitet das Team. TiltMatch hat er allein entwickelt; Planung, Tests und Google-Play-Veröffentlichungen laufen über ihn.',
    ),
    facts: [
      ['7', t('ürün: ekibin tüm ürünlerinde liderlik', 'products: he leads across all of the team’s products', 'Produkte: Leitung in allen Produkten des Teams')],
      ['11', t('dilde TiltMatch ve mağaza metinleri', 'languages in TiltMatch and its store texts', 'Sprachen in TiltMatch und seinen Store-Texten')],
      ['3', t('dilde bu site: Türkçe, İngilizce, Almanca', 'languages on this site: Turkish, English, German', 'Sprachen auf dieser Website: Türkisch, Englisch, Deutsch')],
      ['13', t('OpenAI ve Anthropic sertifikası', 'certificates from OpenAI and Anthropic', 'Zertifikate von OpenAI und Anthropic')],
    ],
    work: [
      { product: 'tiltmatch', size: 'l', role: t('Tek geliştirici', 'Sole developer', 'Alleinentwickler'), text: t(
        'Baştan sona tek başına geliştirdi: Flutter, Riverpod ve Firebase ile mimari, telefon eğilince sırayı geçiren eğim mantığı, turnuva ayarları, 2–4 kişilik masa modu ve sağdan sola yazılanlar dahil 11 dil.',
        'He built it end to end on his own: the Flutter, Riverpod, and Firebase architecture, the tilt logic that passes the turn when the phone tips, tournament settings, a 2–4 player table mode, and 11 languages, including right-to-left ones.',
        'Er hat sie von Anfang bis Ende allein entwickelt: die Architektur mit Flutter, Riverpod und Firebase, die Neigungslogik, die beim Kippen den Zug weitergibt, Turniereinstellungen, einen Tischmodus für 2–4 Personen und 11 Sprachen, auch von rechts nach links.') },
      { product: 'okulnet', size: 'l', role: t('Başlattı, ekibi yönetiyor', 'Started it, leads the team', 'Gestartet, leitet das Team'), text: t(
        'Projenin ilk kodunu yazdı ve geliştiren ekibi yönetiyor. Sürümleri test edip Google Play’de o yayımlıyor.',
        'He wrote the project’s first code and leads the team building it. He tests the releases and publishes them on Google Play.',
        'Er hat den ersten Code geschrieben und leitet das Entwicklerteam. Die Versionen testet er und veröffentlicht sie bei Google Play.') },
      { product: 'last-hope', size: 's', role: t('Tasarım ve geliştirme', 'Design and development', 'Design und Entwicklung'), text: t(
        'Ömer Faruk Kaya ile birlikte geliştiriyor; oyunun tasarımını ve geliştirmesinin büyük bölümünü üstlendi.',
        'Built together with Ömer Faruk Kaya; he took on the game’s design and most of its development.',
        'Zusammen mit Ömer Faruk Kaya entwickelt; Design und den Großteil der Entwicklung hat er übernommen.') },
      { product: 'resvasyon', size: 's', ...lead, text: t(
        'Ekibi yönetiyor ve geliştirmeye katkı veriyor; ana geliştirici Ömer Faruk Kaya.',
        'He leads the team and contributes code; Ömer Faruk Kaya is the main developer.',
        'Er leitet das Team und entwickelt mit; Hauptentwickler ist Ömer Faruk Kaya.') },
      { product: 'sprout', size: 's', ...lead, text: t(
        'Ekibi yönetiyor ve kod yazıyor: Flutter, Riverpod ve SQLite.',
        'He leads the team and writes code with Flutter, Riverpod, and SQLite.',
        'Er leitet das Team und schreibt Code mit Flutter, Riverpod und SQLite.') },
      { product: 'blok-bulmaca', size: 's', ...lead, text: t(
        'Ekibi yönetiyor ve geliştirmeye katkı veriyor; ana geliştirici Mehmet Akif Uğur.',
        'He leads the team and contributes code; Mehmet Akif Uğur is the main developer.',
        'Er leitet das Team und entwickelt mit; Hauptentwickler ist Mehmet Akif Uğur.') },
    ],
    team: t(
      'İşleri planlıyor, görevleri dağıtıyor ve sürümleri yayından önce test ediyor. Ekibin çalışma düzenini o kurdu: değişiklikler pull request ile gelir ve incelenir. OkulNet, ResVasyon, Sprout, Blok Bulmaca ve Last Hope’ta ekibin başında; her birinde kod da yazıyor.',
      'He plans the work, assigns tasks, and tests releases before they ship. He set up how the team works: changes come in as pull requests and get reviewed. He leads the OkulNet, ResVasyon, Sprout, Blok Bulmaca, and Last Hope teams and writes code on each of them.',
      'Er plant die Arbeit, verteilt Aufgaben und testet Versionen vor der Veröffentlichung. Den Arbeitsablauf des Teams hat er aufgesetzt: Änderungen kommen als Pull Requests und werden geprüft. Er leitet die Teams von OkulNet, ResVasyon, Sprout, Blok Bulmaca und Last Hope und schreibt in jedem Projekt mit.',
    ),
    engine: { area: 'lead', text: t(
      'Motorun iskeletini kurdu; çekirdek, platform ve render bölümlerinin ilk hâli onun. Bölümleri ekibe dağıttı, katkı kurallarını yazdı ve motoru sınayan test oyunu Yıldız Avı’nı geliştiriyor.',
      'He set up the engine’s skeleton, including the first versions of the core, platform, and render parts. He split the engine into areas for the team, wrote the contribution rules, and is building Yıldız Avı, the test game that exercises the engine.',
      'Er hat das Grundgerüst der Engine aufgebaut, mit den ersten Fassungen von Kern, Plattform und Rendering. Er hat die Bereiche im Team verteilt, die Beitragsregeln geschrieben und entwickelt Yıldız Avı, das Testspiel für die Engine.') },
    behind: [
      { icon: 'site', title: t('Site ve politikalar', 'Site and policies', 'Website und Richtlinien'), text: t(
        'Bu siteyi Türkçe, İngilizce ve Almanca kurdu. Uygulama politikalarının yazılıp ekipte onaylandıktan sonra yayımlandığı düzeni de o hazırladı.',
        'He built this site in Turkish, English, and German, and set up how app policies are written, approved by the team, and then published.',
        'Er hat diese Website auf Türkisch, Englisch und Deutsch gebaut und den Ablauf eingerichtet, in dem App-Richtlinien geschrieben, im Team freigegeben und dann veröffentlicht werden.') },
      { icon: 'store', title: t('Mağaza yayınları', 'Store releases', 'Store-Veröffentlichungen'), text: t(
        'Google Play kayıtlarını hazırlıyor: 11 dilde mağaza metinleri, ikonlar ve ekran görüntüleri.',
        'He prepares the Google Play listings: store texts in 11 languages, icons, and screenshots.',
        'Er bereitet die Google-Play-Einträge vor: Store-Texte in 11 Sprachen, Icons und Screenshots.') },
      { icon: 'tools', title: t('Ortak araçlar', 'Shared tools', 'Gemeinsame Werkzeuge'), text: t(
        'Ekibin ortak geliştirme araçlarını ve depolarda geçerli çalışma kurallarını hazırladı.',
        'He made the team’s shared development tools and the working rules used in its repositories.',
        'Er hat die gemeinsamen Entwicklungswerkzeuge des Teams und die Arbeitsregeln für die Repositorys erstellt.') },
      { icon: 'branch', title: t('GitHub düzeni', 'GitHub setup', 'GitHub-Organisation'), text: t(
        'AM0 Devs’in GitHub organizasyonunu yönetiyor: ekip rolleri, ortak kurallar ve görev atamaları.',
        'He runs the AM0 Devs GitHub organization: team roles, shared rules, and task assignments.',
        'Er verwaltet die GitHub-Organisation von AM0 Devs: Rollen im Team, gemeinsame Regeln und Aufgabenverteilung.') },
    ],
    experience: [
      { org: 'ÇAP Teknoloji', full: 'ÇAP Teknoloji Danışmanlık ve Yazılım Hizmetleri', title: t('Mobil uygulama geliştirici (stajyer)', 'Mobile app developer (intern)', 'Mobile-App-Entwickler (Praktikant)'), when: since.sep2026, text: t(
        'Flutter ve Dart ile Android ve iOS için kurumsal uygulamalar: rapor ve gösterge paneli ekranları, ERP veri kaynakları ve REST API entegrasyonu. Riverpod, katmanlı mimari, telefon ve tablete uyumlu arayüz; Türkçe, İngilizce ve Almanca.',
        'Business apps for Android and iOS with Flutter and Dart: reporting and dashboard screens, ERP data sources, and REST API integration. Riverpod, a layered architecture, layouts for phones and tablets; Turkish, English, and German.',
        'Business-Apps für Android und iOS mit Flutter und Dart: Berichts- und Dashboard-Ansichten, ERP-Datenquellen und REST-API-Anbindung. Riverpod, Schichtenarchitektur, Oberflächen für Smartphone und Tablet; Türkisch, Englisch und Deutsch.') },
      { org: 'AM0 Devs', title: t('Kurucu ve lider', 'Founder and lead', 'Gründer und Teamleiter'), when: since.dec2025, text: t(
        'Uygulama ve oyun geliştiren ekibi kurdu; planlamayı, testleri ve Google Play yayınlarını yönetiyor. Yayında: OkulNet ve TiltMatch.',
        'He founded the team that builds apps and games and runs planning, testing, and Google Play releases. Live: OkulNet and TiltMatch.',
        'Er hat das Team gegründet, das Apps und Spiele entwickelt, und verantwortet Planung, Tests und Google-Play-Veröffentlichungen. Veröffentlicht: OkulNet und TiltMatch.') },
    ],
    skills: [
      { title: t('Mobil uygulama', 'Mobile apps', 'Mobile Apps'), items: ['Flutter', 'Dart', 'Riverpod', 'Provider', 'Android', 'iOS', 'Kotlin'], where: t('TiltMatch, OkulNet, Sprout, ÇAP Teknoloji') },
      { title: t('Veri ve servisler', 'Data and services', 'Daten und Dienste'), items: ['Firebase', 'SQLite', 'Microsoft SQL Server', 'REST API', t('ERP entegrasyonu', 'ERP integration', 'ERP-Anbindung')], where: t('TiltMatch, Sprout, ÇAP Teknoloji') },
      { title: t('Oyun ve motor', 'Games and engine', 'Spiele und Engine'), items: ['C++20', 'SDL3', 'Unreal Engine 5', 'Godot 4'], where: t('AM0 Engine, Last Hope, Blok Bulmaca') },
      { title: t('Web', 'Web', 'Web'), items: ['HTML5', 'CSS', 'JavaScript', 'PHP', 'ASP.NET MVC'], where: t('Bu site', 'This site', 'Diese Website') },
      { title: t('Diller ve araçlar', 'Languages and tools', 'Sprachen und Werkzeuge'), items: ['Python', 'C#', 'Git', 'Linux', 'GitHub Actions'], where: t('Ekip araçları ve depolar', 'Team tools and repositories', 'Teamwerkzeuge und Repositorys') },
      { title: t('Yapay zekâ', 'AI', 'KI'), items: ['RAG', t('Ajan iş akışları', 'Agent workflows', 'Agenten-Workflows'), 'Model Context Protocol'], where: t('OpenAI ve Anthropic sertifikaları', 'OpenAI and Anthropic certificates', 'Zertifikate von OpenAI und Anthropic') },
      { title: t('Yönetim', 'Leadership', 'Leitung'), items: [t('Ekip liderliği', 'Team leadership', 'Teamleitung'), t('Proje planlama', 'Project planning', 'Projektplanung'), t('Proje yönetimi', 'Project management', 'Projektmanagement')], where: t('AM0 Devs') },
    ],
    certs: [
      { provider: 'OpenAI', when: dec2026, items: ['Design and Build Agentic Systems', 'Scope AI Solutions', 'Build with Retrieval-Augmented Generation', 'Scale Codex Across Teams and Systems', 'Extend Codex Workflows', 'Get Started with Codex', 'Agents and Workflows'] },
      { provider: 'Anthropic', when: dec2026, items: ['Introduction to Model Context Protocol', 'Introduction to evals', 'Claude Code in Action', 'AI Fluency: Framework and Foundations', 'Claude Code 101', 'Claude 101'] },
    ],
    languages: [english],
  },

  'mehmet-akif-ugur': {
    summary: t(
      'Blok Bulmaca’nın ana geliştiricisi. OkulNet’te randevu sistemini ve yönetim ekranlarını yazdı; AM0 Engine’de araçlar ve arayüz bölümünü üstleniyor.',
      'Main developer of Blok Bulmaca. He wrote OkulNet’s appointment system and admin screens and is taking on tools and UI in AM0 Engine.',
      'Hauptentwickler von Blok Bulmaca. Er hat in OkulNet das Terminsystem und die Verwaltungsansichten geschrieben und übernimmt in der AM0 Engine Werkzeuge und Oberfläche.',
    ),
    work: [
      { product: 'blok-bulmaca', size: 'l', role: t('Ana geliştirici', 'Main developer', 'Hauptentwickler'), text: t(
        'Oyunu Godot 4 ve GDScript ile geliştiriyor: yenilenen arayüz, macera modunda bölüm seçimi ve yıldızlar, kombo ve tahta temizleme ödülü, renkli parçalar ve temalar, zamana karşı rekor. Android sürümlerini o hazırlıyor.',
        'He builds the game in Godot 4 and GDScript: the redesigned interface, level select and stars in adventure mode, combos and the board-clear bonus, colored pieces and themes, and time-attack records. He prepares the Android releases.',
        'Er entwickelt das Spiel mit Godot 4 und GDScript: die neu gestaltete Oberfläche, Levelauswahl und Sterne im Abenteuermodus, Kombos und den Bonus fürs Leeren des Bretts, farbige Steine und Themes sowie Bestzeiten gegen die Uhr. Die Android-Versionen bereitet er vor.') },
      { product: 'okulnet', size: 's', role: t('Randevu ve yönetim', 'Appointments and admin', 'Termine und Verwaltung'), text: t(
        'Randevu sistemini, yönetim ekranlarını ve bu ekranlardaki ekleme, düzenleme ve silme akışlarını yazdı.',
        'He wrote the appointment system, the admin screens, and their create, edit, and delete flows.',
        'Er hat das Terminsystem und die Verwaltungsansichten mit ihren Abläufen zum Anlegen, Bearbeiten und Löschen geschrieben.') },
      { tile: 'doc', link: 'documents', size: 's', name: t('Uygulama politikaları', 'App policies', 'App-Richtlinien'), role: t('İngilizce metinler', 'English texts', 'Englische Fassungen'), text: t(
        'Sprout ve diğer uygulamaların gizlilik politikası ve kullanım koşullarının İngilizce metinlerini yazdı.',
        'He wrote the English privacy policies and terms of use for Sprout and the other apps.',
        'Er hat die englischen Datenschutzerklärungen und Nutzungsbedingungen für Sprout und die anderen Apps geschrieben.') },
    ],
    team: t(
      'Ekibin yardımcı lideri. Blok Bulmaca’nın geliştirmesini o yürütüyor; OkulNet’te Ahmet Asan ve Egehan Kara ile aynı uygulama üzerinde çalıştı. Politika metinlerinin İngilizcelerini hazırlayarak uygulamaların yayına hazırlanmasına da katkı veriyor.',
      'The team’s deputy lead. He drives Blok Bulmaca’s development and worked on OkulNet alongside Ahmet Asan and Egehan Kara. By writing the English policy texts, he also helps get the apps ready for release.',
      'Stellvertretender Teamleiter. Er treibt die Entwicklung von Blok Bulmaca voran und hat mit Ahmet Asan und Egehan Kara an OkulNet gearbeitet. Mit den englischen Richtlinientexten hilft er außerdem, die Apps für die Veröffentlichung vorzubereiten.',
    ),
    engine: { area: 'tools', text: t(
      'Motorun araçlar, varlıklar ve arayüz bölümünü üstleniyor. İlk kalite araçlarını o ekledi: ortak kod biçimi kuralları, ekranda kare süresi ve FPS göstergesi, kareleri karşılaştıran görsel test.',
      'He is taking on the engine’s tools, assets, and UI. He added its first quality tools: shared code formatting rules, an on-screen frame time and FPS display, and a visual test that compares rendered frames.',
      'Er übernimmt Werkzeuge, Assets und Oberfläche der Engine. Die ersten Qualitätswerkzeuge stammen von ihm: gemeinsame Formatierungsregeln, eine Anzeige für Framezeit und FPS sowie ein visueller Test, der gerenderte Frames vergleicht.') },
    skills: [
      { title: t('Oyun', 'Games', 'Spiele'), items: ['Godot 4', 'GDScript', t('Android sürümleri', 'Android releases', 'Android-Releases')], where: t('Blok Bulmaca') },
      { title: t('Mobil uygulama', 'Mobile apps', 'Mobile Apps'), items: ['Flutter', 'Dart', 'Firebase'], where: t('OkulNet') },
      { title: t('Motor ve kalite', 'Engine and quality', 'Engine und Qualität'), items: ['C++', 'clang-format', 'clang-tidy', t('Görsel test', 'Visual testing', 'Visuelle Tests')], where: t('AM0 Engine') },
    ],
  },

  'omer-faruk-kaya': {
    summary: t(
      'ResVasyon’un ana geliştiricisi. Last Hope’u Ahmet Asan ile birlikte geliştiriyor; AM0 Engine’de render bölümünü üstleniyor.',
      'Main developer of ResVasyon. He builds Last Hope together with Ahmet Asan and is taking on rendering in AM0 Engine.',
      'Hauptentwickler von ResVasyon. Er entwickelt Last Hope gemeinsam mit Ahmet Asan und übernimmt in der AM0 Engine das Rendering.',
    ),
    work: [
      { product: 'resvasyon', size: 'l', role: t('Ana geliştirici', 'Main developer', 'Hauptentwickler'), text: t(
        'Uygulamayı Flutter ile geliştiriyor: restoran ve kuaför rezervasyon akışları, masa ve personel seçimi, doğrulanmış müşteri yorumları ve puanlama, seviye ve profil sistemi, Türkçe ve İngilizce arayüz. Gizlilik ve KVKK metinlerini de o hazırladı.',
        'He builds the app in Flutter: restaurant and salon booking flows, table and staff selection, verified customer reviews and ratings, a level and profile system, and a Turkish and English interface. He also prepared its privacy and KVKK texts.',
        'Er entwickelt die App mit Flutter: Buchungsabläufe für Restaurants und Friseure, Auswahl von Tisch und Personal, verifizierte Kundenbewertungen mit Punkten, ein Level- und Profilsystem sowie eine Oberfläche auf Türkisch und Englisch. Auch die Datenschutz- und KVKK-Texte hat er vorbereitet.') },
      { product: 'last-hope', size: 'l', role: t('Birlikte geliştiriyor', 'Co-developer', 'Mitentwickler'), text: t(
        'Ahmet Asan ile birlikte geliştiriyor. Şehirde eskort ve hava desteği prototipini kurdu; jet ve paletli üs modellerini, yaratık gruplarını, silah efektlerini ve sesleri ekledi.',
        'He builds it together with Ahmet Asan. He made the city escort and air support prototype and added the jet and tracked base models, creature groups, weapon effects, and sounds.',
        'Er entwickelt es gemeinsam mit Ahmet Asan. Er hat den Prototyp für Eskorte und Luftunterstützung in der Stadt gebaut und die Modelle für Jet und Kettenbasis, Kreaturengruppen, Waffeneffekte und Sounds ergänzt.') },
    ],
    team: t(
      'Ekipte hem uygulama hem oyun tarafında çalışıyor: ResVasyon’un geliştirmesini yürütüyor, Last Hope’ta Ahmet Asan ile aynı oyun üzerinde çalışıyor. ResVasyon’un otomatik analiz ve test adımını da o kurdu.',
      'He works on both apps and games: he drives ResVasyon’s development and works on Last Hope with Ahmet Asan. He also set up ResVasyon’s automated analysis and test step.',
      'Er arbeitet an Apps und Spielen: Er treibt die Entwicklung von ResVasyon voran und arbeitet mit Ahmet Asan an Last Hope. Den automatischen Analyse- und Testschritt für ResVasyon hat er ebenfalls eingerichtet.',
    ),
    engine: { area: 'render', text: t(
      'Motorun render bölümünü geliştiriyor: görsellerin yüklenmesi, doku yönetimi ve GPU tarafı onun alanında.',
      'He is developing the engine’s rendering: image loading, texture handling, and the GPU side are his area.',
      'Er entwickelt das Rendering der Engine: Laden von Bildern, Texturverwaltung und die GPU-Seite gehören zu seinem Bereich.') },
    experience: [
      { org: 'TÜBİTAK MAM', full: tubitak, title: t('Bilgi işlem stajyeri', 'IT intern', 'IT-Praktikant'), when: since.sep2026 },
    ],
    skills: [
      { title: t('Mobil uygulama', 'Mobile apps', 'Mobile Apps'), items: ['Flutter', 'Dart', 'Firebase', t('Otomatik test (CI)', 'Automated tests (CI)', 'Automatisierte Tests (CI)')], where: t('ResVasyon') },
      { title: t('Oyun ve motor', 'Games and engine', 'Spiele und Engine'), items: ['Unreal Engine 5', 'C++', t('3B model ve efekt', '3D models and effects', '3D-Modelle und Effekte'), t('Ses', 'Sound', 'Sound')], where: t('Last Hope, AM0 Engine') },
      { title: t('Web ve diller', 'Web and languages', 'Web und Sprachen'), items: ['ASP.NET MVC', 'C#', 'Python', 'HTML', 'CSS'] },
    ],
  },

  'egehan-kara': {
    summary: t(
      'OkulNet 2.0’ın büyük bölümünü geliştirdi. AM0 Engine’de sahne, fizik ve ses bölümünü üstleniyor; osu! için açık kaynak araçlar yazıyor.',
      'He built most of OkulNet 2.0. He is taking on scenes, physics, and audio in AM0 Engine and writes open-source tools for osu!.',
      'Er hat den Großteil von OkulNet 2.0 entwickelt. In der AM0 Engine übernimmt er Szenen, Physik und Audio und schreibt Open-Source-Werkzeuge für osu!.',
    ),
    work: [
      { product: 'okulnet', size: 'w', role: t('2.0 sürümü', 'Version 2.0', 'Version 2.0'), text: t(
        '2.0 sürümünün büyük bölümünü o yazdı: hesapların kodla etkinleştirilmesi, yeni giriş ekranı, role göre değişen menü, ders kartlarına taşınan yoklama, duyurular ve okul takvimi, yönetici formları ve erişilebilirlik ayarları.',
        'He wrote most of version 2.0: account activation with a code, the new sign-in screen, a menu that changes by role, attendance moved onto lesson cards, announcements and the school calendar, admin forms, and accessibility settings.',
        'Den Großteil von Version 2.0 hat er geschrieben: Kontoaktivierung per Code, der neue Anmeldebildschirm, ein Menü je nach Rolle, Anwesenheit direkt auf den Unterrichtskarten, Ankündigungen und Schulkalender, Verwaltungsformulare und Einstellungen zur Barrierefreiheit.') },
      { tile: 'tool', size: 'm', name: t('Günlük program aracı', 'Daily schedule tool', 'Tagesplan-Werkzeug'), role: t('Ekip içi araç', 'Internal tool', 'Internes Werkzeug'), text: t(
        'Ekibin kullandığı günlük program aracını yazdı: tarayıcıda açılan tek bir HTML dosyası, program afişini hazırlıyor.',
        'He wrote the daily schedule tool the team uses: a single HTML file that opens in the browser and lays out the schedule poster.',
        'Er hat das Tagesplan-Werkzeug des Teams geschrieben: eine einzelne HTML-Datei, die im Browser das Plakat für den Tagesplan erstellt.') },
    ],
    team: t(
      'OkulNet’te Ahmet Asan ve Mehmet Akif Uğur ile aynı uygulama üzerinde çalışıyor. Ekibin günlük program aracını ve AM0 Devs’in GitHub profil sayfasını da o hazırladı.',
      'He works on OkulNet with Ahmet Asan and Mehmet Akif Uğur. He also made the team’s daily schedule tool and the AM0 Devs profile page on GitHub.',
      'An OkulNet arbeitet er mit Ahmet Asan und Mehmet Akif Uğur. Das Tagesplan-Werkzeug des Teams und die GitHub-Profilseite von AM0 Devs stammen ebenfalls von ihm.',
    ),
    engine: { area: 'sim', text: t(
      'Motorun sahne, fizik ve ses bölümünü geliştiriyor: oyun dünyasındaki nesnelerin düzeni, çarpışmalar ve ses onun alanında.',
      'He is developing the engine’s scene, physics, and audio part: how objects are organized in the game world, collisions, and sound are his area.',
      'Er entwickelt Szene, Physik und Audio der Engine: wie Objekte in der Spielwelt organisiert sind, Kollisionen und Ton gehören zu seinem Bereich.') },
    experience: [
      { org: 'TÜBİTAK MAM', full: tubitak, title: t('Bilgi teknolojileri stajyeri', 'IT intern', 'IT-Praktikant'), when: since.sep2026 },
    ],
    open: [
      { name: 'keybosu!', url: 'https://github.com/egehankara/keybosu', tags: ['C#', 'osu!lazer'], text: t(
        'osu!lazer için klavye ruleset’i: tüm klavyeyi oyun alanına çeviriyor.',
        'A keyboard ruleset for osu!lazer that turns the whole keyboard into the play area.',
        'Ein Tastatur-Ruleset für osu!lazer, das die ganze Tastatur zum Spielfeld macht.') },
      { name: 'cursor-for-osu', url: 'https://github.com/egehankara/cursor-for-osu', tags: ['Linux', 'GNOME', 'KDE Plasma'], text: t(
        'osu! imleçlerini ve iz efektlerini Linux’ta GNOME ve KDE Plasma masaüstüne getiriyor.',
        'Brings osu! cursors and trail effects to the GNOME and KDE Plasma desktops on Linux.',
        'Bringt osu!-Cursor und Schweifeffekte auf die Linux-Desktops GNOME und KDE Plasma.') },
    ],
    skills: [
      { title: t('Mobil uygulama', 'Mobile apps', 'Mobile Apps'), items: ['Flutter', 'Dart', 'Firebase', 'Cloud Firestore', 'Provider'], where: t('OkulNet') },
      { title: t('Linux masaüstü', 'Linux desktop', 'Linux-Desktop'), items: ['Linux', 'GNOME', 'KDE Plasma', 'Git'], where: t('cursor-for-osu') },
      { title: t('Oyun modlama', 'Game modding', 'Game-Modding'), items: ['C#', 'osu!lazer'], where: t('keybosu!') },
      { title: t('Web ve diller', 'Web and languages', 'Web und Sprachen'), items: ['HTML', 'ASP.NET MVC', 'Python'], where: t('Günlük program aracı', 'Daily schedule tool', 'Tagesplan-Werkzeug') },
    ],
    certs: [
      { provider: 'OpenAI', when: dec2026, items: ['Applied AI Foundations', 'AI Foundations'] },
      { provider: 'Anthropic', when: dec2026, items: ['Introduction to evals', 'Building Effective Human-Agent Teams', 'Claude Code in Action', 'Introduction to Claude Tag', 'Introduction to Claude Cowork', 'Claude Code 101', 'Claude 101', 'Certificate of Completion: Claude 101'] },
    ],
  },

  'yusuf-karatepe': {
    summary: t(
      'Ekip projelerinde geliştirme ve testte görev alıyor. AM0 Engine’de çekirdek ve platform bölümünü üstleniyor.',
      'He works on development and testing across the team’s projects and is taking on the core and platform part of AM0 Engine.',
      'Er arbeitet an Entwicklung und Tests der Teamprojekte mit und übernimmt in der AM0 Engine Kern und Plattform.',
    ),
    work: [
      { product: 'tiltmatch', size: 'xl', role: t('Geliştirme ve test', 'Development and testing', 'Entwicklung und Tests'), text: t(
        'TiltMatch başta olmak üzere ekip projelerinin geliştirme ve test sürecine katkı veriyor.',
        'He contributes to development and testing on the team’s projects, TiltMatch first among them.',
        'Er wirkt an Entwicklung und Tests der Teamprojekte mit, allen voran bei TiltMatch.') },
    ],
    team: t(
      'Ekipte geliştirme ve test tarafında çalışıyor. Motorda üstlendiği bölüm, diğer bölümlerin üzerine kurulduğu katman.',
      'He works on development and testing in the team. His part of the engine is the layer the other parts are built on.',
      'Im Team arbeitet er an Entwicklung und Tests. Sein Teil der Engine ist die Schicht, auf der die anderen aufbauen.',
    ),
    engine: { area: 'core', text: t(
      'Motorun çekirdek ve platform bölümünü geliştiriyor: derleme sistemi (CMake), dış kütüphanelerin projeye alınması ve Android paketleme.',
      'He is developing the engine’s core and platform part: the build system (CMake), bringing in external libraries, and Android packaging.',
      'Er entwickelt Kern und Plattform der Engine: das Build-System (CMake), die Einbindung externer Bibliotheken und das Android-Packaging.') },
    experience: [
      { org: 'Plascam', full: 'PLASCAM Plastik Oto Cam Sanayi ve Ticaret A.Ş.', title: itIntern, when: since.sep2026, text: t(
        'Ağ altyapısı, işletim sistemleri ve teknik destek.',
        'Network infrastructure, operating systems, and technical support.',
        'Netzwerkinfrastruktur, Betriebssysteme und technischer Support.') },
    ],
    skills: [
      { title: t('Programlama', 'Programming', 'Programmierung'), items: ['C#', 'Python', 'C++', 'Dart', 'Flutter'] },
      { title: t('Web', 'Web', 'Web'), items: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'PHP', 'MVC'] },
      { title: t('Sistem ve ağ', 'Systems and networks', 'Systeme und Netzwerke'), items: [t('Ağ altyapısı', 'Network infrastructure', 'Netzwerkinfrastruktur'), 'LAN', t('İşletim sistemleri', 'Operating systems', 'Betriebssysteme'), t('Bilgisayar donanımı', 'Computer hardware', 'Hardware'), t('Teknik destek', 'Technical support', 'Technischer Support')], where: t('Plascam') },
      { title: t('Motor altyapısı', 'Engine groundwork', 'Engine-Grundlagen'), items: ['CMake', 'SDL3', t('Android paketleme', 'Android packaging', 'Android-Packaging')], where: t('AM0 Engine') },
      { title: t('3B tasarım', '3D design', '3D-Design'), items: ['CAD', 'Fusion 360'] },
    ],
    certs: [
      { provider: 'Anthropic', when: dec2026, items: ['Claude Code in Action', 'Claude 101', 'Claude Code 101'] },
    ],
  },

  'emin-kurutas': {
    summary: t(
      'Ekibe yeni katıldı. AM0’da sıra tabanlı bir kart oyununun ilk prototipini geliştiriyor; Vertex Corporation’da mobil uygulama geliştirici.',
      'New to the team. At AM0 he is building the first prototype of a turn-based card game; he is also a mobile app developer at Vertex Corporation.',
      'Neu im Team. Bei AM0 entwickelt er den ersten Prototyp eines rundenbasierten Kartenspiels; außerdem ist er Mobile-App-Entwickler bei Vertex Corporation.',
    ),
    work: [
      { tile: 'cards', size: 'xl', name: t('Sıra tabanlı kart oyunu', 'Turn-based card game', 'Rundenbasiertes Kartenspiel'), role: t('Prototip', 'Prototype', 'Prototyp'), text: t(
        'İlk prototipi Godot ile geliştiriyor: deste ve kartlar, düşman ve kahraman mekanikleri, harita ve sefer akışı, temalar ve altı dilde arayüz.',
        'He is building the first prototype in Godot: the deck and cards, enemy and hero mechanics, the map and run flow, themes, and an interface in six languages.',
        'Den ersten Prototyp entwickelt er mit Godot: Deck und Karten, Gegner- und Heldenmechaniken, Karte und Ablauf der Expedition, Themes und eine Oberfläche in sechs Sprachen.') },
    ],
    team: t(
      'Ekibe yeni katıldı; ilk işi olan kart oyunu prototipini tek başına geliştiriyor.',
      'He joined the team recently and is building the card game prototype, his first project here, on his own.',
      'Er ist neu im Team und entwickelt den Kartenspiel-Prototyp, sein erstes Projekt hier, allein.',
    ),
    experience: [
      { org: 'Vertex Corporation', title: t('Mobil uygulama geliştirici', 'Mobile app developer', 'Mobile-App-Entwickler'), when: since.nov2026, text: t('Uzaktan.', 'Remote.', 'Remote.') },
      { org: 'OYAK Çimento', title: t('Stajyer', 'Intern', 'Praktikant'), when: since.sep2026 },
      { org: 'Raynet', title: t('Stajyer · Erasmus+', 'Intern · Erasmus+', 'Praktikant · Erasmus+'), when: t('Temmuz 2026 · 1 ay', 'July 2026 · 1 month', 'Juli 2026 · 1 Monat'), text: t(
        'Almanya’da bir aylık Erasmus+ stajı: sanallaştırma ve depolama sanallaştırması.',
        'A one-month Erasmus+ internship in Germany: virtualization and storage virtualization.',
        'Einmonatiges Erasmus+-Praktikum in Deutschland: Virtualisierung und Speichervirtualisierung.') },
      { org: 'Blu Teknoloji', full: 'Blu Teknoloji Elektronik Bilişim', title: t('Yönetici asistanı', 'Executive assistant', 'Assistent der Geschäftsführung'), when: since.jun2025 },
    ],
    skills: [
      { title: t('Mobil uygulama', 'Mobile apps', 'Mobile Apps'), items: ['Flutter', t('Mobil uygulama geliştirme', 'Mobile app development', 'Mobile-App-Entwicklung')], where: t('Vertex Corporation') },
      { title: t('Oyun', 'Games', 'Spiele'), items: ['Godot', 'GDScript'], where: t('Kart oyunu prototipi', 'Card game prototype', 'Kartenspiel-Prototyp') },
      { title: t('Programlama', 'Programming', 'Programmierung'), items: ['C#', 'Python', 'PHP', 'HTML', 'CSS'] },
      { title: t('Sistemler', 'Systems', 'Systeme'), items: [t('Sanallaştırma', 'Virtualization', 'Virtualisierung'), t('Depolama sanallaştırması', 'Storage virtualization', 'Speichervirtualisierung'), t('Bilgisayar donanımı', 'Computer hardware', 'Hardware')], where: t('Raynet') },
      { title: t('Planlama ve araçlar', 'Planning and tools', 'Planung und Werkzeuge'), items: [t('Proje planlama', 'Project planning', 'Projektplanung'), t('Yazılım proje yönetimi', 'Software project management', 'Softwareprojektmanagement'), 'AutoCAD', 'Google Gemini'] },
    ],
    certs: [
      { provider: '42 Türkiye', when: t('Mayıs 2026', 'May 2026', 'Mai 2026'), items: [t('Yazılım kampı', 'Software bootcamp', 'Software-Bootcamp')] },
      { provider: 'BTK Akademi', when: t('Kasım 2026', 'November 2026', 'November 2026'), items: ['Gemini Veo'] },
    ],
    languages: [english],
  },
};
