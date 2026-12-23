// Bug Survivor görselleri. Ekran içi metinler oyunun kendi çevirileridir (game/lang.gd: tr, en, de), yalnız oyunu bilmeyene
// kapalı kalan birkaçı açıldı (harita satırları, DATA); araç, harita ve böcek adları her dilde İngilizce. Ölçü ve renkler: ui/*.gd, scenes/bot_art.gd, scenes/desktop.gd. Etkileşim ve canlı sahne
// brand/products/bug-survivor.js; JS yoksa her sahnenin SVG hâli görünür.
const attr = (value) => JSON.stringify(value).replaceAll('&', '&amp;').replaceAll('\'', '&#39;').replaceAll('<', '&lt;');
const each = (list, render) => list.map(render).join('');

// Oyunun metinleri.
const game = {
  tr: {
    lv: 'SV', bugs: 'BUG', time: 'SÜRE', crashed: 'ÇÖKTÜ', alarm: 'VİRÜS ALARMI!',
    apps: { taskmgr: 'TASK MANAGER|Görevi Sonlandır: yakınındaki tüm bug’ları ezer.|Task Manager', cleanup: 'DISK CLEANUP|Haritadaki tüm fix’leri sana çeker.|Disk Cleanup', firewall: 'FIREWALL|8 saniye boyunca hiçbir şey sana zarar veremez.|Firewall' },
    ready: 'YAMA HAZIR!', evolve: 'EVRİM!', refactor: 'REFACTOR!', applied: 'YAMA UYGULANDI', install: 'KUR', fresh: 'YENİ!', evolution: 'EVRİM',
    kinds: { power: 'OPTİMİZE', speed: 'PARALEL', scale: 'ÖLÇEKLİ' }, evo: { power: '%70 daha fazla hasar.', speed: '%35 daha sık ateşler.', spin: '%60 daha hızlı döner.' },
    tools: { bullet: ['En yakın bug’a breakpoint fırlatır.', '+2 breakpoint ve bir bug daha delip geçer.', 'Daha çok hasar, daha hızlı.', '+1 breakpoint.', 'Daha çok hasar, daha hızlı.', '+1 breakpoint.'], linter: ['Bug’ların altını çizer. Altı çizili bug’lar daha çok hasar alır.', 'Aynı anda +2 işaret.', 'Daha çok bug, daha büyük ceza.', 'Daha çok bug, daha büyük ceza.', 'Daha çok bug, daha büyük ceza.', 'Daha çok bug, daha büyük ceza.'], orbit: ['Testler etrafında döner, bug’ları ezer.', 'Etrafında dönen +2 unit test.', 'Testler daha sert vurur.', '+1 test.', 'Testler daha sert vurur.', '+1 test.'], regex: ['Ekrandaki aynı türden bütün bug’ları eşler. Hepsine vurur.', 'Her desende +3 eşleşme.', 'Daha çok eşleşme, daha çok hasar.', 'Daha çok eşleşme, daha çok hasar.', 'Daha çok eşleşme, daha çok hasar.', 'Daha çok eşleşme, daha çok hasar.'], aura: ['Yakınındaki bug’ları temizler.', '%40 daha büyük alan.', 'Daha büyük ve güçlü.', 'Daha büyük ve güçlü.', 'Daha büyük ve güçlü.', 'Daha büyük ve güçlü.'], might: ['+%15 hasar.'], haste: ['Araçlar %8 daha hızlı ateş eder.'], speed: ['%10 daha hızlı hareket et.'], magnet: ['Fix’leri daha uzaktan çek.'] },
    fusions: ['Breakpoint ve Linter bir arada. Her vuruş bug’ı dondurur ve altını çizer.', 'Garbage Collector ve Compact bir arada. Bug’ları içine çeker, sonra hepsini ezer.', 'Unit Tests ve Subagent bir arada. Test botları yörüngeden ayrılıp avlanır, sonra geri döner.', 'Rollback ve Web Search bir arada. Her rollback döndüğü yerde arama yapar.', 'Fork Bomb ve Merge Conflict bir arada. Bug’a çarpan dallar orada birleşir.', 'Regex ve Grep bir arada. Eşleşen ve canı yarının altındaki bug’lar silinir. Boss’lar hariç.', 'Honeypot ve Daemon bir arada. Her honeypot’un üstünde iki kat hızlı ateş eden bir daemon durur.'],
    tracker: 'BUG TAKİBİ',
    bugText: ['Dümdüz üstüne koşar.', 'Durur, titrer, sonra üstüne atılır.', 'Ezilince ikiye bölünür.', 'Yaşadıkça büyür ve dayanıklı\u00adlaşır.', 'Çift gelir. İkisini çabuk ez, yoksa biri geri döner.', 'Üstüne gidince ışınlanıp kaçar.', 'Ölünce can yakan bir delik bırakır.', 'Etrafındaki bug’ları iyileştirir. Önce onu ez.', '', 'Uzakta durur ve sana paket yollar.'],
    chooseMap: 'HARİTA SEÇ', dataX: 'DATA x', openNext: 'v1.0 çıkınca v2.0 açılır.',
    maps: ['Başlangıç haritası, normal kurallar.', '%40 daha çok bug, ama daha yavaş. Eski koda dokun, üstlerine çöksün.', 'Daha dayanıklı ve sert vuran bug’lar. Sunucuları patlamadan soğut. İki kat DATA.', 'Tur beş dakika, zorluk iki kat hızlı artar. Sprint adlı kısa görevler sandık verir. 1,5 kat DATA.'],
    rules: [['Bug’lar +%35 can', 'Daha çok Senior Bug', 'Daha sık olay', 'Boss’lar ikişer gelir'], ['Bug’lar +%35 can', 'Daha çok Senior Bug', 'Eski kod daha hızlı çöker', 'Boss’lar ikişer gelir'], ['Bug’lar +%35 can', 'Daha çok Senior Bug', 'Aynı anda iki sunucu', 'Boss’lar ikişer gelir'], ['Bug’lar +%35 can', 'Daha çok Senior Bug', 'Kaçan sprint bug getirir', 'Boss’lar ikişer gelir']],
    model: 'MODEL', data: 'DATA', train: 'EĞİT', max: 'MAKS', refund: 'SIFIRLA', training: 'EĞİTİM', ranks: ['+1 araç yuvası.', '+%5 hasar.', '+%5 XP.', 'Seçmek için 4 kart.'],
    models: ['Dengeli. Breakpoint ile başlar.', '70 can, %20 daha hızlı, %25 daha çok XP.', '150 can, %10 daha yavaş, bir araç yuvası eksik.', 'Breakpoint yerine Regex ile başlar.'],
    abilities: ['25 saniyede bir, gelen ilk darbeyi engeller.', 'Canın azalınca 2 saniye dokunulmaz olur, hızlanırsın.', 'Sana dokunan bug’lar geri savrulur.', 'Her 4. araç yükseltmesi iki kez sayılır.'],
    daily: 'GÜNLÜK MEYDAN OKUMA', mods: ['Bug’lar %30 daha hızlı', 'Bug’ların canı %60 fazla', '%50 daha fazla bug', 'Canın yarı yarıya', 'Masaüstü uygulaması yok', 'Senior Bug yok, eşya yok', 'Bug’lar daha sık yama sandığı düşürür'],
  },
  en: {
    lv: 'LV', bugs: 'BUGS', time: 'TIME', crashed: 'CRASHED', alarm: 'VIRUS ALERT!',
    apps: { taskmgr: 'TASK MANAGER|End Task: squashes every bug near you.|Task Manager', cleanup: 'DISK CLEANUP|Pulls every fix on the map to you.|Disk Cleanup', firewall: 'FIREWALL|Nothing can hurt you for 8 seconds.|Firewall' },
    ready: 'PATCH READY!', evolve: 'EVOLUTION!', refactor: 'REFACTOR!', applied: 'PATCH APPLIED', install: 'INSTALL', fresh: 'NEW!', evolution: 'EVOLUTION',
    kinds: { power: 'OPTIMIZED', speed: 'PARALLEL', scale: 'SCALED' }, evo: { power: '70% more damage.', speed: 'Fires 35% more often.', spin: 'Spins 60% faster.' },
    tools: { bullet: ['Shoots a breakpoint at the nearest bug.', '+2 breakpoints and they pierce one more bug.', 'More damage, faster.', '+1 breakpoint.', 'More damage, faster.', '+1 breakpoint.'], linter: ['Underlines bugs. Underlined bugs take more damage.', '+2 marks at once.', 'More bugs, bigger penalty.', 'More bugs, bigger penalty.', 'More bugs, bigger penalty.', 'More bugs, bigger penalty.'], orbit: ['Tests circle you and squash bugs.', '+2 unit tests circling you.', 'Tests hit harder.', '+1 test.', 'Tests hit harder.', '+1 test.'], regex: ['Matches every bug of one kind on screen. Hits them all.', '+3 matches per pattern.', 'More matches, more damage.', 'More matches, more damage.', 'More matches, more damage.', 'More matches, more damage.'], aura: ['Clears out bugs close to you.', '40% bigger area.', 'Bigger and stronger.', 'Bigger and stronger.', 'Bigger and stronger.', 'Bigger and stronger.'], might: ['+15% damage.'], haste: ['Tools fire 8% faster.'], speed: ['Move 10% faster.'], magnet: ['Pull fixes from further away.'] },
    fusions: ['Breakpoint and Linter in one. Every hit freezes the bug and underlines it.', 'Garbage Collector and Compact in one. Pulls bugs in, then crushes them all.', 'Unit Tests and Subagent in one. Test bots leave the orbit to hunt, then come back.', 'Rollback and Web Search in one. Every rollback searches where it turns.', 'Fork Bomb and Merge Conflict in one. Forks that hit a bug merge there.', 'Regex and Grep in one. Matched bugs under half health are replaced. Not bosses.', 'Honeypot and Daemon in one. A daemon sits on every honeypot and fires twice as fast.'],
    tracker: 'BUG TRACKER',
    bugText: ['Runs straight at you.', 'Stops, flickers, then dashes at you.', 'Splits in two when squashed.', 'Grows bigger and tougher the longer it lives.', 'Comes in pairs. Squash both quickly or one comes back.', 'Blinks away when you go for it.', 'Leaves a hole that hurts when it dies.', 'Heals the bugs around it. Squash it first.', '', 'Keeps its distance and sends packets at you.'],
    chooseMap: 'CHOOSE A MAP', dataX: 'DATA x', openNext: 'Ship v1.0 to open v2.0.',
    maps: ['The starting map, normal rules.', '40% more bugs, but slower. Touch old code and it collapses on them.', 'Tougher bugs that hit harder. Cool the servers before they blow. Double DATA.', 'Five minutes, and it gets harder twice as fast. Short tasks called sprints pay out chests. 1.5x DATA.'],
    rules: [['Bugs +35% health', 'More Senior Bugs', 'More run events', 'Bosses in pairs'], ['Bugs +35% health', 'More Senior Bugs', 'Old code falls faster', 'Bosses in pairs'], ['Bugs +35% health', 'More Senior Bugs', 'Two servers at once', 'Bosses in pairs'], ['Bugs +35% health', 'More Senior Bugs', 'Failed sprints bring bugs', 'Bosses in pairs']],
    model: 'MODEL', data: 'DATA', train: 'TRAIN', max: 'MAX', refund: 'REFUND', training: 'TRAINING', ranks: ['+1 tool slot.', '+5% damage.', '+5% XP.', '4 cards to choose from.'],
    models: ['Balanced. Starts with Breakpoint.', '70 health, 20% faster, 25% more XP.', '150 health, 10% slower, one tool slot less.', 'Starts with Regex instead of Breakpoint.'],
    abilities: ['Blocks one hit every 25 seconds.', 'When health runs low, 2 seconds of safety and a burst of speed.', 'Bugs that touch you are knocked back.', 'Every 4th tool upgrade counts twice.'],
    daily: 'DAILY CHALLENGE', mods: ['Bugs move 30% faster', 'Bugs have 60% more health', '50% more bugs', 'You have half the health', 'No desktop apps', 'No Senior Bugs, no items', 'Bugs drop patch chests more often'],
  },
  de: {
    lv: 'LV', bugs: 'BUGS', time: 'ZEIT', crashed: 'ABGESTÜRZT', alarm: 'VIRUSALARM!',
    apps: { taskmgr: 'TASK MANAGER|Task beenden: zerquetscht alle Bugs in deiner Nähe.|Task Manager', cleanup: 'DISK CLEANUP|Zieht alle Fixes der Karte zu dir.|Disk Cleanup', firewall: 'FIREWALL|8 Sekunden lang kann dir nichts schaden.|Firewall' },
    ready: 'PATCH BEREIT!', evolve: 'EVOLUTION!', refactor: 'REFACTOR!', applied: 'PATCH INSTALLIERT', install: 'INSTALLIEREN', fresh: 'NEU!', evolution: 'EVOLUTION',
    kinds: { power: 'OPTIMIERT', speed: 'PARALLEL', scale: 'SKALIERT' }, evo: { power: '70 % mehr Schaden.', speed: 'Feuert 35 % öfter.', spin: 'Dreht sich 60 % schneller.' },
    tools: { bullet: ['Schießt einen Breakpoint auf den nächsten Bug.', '+2 Breakpoints, die einen Bug mehr durchschlagen.', 'Mehr Schaden, schneller.', '+1 Breakpoint.', 'Mehr Schaden, schneller.', '+1 Breakpoint.'], linter: ['Unterstreicht Bugs. Unterstrichene Bugs nehmen mehr Schaden.', '+2 Markierungen gleichzeitig.', 'Mehr Bugs, höhere Strafe.', 'Mehr Bugs, höhere Strafe.', 'Mehr Bugs, höhere Strafe.', 'Mehr Bugs, höhere Strafe.'], orbit: ['Tests kreisen um dich und zerquetschen Bugs.', '+2 Unit Tests kreisen um dich.', 'Tests treffen härter.', '+1 Test.', 'Tests treffen härter.', '+1 Test.'], regex: ['Findet alle Bugs einer Art auf dem Bildschirm. Trifft sie alle.', '+3 Treffer pro Muster.', 'Mehr Treffer, mehr Schaden.', 'Mehr Treffer, mehr Schaden.', 'Mehr Treffer, mehr Schaden.', 'Mehr Treffer, mehr Schaden.'], aura: ['Räumt Bugs in deiner Nähe weg.', '40 % größerer Bereich.', 'Größer und stärker.', 'Größer und stärker.', 'Größer und stärker.', 'Größer und stärker.'], might: ['+15 % Schaden.'], haste: ['Tools feuern 8 % schneller.'], speed: ['Bewege dich 10 % schneller.'], magnet: ['Zieht Fixes aus größerer Entfernung an.'] },
    fusions: ['Breakpoint und Linter in einem. Jeder Treffer friert den Bug ein und unterstreicht ihn.', 'Garbage Collector und Compact in einem. Zieht Bugs heran und zerquetscht dann alle.', 'Unit Tests und Subagent in einem. Test-Bots verlassen die Umlaufbahn zum Jagen und kehren zurück.', 'Rollback und Web Search in einem. Jeder Rollback sucht dort, wo er umkehrt.', 'Fork Bomb und Merge Conflict in einem. Forks, die einen Bug treffen, mergen dort.', 'Regex und Grep in einem. Gefundene Bugs unter halber Gesundheit werden ersetzt. Bosse nicht.', 'Honeypot und Daemon in einem. Auf jedem Honeypot sitzt ein Daemon, der doppelt so schnell feuert.'],
    tracker: 'BUG-TRACKER',
    bugText: ['Rennt direkt auf dich zu.', 'Hält an, flackert und stürmt dann auf dich zu.', 'Teilt sich beim Zerquetschen in zwei.', 'Wird größer und zäher, je länger er lebt.', 'Kommt paarweise. Zerquetsche beide schnell, sonst kehrt einer zurück.', 'Teleportiert sich weg, wenn du auf ihn zugehst.', 'Hinterlässt beim Tod ein Loch, das wehtut.', 'Heilt die Bugs um sich herum. Zuerst zerquetschen.', '', 'Hält Abstand und schickt dir Pakete.'],
    chooseMap: 'KARTE WÄHLEN', dataX: 'DATA x', openNext: 'Liefere v1.0 aus, um v2.0 zu öffnen.',
    maps: ['Die Startkarte mit normalen Regeln.', '40 % mehr Bugs, aber langsamer. Berühre alten Code, und er stürzt auf sie.', 'Zähere Bugs, die härter zuschlagen. Kühle die Server, bevor sie hochgehen. Doppelte DATA.', 'Fünf Minuten, und es wird doppelt so schnell schwerer. Kurze Aufgaben, die Sprints, bringen Kisten. 1,5x DATA.'],
    rules: [['Bugs +35 % Leben', 'Mehr Senior Bugs', 'Mehr Ereignisse', 'Bosse im Doppelpack'], ['Bugs +35 % Leben', 'Mehr Senior Bugs', 'Alter Code stürzt schneller ein', 'Bosse im Doppelpack'], ['Bugs +35 % Leben', 'Mehr Senior Bugs', 'Zwei Server gleichzeitig', 'Bosse im Doppelpack'], ['Bugs +35 % Leben', 'Mehr Senior Bugs', 'Verpasste Sprints bringen Bugs', 'Bosse im Doppelpack']],
    model: 'MODELL', data: 'DATA', train: 'TRAINIEREN', max: 'MAX', refund: 'ZURÜCKSETZEN', training: 'TRAINING', ranks: ['+1 Tool-Platz.', '+5 % Schaden.', '+5 % XP.', '4 Karten zur Auswahl.'],
    models: ['Ausgewogen. Startet mit Breakpoint.', '70 Gesundheit, 20 % schneller, 25 % mehr XP.', '150 Gesundheit, 10 % langsamer, ein Tool-Platz weniger.', 'Startet mit Regex statt Breakpoint.'],
    abilities: ['Blockt alle 25 Sekunden einen Treffer.', 'Bei wenig Leben 2 Sekunden Schutz und ein Temposchub.', 'Bugs, die dich berühren, werden zurückgeschleudert.', 'Jedes 4. Tool-Upgrade zählt doppelt.'],
    daily: 'TAGES-CHALLENGE', mods: ['Bugs sind 30 % schneller', 'Bugs haben 60 % mehr Leben', '50 % mehr Bugs', 'Du hast nur die halbe Gesundheit', 'Keine Desktop-Apps', 'Keine Senior Bugs, keine Gegenstände', 'Bugs lassen öfter Patch-Kisten fallen'],
  },
};

