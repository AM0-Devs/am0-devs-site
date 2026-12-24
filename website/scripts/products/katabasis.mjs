// Katabasis 1.0 (main). Kurallar ve sayılar oyunun kodundan (js/data.js, js/game.js, js/ui.js, js/story.js).
// Duyurulmamış sürüm içeriği, depo bağlantısı ve seslerin dili yazılmaz.
export default {
  project: {
    slug: 'katabasis',
    name: 'Katabasis',
    type: 'games',
    dark: true,
    icon: 'products/katabasis/icon.webp',
    step: 'development',
    version: '1.0',
    eta: '2027-3',
    stores: ['Google Play'],
    ads: false,
    purchases: 'planned',
    tech: ['JavaScript', 'WebGL2', 'Web Audio', 'Electron'],
    tr: 'Yeraltına in, silahların kendiliğinden saldırırken sürülerden sıyrıl, on ikinci dakikada gelen Ölüm’ü devir.',
    en: 'Descend into the underworld, slip through the hordes while your weapons attack on their own, and bring down Death at minute twelve.',
    de: 'Steig in die Unterwelt hinab, weich den Horden aus, während deine Waffen von selbst angreifen, und besiege in der zwölften Minute den Tod.',
    case: {
      tr: {
        problem: 'Kalabalık aksiyon oyunlarında eller tuşlara yetişmeye çalışırken nerede duracağını düşünmeye vakit kalmıyor.',
        solution: 'Yunan mitolojisinin yeraltında geçen, silahların kendiliğinden saldırdığı bir hayatta kalma oyunu yaptık. Sen yürür, atılır, kart seçer ve doğru anda tanrını çağırırsın.',
        features: [
          'Kendi silahı, özelliği, atılması ve tanrı çağrısı olan dört kahraman',
          '16 temel silah, 16 hediye, 16 evrim ve altı ikili evrim',
          '3, 6, 9 ve 12. dakikalarda boss; toplam yedi boss ve 13 düşman türü',
          'Kendi renkleri, dekorları ve tuzağı olan dört bölge',
          'Koşu koşu açılan 11 hikâye sahnesi ve sekiz kalıcı güç',
          'Dört zorluk ve kazandıktan sonra sonsuz mod',
          'Klavye, oyun kolu ve dokunmatik kontrol; Türkçe arayüz ve altyazı',
        ],
      },
      en: {
        problem: 'In crowded action games, your hands are so busy keeping up with the buttons that there’s no time to think about where to stand.',
        solution: 'We made a survival game set in the Greek underworld where the weapons attack on their own. You walk, dash, pick cards, and call on your god at the right moment.',
        features: [
          'Four heroes, each with their own weapon, trait, dash, and divine call',
          '16 base weapons, 16 gifts, 16 evolutions, and six fusions',
          'A boss at minutes 3, 6, 9, and 12; seven bosses and 13 enemy types in all',
          'Four regions with their own colors, scenery, and trap',
          '11 story scenes that open run by run, and eight permanent powers',
          'Four difficulty levels, plus an endless mode after you win',
          'Keyboard, gamepad, and touch controls; interface and subtitles in Turkish',
        ],
      },
      de: {
        problem: 'In vollen Actionspielen sind die Hände so mit den Tasten beschäftigt, dass keine Zeit bleibt, über die eigene Position nachzudenken.',
        solution: 'Wir haben ein Überlebensspiel in der griechischen Unterwelt gebaut, in dem die Waffen von selbst angreifen. Du läufst, weichst mit einem Sprint aus, wählst Karten und rufst im richtigen Moment deine Gottheit.',
        features: [
          'Vier Helden mit eigener Waffe, Eigenschaft, eigenem Sprint und göttlichem Ruf',
          '16 Grundwaffen, 16 Gaben, 16 Evolutionen und sechs Verschmelzungen',
          'Ein Boss in Minute 3, 6, 9 und 12; insgesamt sieben Bosse und 13 Gegnerarten',
          'Vier Regionen mit eigenen Farben, eigener Kulisse und eigener Falle',
          '11 Story-Szenen, die sich Lauf für Lauf öffnen, und acht dauerhafte Kräfte',
          'Vier Schwierigkeitsgrade und nach dem Sieg ein Endlosmodus',
          'Tastatur, Gamepad und Touch; Oberfläche und Untertitel auf Türkisch',
        ],
      },
    },
  },
  layout: {
    hero: 'full',
    sections: [
      { id: 'kosu', visual: 'arena', layout: 'band' },
      { id: 'kahramanlar', visual: 'heroes', layout: 'wide' },
      { id: 'evrim', visual: 'forge', layout: 'flip' },
      { id: 'inis', visual: 'descent', layout: 'wide' },
      { id: 'ayrica', visual: 'extras', layout: 'trio' },
    ],
  },
  story: {
    tr: {
      intro: 'Ölüm, yeraltının kapısını kapattı; artık kimse ölemiyor. Geçmişini unutmuş bir kahramanla aşağı iniyorsun: silahların kendiliğinden saldırıyor, sen sürülerin arasından sıyrılıp on iki dakika dayanıyorsun.',
      whoTitle: 'Kimin için',
      who: [
        ['Az tuşla aksiyon sevenler', 'Yürür, atılır ve tanrını çağırırsın. Vurmak silahların işi.'],
        ['Her koşuda başka düzen kuranlar', 'Altı silah ve altı hediye yuvası var; onları neyle doldurduğun evrimleri belirler.'],
        ['Mitoloji ve hikâye sevenler', 'Tanrılar ve bosslar konuşur, yeni sahneler koşudan koşuya açılır.'],
      ],
      sections: {
        kosu: {
          kicker: 'Koşu',
          title: 'Silahlar saldırır. Sen nerede duracağını seçersin.',
          text: 'Düşen düşmanların bıraktığı taşları topladıkça seviye atlarsın; oyun durur ve üç karttan birini seçersin. Her kart bir silah ya da seni güçlendiren bir hediyedir, nadir olanlar birkaç seviye birden verir. 70. saniyeden sonra ara ara altın haleli bir seçkin düşman gelir; canı normalin 14 katıdır ve ölünce sandık bırakır. Atılma seni o an dokunulmaz yapar ve 1,5 saniyede yeniden dolar.',
          facts: [['%73', 'Sıradan kart, +1 seviye'], ['%21', 'Nadir kart, +2 seviye'], ['%6', 'Destansı kart, +3 seviye']],
          hint: '“Aşağı in”e bas ve iki dakikalık küçük sahneyi oyna.',
        },
        kahramanlar: {
          kicker: 'Kahramanlar',
          title: 'Dört kahraman, dört ayrı dövüş.',
          text: 'Aster öldürdükçe güçlenir, Ione uzaktakilere %25 fazla vurur, Damon durunca siper alır, Nyssa’nın silahlarından bir fazla alev, yıldırım ya da bıçak çıkar. Kahramanın kendi silahı onun elinde %20 fazla hasar verir. Öldürdükçe ve bossa vurdukça çağrı çubuğu dolar. Dolunca çağrıyı sen başlatırsın: zaman donar, kahramanın tanrısı iner ve çağrı bitene kadar hasar almazsın. Dört zorluğun en ağırı olan Tartaros ilk zaferle açılır.',
          facts: [['2,2 sn', 'Aster’in çağrısı, Kan Tufanı'], ['2,4 sn', 'Ione’nin çağrısı, Gümüş Sağanak'], ['4 sn', 'Damon’un çağrısı, Aigis Kubbesi'], ['2,8 sn', 'Nyssa’nın çağrısı, Üç Ay Tutulması']],
          hint: 'Bir kahraman seç, sonra parlayan çubuğa basıp çağrısını gör.',
        },
        evrim: {
          kicker: 'Silah evrimi',
          title: '8. seviye, doğru hediye, bir sandık.',
          text: '16 temel silahın her birinin eşi olan bir hediye var. Silahı 8. seviyeye çıkar, eşini yanında taşı, sonra bir sandık aç: silah evrimleşir. İki evrim birbirine uyuyorsa bir sandık daha ikisini tek yuvada birleştirir, sana da boş bir yuva kalır. Altı ikili evrimin dördü belli bir kahramana özeldir. Bulduğun tarifler 22 kayıtlık Evrim kodeksi’nde durur.',
          hint: 'Bir silah seç, sandığı aç.',
        },
        inis: {
          kicker: 'On iki dakikalık iniş',
          title: 'Üç dakikada bir boss. On ikincide Ölüm.',
          text: 'İlk üç durağın her birinde iki bosstan biri rastgele çıkar, sonuncusu hep Thanatos, yani Ölüm’dür. Boss devrilince yeni bir bölgeye geçersin ve yeni düşmanlar katılır. Her bölgenin tuzağı 4,2 saniyede bir tetiklenir, düşmanlara da vurur. Bossun canı yarıya inince saldırı düzeni değişir. Thanatos’u yenince koşuyu kazanırsın. İstersen aynı koşuyla sonsuza dek savaşırsın: bosslar baştan gelir, her turda canları üç katına çıkar.',
          hint: 'Saati kaydır ya da bir durağa dokun.',
        },
        ayrica: {
          kicker: 'Ayrıca',
          title: 'Koşu bitince de bir şeyler kalır.',
          items: [
            ['Açılan hikâye', 'İlk sekiz koşunun başında ve ilk üç zaferin sonunda yeni bir sahne açılır. Konuşmalar seslendirilir, altyazı Türkçedir.'],
            ['Gece Aynası', 'Obol, koşularda topladığın paradır. Onunla toplam 29 basamaklı sekiz kalıcı güç alırsın. 1.0’da Ayarlar’daki “Sınırsız obol” açık gelir; kapatırsan güçleri ve Aster dışındaki kahramanları kazanarak açarsın.'],
            ['Üç ayrı ekranda', 'Aynı oyun tarayıcıda, Linux masaüstünde ve Android 8 ve üstü telefonlarda çalışır; telefonu dikey de yatay da tutabilirsin. Hesap istemez, ilerlemen cihazda durur. Herkese açık bir oynama ya da indirme bağlantısı henüz yok.'],
          ],
        },
      },
    },
    en: {
      intro: 'Death has shut the gate of the underworld, and no one can die anymore. You descend with a hero who has forgotten the past: your weapons attack on their own while you slip through the hordes and hold out for twelve minutes.',
      whoTitle: 'Who it’s for',
      who: [
        ['People who like action with few buttons', 'You walk, dash, and call your god. Hitting things is the weapons’ job.'],
        ['People who build something new every run', 'There are six weapon slots and six gift slots; what you put in them decides your evolutions.'],
        ['Fans of myth and story', 'Gods and bosses speak, and new scenes open from run to run.'],
      ],
      sections: {
        kosu: {
          kicker: 'The run',
          title: 'The weapons attack. You choose where to stand.',
          text: 'Pick up the gems that fallen enemies leave behind and you level up: the game pauses and you choose one of three cards. Each card is a weapon or a gift that makes you stronger, and the rarer ones give several levels at once. After the first 70 seconds, an elite enemy with a golden halo turns up now and then. It has 14 times the usual health and drops a chest when it dies. A dash makes you untouchable while it lasts and recharges in 1.5 seconds.',
          facts: [['73%', 'Common card, +1 level'], ['21%', 'Rare card, +2 levels'], ['6%', 'Epic card, +3 levels']],
          hint: 'Press “Aşağı in” (Descend) and play the small two-minute scene.',
        },
        kahramanlar: {
          kicker: 'Heroes',
          title: 'Four heroes, four ways to fight.',
          text: 'Aster grows stronger with every kill, Ione hits distant enemies 25% harder, Damon takes cover when he stands still, and Nyssa’s weapons send out one extra flame, bolt, or blade. A hero’s own weapon deals 20% more damage in their hands. Kills and boss hits fill the call bar. Once it’s full, you choose the moment: time freezes, the hero’s god descends, and you take no damage until the call ends. Tartaros, the hardest of the four difficulty levels, opens with your first victory.',
          facts: [['2.2 s', 'Aster’s call, Kan Tufanı (Blood Deluge)'], ['2.4 s', 'Ione’s call, Gümüş Sağanak (Silver Downpour)'], ['4 s', 'Damon’s call, Aigis Kubbesi (Dome of the Aegis)'], ['2.8 s', 'Nyssa’s call, Üç Ay Tutulması (Eclipse of Three Moons)']],
          hint: 'Pick a hero, then press the glowing bar to see their call.',
        },
        evrim: {
          kicker: 'Weapon evolution',
          title: 'Level 8, the right gift, one chest.',
          text: 'Each of the 16 base weapons has a matching gift. Raise the weapon to level 8, carry its gift, then open a chest: the weapon evolves. If two evolutions fit together, another chest fuses them into one slot and leaves the other slot free. Four of the six fusions (“İkili evrimler”) are each reserved for one hero. The recipes you find are kept in the Evolution Codex, which has 22 entries.',
          hint: 'Pick a weapon, then press “Sandık aç” (Open the chest).',
        },
        inis: {
          kicker: 'A twelve-minute descent',
          title: 'A boss every three minutes. At twelve, Death.',
          text: 'At each of the first three stops, one of two bosses appears at random; the last is always Thanatos, Death himself. When a boss falls, you move on to a new region and new enemies join. Each region’s trap goes off every 4.2 seconds and hits enemies too. When a boss drops to half health, its attack pattern changes. Beat Thanatos and you win the run. If you like, you can fight on forever with the same build: the bosses start over, and their health triples each round.',
          hint: 'Drag the clock or tap a stop.',
        },
        ayrica: {
          kicker: 'Also',
          title: 'Something stays with you after a run.',
          items: [
            ['A story that opens up', 'A new scene opens before each of your first eight runs and after each of your first three victories. The dialogue is voiced, with Turkish subtitles.'],
            ['Gece Aynası, the Night Mirror', 'Obols are the coins you collect on runs. They buy eight permanent powers, 29 steps in all. In 1.0, the “Sınırsız obol” (unlimited obols) setting is on by default; turn it off and you earn the powers and every hero except Aster.'],
            ['On three kinds of screen', 'The same game runs in the browser, on a Linux desktop, and on phones with Android 8 or later, upright or sideways. No account needed, and your progress stays on the device. There’s no public link to play or download it yet.'],
          ],
        },
      },
    },
    de: {
      intro: 'Der Tod hat das Tor der Unterwelt geschlossen, niemand kann mehr sterben. Mit einem Helden, der seine Vergangenheit vergessen hat, steigst du hinab: Deine Waffen greifen von selbst an, du weichst den Horden aus und hältst zwölf Minuten durch.',
      whoTitle: 'Für wen',
      who: [
        ['Alle, die Action mit wenigen Tasten mögen', 'Du läufst, sprintest und rufst deine Gottheit. Zuschlagen ist Sache der Waffen.'],
        ['Alle, die jeden Lauf anders aufbauen', 'Es gibt sechs Plätze für Waffen und sechs für Gaben; was du hineinlegst, bestimmt deine Evolutionen.'],
        ['Alle, die Mythen und Geschichten lieben', 'Götter und Bosse sprechen, und von Lauf zu Lauf öffnen sich neue Szenen.'],
      ],
      sections: {
        kosu: {
          kicker: 'Der Lauf',
          title: 'Die Waffen greifen an. Du wählst, wo du stehst.',
          text: 'Sammelst du die Steine gefallener Gegner, steigst du auf: Das Spiel hält an, und du wählst eine von drei Karten. Jede Karte ist eine Waffe oder eine Gabe, die dich stärker macht; seltenere bringen gleich mehrere Stufen. Nach den ersten 70 Sekunden taucht ab und zu ein Elitegegner mit goldenem Schein auf. Er hat 14-mal so viel Leben wie sonst und lässt eine Truhe fallen. Ein Sprint macht dich für den Moment unverwundbar und lädt in 1,5 Sekunden nach.',
          facts: [['73 %', 'gewöhnliche Karte, +1 Stufe'], ['21 %', 'seltene Karte, +2 Stufen'], ['6 %', 'epische Karte, +3 Stufen']],
          hint: 'Drück auf „Aşağı in“ (Hinabsteigen) und spiel die kleine Zwei-Minuten-Szene.',
        },
        kahramanlar: {
          kicker: 'Helden',
          title: 'Vier Helden, vier Arten zu kämpfen.',
          text: 'Aster wird mit jedem besiegten Gegner stärker, Ione trifft entfernte Gegner 25 % härter, Damon geht in Deckung, wenn er stehen bleibt, und Nyssas Waffen schicken eine Flamme, einen Blitz oder eine Klinge mehr los. Die eigene Waffe macht in den Händen ihres Helden 20 % mehr Schaden. Besiegte Gegner und Treffer gegen Bosse füllen den Ruf-Balken. Ist er voll, wählst du den Moment: Die Zeit bleibt stehen, die Gottheit steigt herab, und bis der Ruf endet, nimmst du keinen Schaden. Tartaros, der schwerste der vier Schwierigkeitsgrade, öffnet sich mit deinem ersten Sieg.',
          facts: [['2,2 s', 'Asters Ruf, Kan Tufanı (Blutsturm)'], ['2,4 s', 'Iones Ruf, Gümüş Sağanak (Silberregen)'], ['4 s', 'Damons Ruf, Aigis Kubbesi (Kuppel der Aigis)'], ['2,8 s', 'Nyssas Ruf, Üç Ay Tutulması (Finsternis der drei Monde)']],
          hint: 'Wähle einen Helden und drück auf den leuchtenden Balken, um seinen Ruf zu sehen.',
        },
        evrim: {
          kicker: 'Waffen-Evolution',
          title: 'Stufe 8, die richtige Gabe, eine Truhe.',
          text: 'Zu jeder der 16 Grundwaffen passt eine Gabe. Bring die Waffe auf Stufe 8, trag ihre Gabe bei dir und öffne eine Truhe: Die Waffe entwickelt sich weiter. Passen zwei Evolutionen zusammen, verschmilzt eine weitere Truhe sie auf einem Platz, und der andere wird frei. Vier der sechs Verschmelzungen („İkili evrimler“) sind jeweils einem bestimmten Helden vorbehalten. Gefundene Rezepte stehen im Evolutionskodex mit seinen 22 Einträgen.',
          hint: 'Wähle eine Waffe und drück auf „Sandık aç“ (Truhe öffnen).',
        },
        inis: {
          kicker: 'Zwölf Minuten hinab',
          title: 'Alle drei Minuten ein Boss. Nach zwölf der Tod.',
          text: 'An den ersten drei Stationen erscheint zufällig einer von zwei Bossen, am Ende steht immer Thanatos, der Tod selbst. Fällt ein Boss, kommst du in eine neue Region und triffst auf neue Gegner. Die Falle jeder Region löst alle 4,2 Sekunden aus und trifft auch Gegner. Hat ein Boss nur noch die Hälfte seines Lebens, ändert sich seine Angriffsfolge. Besiegst du Thanatos, hast du den Lauf gewonnen. Wenn du willst, kämpfst du mit derselben Ausrüstung endlos weiter: Die Bosse beginnen von vorn, und ihr Leben verdreifacht sich mit jeder Runde.',
          hint: 'Verschieb die Uhr oder tippe auf eine Station.',
        },
        ayrica: {
          kicker: 'Außerdem',
          title: 'Auch nach dem Lauf bleibt dir etwas.',
          items: [
            ['Eine Geschichte, die sich öffnet', 'Vor jedem deiner ersten acht Läufe und nach jedem deiner ersten drei Siege öffnet sich eine neue Szene. Die Dialoge sind vertont, die Untertitel türkisch.'],
            ['Gece Aynası, der Nachtspiegel', 'Obolen sind die Münzen, die du in deinen Läufen sammelst. Damit kaufst du acht dauerhafte Kräfte mit insgesamt 29 Stufen. In 1.0 ist die Einstellung „Sınırsız obol“ (unbegrenzte Obolen) von Anfang an aktiv; schaltest du sie aus, verdienst du dir die Kräfte und alle Helden außer Aster.'],
            ['Auf drei Arten von Bildschirmen', 'Dasselbe Spiel läuft im Browser, auf dem Linux-Desktop und auf Smartphones ab Android 8, hochkant oder quer. Du brauchst kein Konto, dein Fortschritt bleibt auf dem Gerät. Einen öffentlichen Link zum Spielen oder Herunterladen gibt es noch nicht.'],
          ],
        },
      },
    },
  },
  facts: {
    source: '2e4d2501b7a3',
    text: `Yunan mitolojisinin yeraltında geçen bir hayatta kalma oyunu. Silahların kendiliğinden saldırır; sen yürür, atılır, kart seçer ve tanrını çağırırsın.
- Koşu: 3, 6, 9 ve 12. dakikalarda boss gelir, sonuncusu hep Ölüm’dür (Thanatos). Onu yenince kazanırsın, istersen sonsuz modda sürdürürsün. Yedi boss, 13 düşman türü ve dört bölge var.
- Kahramanlar: Aster, Ione, Damon ve Nyssa. Her birinin kendi silahı, özelliği, atılması ve tanrı çağrısı var.
- Seviye: Taş toplayıp seviye atlayınca üç karttan birini seçersin. En çok 6 silah ve 6 hediye taşırsın.
- Evrim: Silahı 8. seviyeye çıkarır, eşi olan hediyeyi taşır ve sandık açarsan silah evrimleşir. 16 evrim ve altı ikili evrim var.
- Hikâye ve güçler: 11 sahne koşudan koşuya açılır. Koşularda toplanan obolle sekiz kalıcı güç alınır; 1.0’da sınırsız obol açık gelir, Ayarlar’dan kapanır.
- Cihaz: Tarayıcıda, Linux masaüstünde ve Android 8 ya da üstü telefonlarda çalışır; klavye, oyun kolu ve dokunmatik desteklenir. iOS, Windows ve macOS sürümü yok. Herkese açık oynama ya da indirme bağlantısı henüz yok.
- Arayüz ve altyazı yalnız Türkçe. Hesap istemez, ilerlemen cihazda durur.`,
  },
};
