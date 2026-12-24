// Bug Survivor: katalog kaydı, bölüm sırası, sayfa metinleri ve site botunun bilgisi. Sayılar oyunun kodundan (game/*.gd).
export default {
  project: {
    slug: 'bug-survivor',
    name: 'Bug Survivor',
    type: 'games',
    dark: true,
    icon: 'products/bug-survivor/icon.svg',
    step: 'development',
    version: '0.4',
    eta: '2027-3',
    stores: ['Google Play'],
    ads: false,
    purchases: false,
    tech: ['Godot 4.8', 'GDScript', 'Windows', 'Android'],
    tr: 'Küçük bir yapay zekâ botuyla on dakika yazılım böceklerinden kaç, final boss’unu yen ve sürümü çıkar.',
    en: 'Dodge software bugs for ten minutes as a small AI bot, beat the final boss and ship the build.',
    de: 'Weich als kleiner KI‑Bot zehn Minuten lang Software-Bugs aus, besieg den Endboss und liefere den Build aus.',
    case: {
      tr: {
        problem: 'Bir bilgisayarın masaüstünü yazılım böcekleri basmış. Aralarında tek bir küçük yapay zekâ botu var ve sürümün çıkmasına on dakika kalmış.',
        solution: 'Üstten görünen bir hayatta kalma oyunu. Sen yürürsün, araçların kendiliğinden ateş eder. Her seviyede bir yama kartı seçer, turu kendi kurulumunla bitirirsin.',
        features: ['Beş seviyeli 14 araç, 8 pasif ve araç başına üç evrim yolu', 'İki aracı tek yuvada birleştiren 7 REFACTOR', 'Her biri farklı davranan 10 böcek türü', 'Her birinin ayrı final boss’u olan 4 harita, her haritada 5 zorluk sürümü', '4 yapay zekâ modeli ve kaybetsen de ilerleyen kalıcı eğitim', 'Her gün değişen meydan okuma ve sonsuz mod', 'Klavye, gamepad ve dokunmatik; Türkçe, İngilizce, Almanca, İspanyolca'],
      },
      en: {
        problem: 'Software bugs have overrun a computer’s desktop. One small AI bot stands among them, and the build ships in ten minutes.',
        solution: 'A top-down survival game. You walk; your tools fire on their own. At every level you pick a patch card and finish the run with a build of your own.',
        features: ['14 tools with five levels, 8 passives and three evolution paths per tool', '7 REFACTORs that merge two tools into one slot', '10 kinds of bugs, each with its own behavior', '4 maps, each with its own final boss and 5 versions of rising difficulty', '4 AI models and permanent training that grows even when you lose', 'A challenge that changes every day, and an endless mode', 'Keyboard, gamepad and touch; Turkish, English, German, Spanish'],
      },
      de: {
        problem: 'Software-Bugs haben den Desktop eines Computers überrannt. Mittendrin steht ein einziger kleiner KI-Bot, und in zehn Minuten soll der Build raus.',
        solution: 'Ein Survival-Spiel in der Draufsicht. Du läufst, deine Tools feuern von selbst. Bei jedem Levelaufstieg wählst du eine Patch-Karte und beendest die Runde mit deinem eigenen Build.',
        features: ['14 Tools mit fünf Stufen, 8 Passive und drei Evolutionswege pro Tool', '7 REFACTORs, die zwei Tools auf einem Platz vereinen', '10 Bug-Arten, jede mit eigenem Verhalten', '4 Karten mit je eigenem Endboss und 5 immer schwereren Versionen', '4 KI-Modelle und dauerhaftes Training, das auch bei Niederlagen wächst', 'Eine Challenge, die jeden Tag wechselt, und ein Endlosmodus', 'Tastatur, Gamepad und Touch; Türkisch, Englisch, Deutsch, Spanisch'],
      },
    },
  },
  layout: {
    hero: 'full',
    sections: [
      { id: 'run', visual: 'run', layout: 'band' },
      { id: 'tools', visual: 'lab', layout: 'wide' },
      { id: 'bugs', visual: 'tracker', layout: 'flip' },
      { id: 'maps', visual: 'maps', layout: 'split' },
      { id: 'more', visual: 'more', layout: 'trio' },
    ],
  },
  story: {
    tr: {
      intro: 'Sen yürürsün, araçların kendiliğinden ateş eder. Ezilen böcekler fix denen sarı puanlar bırakır; topladıkça seviye atlar, her seviyede bir yama kurarsın. Süre dolunca final boss’u gelir. Onu yenersen sürüm çıkar, turu kazanırsın.',
      whoTitle: 'Kimin için',
      who: [
        ['Kısa tur sevenler', 'Bir tur on dakika sürer, Hackathon haritasında beş. Sonunda final boss’u bekler.'],
        ['Yazılımla uğraşanlar', 'Regex ve Garbage Collector silahın, Heisenbug ve Memory Leak düşmanın.'],
        ['Farklı kurulumlar deneyenler', '14 araç, 8 pasif, 12 eşya ve 4 model her turda başka birleşir.'],
      ],
      sections: {
        run: {
          kicker: 'Bir tur',
          title: 'On dakika, dört boss.',
          text: 'Tur sakin başlar, saniyede bir böcek gelir. Onuncu dakikada bu sayı ona, böceklerin canı da üç buçuk katına çıkar. 3:00, 6:00 ve 9:00’da birer boss, süre dolunca final boss’u gelir. Onu yenmeden sürüm çıkmaz. Yerdeki uygulama simgeleri sana yardım eder, çift tıklayınca açılırlar: Task Manager çevreni temizler, Firewall seni 8 saniye korur. Oyun arada teknik borç da teklif eder: gücü hemen alır, bedelini iki dakika boyunca ödersin.',
          hint: 'Zaman çizgisini kaydır, kalabalığın nasıl büyüdüğünü gör.',
        },
        tools: {
          kicker: 'Yama kartları',
          title: 'Üç karttan birini kur.',
          text: 'Seviye atlayınca oyun durur ve üç kart gelir: yeni bir araç, elindeki bir aracın üst seviyesi ya da hep etkin kalan bir pasif. Başta dört araç yuvan var. 5. seviyeye çıkan araç evrim geçirir, yolunu sen seçersin: hasar, hız ya da ölçek. Bazı araç çiftleri 5. seviyede REFACTOR kartıyla tek araçta birleşir ve bir yuva boşalır. Sandıklardan yükseltme ya da 12 eşyadan biri çıkar.',
          facts: [['14', 'araç'], ['8', 'pasif yama'], ['7', 'REFACTOR birleşimi']],
          hint: 'Bir kart seç, sahnede çalıştığını gör. Breakpoint ile Linter 5. seviyeye çıkınca birleşebilir.',
        },
        bugs: {
          kicker: 'Böcekler',
          title: 'Her birinin huyu ayrı.',
          text: 'On tür var. Yedisi her haritada çıkar, üçü yalnız belirli haritalarda. Oyundaki Bug Takibi ezdiklerini sayar. Bir türü ilk kez ezene kadar adı da açıklaması da gizli kalır.',
          hint: 'Bir böceğe dokun, ezilsin. Gizli üç böcekten ikisi böyle açılır, biri oyuna saklı.',
        },
        maps: {
          kicker: 'Haritalar',
          title: 'Dört harita, dört final boss’u.',
          text: 'Main Branch baştan açıktır ve normal kurallarla oynanır. Öteki üçünün kendi kuralı var, görevle açılırlar: Legacy Codebase için 100 Memory Leak ez, Hackathon için bir turda 8 dakika dayan, Production Server için üç kez sürüm çıkar. Bir haritada kazanınca o haritanın daha zor bir sürümü açılır, v5.0’a kadar. Her sürüm, eğitime harcadığın DATA’yı %25 artırır.',
          hint: 'Bir harita ve bir sürüm seç, kuralları gör.',
        },
        more: {
          kicker: 'Turdan sonra',
          title: 'Kaybetsen de bir şey kalır.',
          items: [
            ['Kalıcı eğitim', 'Her tur DATA kazandırır, kaybetsen de. Onunla 12 eğitimde toplam 34 kademe açarsın. SIFIRLA harcadığını geri verir, başka bir dağılım denersin.'],
            ['Dört model', 'Turun başında botunu seçersin: dengeli Base, hızlı ama kırılgan Mini, dayanıklı Large ya da Regex ile başlayan Coder. Her birinin ayrı bir yeteneği var.'],
            ['Her gün başka kural', 'Günlük meydan okuma haritayı, modeli ve yedi kuraldan ikisini tarihe göre seçer. Günün en iyi sonucu yalnız cihazında tutulur. İlk final boss’unu yenince bitişi olmayan sonsuz mod da açılır.'],
          ],
        },
      },
    },
    en: {
      intro: 'You walk, your tools fire on their own. Squashed bugs leave yellow points called fixes; collect them to level up, and install a patch at every level. When time runs out, the final boss comes. Beat it and the build ships: you win the run.',
      whoTitle: 'Who it’s for',
      who: [
        ['People who like short runs', 'A run lasts ten minutes, five on the Hackathon map. A final boss waits at the end.'],
        ['People who work with code', 'Regex and Garbage Collector are your weapons, Heisenbug and Memory Leak your enemies.'],
        ['People who try out builds', '14 tools, 8 passives, 12 items and 4 models combine differently every run.'],
      ],
      sections: {
        run: {
          kicker: 'One run',
          title: 'Ten minutes, four bosses.',
          text: 'A run starts calm, with one bug per second. By minute ten it is ten per second, and bugs have three and a half times the health. A boss comes at 3:00, 6:00 and 9:00, and the final boss when time is up. The build doesn’t ship until you beat it. App icons on the ground help you out, a double-click opens them: Task Manager clears the area around you, Firewall protects you for 8 seconds. Now and then the game also offers technical debt: you get the power right away and pay for it over two minutes.',
          hint: 'Drag the timeline to see how the crowd grows.',
        },
        tools: {
          kicker: 'Patch cards',
          title: 'Install one of three.',
          text: 'When you level up, the game stops and shows three cards: a new tool, the next level of one you have, or a passive that is always on. You start with four tool slots. A tool that reaches level 5 evolves, and you choose how: damage, speed or scale. Some pairs of level 5 tools merge into one with a REFACTOR card, which frees a slot. Chests hold upgrades or one of 12 items.',
          facts: [['14', 'tools'], ['8', 'passive patches'], ['7', 'REFACTOR merges']],
          hint: 'Pick a card and watch it work in the scene. Once Breakpoint and Linter reach level 5, they can merge.',
        },
        bugs: {
          kicker: 'Bugs',
          title: 'Each has its own habits.',
          text: 'There are ten kinds. Seven appear on every map, three only on certain maps. The in-game Bug Tracker counts what you squash. Until you squash a kind for the first time, its name and description stay hidden.',
          hint: 'Tap a bug to squash it. Two of the three hidden ones open that way; one is saved for the game.',
        },
        maps: {
          kicker: 'Maps',
          title: 'Four maps, four final bosses.',
          text: 'Main Branch is open from the start and plays by the normal rules. The other three have rules of their own, and tasks unlock them: squash 100 Memory Leaks for Legacy Codebase, survive 8 minutes in one run for Hackathon, ship the build three times for Production Server. Win on a map and a harder version of it opens, up to v5.0. Each version pays 25% more DATA, which you spend on training.',
          hint: 'Pick a map and a version to see the rules.',
        },
        more: {
          kicker: 'After the run',
          title: 'Even a loss leaves you something.',
          items: [
            ['Permanent training', 'Every run earns DATA, even when you lose. Spend it on 34 ranks across 12 trainings. REFUND gives back what you spent, so you can try another split.'],
            ['Four models', 'You choose your bot before the run: balanced Base, fast but fragile Mini, sturdy Large, or Coder, who starts with Regex. Each has a special ability.'],
            ['New rules every day', 'The daily challenge picks the map, the model and two of seven rules by date. Your best result of the day stays on your device. Beat your first final boss and endless mode opens too, a run with no finish line.'],
          ],
        },
      },
    },
    de: {
      intro: 'Du läufst, deine Tools feuern von selbst. Zerquetschte Bugs hinterlassen gelbe Punkte, die Fixes. Damit steigst du auf und installierst bei jedem Level einen Patch. Ist die Zeit um, kommt der Endboss. Besiegst du ihn, geht der Build raus und du gewinnst die Runde.',
      whoTitle: 'Für wen',
      who: [
        ['Für kurze Runden', 'Eine Runde dauert zehn Minuten, auf der Karte Hackathon fünf. Am Ende wartet ein Endboss.'],
        ['Für Leute, die mit Code arbeiten', 'Regex und Garbage Collector sind deine Waffen, Heisenbug und Memory Leak deine Gegner.'],
        ['Für alle, die gern Builds testen', '14 Tools, 8 Passive, 12 Items und 4 Modelle ergeben jede Runde etwas anderes.'],
      ],
      sections: {
        run: {
          kicker: 'Eine Runde',
          title: 'Zehn Minuten, vier Bosse.',
          text: 'Die Runde beginnt ruhig, mit einem Bug pro Sekunde. In Minute zehn sind es zehn pro Sekunde, und die Bugs haben dreieinhalbmal so viel Leben. Bei 3:00, 6:00 und 9:00 kommt je ein Boss, nach Ablauf der Zeit der Endboss. Erst wenn du ihn besiegst, geht der Build raus. App-Symbole am Boden helfen dir, ein Doppelklick genügt: Task Manager räumt um dich herum auf, Firewall schützt dich 8 Sekunden. Ab und zu bietet dir das Spiel auch technische Schulden an: Die Kraft bekommst du sofort, den Preis zahlst du zwei Minuten lang.',
          hint: 'Zieh an der Zeitleiste und sieh, wie das Gedränge wächst.',
        },
        tools: {
          kicker: 'Patch-Karten',
          title: 'Installiere eine von dreien.',
          text: 'Steigst du auf, hält das Spiel an und zeigt drei Karten: ein neues Tool, die nächste Stufe eines vorhandenen oder ein Passiv, das immer wirkt. Du startest mit vier Tool-Plätzen. Auf Stufe 5 entwickelt sich ein Tool weiter, und du bestimmst, wie: Schaden, Tempo oder Umfang. Manche Tool-Paare vereint eine REFACTOR-Karte auf Stufe 5 zu einem Tool, und ein Platz wird frei. In Kisten stecken Upgrades oder eins von 12 Items.',
          facts: [['14', 'Tools'], ['8', 'passive Patches'], ['7', 'REFACTORs']],
          hint: 'Wähl eine Karte und sieh sie in der Szene arbeiten. Breakpoint und Linter lassen sich auf Stufe 5 vereinen.',
        },
        bugs: {
          kicker: 'Bugs',
          title: 'Jeder hat seine Eigenheit.',
          text: 'Es gibt zehn Arten. Sieben tauchen auf jeder Karte auf, drei nur auf bestimmten. Der Bug-Tracker im Spiel zählt, was du zerquetschst. Bis du eine Art zum ersten Mal erwischst, bleiben Name und Beschreibung verborgen.',
          hint: 'Tipp auf einen Bug, um ihn zu zerquetschen. Zwei der drei verborgenen öffnen sich so, einer bleibt dem Spiel vorbehalten.',
        },
        maps: {
          kicker: 'Karten',
          title: 'Vier Karten, vier Endbosse.',
          text: 'Main Branch ist von Anfang an offen und folgt den normalen Regeln. Die anderen drei haben eigene Regeln, und du schaltest sie über Aufgaben frei: 100 Memory Leaks zerquetschen für Legacy Codebase, 8 Minuten in einer Runde überleben für Hackathon, dreimal den Build ausliefern für Production Server. Gewinnst du auf einer Karte, öffnet sich eine schwerere Version davon, bis v5.0. Jede Version bringt 25 % mehr DATA, die du fürs Training ausgibst.',
          hint: 'Wähl eine Karte und eine Version, um die Regeln zu sehen.',
        },
        more: {
          kicker: 'Nach der Runde',
          title: 'Auch eine Niederlage bringt dir etwas.',
          items: [
            ['Dauerhaftes Training', 'Jede Runde bringt DATA, auch wenn du verlierst. Damit schaltest du 34 Stufen in 12 Trainings frei. ZURÜCKSETZEN gibt dir alles Ausgegebene zurück, und du verteilst neu.'],
            ['Vier Modelle', 'Vor der Runde wählst du deinen Bot: den ausgewogenen Base, den schnellen, aber zerbrechlichen Mini, den robusten Large oder Coder, der mit Regex startet. Jeder hat eine besondere Fähigkeit.'],
            ['Jeden Tag andere Regeln', 'Die Tages-Challenge wählt Karte, Modell und zwei von sieben Regeln nach dem Datum. Dein bestes Ergebnis des Tages bleibt auf deinem Gerät. Nach deinem ersten besiegten Endboss öffnet sich auch der Endlosmodus, eine Runde ohne Ziellinie.'],
          ],
        },
      },
    },
  },
  facts: {
    source: '529bdb093235',
    text: `Bilgisayar masaüstünde geçen, üstten görünen hayatta kalma oyunu. Küçük bir yapay zekâ botuyla üstüne gelen yazılım böceklerine karşı 10 dakika dayanırsın. Botu sen yürütürsün, araçları kendiliğinden ateş eder. Ezdiğin böceklerden düşen fix’leri toplayıp seviye atlarsın.
- Tur: 10 dakika. 3:00, 6:00 ve 9:00’da boss, süre dolunca final boss’u gelir; onu yenince kazanırsın. Hackathon haritasında tur 5 dakika, boss’lar 1:30, 3:00 ve 4:30’da gelir.
- Haritalar (EN maps, DE Karten): Main Branch, Legacy Codebase, Production Server, Hackathon; ilki açık, ötekiler görevle açılır. Her birinin giderek zorlaşan beş sürümü var.
- Yükseltme: Seviye atlayınca üç seçenekten birini alırsın. 14 araç, 8 pasif, 12 eşya. Başta 4 araç yuvan var, eğitimle artar. 5. seviyedeki araç evrimleşir; doğru iki araç REFACTOR ile birleşir (7 tarif).
- Böcekler: 10 tür; bölünen Copy-Paste, şişen Memory Leak, çift gelen Race Condition, ışınlanan Heisenbug gibi.
- Modeller: Base (dengeli), Mini (hızlı, kırılgan), Large (dayanıklı), Coder (Regex ile başlar).
- Kalıcı ilerleme: Kaybetsen de DATA kazanır, eğitime harcarsın. 19 görev yeni araç, model, harita ve benzeri şeyler açar.
- Günlük meydan okuma ve sonsuz mod var. Liderlik tablosu, çok oyunculu mod ve bulut kaydı yok; kayıt cihazında durur.
- Windows ve Android için geliştiriliyor, iPhone sürümü duyurulmadı. Hesap ve internet gerekmez. Klavye, gamepad, dokunmatik. Diller: Türkçe, İngilizce, Almanca, İspanyolca.`,
  },
};