// Sayfanın kendi metinleri: düğme adları, ipuçları, böceklerin ayrıntılı kuralları.
const page = {
  tr: {
    pause: 'Sahneyi duraklat', play: 'Sahneyi oynat',
    hero: 'Oynanabilir oyun sahnesi. Ok tuşları ya da WASD ile yürü, araçlar kendiliğinden ateş eder. Bir uygulama simgesinin yanındayken Enter’a bas.',
    mouse: 'Dene: bot fareni izler. Simgelere çift tıkla.', touch: 'Dene: bot dokunduğun yere yürür.',
    slider: 'Turun dakikası', perSecond: 'yeni böcek / saniye', toughness: 'böcek canı', seen: 'Bu dakikaya kadar çıkan türler', boss: 'Boss', final: 'Final',
    notes: [
      [0, 'Tur, düz koşan Bug’larla başlar.'], [90, '1:30. İlk Senior Bug: bir mini boss, ezilince sandık bırakır.'], [120, '2:00. Glitch atılmaya başlar, tur olayları da açılır.'], [150, '2:30. Memory Leak gelir; erken ezmezsen şişer.'], [180, '3:00. İlk boss.'],
      [200, '3:20. Race Condition çift gelir.'], [240, '4:00. Copy-Paste: birini ezersin, iki olur.'], [300, '5:00. Heisenbug: üstüne yürüyünce ışınlanır.'], [360, '6:00. İkinci boss ve Null Pointer.'],
      [420, '7:00. Saniyede altıdan fazla yeni böcek.'], [540, '9:00. Üçüncü boss, son dakika.'], [600, 'Süre doldu: sürü silindi, canın doldu. Şimdi final boss’u geliyor.'],
    ],
    cards: 'Yama kartları', build: 'Kurulum', recipes: 'REFACTOR tarifleri', tiles: 'Böcek türleri', pickMap: 'Haritalar', pickVersion: 'Harita sürümü', pickModel: 'Yapay zekâ modelleri', sample: 'Örnek bir gün', pickBug: 'Bir böceğe dokun: ayrıntısı burada çıkar.',
    detail: [
      'Main Branch’te 2:00’ye kadar tek tür odur.', '2:00’den sonra. Yarım saniye titrer, sonra üç kat hızla atılır.', '4:00’ten sonra. Bir Copy-Paste’ten iki Bug çıkar.',
      '2:30’dan sonra. Canı 2,5 katına kadar çıkar; üstündeki MB yazısı ne kadar şiştiğini gösterir.', '3:20’den sonra. İkincisini 1,5 saniye içinde ezmezsen ilki geri döner.', '5:00’ten sonra. Bir kez ışınlanınca 1,5 saniye bekler.',
      '6:00’dan sonra. Deliği 3 saniye sürer; ilk 0,8 saniyesi yalnız uyarıdır.', 'Legacy Codebase ve Production Server’da. Çevresindekilere her saniye canlarının %15’ini geri verir.',
      '', 'Production Server ve Hackathon’da. 2,4 saniyede bir paket yollar.',
    ],
  },
  en: {
    pause: 'Pause the scene', play: 'Play the scene',
    hero: 'Playable game scene. Walk with the arrow keys or WASD; your tools fire on their own. Press Enter next to an app icon.',
    mouse: 'Try it: the bot follows your mouse. Double-click the icons.', touch: 'Try it: the bot walks where you tap.',
    slider: 'Minute of the run', perSecond: 'new bugs per second', toughness: 'bug health', seen: 'Kinds seen by this minute', boss: 'Boss', final: 'Final',
    notes: [
      [0, 'The run opens with plain Bugs that rush straight at you.'], [90, '1:30. The first Senior Bug: a mini boss that drops a chest.'], [120, '2:00. Glitch starts dashing, and run events begin.'], [150, '2:30. Memory Leak arrives; squash it early or it swells.'], [180, '3:00. The first boss.'],
      [200, '3:20. Race Condition comes in pairs.'], [240, '4:00. Copy-Paste: squash one, get two.'], [300, '5:00. Heisenbug: walk at it and it blinks away.'], [360, '6:00. The second boss, and Null Pointer.'],
      [420, '7:00. More than six new bugs every second.'], [540, '9:00. The third boss, one minute to go.'], [600, 'Time’s up: the swarm is wiped and your health is full. Now the final boss is coming.'],
    ],
    cards: 'Patch cards', build: 'Build', recipes: 'REFACTOR recipes', tiles: 'Kinds of bugs', pickMap: 'Maps', pickVersion: 'Map version', pickModel: 'AI models', sample: 'A sample day', pickBug: 'Tap a bug: its details show up here.',
    detail: [
      'On Main Branch it is the only kind until 2:00.', 'From 2:00. Flickers for half a second, then dashes at three times its speed.', 'From 4:00. One Copy-Paste leaves two Bugs behind.',
      'From 2:30. Its health grows up to 2.5 times; the MB tag above it shows how far it has swollen.', 'From 3:20. If you don’t squash the second within 1.5 seconds, the first comes back.', 'From 5:00. After one blink it has to wait 1.5 seconds.',
      'From 6:00. Its hole lasts 3 seconds; the first 0.8 are only a warning.', 'On Legacy Codebase and Production Server. Every second it gives the bugs around it 15% of their health back.',
      '', 'On Production Server and Hackathon. Sends a packet every 2.4 seconds.',
    ],
  },
  de: {
    pause: 'Szene anhalten', play: 'Szene abspielen',
    hero: 'Spielbare Spielszene. Lauf mit den Pfeiltasten oder WASD; deine Tools feuern von selbst. Drück Enter neben einem App-Symbol.',
    mouse: 'Probier’s: Der Bot folgt deiner Maus. Doppelklick auf die Symbole.', touch: 'Probier’s: Der Bot läuft dorthin, wo du tippst.',
    slider: 'Minute der Runde', perSecond: 'neue Bugs pro Sekunde', toughness: 'Leben der Bugs', seen: 'Arten, die bis zu dieser Minute auftauchen', boss: 'Boss', final: 'Finale',
    notes: [
      [0, 'Die Runde beginnt mit einfachen Bugs, die geradeaus rennen.'], [90, '1:30. Der erste Senior Bug: ein Miniboss, der eine Kiste fallen lässt.'], [120, '2:00. Glitch stürmt los, und die Ereignisse der Runde beginnen.'], [150, '2:30. Memory Leak kommt; zerquetsch ihn früh, sonst schwillt er an.'], [180, '3:00. Der erste Boss.'],
      [200, '3:20. Race Condition kommt paarweise.'], [240, '4:00. Copy-Paste: Aus einem werden zwei.'], [300, '5:00. Heisenbug: Gehst du auf ihn zu, ist er weg.'], [360, '6:00. Der zweite Boss und Null Pointer.'],
      [420, '7:00. Mehr als sechs neue Bugs pro Sekunde.'], [540, '9:00. Der dritte Boss, noch eine Minute.'], [600, 'Zeit abgelaufen: Der Schwarm ist weg, dein Leben ist voll. Jetzt kommt der Endboss.'],
    ],
    cards: 'Patch-Karten', build: 'Build', recipes: 'REFACTOR-Rezepte', tiles: 'Bug-Arten', pickMap: 'Karten', pickVersion: 'Kartenversion', pickModel: 'KI-Modelle', sample: 'Ein Beispieltag', pickBug: 'Tipp auf einen Bug: Hier stehen dann die Details.',
    detail: [
      'Auf Main Branch ist er bis 2:00 die einzige Art.', 'Ab 2:00. Flackert eine halbe Sekunde und stürmt dann mit dreifachem Tempo los.', 'Ab 4:00. Aus einem Copy-Paste werden zwei Bugs.',
      'Ab 2:30. Sein Leben wächst bis auf das 2,5-Fache; die MB-Anzeige über ihm zeigt, wie weit er angeschwollen ist.', 'Ab 3:20. Zerquetschst du den zweiten nicht in 1,5 Sekunden, kommt der erste zurück.', 'Ab 5:00. Nach einem Sprung muss er 1,5 Sekunden warten.',
      'Ab 6:00. Sein Loch bleibt 3 Sekunden; die ersten 0,8 sind nur eine Warnung.', 'Auf Legacy Codebase und Production Server. Gibt den Bugs um sich jede Sekunde 15 % ihres Lebens zurück.',
      '', 'Auf Production Server und Hackathon. Schickt alle 2,4 Sekunden ein Paket.',
    ],
  },
};
const textOf = (ctx) => ({ ...game[ctx.language], ...page[ctx.language] });

