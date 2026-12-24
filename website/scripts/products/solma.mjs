// Solma: ana ekranda yaşayan piksel çiçek (Android widget'ı ve onu ayarlayan uygulama). Bütün kural ve sayılar uygulamanın
// kaynak kodundan (sürüm 0.3.0): Game.kt, Garden.kt, WaterActivity.kt, SolmaWidget.kt, Group.kt, City.kt, Share.kt, rules.xml.
export default {
  project: {
    slug: 'solma',
    name: 'Solma',
    type: 'apps',
    icon: 'products/solma/icon.png',
    step: 'development',
    version: '0.3.0',
    eta: '2027-2',
    stores: ['Google Play'],
    ads: false,
    purchases: false,
    policies: [['privacy', { tr: 'solma/gizlilik.html', en: 'solma/privacy-policy.html' }]],
    tech: ['Kotlin', 'Android', 'App Widgets', 'Firebase'],
    tr: 'Ana ekranında yaşayan piksel bir çiçek. Güneşliyse sula, yağmurluysa bırak, 21.00’de sonucu gör.',
    en: 'A pixel flower that lives on your home screen. Water it when it’s sunny, leave it when it rains, and see the result at 21:00.',
    de: 'Eine Pixelblume auf deinem Startbildschirm. Gieße sie bei Sonne, lass es bei Regen und sieh um 21 Uhr das Ergebnis.',
    case: {
      tr: {
        problem: 'Ana ekran widget’ları çoğunlukla bilgi gösterir; her gün bakmak için küçük bir neden vermez.',
        solution: 'Gerçek hava tahminine bağlı bir çiçek yaptık. Günde tek karar verirsin: sulamak ya da bırakmak. Akşam 21.00’de çiçek büyür, kurur ya da boğulur.',
        features: [
          'Çiçeğin şehrinin gerçek hava tahmini, günde en fazla bir sulama',
          'Her akşam şehrin saatiyle 21.00’de sonuç, seri ve rekor',
          'Sulama kabını sürükleyerek, uygulamayı açmadan ana ekrandan sulama',
          'Altı karakterlik kodla en fazla 10 kişilik ortak çiçek',
          '6 çiçek, 6 saksı, 4 sulama kabı, 8 arka plan ve 7 çerçeve',
          'Çiçeğin resmini adı ve yaşıyla paylaşma',
          'Tek başına oynarken hesap yok, konum izni yok',
        ],
      },
      en: {
        problem: 'Most home screen widgets show information. Few give you a small reason to look every day.',
        solution: 'We made a flower that follows the real weather forecast. You make one decision a day: water it or leave it. At 21:00 it grows, dries out, or drowns.',
        features: [
          'The real forecast for the flower’s city, and at most one watering a day',
          'A result every evening at 21:00 in the city’s own time, with a streak and a record',
          'Watering from the home screen by dragging the can, without opening the app',
          'A shared flower for up to 10 people with a six-character code',
          '6 flowers, 6 pots, 4 watering cans, 8 backgrounds, and 7 frames',
          'Sharing a picture of the flower with its name and age',
          'No account when you play alone, and no location permission',
        ],
      },
      de: {
        problem: 'Die meisten Widgets auf dem Startbildschirm zeigen Informationen. Kaum eines gibt dir einen kleinen Grund, jeden Tag hinzusehen.',
        solution: 'Wir haben eine Blume gebaut, die der echten Wettervorhersage folgt. Du triffst eine Entscheidung am Tag: gießen oder nicht. Um 21 Uhr wächst sie, vertrocknet oder ertrinkt.',
        features: [
          'Die echte Vorhersage für die Stadt der Blume, gegossen wird höchstens einmal am Tag',
          'Jeden Abend um 21 Uhr Ortszeit der Stadt ein Ergebnis, dazu Serie und Rekord',
          'Gießen vom Startbildschirm durch Ziehen der Kanne, ohne die App zu öffnen',
          'Eine gemeinsame Blume für bis zu 10 Personen über einen sechsstelligen Code',
          '6 Blumen, 6 Töpfe, 4 Gießkannen, 8 Hintergründe und 7 Rahmen',
          'Ein Bild der Blume mit Name und Alter teilen',
          'Kein Konto, wenn du allein spielst, und keine Standortfreigabe',
        ],
      },
    },
  },

  layout: {
    hero: 'full',
    sections: [
      { id: 'weather', visual: 'weatherGame', layout: 'band' },
      { id: 'widget', visual: 'dragWater', layout: 'split' },
      { id: 'friends', visual: 'sharedFlower', layout: 'flip' },
      { id: 'look', visual: 'lookPicker', layout: 'wide' },
      { id: 'more', visual: 'extras', layout: 'trio' },
    ],
  },

  story: {
    tr: {
      intro: 'Çiçeğin ana ekranında durur ve gerçek havayla yaşar. Günde tek karar verirsin: sulamak ya da bırakmak. Akşam büyüdü mü, kurudu mu, boğuldu mu görürsün.',
      whoTitle: 'Kimin için',
      who: [
        ['Ana ekranını süslemeyi sevenler', 'Çiçeği, saksıyı, arka planı ve çerçeveyi sen seçersin; widget havayla birlikte değişir.'],
        ['Günde birkaç saniyesi olanlar', 'Günde en fazla bir sulama, akşam tek sonuç.'],
        ['Hesap açmak istemeyenler', 'Tek başına oynarken kayıt yok, çiçeğin telefonunda durur. Uygulama Android 8 ve üstünde çalışır, şimdilik yalnız Türkçe.'],
      ],
      sections: {
        weather: {
          kicker: 'Her gün tek karar',
          title: 'Güneşliyse sula. Yağmurluysa bırak.',
          text: 'Hava, çiçeğinin şehrinin gerçek tahmininden gelir; bir kez belirlenir, gün boyu değişmez. Güneşli, bulutlu, karlı ya da çok sıcak günde sulamazsan çiçek kurur. Yağmurlu ya da fırtınalı günde sularsan boğulur. Şehrin saatiyle 21.00’de sonucu görürsün. Büyürse serisi, yani yaşadığı gün sayısı, bir artar. Ölürse yenisini ekersin, rekorun kalır. Seri başlamadan yaptığın ilk hata affedilir.',
          facts: [['2 mm', 'yağmurlu günün sınırı'], ['32°', 'çok sıcak günün sınırı'], ['21.00', 'her akşam sonuç']],
          hint: 'Havayı seç, sula ya da bırak, 21.00’e geç.',
        },
        widget: {
          kicker: 'Ana ekranda',
          title: 'Kabı tut, çiçeğin üstüne götür.',
          text: 'Sulamak için uygulamayı açman gerekmez. Widget’taki sulama kabına dokun, çiçeğin üstüne sürükle ve 1,2 saniye tut: kap eğilir, su dökülür, telefon titreşir. Çiçek rüzgârda sallanır, çok sıcakta boynunu büker, karda üstü beyazlar. Widget saatte bir ve 21.00’den sonra yenilenir; Android bunu biraz geciktirebilir. Ana ekranda widget yoksa arka planda hiçbir şey çalışmaz. Uygulama bildirim göndermez.',
          facts: [['2 × 2', 'başlangıç boyutu'], ['1,2 sn', 'çiçeğin üstünde tutma'], ['1 sa', 'yenilenme aralığı']],
          hint: 'Kabı çiçeğin üstüne sürükle.',
        },
        friends: {
          kicker: 'Arkadaşlarla',
          title: 'Biri suladı mı? Uygulama söylemez.',
          text: 'Altı karakterlik davet kodunu paylaş, en fazla 10 kişi aynı çiçeğe baksın. Normal günde bir kişinin sulaması yeter, ikincisi boğar. Çok sıcakta tam iki kişi gerekir, yağmurda hiç kimse. Akşam yalnız sonucu görürsün, kimin suladığı yazmaz. Saksını, kabını ve widget’ını kendin seçersin, gerisi ortaktır. Katılırken kendi çiçeğin varsa sökülür, önce onayın istenir. Ortak çiçek internet ister ve Google’ın Firebase sunucularında durur; e‑posta ya da şifre gerekmez.',
          facts: [['10', 'kişiye kadar tek çiçek'], ['6', 'karakterlik davet kodu']],
          hint: 'Kişilere dokun, sonucun değişmesini izle.',
        },
        look: {
          kicker: 'Görünüm',
          title: 'Kedi saksıda ayçiçeği, yanında fil.',
          text: 'Altı çiçek, altı saksı ve dört sulama kabı var. Widget’ın arkası saydam, gökyüzü, düz renk ya da beş desenden biri olur. Yedi çerçeve, yumuşak ya da köşeli kenarlar da var. İstersen çiçeğin adı ve kaçıncı günde olduğu yazar. Görünüş kuralları değiştirmez. Çiçeğin türü, adı ve şehri yaşadıkça aynı kalır, gerisini istediğin zaman değiştirirsin.',
          hint: 'Bir sekme aç, parçaları değiştir.',
        },
        more: {
          kicker: 'Ayrıca',
          title: 'Şehrini seç, çiçeğinin resmini paylaş, istersen sök.',
          items: [
            ['Dünyadan şehirler', '65.147 kayıtlık liste uygulamanın içindedir, internetsiz aranır. Büyük harf ve aksan fark etmez, konum izni istenmez. Kalan süre, seçtiğin şehrin saatiyle 21.00’e kadar sayılır. Hava: MET Norway verisine dayanır (CC BY 4.0). Şehirler: GeoNames (CC BY 4.0).'],
            ['Çiçeğinin resmi', 'Paylaş düğmesi 1080 × 1330 piksellik bir resim hazırlar: çiçeğin, seçtiğin arka plan ve çerçeve, adı ve kaç gündür yaşadığı.'],
            ['Kürek', 'Kürek düğmesi, sen onaylayınca çiçeği söker. Seri biter, rekorun kalır, geri alamazsın. Sonra yenisini ekersin.'],
          ],
        },
      },
    },

    en: {
      intro: 'Your flower sits on the home screen and lives by the real weather. You make one decision a day: water it or leave it. In the evening you see whether it grew, dried out, or drowned.',
      whoTitle: 'Who it’s for',
      who: [
        ['People who like a dressed-up home screen', 'You choose the flower, pot, background, and frame, and the widget changes with the weather.'],
        ['People with a few seconds a day', 'At most one watering a day, and one result in the evening.'],
        ['People who don’t want an account', 'No sign-up when you play alone, and your flower stays on your phone. The app runs on Android 8 or later, and its interface is Turkish only for now.'],
      ],
      sections: {
        weather: {
          kicker: 'One decision a day',
          title: 'Water it in the sun. Leave it in the rain.',
          text: 'The weather comes from the real forecast for your flower’s city. It’s set once and stays the same all day. On a sunny, cloudy, snowy, or very hot day, the flower dries out unless you water it. On a rainy or stormy day, it drowns if you do. You see the result at 21:00 in the city’s own time. If the flower grew, its streak, the number of days it has lived, goes up by one. If it died, you plant a new one and keep your record. The first mistake before a streak begins is forgiven.',
          facts: [['2 mm', 'of rain makes a rainy day'], ['32°C', 'makes a very hot day'], ['21:00', 'result every evening']],
          hint: 'Pick the weather, press “Sula” (water) or don’t, then jump to 21:00.',
        },
        widget: {
          kicker: 'On the home screen',
          title: 'Grab the can and hold it over the flower.',
          text: 'You don’t need to open the app to water. Touch the watering can on the widget, drag it over the flower, and hold it there for 1.2 seconds: the can tips, water pours, and the phone vibrates. The flower sways in the breeze, hangs its head when it’s very hot, and turns white on top in the snow. The widget refreshes every hour and after 21:00; Android may delay that a little. With no widget on the home screen, nothing runs in the background. The app doesn’t send notifications.',
          facts: [['2 × 2', 'starting size'], ['1.2 s', 'held over the flower'], ['1 h', 'between refreshes']],
          hint: 'Drag the can over the flower.',
        },
        friends: {
          kicker: 'With friends',
          title: 'Did someone water it? The app won’t say.',
          text: 'Share the six-character invite code, and up to 10 people look after the same flower. On a normal day, one person’s watering is enough, and a second one drowns it. A very hot day needs exactly two people, a rainy day nobody. In the evening you only see the result, not who watered. You pick your own pot, can, and widget; everything else is shared. If you already have a flower when you join, it’s dug up, but the app asks you first. A shared flower needs the internet and is stored on Google’s Firebase servers; no email or password is needed.',
          facts: [['10', 'people at most per flower'], ['6', 'characters in the invite code']],
          hint: 'Tap the people and watch the result change.',
        },
        look: {
          kicker: 'The look',
          title: 'A sunflower in a cat pot, with an elephant beside it.',
          text: 'There are six flowers, six pots, and four watering cans. The widget’s background can be transparent, sky, a plain color, or one of five patterns. There are also seven frames, and soft or square corners. If you like, the widget shows the flower’s name and which day it’s on. Looks don’t change the rules. A flower’s species, name, and city stay the same for as long as it lives; you can change the rest whenever you like.',
          hint: 'Open a tab and swap the parts. The app speaks Turkish: flower, pot, can, background, frame, content.',
        },
        more: {
          kicker: 'Also',
          title: 'Pick your city, share a picture, or dig up the flower.',
          items: [
            ['Cities everywhere', 'The list of 65,147 entries is inside the app, so you can search it offline. Capitals and accents don’t matter, and no location permission is needed. The countdown runs to 21:00 in the city you pick. Weather: based on data from MET Norway (CC BY 4.0). Cities: GeoNames (CC BY 4.0).'],
            ['A picture of your flower', 'The share button makes a 1080 × 1330 pixel picture with your flower, the background and frame you chose, its name, and how many days it has lived.'],
            ['The shovel', 'The shovel button (“Kürek”) digs up the flower after you confirm. The streak ends, your record stays, and it can’t be undone. Then you plant a new one.'],
          ],
        },
      },
    },

    de: {
      intro: 'Deine Blume steht auf dem Startbildschirm und lebt mit dem echten Wetter. Du triffst eine Entscheidung am Tag: gießen oder nicht. Am Abend siehst du, ob sie gewachsen, vertrocknet oder ertrunken ist.',
      whoTitle: 'Für wen',
      who: [
        ['Alle, die ihren Startbildschirm gern gestalten', 'Du wählst Blume, Topf, Hintergrund und Rahmen, und das Widget ändert sich mit dem Wetter.'],
        ['Alle, die ein paar Sekunden am Tag haben', 'Du gießt höchstens einmal am Tag und siehst abends ein Ergebnis.'],
        ['Alle, die kein Konto wollen', 'Keine Anmeldung, wenn du allein spielst, und deine Blume bleibt auf deinem Smartphone. Die App läuft ab Android 8, die Oberfläche gibt es vorerst nur auf Türkisch.'],
      ],
      sections: {
        weather: {
          kicker: 'Eine Entscheidung am Tag',
          title: 'Bei Sonne gießen. Bei Regen nicht.',
          text: 'Das Wetter kommt aus der echten Vorhersage für die Stadt deiner Blume. Es wird einmal festgelegt und bleibt den ganzen Tag gleich. An einem sonnigen, bewölkten, verschneiten oder sehr heißen Tag vertrocknet sie, wenn du nicht gießt. Bei Regen oder Gewitter ertrinkt sie, wenn du gießt. Um 21 Uhr Ortszeit der Stadt siehst du das Ergebnis. Ist sie gewachsen, wird ihre Serie, also die Zahl ihrer Lebenstage, um eins höher. Ist sie eingegangen, pflanzt du eine neue und behältst deinen Rekord. Der erste Fehler vor Beginn einer Serie wird verziehen.',
          facts: [['2 mm', 'ab hier Regentag'], ['32 °C', 'ab hier sehr heiß'], ['21 Uhr', 'jeden Abend Ergebnis']],
          hint: 'Wähle das Wetter, drücke „Sula“ (gießen) oder nicht, dann spring zu 21 Uhr.',
        },
        widget: {
          kicker: 'Auf dem Startbildschirm',
          title: 'Nimm die Kanne und halte sie über die Blume.',
          text: 'Zum Gießen musst du die App nicht öffnen. Berühre die Gießkanne im Widget, zieh sie über die Blume und halte sie dort 1,2 Sekunden: Die Kanne kippt, Wasser fließt, das Smartphone vibriert. Die Blume wiegt sich im Wind, lässt bei großer Hitze den Kopf hängen und wird im Schnee oben weiß. Das Widget aktualisiert sich stündlich und nach 21 Uhr; Android kann das etwas verzögern. Ohne Widget auf dem Startbildschirm läuft nichts im Hintergrund. Die App sendet keine Benachrichtigungen.',
          facts: [['2 × 2', 'Startgröße'], ['1,2 s', 'über der Blume halten'], ['1 h', 'bis zur Aktualisierung']],
          hint: 'Zieh die Kanne über die Blume.',
        },
        friends: {
          kicker: 'Mit Freunden',
          title: 'Hat jemand gegossen? Die App sagt es nicht.',
          text: 'Teile den sechsstelligen Einladungscode, und bis zu 10 Personen kümmern sich um dieselbe Blume. An einem normalen Tag reicht es, wenn eine Person gießt; gießt eine zweite, ertrinkt die Blume. An einem sehr heißen Tag braucht es genau zwei Personen, bei Regen niemanden. Am Abend siehst du nur das Ergebnis, nicht, wer gegossen hat. Topf, Kanne und Widget wählst du selbst, alles andere ist gemeinsam. Hast du beim Beitreten schon eine Blume, wird sie ausgegraben; die App fragt dich vorher. Eine gemeinsame Blume braucht Internet und liegt auf Googles Firebase-Servern; E-Mail oder Passwort sind nicht nötig.',
          facts: [['10', 'Personen höchstens pro Blume'], ['6', 'Zeichen im Einladungscode']],
          hint: 'Tippe auf die Personen und sieh, wie sich das Ergebnis ändert.',
        },
        look: {
          kicker: 'Aussehen',
          title: 'Sonnenblume im Katzentopf, daneben ein Elefant.',
          text: 'Es gibt sechs Blumen, sechs Töpfe und vier Gießkannen. Der Hintergrund des Widgets ist durchsichtig, ein Himmel, einfarbig oder eines von fünf Mustern. Dazu kommen sieben Rahmen und weiche oder eckige Ecken. Auf Wunsch zeigt das Widget den Namen der Blume und am wievielten Tag sie ist. Das Aussehen ändert die Regeln nicht. Art, Name und Stadt bleiben gleich, solange die Blume lebt; alles andere änderst du jederzeit.',
          hint: 'Öffne einen Tab und tausche die Teile. Die App spricht Türkisch: Blume, Topf, Kanne, Hintergrund, Rahmen, Inhalt.',
        },
        more: {
          kicker: 'Außerdem',
          title: 'Stadt wählen, Bild teilen oder Blume ausgraben.',
          items: [
            ['Städte weltweit', 'Die Liste mit 65.147 Einträgen steckt in der App und lässt sich offline durchsuchen. Großbuchstaben und Akzente spielen keine Rolle, eine Standortfreigabe braucht es nicht. Der Countdown läuft bis 21 Uhr in der gewählten Stadt. Wetter: basiert auf Daten von MET Norway (CC BY 4.0). Städte: GeoNames (CC BY 4.0).'],
            ['Ein Bild deiner Blume', 'Die Teilen-Taste erstellt ein Bild mit 1080 × 1330 Pixeln: deine Blume, Hintergrund und Rahmen nach deiner Wahl, ihr Name und wie viele Tage sie lebt.'],
            ['Die Schaufel', 'Die Schaufel-Taste („Kürek“) gräbt die Blume aus, nachdem du bestätigt hast. Die Serie endet, dein Rekord bleibt, und es lässt sich nicht zurücknehmen. Danach pflanzt du eine neue.'],
          ],
        },
      },
    },
  },

  facts: {
    source: '9d52d5832c06',
    text: `Ana ekranında yaşayan piksel bir çiçek. Gerçek hava durumuna bakıp her gün sulamaya ya da bırakmaya karar verirsin; akşam çiçek büyür ya da ölür. Android widget’ı ve uygulaması var.
- Kural: Hava güneşli, bulutlu, karlı ya da çok sıcaksa sula, yoksa çiçek kurur. Yağmur ya da fırtına varsa sulama, yoksa boğulur. Günde en fazla bir kez sularsın, geri alamazsın.
- Hava, çiçeğin şehrinin gerçek tahmininden gelir; alınamazsa gün normal sayılır. Konum izni istenmez.
- Sonuç şehrin saatiyle 21.00’de belli olur: büyürse seri uzar, ölürse seri biter, rekor kalır. Seri başlamadan yapılan ilk hata affedilir.
- Sulama: Widget’taki kabı çiçeğin üstüne sürükleyip 1,2 saniye tutarsın ya da uygulamada Sula’ya basarsın.
- Arkadaşlarla: 6 karakterlik kodla en fazla 10 kişi aynı çiçeğe bakar. Normal günde bir kişi yeter, ikincisi boğar; çok sıcakta tam iki kişi gerekir. Kimin suladığını uygulama söylemez. Ortak çiçek internet ister, Firebase’de durur.
- Görünüm: 6 çiçek, 6 saksı, 4 kap, 8 arka plan, 7 çerçeve.
- Hesap gerekmez. Bildirim yok. Yalnız Türkçe. Android 8.0 ve üstü.`,
  },
};