// Kart simgeleri (ui/cards.gd: ICON). Grep, Subagent, Web Search, Compact, Daemon ve Honeypot görevle açılır.
const RED = '#e8486b', TEAL = '#3ee0c0', AMBER = '#ff8a3d', PURPLE = '#b06cff', YELLOW = '#ffd23f';
const TOOLS = {
  bullet: ['Breakpoint', '!', RED], linter: ['Linter', '~~', RED], orbit: ['Unit Tests', 'T', PURPLE], regex: ['Regex', '.*', YELLOW], aura: ['Garbage Collector', 'GC', TEAL],
  might: ['Optimize', '++', YELLOW, 1], haste: ['Overclock', '&gt;&gt;', YELLOW, 1], speed: ['Hotfix', '~', TEAL, 1], magnet: ['Autocomplete', '...', YELLOW, 1], debugger: ['Debugger', '||', RED],
  boomerang: ['Rollback', '&lt;&lt;', AMBER], compact: ['Compact', '{}', AMBER], subagent: ['Subagent', '@', YELLOW], websearch: ['Web Search', '?', PURPLE], fork: ['Fork Bomb', 'Y', PURPLE], merge: ['Merge Conflict', '&lt;&gt;', AMBER], grep: ['Grep', '/', TEAL], honeypot: ['Honeypot', 'U', YELLOW], daemon: ['Daemon', '&amp;', RED],
};
const FUSIONS = [['bullet', 'linter', 'Debugger', '||', RED], ['aura', 'compact', 'Defragmenter', '[]', TEAL], ['orbit', 'subagent', 'Test Runner', 'TT', PURPLE], ['boomerang', 'websearch', 'Web Crawler', '?&lt;', AMBER], ['fork', 'merge', 'Rebase', 'Y&gt;', PURPLE], ['regex', 'grep', 'Find &amp; Replace', 's/', YELLOW], ['honeypot', 'daemon', 'Sandbox', '[&amp;]', YELLOW]];
const BUGS = [['Bug', '#f2265f', .4, 0], ['Glitch', '#ff9f1a', .5, 120], ['Copy-Paste', '#b044ff', 2.4, 240], ['Memory Leak', '#3dff84', 1.6, 150], ['Race Condition', '#3d8bff', 0, 200], ['Heisenbug', '#dd2ac6', .8, 300], ['Null Pointer', '#94a3b8', .8, 360], ['Dependency', '#a3ff2b', 1, 0], null, ['DDoS', '#857dff', 1, 0]]; // null: oyuna saklanan tür; yalnız ??? silueti görünür, adı ve açıklaması yazılmaz
const ico = (glyph, color) => `<b class="bs-ico" style="--c:${color}">${glyph}</b>`;
const sprite = (row, time = 0) => `<i class="bs-bug" style="--r:${row};--t:${time}s"></i>`;

// ---------- Botlar (scenes/bot_art.gd): gövde yaklaşık 92 birim, merkez 0,0 ----------
const box = (x, y, w, h, fill, edge = 'none', lw = 0, r = 0, more = '') => `<rect x="${x + lw / 2}" y="${y + lw / 2}" width="${w - lw}" height="${h - lw}" rx="${Math.max(0, r - lw / 2)}" fill="${fill}"${lw ? ` stroke="${edge}" stroke-width="${lw}"` : ''}${more}/>`;
const dot = (x, y, r, fill, more = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"${more}/>`;
const line = (d, color, w) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}"/>`;
const poly = (d, fill, edge = 'none', w = 0) => `<path d="${d}z" fill="${fill}" stroke="${edge}" stroke-width="${w}"/>`;
const eyes = (html) => `<g class="bs-eyes">${html}</g>`;
export const bots = {
  base: (c = '#38f0c8') => `${[-55, 41].map((x) => box(x, -18.7, 14, 37.4, '#1c3438', c, 2.6, 4)).join('')}${line('M1.5-41 11-56', c, 5)}${dot(13, -59.3, 7.7, '#ff4e6a', ' class="bs-lamp"')}${box(-46.5, -43.7, 93, 87.4, '#101c24', c, 6, 17)}${box(-34.4, -31.3, 68.8, 60, '#050c12', '#38f0c845', 2.2, 9)}${line('M-30-20.3h60M-30-5.8h60M-30 8.7h60', '#38f0c81f', 1.4)}${eyes(box(-18.9, -11.65, 10.3, 20.7, c, '', 0, 5) + box(8.6, -11.65, 10.3, 20.7, c, '', 0, 5))}${dot(-23.2, 33.3, 3.2, '#33ff88')}${box(8.5, 31.8, 17.7, 3.2, '#38f0c8a6', '', 0, 1.5)}`,
  mini: (c = '#ffb62e') => `${[-1, 1].map((s) => `${poly(`M${47 * s}-6 ${66 * s} 12 ${44 * s} 22`, '#281f10', c, 3)}${line(`M${24 * s}-39 ${35.3 * s}-57`, c, 4)}${dot(35.8 * s, -58, 4.6, '#ff6035')}`).join('')}${poly('M-19.5 39H2L-8.7 54.5', '#ff6035d9')}${poly('M-1.5 39H21L9.7 54.5', '#ffb62ed9')}${poly('M-32.5-38h65L49.5 2.5 32 37.5h-64L-49.5 2.5', '#17130d', c, 5.6)}${poly('M-38.5-12.4h77L31 9h-62', '#060504', '#ffb62e66', 1.8)}<g class="bs-scan">${box(-14.5, -7.7, 29, 12, c, '', 0, 6)}${box(-6, -4.7, 12, 6, '#fff3c4', '', 0, 3)}</g>`,
  large: (c = '#3c8cff') => `${box(-55, -52.5, 110, 105, '#0f192b', c, 6, 9)}${box(-42, -39.2, 84, 78.4, '#060b16', '#3c8cff6b', 3, 2)}${[-43.5, 43.5].map((x) => [-40.6, 40.6].map((y) => dot(x, y, 3.7, '#6da9ff')).join('')).join('')}${box(-33, -18.4, 66, 28.5, '#010308', '#5398ff', 2.3)}${eyes(box(-21.9, -10.3, 16.2, 12, c) + box(5.7, -10.3, 16.2, 12, c))}${box(-32, 20.3, 26.3, 6.2, '#3c8cff6b')}${dot(8.7, 23.3, 4, '#33ff88', ' class="bs-lamp"')}${dot(20.2, 23.3, 3.7, c)}${dot(30.5, 23.3, 3.8, '#ff4e6a')}`,
  coder: (c = '#b85bff') => `<circle cx="41" cy="-29" r="14.5" fill="none" stroke="${c}" stroke-width="3.7" stroke-dasharray="5.3 3.3"/>${box(-58.4, -38, 8, 8, c)}${box(48.9, 22.7, 9.6, 9.6, '#ff4d94', '', 0, 0, ' class="bs-lamp"')}${box(-52.4, 31.5, 6.4, 6.4, '#3cecc4')}${box(-46.2, -43.5, 92.4, 87, '#170e26', c, 5, 8)}${line('M9.6-41.5 3.6-29.5', '#170e26', 4.6)}${line('M9.3-41 3.8-30', '#ff4d94', 1.7)}${box(-34.6, -30, 69.2, 54.5, '#08040e', '#b85bff59', 2)}${box(-22.1, -12, 15, 15, c)}${line('M9-12.8l14 14M23-12.8l-14 14', '#ff4d94', 4.6)}${dot(-20.3, 31.8, 3.7, c)}${dot(20.2, 31.8, 3.7, '#ff4d94')}`,
};
const bot = (id) => `<svg class="bs-bot bs-bot-${id}" viewBox="-70 -72 140 132" aria-hidden="true"><g>${bots[id]()}</g></svg>`;

// ---------- Sahne: JS'siz de anlamlı SVG hâli, üstünde canvas ve göstergeler ----------
const spots = [[-250, -96, 0, 0], [-330, 60, 0, 3], [-196, 128, 0, 5], [238, -120, 0, 2], [300, 40, 0, 6], [180, 170, 1, 0, 1, -137], [-420, -150, 1, 2, 1, 20], [-60, -230, 3, 1, 1.35], [90, 262, 3, 4, 1.1], [-118, 236, 0, 1], [390, -190, 4, 0], [436, -160, 4, 1], [420, 150, 0, 4], [-460, 180, 3, 2, 1.7], [30, -300, 0, 2], [-300, 280, 2, 0, 1.2], [520, 20, 0, 0], [-560, 20, 0, 6], [250, 300, 0, 3], [-150, -320, 0, 5]];
const still = (ctx, busy = 1) => {
  return `<svg class="bs-still" viewBox="-1000 -600 2000 1200" aria-hidden="true"><image href="${ctx.root}brand/products/bug-survivor/floor.webp" x="-1000" y="-600" width="2000" height="1200" preserveAspectRatio="xMidYMid slice"/>
      <circle r="80" fill="#3ee0c014"/><circle r="80" fill="none" stroke="#3ee0c099" stroke-width="3" stroke-dasharray="21 21"/>
      ${[[-150, 40], [120, 96], [-40, 150], [200, -30], [-210, 10], [60, -170]].map(([x, y]) => `<path d="M${x} ${y - 8}l8 8-8 8-8-8z" fill="#ffd23f" stroke="#0b0d1c" stroke-width="2"/>`).join('')}
      ${spots.slice(0, Math.round(spots.length * busy)).map(([x, y, row, col, size = 1, turn = 0]) => { const s = 58 * size; return `<g transform="translate(${x} ${y}) rotate(${turn})"><svg x="${-s / 2}" y="${-s / 2}" width="${s}" height="${s}" viewBox="${col * 128} ${row * 128} 128 128"><image href="${ctx.root}brand/products/bug-survivor/bugs.webp" width="1024" height="1280"/></svg></g>`; }).join('')}
      ${[[-78, -30], [-140, -54], [-202, -77]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="${RED}" stroke="#0b0d1c" stroke-width="2"/>`).join('')}
      ${[[95, -55], [-95, 55]].map(([x, y]) => `<g transform="translate(${x} ${y})"><circle r="13.5" fill="${TEAL}" stroke="#0b0d1c" stroke-width="3"/><path d="M-6 0-2 5 7-5" fill="none" stroke="#0b0d1c" stroke-width="3.5"/></g>`).join('')}
      <g transform="scale(.58)">${bots.base()}</g></svg>`;
};
const scene = (ctx, kind, start, { busy, inner = '' } = {}) => {
  const t = textOf(ctx);
  const text = { lv: t.lv, bugs: t.bugs, time: t.time, crashed: t.crashed, alarm: t.alarm, pause: t.pause, play: t.play, ...(kind === 'hero' && { apps: t.apps }) };
  const minute = `${Math.floor(start.t / 60)}:${String(start.t % 60).padStart(2, '0')}`;
  return `<div class="bs-scene bs-${kind}" data-bs="${kind}" data-start='${attr(start)}' data-text='${attr(text)}'${kind === 'hero' ? ` role="group" aria-label="${t.hero}"` : ''}>
      ${still(ctx, busy)}<canvas aria-hidden="true"></canvas>
      <div class="bs-hud" aria-hidden="true"><i data-o="bar" style="--v:.45"></i><b data-o="lv">${t.lv} ${start.level}</b><b data-o="clock">${minute}</b><b data-o="kills">${t.bugs} ${start.kills}</b></div>
      <p class="bs-banner" data-o="banner" aria-hidden="true"><b></b><small></small></p>${inner}
      <div class="bs-line" aria-hidden="true"><b>BUG OS</b><span>Main Branch&nbsp; |&nbsp; Base</span></div>
      <button type="button" class="bs-pause" aria-pressed="false" aria-label="${t.pause}" hidden></button>
    </div>`;
};

// ---------- Bölüm görselleri ----------
const start = { t: 205, level: 9, kills: 214, rush: 2, build: { bullet: 3, orbit: 2, aura: 1, regex: 1 } };

function run(ctx) {
  const t = textOf(ctx);
  const at = 270;
  const fmt = (v) => v.toLocaleString(ctx.language, { maximumFractionDigits: 1 });
  return `<div class="bs-run" data-px="bug-survivor" data-bs-time='${attr({ notes: t.notes })}'>
      ${scene(ctx, 'time', { t: at, level: 13, kills: 690, build: start.build })}
      <div class="bs-ctrl">
        <label class="bs-range"><span class="sr-only">${t.slider}</span><input type="range" min="0" max="600" step="10" value="${at}" style="--v:${at / 600}" aria-valuetext="4:30"></label>
        <ol class="bs-marks" aria-hidden="true">${each([[0, '0:00'], [180, '3:00', t.boss], [360, '6:00', t.boss], [540, '9:00', t.boss], [600, '10:00', t.final]], ([sec, time, name]) => `<li style="--at:${sec / 600}"${name ? ' class="is-boss"' : ''}><b>${time}</b>${name ? `<span>${name}</span>` : ''}</li>`)}</ol>
        <ul class="bs-kinds" aria-label="${t.seen}">${each(BUGS.slice(0, 7), ([name, color, time, from], row) => `<li data-from="${from}" style="--c:${color}"${from > at ? ' class="is-off"' : ''}>${sprite(row, time)}<span class="sr-only">${name}</span></li>`)}</ul>
        <dl class="bs-read"><div><dt data-r>${fmt(1 + 9 * (at / 600) ** 1.3)}</dt><dd>${t.perSecond}</dd></div><div><dt data-r>×${fmt(1 + at / 240)}</dt><dd>${t.toughness}</dd></div></dl>
        <p class="bs-note">${t.notes.findLast(([from]) => at >= from)[1]}</p>
      </div>
    </div>`;
}

const snake = (name) => name.toLowerCase().replaceAll(' ', '_');
function lab(ctx) {
  const t = textOf(ctx);
  const build = { bullet: 4, linter: 4, orbit: 2 };
  const offer = ['bullet', 'regex', 'linter'];
  const tools = Object.fromEntries(Object.entries(TOOLS).slice(0, 10).map(([id, [title, icon, color, passive]]) => {
    const [text, scale, ...up] = t.tools[id] ?? [t.fusions[0]];
    return [id, { title, icon, color, text, ...(passive ? { passive, up: [text, text, text, text] } : { scale, up }) }];
  }));
  const card = (id, i) => {
    const { title, icon, color, text, up } = tools[id];
    const level = build[id];
    return `<button type="button" class="bs-card${level ? '' : ' is-new'}" style="--c:${color}"><span class="bs-tab">0${i + 1}_${snake(title)}.ts</span><b class="bs-ico">${icon}</b><em>${level ? `${t.lv} ${level} → ${level + 1}` : t.fresh}</em><strong>${title}</strong><span class="bs-desc">${level ? up[level - 1] : text}</span><span class="bs-foot">${t.install}<i>[${i + 1}]</i></span></button>`;
  };
  const words = { lv: t.lv, ready: t.ready, evolve: t.evolve, refactor: t.refactor, applied: t.applied, install: t.install, fresh: t.fresh, evolution: t.evolution, kinds: t.kinds, evo: t.evo };
  const inner = `<div class="bs-cards is-open" role="group" aria-label="${t.cards}"><p class="bs-h">${t.ready}</p><div class="bs-row">${each(offer, card)}</div><ul class="bs-strip" aria-label="${t.build}">${each(Object.entries(build), ([id, level]) => `<li>${ico(TOOLS[id][1], TOOLS[id][2])}${level}<span class="sr-only">${TOOLS[id][0]}</span></li>`)}</ul></div><p class="bs-toast" role="status"></p>`;
  return `<div class="bs-lab" data-px="bug-survivor" data-bs-lab='${attr({ t: words, tools, offer })}'>
      ${scene(ctx, 'lab', { t: 245, level: 11, kills: 402, rush: 2, build }, { inner, busy: .8 })}
      <div class="bs-win bs-recipes" data-bs-pick>
        <p class="bs-h">REFACTOR</p>
        <div class="bs-list" role="group" aria-label="${t.recipes}">${each(FUSIONS, ([a, b, title, icon, color], i) => `<button type="button" class="bs-recipe" aria-pressed="${!i}" data-text="${t.fusions[i].replaceAll('"', '&quot;')}">${ico(TOOLS[a][1], TOOLS[a][2])}<span aria-hidden="true">+</span>${ico(TOOLS[b][1], TOOLS[b][2])}<span aria-hidden="true">=</span>${ico(icon, color)}<strong style="color:${color}">${title}</strong><span class="sr-only">${TOOLS[a][0]} + ${TOOLS[b][0]}</span></button>`)}</div>
        <p class="bs-about" aria-live="polite">${t.fusions[0]}</p>
      </div>
    </div>`;
}

function tracker(ctx) {
  const t = textOf(ctx);
  return `<div class="bs-win bs-tracker" data-px="bug-survivor" data-bs-tracker data-bs-pick>
      <p class="bs-h">${t.tracker}</p>
      <div class="bs-tiles" role="group" aria-label="${t.tiles}">${each(BUGS, (bug, row) => { if (!bug) return `<div class="bs-tile is-secret">${sprite(row)}<b>???</b><small>x 0</small></div>`; const [name, color, time] = bug; return `<button type="button" class="bs-tile" style="--c:${color}" aria-pressed="false" data-text="${t.detail[row]}">${row === 4 ? `<span class="bs-pair">${sprite(4)}${sprite(4)}</span>` : sprite(row, time)}<b>${name}</b><span>${t.bugText[row]}</span><small>x 1</small></button>`; })}</div>
      <p class="bs-about" aria-live="polite">${t.pickBug}</p>
    </div>`;
}

// Harita kartlarının küçük resmi (ui/map_preview.gd): zemin, iki pencere, haritanın yoğunluğunda böcek.
const MAPS = [['Main Branch', '#1b1f25', '#58a6ff', 7], ['Legacy Codebase', '#23231b', '#9aa37a', 9, .5], ['Production Server', '#271d23', '#ff5470', 7, 0, 8], ['Hackathon', '#18242b', '#ff6ad5', 14]];
function mapPicture(index) {
  let seed = 41 + index * 977;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const [, tint, accent, bugs, leak = 0, r = 6] = MAPS[index];
  const code = [RED, TEAL, PURPLE, AMBER].map((c, i) => i ? c : '#4da3ff');
  const pane = (x, y, w, h) => `<rect x="${x - 2}" y="${y - 2}" width="${w + 4}" height="${h + 4}" fill="#30363d"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#161b22"/><rect x="${x}" y="${y}" width="${w}" height="14" fill="${accent}73"/>${Array.from({ length: Math.floor((h - 33) / 13) + 1 }, (_, k) => `<rect x="${x + 10 + 12 * Math.floor(rnd() * 3)}" y="${y + 25 + k * 13}" width="${Math.round((.25 + rnd() * .35) * w)}" height="5" fill="${code[Math.floor(rnd() * 4)]}99"/>`).join('')}`;
  const bug = () => { const [x, y] = [14 + rnd() * 332, 14 + rnd() * 144].map(Math.round); return `<g transform="translate(${x} ${y})"><circle r="${r + 2.5}" fill="#0b0d1c"/><circle r="${r}" fill="${rnd() < leak ? '#5ad16b' : RED}"/><path d="M0-${r}V${r}" stroke="#0b0d1c" stroke-width="2"/></g>`; };
  return `<svg viewBox="0 0 360 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="360" height="190" fill="${tint}"/>${pane(25, 27, 151, 95)}${pane(202, 57, 130, 84)}<path d="M0 176h360v14H0z" fill="#161b22"/><path d="M0 176h40v14H0z" fill="#238636"/>${Array.from({ length: bugs }, bug).join('')}</svg>`;
}
function maps(ctx) {
  const t = textOf(ctx);
  return `<div class="bs-win bs-maps" data-px="bug-survivor" data-bs-pick data-bs-maps='${attr({ rules: t.rules, data: t.dataX, open: t.openNext })}'>
      <p class="bs-h">${t.chooseMap}</p>
      <div class="bs-grid" role="group" aria-label="${t.pickMap}">${each(MAPS, ([name, , accent], i) => `<button type="button" class="bs-map" aria-pressed="${!i}" style="--c:${accent}" data-text="${t.maps[i].replaceAll('"', '&quot;')}"><span class="bs-tab">${['main', 'legacy', 'prod', 'hackathon'][i]}.map</span>${mapPicture(i)}<b>${name}</b></button>`)}</div>
      <p class="bs-about" aria-live="polite">${t.maps[0]}</p>
      <div class="bs-ver" role="group" aria-label="${t.pickVersion}">${each([1, 2, 3, 4, 5], (v) => `<button type="button" aria-pressed="${v === 5}">v${v}.0</button>`)}</div>
      <ul class="bs-rules" aria-live="polite">${each([...t.rules[0], `${t.dataX}2`], (rule) => `<li>${rule}</li>`)}</ul>
    </div>`;
}

function more(ctx) {
  const t = textOf(ctx);
  const ranks = [['Parameters', '60,120,200,300,420'], ['Few-shot Learning', '50,100,170,260,370'], ['Temperature', '250,500'], ['Context Window', '400,1000']];
  const text = [t.ranks[1], t.ranks[2], t.ranks[3], t.ranks[0]];
  const models = [['base', '#38f0c8', 'Checkpoint'], ['mini', '#ffb62e', 'Distill'], ['large', '#3c8cff', 'Wide Context'], ['coder', '#b85bff', 'Copy-Paste']];
  const about = (i) => `${t.models[i]} ${models[i][2].toUpperCase()}: ${t.abilities[i]}`;
  return [
    `<div class="bs-win bs-train" data-px="bug-survivor" data-bs-train='${attr({ bank: 900, model: t.model, data: t.data, train: t.train, max: t.max })}'>
        <p class="bs-h">${t.training}</p><p class="bs-bank" role="status"><b data-model>${t.model} v1.0</b><b data-bank>${t.data} 900</b></p>
        <ul>${each(ranks, ([name, costs], i) => `<li data-costs="${costs}"><b>${name}</b><span>${text[i]}</span><i data-pips aria-hidden="true">${'□'.repeat(costs.split(',').length)}</i><button type="button">${t.train} ${costs.split(',')[0]}</button></li>`)}</ul>
        <button type="button" class="bs-refund" data-refund>${t.refund}</button></div>`,
    `<div class="bs-win bs-models" data-bs-pick>
        <p class="bs-h">${t.model}</p>
        <div class="bs-four" role="group" aria-label="${t.pickModel}">${each(models, ([id, color], i) => `<button type="button" aria-pressed="${!i}" style="--c:${color}" data-text="${about(i)}">${bot(id)}<b>${id.toUpperCase()}</b></button>`)}</div>
        <p class="bs-about" aria-live="polite">${about(0)}</p></div>`,
    `<div class="bs-win bs-daily"><p class="bs-h">${t.daily}</p><p class="bs-day"><small>${t.sample}</small><b>Production Server · Mini</b></p><ul>${each(t.mods, (mod, i) => `<li${i % 4 ? '' : ' class="is-on"'}>${mod}</li>`)}</ul></div>`,
  ];
}

export default {
  hero(ctx) {
    const t = textOf(ctx);
    return `<div class="bs-hero-wrap" data-px="bug-survivor">${scene(ctx, 'hero', start)}<p class="bs-try"><span class="bs-mouse">${t.mouse}</span><span class="bs-touch">${t.touch}</span></p></div>`;
  },
  stage: (ctx) => `<div class="bs-stage-wrap" data-px="bug-survivor">${scene(ctx, 'stage', start)}</div>`,
  visuals: { run, lab, tracker, maps, more },
};
