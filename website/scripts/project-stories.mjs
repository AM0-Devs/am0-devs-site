// Ürün detay sayfalarının anlatımı (scripts/pages/product.mjs). projects.mjs her ürüne `story` olarak ekler.
// Her bilgi ürünün kaynak kodundan ya da README/belgelerinden doğrulandı; uydurma özellik, sayı veya tarih yazılmaz.
//
// layout: ürün sayfasındaki bölümlerin sırası ve kalıbı (dilden bağımsız).
//   hero: açılış görseli (pages/product.mjs: heroVisual).
//   sections: [{ id, visual, layout }]. visual scripts/product-visuals.mjs'teki bir görsel;
//   layout: 'split' (metin solda), 'flip' (görsel solda), 'band' (kenardan kenara ürün renginde bant),
//   'wide' (metin üstte, görsel altta tam genişlik), 'trio' (üç kısa madde, küçük görsellerle).
// copy[dil]: intro (ne işe yarar), whoTitle + who (kimin için: [başlık, metin]), sections[id]:
//   { kicker, title, text, facts?: [[değer, açıklama]], hint?, items?: [[başlık, metin]] }.
export const layouts = {
  tiltmatch: {
    hero: 'tilt',
    sections: [
      { id: 'rule', visual: 'tiltGauge', layout: 'band' },
      { id: 'backgammon', visual: 'tiltBackgammon', layout: 'split' },
      { id: 'presets', visual: 'tiltPresets', layout: 'flip' },
      { id: 'table', visual: 'tiltTable', layout: 'wide' },
      { id: 'more', visual: 'tiltExtras', layout: 'trio' },
    ],
  },
  okulnet: {
    hero: 'phones',
    sections: [
      { id: 'home', visual: 'screen:home', layout: 'split' },
      { id: 'compose', visual: 'screens:compose,home', layout: 'duo' },
      { id: 'schedule', visual: 'zoom:schedule', layout: 'zoom' },
      { id: 'attendance', visual: 'screen:attendance', layout: 'band' },
      { id: 'booking', visual: 'screen:booking', layout: 'flip' },
      { id: 'activate', visual: 'screen:activate', layout: 'split' },
    ],
  },
  resvasyon: {
    hero: 'phones',
    sections: [
      { id: 'explore', visual: 'screen:list', layout: 'split' },
      { id: 'table', visual: 'screen:booking', layout: 'flip' },
      { id: 'service', visual: 'screen:service', layout: 'band' },
      { id: 'mine', visual: 'screen:mine', layout: 'split' },
    ],
  },
  sprout: {
    hero: 'sprout',
    sections: [
      { id: 'grow', visual: 'sproutGrow', layout: 'split' },
      { id: 'stages', visual: 'sproutStages', layout: 'wide' },
      { id: 'wilt', visual: 'sproutWilt', layout: 'flip' },
      { id: 'stats', visual: 'screen:stats', layout: 'band' },
      { id: 'more', visual: 'sproutExtras', layout: 'trio' },
    ],
  },
  'blok-bulmaca': {
    hero: 'art',
    sections: [
      { id: 'loop', visual: 'blokBoard', layout: 'band' },
      { id: 'modes', visual: 'blokModes', layout: 'split' },
      { id: 'versus', visual: 'blokVersus', layout: 'flip' },
      { id: 'themes', visual: 'blokThemes', layout: 'wide' },
    ],
  },
  'last-hope': {
    hero: 'scene',
    sections: [
      { id: 'sortie', visual: 'hopeRoute', layout: 'band' },
      { id: 'weapons', visual: 'hopeOptic', layout: 'split' },
      { id: 'upgrades', visual: 'hopeCards', layout: 'flip' },
      { id: 'story', visual: 'hopeStory', layout: 'wide' },
    ],
  },
  'am0-engine': {
    hero: 'engine',
    sections: [
      { id: 'modules', visual: 'engineModules', layout: 'split' },
      { id: 'loop', visual: 'engineLoop', layout: 'flip' },
      { id: 'resolution', visual: 'engineResolution', layout: 'wide' },
      { id: 'sample', visual: 'engineGame', layout: 'band' },
    ],
  },
};

export const stories = {
  tiltmatch: {
    tr: {
      intro: 'Tavla, satranç ve masa oyunları için bir oyun saati. Telefon masada, standda ya da elde durur; hamleni bitirince saate uzanmazsın, telefonu hafifçe eğersin ya da kendi tarafına dokunursun.',
      whoTitle: 'Kimin için',
      who: [
        ['Tavla oyuncuları', 'Gecikmeli süre, maç puanı, katlama küpü ve Crawford kuralı hazır.'],
        ['Satranç oyuncuları', 'Fischer artışı, Bronstein ve ABD gecikmesi, Hibrit mod, çok aşamalı süreler.'],
        ['Masa başındakiler', 'Okey ve domino gibi oyunlar için 2–4 kişilik masa modu.'],
      ],
      sections: {
        rule: {
          kicker: 'Eğim nasıl çalışır',
          title: 'Hafif bir eğim yeter. Kazara sallanma saymaz.',
          text: 'Uygulama telefonun ivmeölçerini okur. Telefon bir yana yaklaşık 8° eğilip 70 milisaniye öyle kalınca sıra o yandaki oyuncuya geçer. Aynı yöne yeniden geçmek için telefonun önce düze, 3,5°’nin altına dönmesi gerekir. Yalnız telefon tamamen dik kaldırılınca eğim yok sayılır; elde, standda ya da kucakta hafif eğik tutunca çalışır. Eğmek istemezsen kendi tarafına dokunman da sırayı geçirir; bu seçenek varsayılan açık, ayarlardan kapatılır.',
          facts: [['8°', 'sırayı değiştiren eğim'], ['70 ms', 'eğimin sürmesi gereken süre'], ['3,5°', 'yeniden hazır olmak için düze dönüş']],
          hint: 'Kaydırıcıyı sürükle ya da ok tuşlarını kullan.',
        },
        backgammon: {
          kicker: 'Tavla',
          title: 'Tavlanın kurallarını bilen bir saat.',
          text: 'Her hamlede önce gecikme süresi işler; ortadaki halka bu süreyi geri sayar. Maç kaç sayıya oynanıyorsa skor ekranın altında durur, katlama küpü ve Crawford kuralı da hesaba katılır. Sesli anons açıkken dijital zar, atılan sayıyı geleneksel adıyla seslendirir.',
        },
        presets: {
          kicker: 'Hazır ayarlar',
          title: 'Turnuva süreleri tek dokunuşta.',
          text: 'Hızlı, Normal ve Uzun tavla ayarları ile USBGF turnuva süreleri hazır gelir. Satrançta Fischer artışı, Bronstein, ABD gecikmesi ya da ikisini birleştiren Hibrit mod seçilir; FIDE’nin 90′ + 30″ gibi çok aşamalı süreleri de kurulur. Oyuncuların seviyesi farklıysa her birine ayrı başlangıç süresi verilir.',
        },
        table: {
          kicker: 'Masa modu',
          title: '2–4 kişi, herkes kendi saatini düz okur.',
          text: 'Okey ve domino gibi oyunlarda her oyuncunun süresi ve puanı ayrı tutulur. Koltuklar ekranda masanın etrafına dizilir; karşıda oturanın saati ona dönük yazılır. Skora dokunup serbest puan yazılabilir, kaçıncı elde olunduğu ortada görünür.',
        },
        more: {
          kicker: 'Ayrıca',
          title: 'Masada işine yarayan küçük şeyler.',
          items: [
            ['Sesli geri sayım', 'Ayarlardan açılır. Süre azalınca saat sesli sayar, ekrana bakman gerekmez. Alarm Kapalı, Normal ya da Güçlü seçilir.'],
            ['Maç geçmişi', 'Maçlar telefonda kalır, oyuncu başına kazanma oranı görünür. Uygulama kapanırsa yarım kalan maç duraklatılmış olarak geri gelir; duraklatınca süreler 30 saniyelik adımlarla düzeltilir.'],
            ['11 dil', 'Sağdan sola yazılan Arapça ve Farsça dahil.'],
          ],
        },
      },
    },
    en: {
      intro: 'A game clock for backgammon, chess, and table games. The phone sits on the table, on a stand, or in your hand. When your move is done, you don’t reach for the clock. You tilt the phone a little or tap your side.',
      whoTitle: 'Who it’s for',
      who: [
        ['Backgammon players', 'Delay timing, match points, the doubling cube, and the Crawford rule are built in.'],
        ['Chess players', 'Fischer increment, Bronstein and US delay, Hybrid mode, and multi-stage time controls.'],
        ['Table game groups', 'A table mode for 2–4 players in games like okey and dominoes.'],
      ],
      sections: {
        rule: {
          kicker: 'How the tilt works',
          title: 'A slight tilt is enough. An accidental bump isn’t.',
          text: 'The app reads the phone’s accelerometer. When the phone tips about 8° to one side and stays there for 70 milliseconds, the turn passes to the player on that side. To trigger the same side again, the phone first has to come back to level, under 3.5°. The tilt is ignored only when the phone is held fully upright; held at a slight angle in your hand, on a stand, or in your lap, it works. If you’d rather not tilt, tap your own side to pass the turn; this is on by default and can be turned off in settings.',
          facts: [['8°', 'tilt that switches the turn'], ['70 ms', 'how long the tilt must hold'], ['3.5°', 'back to level before the next switch']],
          hint: 'Drag the slider or use the arrow keys.',
        },
        backgammon: {
          kicker: 'Backgammon',
          title: 'A clock that knows backgammon.',
          text: 'Each move starts with the delay; the ring in the middle counts it down. The match score sits at the bottom of the screen, and the doubling cube and Crawford rule are taken into account. With spoken announcements on, the digital dice call out each roll by its traditional Turkish name.',
        },
        presets: {
          kicker: 'Presets',
          title: 'Tournament timers in one tap.',
          text: 'Fast, Normal, and Long backgammon presets and USBGF tournament timers come built in. For chess, pick Fischer increment, Bronstein, US delay, or Hybrid mode, which combines delay and increment, and set up multi-stage controls like FIDE’s 90′ + 30″. If skill levels differ, give each player a different starting time.',
        },
        table: {
          kicker: 'Table mode',
          title: '2–4 players, and everyone reads their own clock.',
          text: 'In games like okey and dominoes, each player’s time and score are kept separately. Seats are laid out around the table on screen, and the clock across from you faces the person sitting there. Tap a score to enter any number of points; the current hand number shows in the middle.',
        },
        more: {
          kicker: 'Also',
          title: 'Small things that help at the table.',
          items: [
            ['Spoken countdown', 'Turn it on in settings. When time runs low, the clock counts out loud, so you don’t have to look. The alarm can be Off, Normal, or Strong.'],
            ['Match history', 'Matches stay on the phone, with a win rate for each player. If the app closes, an unfinished match comes back paused; while paused, you can correct each clock in 30-second steps.'],
            ['11 languages', 'Including right-to-left Arabic and Persian.'],
          ],
        },
      },
    },
    de: {
      intro: 'Eine Spieluhr für Backgammon, Schach und Tischspiele. Das Smartphone liegt auf dem Tisch, steht in einer Halterung oder liegt in der Hand. Nach deinem Zug greifst du nicht zur Uhr, sondern neigst das Smartphone ein wenig oder tippst auf deine Seite.',
      whoTitle: 'Für wen',
      who: [
        ['Backgammon-Spieler', 'Verzögerung, Matchpunkte, Dopplerwürfel und Crawford-Regel sind eingebaut.'],
        ['Schachspieler', 'Fischer-Inkrement, Bronstein- und US-Verzögerung, Hybrid-Modus, mehrstufige Bedenkzeiten.'],
        ['Runden am Tisch', 'Ein Tischmodus für 2–4 Personen, etwa für Okey und Domino.'],
      ],
      sections: {
        rule: {
          kicker: 'So funktioniert das Neigen',
          title: 'Ein leichtes Neigen genügt. Ein versehentlicher Stoß nicht.',
          text: 'Die App liest den Beschleunigungssensor. Kippt das Smartphone etwa 8° zu einer Seite und bleibt 70 Millisekunden so, geht der Zug an den Spieler auf dieser Seite. Damit dieselbe Seite erneut auslöst, muss das Smartphone erst wieder gerade liegen, unter 3,5°. Nur wenn es ganz aufrecht gehalten wird, zählt die Neigung nicht; leicht schräg in der Hand, in einer Halterung oder auf dem Schoß funktioniert es. Wenn du nicht neigen willst, tippst du auf deine Seite, um den Zug weiterzugeben; das ist standardmäßig an und lässt sich in den Einstellungen abschalten.',
          facts: [['8°', 'Neigung, die den Zug wechselt'], ['70 ms', 'so lange muss sie anhalten'], ['3,5°', 'zurück in die Waagerechte vor dem nächsten Wechsel']],
          hint: 'Ziehe den Regler oder nutze die Pfeiltasten.',
        },
        backgammon: {
          kicker: 'Backgammon',
          title: 'Eine Uhr, die Backgammon kennt.',
          text: 'Jeder Zug beginnt mit der Verzögerung; der Ring in der Mitte zählt sie herunter. Der Matchstand steht unten auf dem Bildschirm, Dopplerwürfel und Crawford-Regel werden berücksichtigt. Sind Sprachansagen an, sagen die digitalen Würfel jeden Wurf mit seinem traditionellen türkischen Namen an.',
        },
        presets: {
          kicker: 'Voreinstellungen',
          title: 'Turnierzeiten mit einem Tipp.',
          text: 'Die Backgammon-Vorgaben Schnell, Normal und Lang sowie USBGF-Turnierzeiten sind eingebaut. Für Schach wählst du Fischer-Inkrement, Bronstein-, US-Verzögerung oder den Hybrid-Modus, der Verzögerung und Inkrement verbindet, und richtest mehrstufige Bedenkzeiten wie FIDE 90′ + 30″ ein. Bei unterschiedlicher Spielstärke startet ihr mit unterschiedlich viel Bedenkzeit.',
        },
        table: {
          kicker: 'Tischmodus',
          title: '2–4 Personen, und jede liest ihre Uhr richtig herum.',
          text: 'Bei Spielen wie Okey und Domino werden Zeit und Punkte jeder Person getrennt geführt. Die Plätze sind auf dem Bildschirm rund um den Tisch angeordnet; die Uhr gegenüber ist zur Person dort gedreht. Ein Tipp auf den Punktestand erlaubt freie Punkteingabe; die aktuelle Runde steht in der Mitte.',
        },
        more: {
          kicker: 'Außerdem',
          title: 'Kleinigkeiten, die am Tisch helfen.',
          items: [
            ['Gesprochener Countdown', 'In den Einstellungen einschaltbar. Wird die Zeit knapp, zählt die Uhr laut mit. Du musst nicht hinsehen. Der Alarm ist Aus, Normal oder Stark.'],
            ['Spielverlauf', 'Partien bleiben auf dem Smartphone, mit Siegquote pro Person. Schließt sich die App, kommt eine angefangene Partie pausiert zurück; in der Pause korrigierst du die Zeiten in 30-Sekunden-Schritten.'],
            ['11 Sprachen', 'Darunter Arabisch und Persisch von rechts nach links.'],
          ],
        },
      },
    },
  },

  okulnet: {
    tr: {
      intro: 'Okulun duyuruları, ders programı, yoklaması ve veli görüşmeleri tek uygulamada. Herkes kendi rolüne göre ekran görür.',
      whoTitle: 'Kimin için',
      who: [
        ['Öğrenciler', 'Günün dersini, haftanın programını, duyuruları ve devamsızlığını görür.'],
        ['Öğretmenler', 'Yoklama alır, deftere geçirdiğini işaretler, duyuru yazar, randevu isteklerini onaylar.'],
        ['Veliler', 'Duyuruları okur, devamsızlığı tam ve yarım gün olarak görür, öğretmenden randevu ister.'],
        ['Okul yönetimi', 'Hesapları açar, PDF programı yükler, okul takvimini ve yeni eğitim yılına geçişi yönetir.'],
      ],
      sections: {
        home: {
          kicker: 'Ana ekran',
          title: 'Şu anki ders ve okulun gündemi bir bakışta.',
          text: 'Üstte o an işleyen ders ve günün akışı, altında duyurular durur. Duyurular yeni, sınıfım, dosyalı ve resimli diye süzülür. Okul önemli duyuruyu en üste sabitler.',
          hint: 'Ekrandaki süzgeçlere dokun.',
        },
        compose: {
          kicker: 'Duyuru yazmak',
          title: 'Duyuru yalnız ilgili kişilere gider.',
          text: 'Duyuruyu yazan kişi kime gideceğini seçer: herkes, öğrenciler ya da veliler; tüm okul, bir sınıf düzeyi ya da tek şube. Resim, dosya ve anket eklenir. Duyurular 30 gün sonra kendiliğinden silinir; istenen duyuru saklanır.',
          hint: 'Kitleyi değiştir.',
        },
        schedule: {
          kicker: 'Ders programı',
          title: 'Haftanın programı, saatleri ve derslikleriyle.',
          text: 'Şube seçilir, gün sekmeleriyle hafta gezilir. Her derste saat, öğretmen ve derslik yazar; o an işleyen ders işaretlidir, öğle arası araya girer. Yönetici okulun programını PDF olarak yükler, okunan programı ekranda düzeltir.',
          hint: 'Günler arasında geç.',
        },
        attendance: {
          kicker: 'Yoklama',
          title: 'Yoklama birkaç dokunuşta, veli hemen haberdar.',
          text: 'Öğretmen tarihi ve şubeyi seçer, kendi dersleri kartlarda görünür. Her öğrenci için Geldi ya da Yok işaretler; “Hepsi geldi” ile tek seferde de olur. Kaydedince yok yazılan öğrencinin velisine bildirim gider ve gelmeyen numaralar deftere geçirmek için listelenir. Yönetici şube başına eksik yoklamayı görür. İşaretler sıradaki derse taşınır, değişen varsa düzeltilir.',
          hint: 'Bir öğrenciyi “Yok” işaretle.',
        },
        booking: {
          kicker: 'Veli randevusu',
          title: 'Öğretmenin boş saatinden randevu.',
          text: 'Veli öğretmeni seçer, müsait saatlerden birini ister. Öğretmen onaylayınca bildirim gelir; sıradaki randevu ekranın üstünde görünür.',
          hint: 'Bir saat seç.',
        },
        activate: {
          kicker: 'Hesap açma',
          title: 'Hesabı okul açar, şifreyi kişi kendisi seçer.',
          text: 'Okul öğrenci, öğretmen ve yöneticiye bir etkinleştirme kartı verir. Öğrenciler e-Okul listesinden toplu eklenir, kartlar PDF olarak basılır; kodlar 3 gün geçerlidir. Veli kodunu okuldan, öğrenciden ya da diğer veliden alır ve başka bir çocuğunu da aynı hesaba ekler. Karttaki QR okutulur ya da altındaki kod yazılır; kullanıcı adını ve şifreyi kişi kendisi belirler. Uygulama Türkçe ve İngilizce.',
        },
      },
    },
    en: {
      intro: 'School announcements, timetables, attendance, and parent meetings in one app. Everyone sees the screens that fit their role.',
      whoTitle: 'Who it’s for',
      who: [
        ['Students', 'See the current lesson, the week’s timetable, announcements, and their absences.'],
        ['Teachers', 'Take attendance, mark it as entered in the class register, write announcements, and approve appointment requests.'],
        ['Parents', 'Read announcements, see absences as full and half days, and request a meeting with a teacher.'],
        ['School administrators', 'Open accounts, upload the PDF timetable, and manage the school calendar and the move to a new school year.'],
      ],
      sections: {
        home: {
          kicker: 'Home screen',
          title: 'The current lesson and the school’s news at a glance.',
          text: 'The lesson in progress and the day’s schedule sit at the top, with announcements below. Announcements can be filtered by new, my class, with files, and with images. The school pins important ones to the top.',
          hint: 'Tap the filters on the screen.',
        },
        compose: {
          kicker: 'Writing announcements',
          title: 'Announcements reach only the people they’re for.',
          text: 'Whoever writes an announcement chooses who receives it: everyone, students, or parents, and the whole school, a grade level, or a single class. Images, files, and polls can be attached. Announcements delete themselves after 30 days unless you keep them.',
          hint: 'Change the audience.',
        },
        schedule: {
          kicker: 'Timetable',
          title: 'The week’s timetable, with times and rooms.',
          text: 'Pick a class and move through the week with the day tabs. Each lesson shows its time, teacher, and room. The current lesson is marked, and the lunch break sits in between. Administrators upload the school timetable as a PDF and correct the result on screen.',
          hint: 'Switch between days.',
        },
        attendance: {
          kicker: 'Attendance',
          title: 'Attendance in a few taps, and parents hear right away.',
          text: 'The teacher picks the date and class, and their own lessons appear as cards. Each student is marked Present or Absent, or everyone at once with “All present”. On saving, the parents of absent students are notified, and the absent numbers are listed for entering in the class register. Administrators see missing attendance per class. The marks carry over to the next lesson, where changes can be corrected.',
          hint: 'Mark a student “Absent”.',
        },
        booking: {
          kicker: 'Parent appointments',
          title: 'Book a teacher’s free slot.',
          text: 'A parent picks a teacher and requests one of the open times. When the teacher approves, a notification arrives, and the next appointment shows at the top of the screen.',
          hint: 'Pick a time.',
        },
        activate: {
          kicker: 'Accounts',
          title: 'The school opens the account. You choose the password.',
          text: 'The school gives students, teachers, and administrators an activation card. Students are added in bulk from the e-Okul list, and the cards are printed as a PDF; codes are valid for 3 days. Parents get their code from the school, the student, or the other parent, and can add another child to the same account. Scan the QR on the card or type the code under it, then choose your own username and password. The app is in Turkish and English.',
        },
      },
    },
    de: {
      intro: 'Schulmitteilungen, Stundenpläne, Anwesenheit und Elterngespräche in einer App. Alle sehen die Ansichten, die zu ihrer Rolle passen.',
      whoTitle: 'Für wen',
      who: [
        ['Schülerinnen und Schüler', 'Sehen die aktuelle Stunde, den Wochenplan, Mitteilungen und ihre Fehlzeiten.'],
        ['Lehrkräfte', 'Erfassen die Anwesenheit, vermerken den Eintrag ins Klassenbuch, schreiben Mitteilungen und bestätigen Terminanfragen.'],
        ['Eltern', 'Lesen Mitteilungen, sehen Fehlzeiten in ganzen und halben Tagen und fragen Termine bei Lehrkräften an.'],
        ['Schulleitung', 'Legt Konten an, lädt den Stundenplan als PDF hoch und verwaltet Schulkalender und Schuljahreswechsel.'],
      ],
      sections: {
        home: {
          kicker: 'Startbildschirm',
          title: 'Die aktuelle Stunde und alles Neue auf einen Blick.',
          text: 'Oben stehen die laufende Stunde und der Tagesablauf, darunter die Mitteilungen. Sie lassen sich nach neu, meine Klasse, mit Dateien und mit Bildern filtern. Wichtiges heftet die Schule ganz oben an.',
          hint: 'Tippe auf die Filter im Bildschirm.',
        },
        compose: {
          kicker: 'Mitteilungen schreiben',
          title: 'Mitteilungen erreichen nur die, die sie betreffen.',
          text: 'Wer eine Mitteilung schreibt, wählt die Empfänger: alle, Schüler oder Eltern, und die ganze Schule, eine Jahrgangsstufe oder eine einzelne Klasse. Bilder, Dateien und Umfragen lassen sich anhängen. Nach 30 Tagen löschen sich Mitteilungen selbst, außer du behältst sie.',
          hint: 'Ändere die Empfänger.',
        },
        schedule: {
          kicker: 'Stundenplan',
          title: 'Der Wochenplan mit Zeiten und Räumen.',
          text: 'Klasse wählen und mit den Tagesreitern durch die Woche gehen. Jede Stunde zeigt Zeit, Lehrkraft und Raum. Die laufende Stunde ist markiert, die Mittagspause steht dazwischen. Die Schulleitung lädt den Stundenplan als PDF hoch und korrigiert das Ergebnis am Bildschirm.',
          hint: 'Wechsle zwischen den Tagen.',
        },
        attendance: {
          kicker: 'Anwesenheit',
          title: 'Anwesenheit mit wenigen Tipps, Eltern erfahren es sofort.',
          text: 'Die Lehrkraft wählt Datum und Klasse, ihre eigenen Stunden erscheinen als Karten. Jede Person wird als anwesend oder abwesend markiert, mit „Alle anwesend“ auch auf einmal. Beim Speichern werden die Eltern abwesender Schüler benachrichtigt, und die fehlenden Nummern werden für das Klassenbuch aufgelistet. Die Schulleitung sieht fehlende Anwesenheitslisten je Klasse. Die Markierungen gehen in die nächste Stunde über und lassen sich dort korrigieren.',
          hint: 'Markiere jemanden als abwesend.',
        },
        booking: {
          kicker: 'Elterntermine',
          title: 'Einen freien Termin der Lehrkraft buchen.',
          text: 'Eltern wählen eine Lehrkraft und fragen eine freie Zeit an. Bestätigt die Lehrkraft, kommt eine Benachrichtigung, und der nächste Termin steht oben im Bildschirm.',
          hint: 'Wähle eine Uhrzeit.',
        },
        activate: {
          kicker: 'Konten',
          title: 'Die Schule legt das Konto an. Das Passwort wählst du.',
          text: 'Die Schule gibt Schülern, Lehrkräften und der Schulleitung eine Aktivierungskarte. Schüler werden gesammelt aus der e-Okul-Liste angelegt, die Karten als PDF gedruckt; die Codes gelten 3 Tage. Eltern bekommen ihren Code von der Schule, vom Kind oder vom anderen Elternteil und können ein weiteres Kind zum selben Konto hinzufügen. Den QR-Code auf der Karte scannen oder den Code darunter eingeben, dann Benutzername und Passwort selbst festlegen. Die App gibt es auf Türkisch und Englisch.',
        },
      },
    },
  },

  resvasyon: {
    tr: {
      intro: 'Restoranda masa, berberde ya da güzellik salonunda randevu. İkisi de aynı uygulamadan, kayıtlı ve onaylı.',
      whoTitle: 'Kimin için',
      who: [
        ['Müşteriler', 'Mekânı bulur, uygun saati seçer, rezervasyon kartını telefonunda taşır.'],
        ['İşletmeler', 'Başvurusu onaylanınca listede görünür. Masalarını, hizmetlerini, ustalarını ve çalışma saatlerini tanımlar; gelen rezervasyonu koduyla bulur, tamamlandı ya da iptal olarak işaretler.'],
      ],
      sections: {
        explore: {
          kicker: 'Keşfet',
          title: 'Mekânı mutfağa, semte ya da hizmete göre bul.',
          text: 'Restoranlar, berberler ve güzellik salonları kategoriye ayrılır. Her mekânın menüsü ya da hizmetleri, puanı ve yorumları görünür. Yorumu yalnız o mekânda randevusu tamamlanmış müşteri yazar. Liste puana göre sıralanabilir. Beğenilen mekân favorilere eklenir.',
          hint: 'Süzgeçleri dene.',
        },
        table: {
          kicker: 'Masa rezervasyonu',
          title: 'Kişi sayısını seç, masayı uygulama bulsun.',
          text: 'Tarih ve saat seçilir, dolu saatler kapalı görünür. Uygulama kişi sayısına uyan en küçük boş masayı kendisi atar. Masa 90 dakikalığına senindir.',
          hint: 'Bir gün ve saat seç, sonra onayla.',
        },
        service: {
          kicker: 'Usta randevusu',
          title: 'Boş saatler, hizmetin süresine göre çıkar.',
          text: 'Önce hizmet, sonra usta seçilir. Uygulama işletmenin çalışma saatlerine, ustanın dolu randevularına ve hizmetin süresine bakar; yalnız o süreye sığan saatleri açık bırakır.',
          hint: 'Hizmeti değiştir, açık saatler değişsin.',
        },
        mine: {
          kicker: 'Rezervasyonlarım',
          title: 'Her rezervasyon bir QR kart.',
          text: 'Yaklaşan ve geçmiş rezervasyonlar ayrı durur; işletmede QR kart gösterilir. Yaklaşan bir rezervasyon iptal edilebilir; boşalan saat yeniden açılır. Randevuya yaklaşık iki saat kala hatırlatma gelir. Hesap açmadan deneme modunda da rezervasyon yapılabilir.',
          hint: 'Sekmeler arasında geç.',
        },
      },
    },
    en: {
      intro: 'A table at a restaurant, an appointment at a barber or beauty salon. Both from the same app, recorded and confirmed.',
      whoTitle: 'Who it’s for',
      who: [
        ['Customers', 'Find a place, pick a time that works, and carry the booking card on their phone.'],
        ['Businesses', 'Are approved before they appear. They set up their tables, services, staff, and opening hours, look up a booking by its code, and mark it as completed or cancelled.'],
      ],
      sections: {
        explore: {
          kicker: 'Explore',
          title: 'Find a place by cuisine, neighborhood, or service.',
          text: 'Restaurants, barbers, and beauty salons are sorted by category. Each place shows its menu or services, rating, and reviews. Only customers with a completed appointment there can write a review. The list can be sorted by rating. Places you like go to your favorites.',
          hint: 'Try the filters.',
        },
        table: {
          kicker: 'Table reservations',
          title: 'Pick your party size and let the app find the table.',
          text: 'Choose a date and time; booked times are greyed out. The app assigns the smallest free table that fits your party and holds it for 90 minutes.',
          hint: 'Pick a day and time, then confirm.',
        },
        service: {
          kicker: 'Salon appointments',
          title: 'Open times follow how long the service takes.',
          text: 'Pick a service first, then a specialist. The app checks the business’s opening hours, the specialist’s existing bookings, and the length of the service, and only offers times that fit.',
          hint: 'Change the service and watch the open times change.',
        },
        mine: {
          kicker: 'My reservations',
          title: 'Every booking is a QR card.',
          text: 'Upcoming and past bookings are kept apart, and you show the QR card at the venue. You can cancel an upcoming booking, and its time slot opens up again. A reminder arrives about two hours before an appointment. A demo mode lets you try a booking without an account.',
          hint: 'Switch tabs.',
        },
      },
    },
    de: {
      intro: 'Ein Tisch im Restaurant, ein Termin beim Friseur oder im Kosmetikstudio. Beides in derselben App, festgehalten und bestätigt.',
      whoTitle: 'Für wen',
      who: [
        ['Gäste und Kunden', 'Finden einen Ort, wählen eine passende Zeit und haben die Buchungskarte auf dem Smartphone.'],
        ['Betriebe', 'Werden vor der Anzeige geprüft und freigegeben. Sie legen Tische, Leistungen, Mitarbeitende und Öffnungszeiten fest, finden eine Buchung über ihren Code und markieren sie als erledigt oder storniert.'],
      ],
      sections: {
        explore: {
          kicker: 'Entdecken',
          title: 'Orte nach Küche, Viertel oder Leistung finden.',
          text: 'Restaurants, Friseure und Kosmetikstudios sind nach Kategorien sortiert. Jeder Ort zeigt Speisekarte oder Leistungen, Bewertung und Rezensionen. Rezensieren kann nur, wer dort einen abgeschlossenen Termin hatte. Die Liste lässt sich nach Bewertung sortieren. Lieblingsorte landen in den Favoriten.',
          hint: 'Probiere die Filter.',
        },
        table: {
          kicker: 'Tischreservierung',
          title: 'Personenzahl wählen, den Tisch sucht die App.',
          text: 'Datum und Uhrzeit wählen; belegte Zeiten sind ausgegraut. Die App weist den kleinsten freien Tisch zu, der für die Gruppe passt, und hält ihn 90 Minuten frei.',
          hint: 'Wähle Tag und Uhrzeit, dann bestätigen.',
        },
        service: {
          kicker: 'Termine im Salon',
          title: 'Freie Zeiten richten sich nach der Dauer der Leistung.',
          text: 'Zuerst die Leistung, dann die Person wählen. Die App prüft die Öffnungszeiten, die belegten Termine dieser Person und die Dauer der Leistung und bietet nur Zeiten an, die passen.',
          hint: 'Ändere die Leistung, die freien Zeiten ändern sich mit.',
        },
        mine: {
          kicker: 'Meine Reservierungen',
          title: 'Jede Buchung ist eine QR-Karte.',
          text: 'Kommende und vergangene Buchungen stehen getrennt; vor Ort zeigst du die QR-Karte. Eine kommende Buchung lässt sich stornieren; die Zeit wird wieder frei. Etwa zwei Stunden vor dem Termin kommt eine Erinnerung. Im Demomodus geht eine Buchung auch ohne Konto.',
          hint: 'Wechsle die Reiter.',
        },
      },
    },
  },

  sprout: {
    tr: {
      intro: 'Her alışkanlık bir saksı bitkisi. Tamamladıkça büyür, unutursan solar, yeniden sularsan toparlanır.',
      whoTitle: 'Kimin için',
      who: [
        ['Yeni bir alışkanlık edinmek isteyenler', 'Her gün, haftada 1–7 kez ya da haftanın seçili günleri için hedef.'],
        ['Listelerden sıkılanlar', 'İlerleme bir onay işareti değil, büyüyen bir bitki.'],
        ['Hesap istemeyenler', 'Kayıt yok; uygulama internetsiz çalışır.'],
      ],
      sections: {
        grow: {
          kicker: 'Tamamla, büyüsün',
          title: 'Sula’ya dokun, bitki bir sonraki evreye uzansın.',
          text: 'Alışkanlığı tamamladığında saksı kısa bir sıçrama yapar, bitki yeni puanına doğru büyür, seri sayacı artar. Günlük tamamlama 4, haftalık 15 puan getirir. Seri sürdükçe her dönem %10 daha hızlı büyür, en fazla iki katına kadar.',
          hint: 'Birkaç kez Sula’ya dokun.',
        },
        stages: {
          kicker: 'Beş evre, dört tür',
          title: 'Tohumdan tam büyümüş bitkiye.',
          text: 'Puan 0’dan 100’e çıkar, bitki beş evreden geçer. Dört tür var: gül, ayçiçeği, elma ağacı ve kaktüs.',
          hint: 'Bir tür seç.',
        },
        wilt: {
          kicker: 'Unutursan',
          title: 'Üç gün üst üste kaçırılırsa bitki solar.',
          text: 'Bir dönemlik kaçırma hoş görülür, sonra puan düşmeye başlar. Günlük alışkanlıkta üç gün, haftalıkta iki hafta kaçırılınca gövde sarkar, yapraklar düşer, renk solar. Yeniden sulanınca bitki toparlanır. Tatile çıkarken alışkanlık duraklatılır; seri bozulmaz, hatırlatmalar da susar.',
          facts: [['1 dönem', 'hoş görülen kaçırma'], ['5 → 15', 'kaçırılan her dönemde artan puan kaybı']],
          hint: 'Solan bitkiyi sula.',
        },
        stats: {
          kicker: 'İstatistik',
          title: 'Ne kadar düzenli olduğunu gör.',
          text: 'Son 7 ya da 30 günün günlük tamamlama oranı, haftalık oran, en uzun seri ve toplam sulama sayısı. Her alışkanlığın kendi serisi ayrıca görünür. Geçmiş takviminde eski bir günü sonradan düzeltebilirsin; puan ve seri yeniden hesaplanır. Sıklığı değiştirince yeni puan, evre ve seri onaydan önce görünür.',
          hint: '7 ve 30 gün arasında geç.',
        },
        more: {
          kicker: 'Ayrıca',
          title: 'Bahçen telefonunda kalır.',
          items: [
            ['Ayrı hatırlatmalar', 'Her alışkanlık için ayrı saatte yerel hatırlatma.'],
            ['İnternetsiz', 'Kayıtlar telefondaki SQLite veritabanında durur.'],
            ['Yedek', 'Bahçeni dışa aktar, yeni telefonda içe aktar. Sıfırlamadan önce otomatik yedek alınır; sıfırlamayı geri alabilirsin.'],
          ],
        },
      },
    },
    en: {
      intro: 'Every habit is a potted plant. It grows as you keep it up, wilts when you forget, and recovers when you water it again.',
      whoTitle: 'Who it’s for',
      who: [
        ['Anyone building a new habit', 'Goals for every day, 1–7 times a week, or chosen weekdays.'],
        ['People tired of checklists', 'Progress isn’t a checkmark. It’s a growing plant.'],
        ['People who don’t want an account', 'No sign-up, and the app works offline.'],
      ],
      sections: {
        grow: {
          kicker: 'Complete it, watch it grow',
          title: 'Tap Water and the plant reaches for its next stage.',
          text: 'When you complete a habit, the pot gives a little hop, the plant grows toward its new score, and the streak goes up. A daily completion is worth 4 points, a weekly one 15. Each period your streak continues, growth speeds up by 10%, up to double.',
          hint: 'Tap Water a few times.',
        },
        stages: {
          kicker: 'Five stages, four species',
          title: 'From seed to fully grown.',
          text: 'The score climbs from 0 to 100, and the plant passes through five stages. There are four species: rose, sunflower, apple tree, and cactus.',
          hint: 'Pick a species.',
        },
        wilt: {
          kicker: 'If you forget',
          title: 'Miss three days in a row and the plant wilts.',
          text: 'One missed period is forgiven; after that, the score starts to drop. After three missed days, or two missed weeks for a weekly habit, the stem droops, leaves fall, and the color fades. Water it again and the plant recovers. Going on holiday? Pause the habit: your streak stays intact and reminders go quiet.',
          facts: [['1 period', 'missed without penalty'], ['5 → 15', 'points lost per missed period, rising']],
          hint: 'Water the wilting plant.',
        },
        stats: {
          kicker: 'Statistics',
          title: 'See how consistent you are.',
          text: 'Daily completion rate over the last 7 or 30 days, weekly rate, longest streak, and total waterings. Each habit’s own streak is shown too. In the history calendar you can fix a past day later; score and streak are recalculated. When you change how often a habit repeats, you see the new score, stage, and streak before you confirm.',
          hint: 'Switch between 7 and 30 days.',
        },
        more: {
          kicker: 'Also',
          title: 'Your garden stays on your phone.',
          items: [
            ['Separate reminders', 'A local reminder at its own time for each habit.'],
            ['Offline', 'Data lives in an SQLite database on the phone.'],
            ['Backup', 'Export your garden and import it on a new phone. A backup is taken automatically before a reset, so you can undo it.'],
          ],
        },
      },
    },
    de: {
      intro: 'Jede Gewohnheit ist eine Topfpflanze. Sie wächst, wenn du dranbleibst, welkt, wenn du sie vergisst, und erholt sich, wenn du sie wieder gießt.',
      whoTitle: 'Für wen',
      who: [
        ['Alle, die eine neue Gewohnheit aufbauen', 'Ziele für jeden Tag, 1- bis 7-mal pro Woche oder ausgewählte Wochentage.'],
        ['Alle, die Checklisten satt haben', 'Fortschritt ist kein Häkchen, sondern eine wachsende Pflanze.'],
        ['Alle, die kein Konto wollen', 'Keine Anmeldung, die App funktioniert offline.'],
      ],
      sections: {
        grow: {
          kicker: 'Erledigen und wachsen lassen',
          title: 'Tippe auf Gießen, und die Pflanze wächst zur nächsten Stufe.',
          text: 'Wenn du eine Gewohnheit erledigst, hüpft der Topf kurz, die Pflanze wächst auf ihren neuen Punktestand zu und die Serie steigt. Täglich gibt es 4 Punkte, wöchentlich 15. Mit jeder weiteren Periode in Folge wächst sie 10 % schneller, höchstens doppelt so schnell.',
          hint: 'Tippe ein paarmal auf Gießen.',
        },
        stages: {
          kicker: 'Fünf Stufen, vier Arten',
          title: 'Vom Samen bis zur ausgewachsenen Pflanze.',
          text: 'Die Punkte steigen von 0 auf 100, und die Pflanze durchläuft fünf Stufen. Es gibt vier Arten: Rose, Sonnenblume, Apfelbaum und Kaktus.',
          hint: 'Wähle eine Art.',
        },
        wilt: {
          kicker: 'Wenn du sie vergisst',
          title: 'Drei verpasste Tage in Folge, und die Pflanze welkt.',
          text: 'Eine verpasste Periode wird verziehen, danach sinken die Punkte. Nach drei verpassten Tagen, bei Wochenzielen nach zwei Wochen, hängt der Stiel, Blätter fallen und die Farbe verblasst. Gießt du wieder, erholt sie sich. Im Urlaub pausierst du die Gewohnheit; die Serie bleibt erhalten, und die Erinnerungen pausieren mit.',
          facts: [['1 Periode', 'verpasst ohne Abzug'], ['5 → 15', 'Punktabzug pro verpasster Periode, steigend']],
          hint: 'Gieße die welkende Pflanze.',
        },
        stats: {
          kicker: 'Statistik',
          title: 'Sieh, wie regelmäßig du bist.',
          text: 'Tägliche Erledigungsquote der letzten 7 oder 30 Tage, Wochenquote, längste Serie und Zahl der Gießvorgänge. Auch die Serie jeder einzelnen Gewohnheit wird angezeigt. Im Verlaufskalender korrigierst du vergangene Tage nachträglich; Punkte und Serie werden neu berechnet. Änderst du die Häufigkeit, siehst du Punkte, Stufe und Serie nach dem neuen Plan, bevor du bestätigst.',
          hint: 'Wechsle zwischen 7 und 30 Tagen.',
        },
        more: {
          kicker: 'Außerdem',
          title: 'Dein Garten bleibt auf deinem Smartphone.',
          items: [
            ['Eigene Erinnerungen', 'Für jede Gewohnheit eine lokale Erinnerung zu eigener Uhrzeit.'],
            ['Offline', 'Die Daten liegen in einer SQLite-Datenbank auf dem Smartphone.'],
            ['Sicherung', 'Garten exportieren und auf einem neuen Smartphone importieren. Vor dem Zurücksetzen wird automatisch gesichert, das Zurücksetzen lässt sich rückgängig machen.'],
          ],
        },
      },
    },
  },

  'blok-bulmaca': {
    tr: {
      intro: 'Parçaları 8 × 8 tahtaya yerleştir, dolan satır ve sütunlar temizlensin. Kısa molalar için: aç, birkaç hamle yap, kaldığın yerden devam et.',
      whoTitle: 'Kimin için',
      who: [
        ['Kısa mola verenler', 'Sonsuz mod yarım kalan oyunu saklar.'],
        ['Hedef sevenler', 'Macera bölümleri, günlük bulmaca ve zamana karşı.'],
        ['Arkadaşıyla yarışanlar', 'Oda koduyla 1’e 1 VS ve rövanş.'],
      ],
      sections: {
        loop: {
          kicker: 'Oynanış',
          title: 'Üç parça, bir tahta, temiz çizgiler.',
          text: 'Tepside üç parça gelir. Parçayı sürüklerken silüeti, bırakınca nereye oturacağını gösterir. Dolan satır ve sütunlar temizlenir; aynı hamlede birkaç çizgi temizlersen ya da art arda hamlelerde çizgi temizlersen kombo büyür. Sonsuz modda hiçbir parça sığmazsa oyun biter; Zamana Karşı ve VS’de tahta yenilenir, puanın kalır.',
          hint: 'Macera 3. bölüm, hedef 3 çizgi. Bir parça seç, sonra tahtada bir kareye dokun. Klavyede 1–3, ok tuşları ve Enter.',
        },
        modes: {
          kicker: 'Modlar',
          title: 'Aynı tahta, dört farklı oyun.',
          text: 'Sonsuz modda rekorunu geliştirirsin; oyun bitince istersen bir reklam izleyip bir kez devam edersin. Macerada 24 bölüm var; her bölümde verilen çizgi hedefini tek tepsiyle tamamlarsın, ilk denemede geçersen üç, en çok üç denemede geçersen iki yıldız alırsın. Günlük bulmaca takvimden seçilir, geçmiş günler de açılır; art arda çözdükçe serin büyür. Zamana karşı modda hazır sürelerden birini ya da kendi süreni seçersin. Sonsuz ve Zamana Karşı, ayarlardan 9 × 9 ya da 10 × 10 tahtayla da oynanır.',
          hint: 'Bir moda dokun.',
        },
        versus: {
          kicker: '1’e 1 VS',
          title: 'Aynı süre, iki tahta, kim daha çok puan toplar?',
          text: 'Bir oyuncu odayı kurar ve süreyi seçer; diğeri oda kodunu yazar. İkisi de hazır olunca maç başlar, sonunda rövanş istenir. Maç aynı Wi-Fi ya da hotspot üzerinden, yerel ağda oynanır; internet gerekmez.',
        },
        themes: {
          kicker: 'Temalar',
          title: 'Gece, Orman, Şafak, Banyo.',
          text: 'Dört tema, ses ve titreşim ayarları. Banyo teması fayans zemin, porselen çerçeve ve kendi blok çizimleriyle gelir. Ayarlardan cihazındaki bir fotoğrafı seçersen tahtanın dolu karelerinde görünür; değiştirebilir ya da kaldırabilirsin. Renk körlüğü desenleri açılınca her blok rengi ayrı bir işaret taşır. Gece, Orman ya da Şafak’ı seçersen yukarıdaki tahtaya da geçer.',
        },
      },
    },
    en: {
      intro: 'Place pieces on an 8 × 8 board and clear the rows and columns you fill. Made for short breaks: open it, make a few moves, pick up where you left off.',
      whoTitle: 'Who it’s for',
      who: [
        ['Short breaks', 'Endless mode saves your unfinished game.'],
        ['Players who like goals', 'Adventure levels, a daily puzzle, and time attack.'],
        ['Playing against a friend', '1v1 with a room code, and a rematch.'],
      ],
      sections: {
        loop: {
          kicker: 'How it plays',
          title: 'Three pieces, one board, clean lines.',
          text: 'Each tray brings three pieces. While you drag one, a silhouette shows where it will land. Full rows and columns clear, and clearing several in one move, or clearing move after move, builds a combo. In Endless, the game is over when no piece fits; in Time Attack and 1v1 the board refreshes and you keep your score.',
          hint: 'Adventure level 3, goal: 3 lines. Pick a piece, then tap a square on the board. On a keyboard: 1–3, arrow keys, and Enter.',
        },
        modes: {
          kicker: 'Modes',
          title: 'One board, four different games.',
          text: 'In Endless, you chase your high score; when the game ends, you can watch an ad to continue once. Adventure has 24 levels; each gives you a line goal to reach with a single tray, and you earn three stars for passing on the first try, two for passing within three tries. The daily puzzle is picked from a calendar, where past days stay open, and solving day after day grows your streak. In Time Attack, choose a preset time or set your own. Endless and Time Attack can also be played on a 9 × 9 or 10 × 10 board, chosen in settings.',
          hint: 'Tap a mode.',
        },
        versus: {
          kicker: '1v1',
          title: 'Same time, two boards. Who scores more?',
          text: 'One player creates a room and picks the time, the other types the room code. When both are ready, the match starts, and you can ask for a rematch at the end. Matches run over the same Wi-Fi or hotspot on a local network, with no internet needed.',
        },
        themes: {
          kicker: 'Themes',
          title: 'Night, Forest, Dawn, Bathroom.',
          text: 'Four themes, plus sound and vibration settings. The Bathroom theme brings a tiled background, a porcelain frame, and its own block art. Pick a photo from your device in settings and it shows in the filled squares of the board; you can change or remove it. With color-blind patterns on, each block color carries its own mark. Night, Forest, or Dawn also applies to the board above.',
        },
      },
    },
    de: {
      intro: 'Setze Teile auf ein 8 × 8 großes Feld und räume volle Reihen und Spalten ab. Für kurze Pausen: öffnen, ein paar Züge machen, später weiterspielen.',
      whoTitle: 'Für wen',
      who: [
        ['Kurze Pausen', 'Der Endlosmodus speichert das angefangene Spiel.'],
        ['Wer Ziele mag', 'Abenteuer-Level, ein tägliches Rätsel und Zeitmodus.'],
        ['Gegen Freunde', '1 gegen 1 mit Raumcode und Revanche.'],
      ],
      sections: {
        loop: {
          kicker: 'So wird gespielt',
          title: 'Drei Teile, ein Feld, saubere Linien.',
          text: 'Jede Ablage bringt drei Teile. Beim Ziehen zeigt eine Silhouette, wo das Teil landet. Volle Reihen und Spalten verschwinden; räumst du mehrere in einem Zug oder Zug um Zug weitere ab, wächst die Kombo. Im Endlosmodus ist das Spiel vorbei, wenn kein Teil mehr passt; im Zeitmodus und 1 gegen 1 wird das Feld erneuert, und du behältst deine Punkte.',
          hint: 'Abenteuer-Level 3, Ziel: 3 Linien. Wähle ein Teil und tippe dann auf ein Feld. Mit Tastatur: 1–3, Pfeiltasten und Enter.',
        },
        modes: {
          kicker: 'Modi',
          title: 'Ein Feld, vier verschiedene Spiele.',
          text: 'Im Endlosmodus jagst du deinen Rekord; am Ende kannst du eine Werbung ansehen und einmal weiterspielen. Das Abenteuer hat 24 Level; jedes hat ein Linienziel, das du mit einer einzigen Ablage erreichst, und wer es im ersten Versuch schafft, bekommt drei Sterne, in höchstens drei Versuchen zwei. Das tägliche Rätsel wählst du im Kalender, vergangene Tage bleiben offen; wer Tag für Tag löst, verlängert seine Serie. Im Zeitmodus nimmst du eine Vorgabe oder stellst deine eigene Zeit ein. Endlos- und Zeitmodus lassen sich in den Einstellungen auch auf 9 × 9 oder 10 × 10 Felder umstellen.',
          hint: 'Tippe auf einen Modus.',
        },
        versus: {
          kicker: '1 gegen 1',
          title: 'Gleiche Zeit, zwei Felder. Wer macht mehr Punkte?',
          text: 'Eine Person eröffnet den Raum und wählt die Zeit, die andere gibt den Raumcode ein. Sind beide bereit, startet das Match; am Ende gibt es eine Revanche. Gespielt wird im selben WLAN oder Hotspot, also im lokalen Netz; Internet braucht ihr nicht.',
        },
        themes: {
          kicker: 'Themen',
          title: 'Nacht, Wald, Morgengrauen, Badezimmer.',
          text: 'Vier Themen sowie Ton- und Vibrationseinstellungen. Das Thema Badezimmer bringt Fliesenhintergrund, Porzellanrahmen und eigene Blockgrafiken. Wählst du in den Einstellungen ein Foto vom Gerät, erscheint es in den belegten Feldern; du kannst es ändern oder entfernen. Mit den Mustern für Farbenblinde trägt jede Blockfarbe ein eigenes Zeichen. Nacht, Wald oder Morgengrauen gelten auch für das Spielfeld oben.',
        },
      },
    },
  },

  'last-hope': {
    tr: {
      intro: 'Salgın şehirleri birbirinden koparmış. Hayatta kalanlar tank boyutunda zırhlı bir kara üssünde. Sen savaş uçağıyla havadan eşlik ediyor, sürüler yaklaşırken yolu açık tutuyorsun.',
      whoTitle: 'Bir bakışta',
      who: [
        ['Tür', 'Üstten kameralı 3B hayatta kalma ve üs savunma.'],
        ['Platform', 'Android; Unreal Engine 5 ile.'],
        ['Bugün', 'Tokyo’dan Boston’a beş şehirde sekiz rota oynanabilir.'],
      ],
      sections: {
        sortie: {
          kicker: 'Bir sorti',
          title: 'Kavşaktan terminale, üç dalga.',
          text: 'Görev subayın telsiz brifingiyle başlar. İlk rota Tokyo’da: kara üssü kavşakta sağa döner ve kargo terminaline ilerler. Yolda 15, 25 ve 35 yaratıktan oluşan üç dalga üst üste biner; dokuzu baştan sokakta bekler. Yürüyenlerin yanında hızlı mutantlar, zincirleme patlayan Şişkin ve zırhlı Kabuklu gelir. Minimap rotayı, aracı ve yaratıkları gösterir.',
          facts: [['3', 'dalga'], ['75', 'yaratık'], ['37,5 sn', 'terminale kadar aktif oyun']],
        },
        weapons: {
          kicker: 'İki silah',
          title: 'Seri top ve gecikmeli alan atışı, tek nişangâh.',
          text: 'Ekranın ortasındaki sabit nişangâh iki silahın ortak hedefi. Her silahın kendi düğmesi var: dokununca ateş eder, basılı tutunca ateşi sürdürür. Toplam mühimmat sınırı yok. Seri top yaklaşık 20 atışta ısınır ve iki saniye kadar kilitlenir; ara verince soğur. Alan atışında üç hak var, sonuncusu daha güçlü; ardından sekiz saniyede dolar. Otomatik taret konvoyu destekler.',
          hint: 'Sahneyi sürükle ya da ok tuşlarıyla bak; yaratığa dokun ya da silah düğmesine bas.',
        },
        upgrades: {
          kicker: 'Gelişim',
          title: 'Görevde kart seç, hangarda kalıcı güçlen.',
          text: 'Seviye atlayınca üç kart kendiliğinden açılır ve biri seçilir. Her kart Sıradan, Nadir ya da Destansı çıkar; gücü ve süresi buna bağlıdır. Görev boyunca iki yenileme hakkı var. Altı kartın dördü yeniden seçilebilir, ikisi görevde bir kez alınır. Kartlar sorti bitince sıfırlanır. Zafer ya da en az beş yaratığın düşürüldüğü bir yenilgi hangara bir parça kazandırır; parçalar taretin dört kalıcı yükseltmesine harcanır. Yenilince aynı rotayı hemen, aynı ilk kart seçenekleriyle yeniden denersin; oyunu kapatırsan son dalganın başından devam edersin.',
          hint: 'Bir kart seç ya da yenile.',
        },
        story: {
          kicker: 'Hikâye',
          title: 'Japonya, Avrupa, Amerika.',
          text: 'Subayın eşi, salgınla bağlantılı virüsü keşfeden araştırmacı. Kesik bir telsiz kaydı izini Tokyo’dan Avrupa’ya, oradan Boston’a götürür. Viyana, Prag ve Rotterdam’da her şehrin kendi görevi var; Prag ve Boston’da yolu iki evreli büyük bir mutant keser. Kayıp frekans rotasında Mio ve iki yakını Liman’daki bir çadırda yardım bekler; kurtarma süreli. Görevden önce Hikâye, Standart ya da Kâbus seçilir; düşman hızı, dayanıklılığı ve konvoyun aldığı hasar buna göre değişir. Boston’da iki telsiz kanalından birini seçersin; seçimin iki sondan birini açar. Konuşmalar Türkçe seslendirilir ve altyazıyla gösterilir; açılan telsiz kayıtlarını arşivden yeniden dinlersin.',
        },
      },
    },
    en: {
      intro: 'An outbreak has cut cities off from each other. The survivors ride in a tank-sized armored base. You escort it from the air in a fighter jet and keep the road clear as the hordes close in.',
      whoTitle: 'At a glance',
      who: [
        ['Genre', 'Top-down 3D survival and base defense.'],
        ['Platform', 'Android, built with Unreal Engine 5.'],
        ['Today', 'Eight routes across five cities, from Tokyo to Boston, are playable.'],
      ],
      sections: {
        sortie: {
          kicker: 'One sortie',
          title: 'From the junction to the terminal, three waves.',
          text: 'The mission opens with the officer’s radio briefing. The first route is in Tokyo: the armored base turns right at the junction and heads for the cargo terminal. Along the way, three waves of 15, 25, and 35 creatures overlap, and nine of them are waiting in the street from the start. Alongside the walkers come fast mutants, Bloaters that explode in chains, and armored Shells. The minimap shows the route, the vehicle, and the creatures.',
          facts: [['3', 'waves'], ['75', 'creatures'], ['37.5 s', 'of active play to the terminal']],
        },
        weapons: {
          kicker: 'Two weapons',
          title: 'An autocannon and a delayed area strike, one crosshair.',
          text: 'The fixed crosshair in the middle of the screen aims both weapons. Each has its own button: tap to fire, hold to keep firing. There is no overall ammunition limit. The autocannon overheats after about 20 shots and locks for around two seconds; it cools when you ease off. The area strike has three shells, the last one stronger, and then takes eight seconds to reload. An automatic turret backs up the convoy.',
          hint: 'Drag the scene or use the arrow keys to look; tap a creature or press a weapon.',
        },
        upgrades: {
          kicker: 'Progression',
          title: 'Pick cards on the mission, grow stronger in the hangar.',
          text: 'Each level-up turns over three cards to choose from. Each card comes up Common, Rare, or Epic, which sets its strength and duration. You get two rerolls per mission. Four of the six cards can be picked again; the other two can be taken once per mission. Cards reset when the sortie ends. A win, or a loss with at least five creatures down, earns a part for the hangar, where parts buy four permanent turret upgrades. After a loss, you can retry the route at once with the same first card choices, and if you close the game, you continue from the start of the last wave.',
          hint: 'Pick a card or reroll.',
        },
        story: {
          kicker: 'Story',
          title: 'Japan, Europe, America.',
          text: 'The officer’s wife is the researcher who discovered the virus behind the outbreak. A broken radio recording leads her trail from Tokyo to Europe and on to Boston. Vienna, Prague, and Rotterdam each have a mission of their own, and in Prague and Boston a two-phase giant mutant blocks the road. On the Lost frequency route, Mio and two of her family wait for help in a tent at the Harbor, and the rescue is timed. Before a mission you pick Story, Standard, or Nightmare, which changes enemy speed, toughness, and the damage the convoy takes. In Boston you choose one of two radio channels, and your choice opens one of two endings. Dialogue is voiced in Turkish and shown as subtitles, and unlocked radio recordings can be replayed from an archive.',
        },
      },
    },
    de: {
      intro: 'Eine Seuche hat die Städte voneinander abgeschnitten. Die Überlebenden fahren in einer gepanzerten Basis von der Größe eines Panzers. Du begleitest sie im Kampfjet aus der Luft und hältst die Straße frei, während die Horden näher kommen.',
      whoTitle: 'Auf einen Blick',
      who: [
        ['Genre', '3D-Überleben und Basisverteidigung aus der Vogelperspektive.'],
        ['Plattform', 'Android, entwickelt mit Unreal Engine 5.'],
        ['Heute', 'Acht Routen in fünf Städten, von Tokio bis Boston, sind spielbar.'],
      ],
      sections: {
        sortie: {
          kicker: 'Ein Einsatz',
          title: 'Von der Kreuzung zum Terminal, drei Wellen.',
          text: 'Der Einsatz beginnt mit dem Funkbriefing des Offiziers. Die erste Route liegt in Tokio: Die gepanzerte Basis biegt an der Kreuzung rechts ab und fährt zum Frachtterminal. Unterwegs überlagern sich drei Wellen aus 15, 25 und 35 Kreaturen; neun davon warten von Anfang an in der Straße. Zu den Läufern kommen schnelle Mutanten, Aufgeblähte, die in Ketten explodieren, und Gepanzerte. Die Minikarte zeigt Route, Fahrzeug und Kreaturen.',
          facts: [['3', 'Wellen'], ['75', 'Kreaturen'], ['37,5 s', 'aktive Spielzeit bis zum Terminal']],
        },
        weapons: {
          kicker: 'Zwei Waffen',
          title: 'Maschinenkanone und verzögerter Flächenschlag, ein Fadenkreuz.',
          text: 'Das feste Fadenkreuz in der Bildmitte ist das gemeinsame Ziel beider Waffen. Jede hat eine eigene Taste: Tippen feuert, Halten feuert weiter. Insgesamt ist die Munition nicht begrenzt. Die Kanone überhitzt nach etwa 20 Schuss und sperrt rund zwei Sekunden; in Feuerpausen kühlt sie ab. Der Flächenschlag hat drei Schuss, der letzte ist stärker, danach lädt er acht Sekunden nach. Ein automatisches Geschütz unterstützt den Konvoi.',
          hint: 'Ziehe die Szene oder nutze die Pfeiltasten; tippe auf eine Kreatur oder drücke eine Waffe.',
        },
        upgrades: {
          kicker: 'Fortschritt',
          title: 'Im Einsatz Karten wählen, im Hangar dauerhaft stärker werden.',
          text: 'Bei jedem Levelaufstieg decken sich drei Karten von selbst auf. Jede ist Gewöhnlich, Selten oder Episch, das bestimmt Stärke und Dauer. Eine davon wählst du, pro Einsatz darf zweimal neu gezogen werden. Vier der sechs Karten lassen sich mehrfach wählen, zwei nur einmal pro Einsatz. Die Karten verfallen nach dem Einsatz. Ein Sieg oder eine Niederlage mit mindestens fünf erledigten Kreaturen bringt ein Teil für den Hangar; dort kaufen Teile vier dauerhafte Geschütz-Upgrades. Nach einer Niederlage versuchst du die Route sofort erneut und bekommst zuerst dieselben Karten zur Auswahl; schließt du das Spiel, geht es am Anfang der letzten Welle weiter.',
          hint: 'Wähle eine Karte oder ziehe neu.',
        },
        story: {
          kicker: 'Geschichte',
          title: 'Japan, Europa, Amerika.',
          text: 'Die Frau des Offiziers ist die Forscherin, die das Virus hinter der Seuche entdeckt hat. Eine abgebrochene Funkaufnahme führt ihre Spur von Tokio nach Europa und weiter nach Boston. Wien, Prag und Rotterdam haben jeweils einen eigenen Auftrag; in Prag und Boston versperrt ein zweiphasiger Riesenmutant den Weg. Auf der Route Verlorene Frequenz warten Mio und zwei Angehörige in einem Zelt am Hafen auf Hilfe; die Rettung läuft gegen die Zeit. Vor dem Einsatz wählst du Geschichte, Standard oder Albtraum; das ändert Tempo und Zähigkeit der Gegner und den Schaden, den der Konvoi nimmt. In Boston wählst du einen von zwei Funkkanälen, und deine Wahl öffnet eines von zwei Enden. Die Dialoge sind auf Türkisch vertont und werden als Untertitel gezeigt; freigeschaltete Funkaufnahmen kannst du im Archiv noch einmal anhören.',
        },
      },
    },
  },

  'am0-engine': {
    tr: {
      intro: 'Oyunlarımızın telefonda ve PC’de aynı çalışması için C++20 ve SDL3 üzerine kendi motorumuzu yazıyoruz. Motor, onu sınayan üç örnek oyunla birlikte büyüyor.',
      whoTitle: 'Bir bakışta',
      who: [
        ['Neden', 'Yalnız ihtiyacımız olanı taşıyan, her satırını bildiğimiz bir motor.'],
        ['Hedef', 'Mobil ve PC’de 2D, 2.5D ve 3D oyunlar.'],
        ['Bugün', 'Temel katmanlar, sahne editörü ve 2D oyun araçları yazıldı; Windows’ta deneniyor.'],
      ],
      sections: {
        modules: {
          kicker: 'Bölümler',
          title: 'Temel katmanların hepsi yazıldı.',
          text: 'Motor alttan üste katmanlar hâlinde kuruluyor. Sahne, fizik, ses, varlıklar, arayüz ve kayıt yazıldı; çizim katmanı artık ışıklı 3D mesh de çiziyor. Sahne editöründe hiyerarşi, özellikler paneli, 2D ve 3D sahne görünümü var. Oyun yardımcıları, 2D animasyon, tilemap, parçacıklar, 2D kamera ve 2D ışık da eklendi. 3D iskelet animasyonu ve 3D fizik henüz yok; çevrimiçi çok oyunculu plan dışında.',
        },
        loop: {
          kicker: 'Oyun döngüsü',
          title: 'Oyun mantığı saniyede tam 60 adım atar.',
          text: 'Ekran saniyede kaç kare çizerse çizsin, oyun mantığı sabit 1/60 saniyelik adımlarla ilerler. Aynı girdi aynı sonucu verir. Oyun mantığı çizimden ayrı olduğu için testler oyunu ekran açmadan adım adım oynatır.',
          hint: 'Ekran hızını değiştir.',
        },
        resolution: {
          kicker: 'Mantıksal çözünürlük',
          title: 'Oyun 450 × 800 düşünür, ekran neyse ona sığar.',
          text: 'Oyun kendi sabit çözünürlüğünde çizilir. Motor bu görüntüyü telefonun, tabletin ya da monitörün oranına ölçekleyip ortalar; oyun kodu ekran boyutunu bilmek zorunda kalmaz.',
          hint: 'Bir ekran seç.',
        },
        sample: {
          kicker: 'Örnek oyun',
          title: 'Yıldız Avı: yıldızı topla, meteordan kaç.',
          text: 'Motorun ilk örnek oyunu. 3 can ile başlarsın; yıldız 1 puan getirir, meteor bir can götürür, en iyi skor tutulur. Zaman geçtikçe düşenler hızlanır ve sıklaşır. Art arda üç yıldız seri göstergesini açar; oyun kumandayla da oynanır. Yanında iki örnek daha var: vinçten sandık bırakıp kule kurduğun Kutu Kulesi ve üç şeritli 3D koşu Küp Koşusu.',
          hint: 'Bu kopya örnek oyunun kurallarıyla tarayıcıda yazıldı; meteorlar burada blok olarak çizilir. Başlamak için dokun; sürükleyerek ya da ok tuşlarıyla oyna.',
        },
      },
    },
    en: {
      intro: 'We’re writing our own engine on C++20 and SDL3 so our games run the same on phones and PC. It grows alongside three sample games that put it to the test.',
      whoTitle: 'At a glance',
      who: [
        ['Why', 'An engine that carries only what we need, and that we know line by line.'],
        ['Goal', '2D, 2.5D, and 3D games for mobile and PC.'],
        ['Today', 'The core layers, a scene editor, and the 2D game tools are written; it’s being tested on Windows.'],
      ],
      sections: {
        modules: {
          kicker: 'Modules',
          title: 'All the core layers are written.',
          text: 'The engine is built bottom-up in layers. Scene, physics, audio, assets, UI, and saving are written; the render layer now draws lit 3D meshes too. The scene editor has a hierarchy, a properties panel, and 2D and 3D scene views. Gameplay helpers, 2D animation, tilemaps, particles, a 2D camera, and 2D lights are in as well. 3D skeletal animation and 3D physics aren’t there yet; online multiplayer is out of scope.',
        },
        loop: {
          kicker: 'Game loop',
          title: 'Game logic takes exactly 60 steps a second.',
          text: 'However many frames the screen draws, the game logic advances in fixed 1/60-second steps. The same input gives the same result. Because logic is separate from rendering, tests play the game step by step without opening a window.',
          hint: 'Change the screen rate.',
        },
        resolution: {
          kicker: 'Logical resolution',
          title: 'The game thinks in 450 × 800, whatever the screen.',
          text: 'The game draws at its own fixed resolution. The engine scales and centers that image to fit a phone, tablet, or monitor, so game code never has to know the screen size.',
          hint: 'Pick a screen.',
        },
        sample: {
          kicker: 'Sample game',
          title: 'Yıldız Avı: catch the stars, dodge the meteors.',
          text: 'The engine’s first sample game. You start with 3 lives; a star is worth a point, a meteor costs a life, and your best score is kept. Over time, things fall faster and more often. Three stars in a row show a streak meter, and you can play with a gamepad. Two more samples come with it: Kutu Kulesi, where you drop crates from a crane to build a tower, and Küp Koşusu, a three-lane 3D runner.',
          hint: 'This copy follows the sample game’s rules, written for the browser; meteors are drawn as blocks here. Tap to start; drag or use the arrow keys.',
        },
      },
    },
    de: {
      intro: 'Wir schreiben unsere eigene Engine auf C++20 und SDL3, damit unsere Spiele auf Smartphone und PC gleich laufen. Sie wächst mit drei Beispielspielen, die sie auf die Probe stellen.',
      whoTitle: 'Auf einen Blick',
      who: [
        ['Warum', 'Eine Engine, die nur enthält, was wir brauchen, und die wir Zeile für Zeile kennen.'],
        ['Ziel', '2D-, 2.5D- und 3D-Spiele für Mobilgeräte und PC.'],
        ['Heute', 'Die Grundschichten, ein Szeneneditor und die 2D-Spielwerkzeuge sind geschrieben; getestet wird unter Windows.'],
      ],
      sections: {
        modules: {
          kicker: 'Module',
          title: 'Alle Grundschichten sind geschrieben.',
          text: 'Die Engine entsteht Schicht für Schicht von unten nach oben. Szene, Physik, Audio, Assets, Oberfläche und Speichern sind geschrieben; die Render-Schicht zeichnet jetzt auch beleuchtete 3D-Meshes. Der Szeneneditor hat eine Hierarchie, ein Eigenschaftenfenster und 2D- und 3D-Szenenansichten. Auch Gameplay-Helfer, 2D-Animation, Tilemaps, Partikel, eine 2D-Kamera und 2D-Licht sind dabei. 3D-Skelettanimation und 3D-Physik fehlen noch; Online-Mehrspieler ist nicht geplant.',
        },
        loop: {
          kicker: 'Spielschleife',
          title: 'Die Spiellogik macht genau 60 Schritte pro Sekunde.',
          text: 'Egal, wie viele Bilder der Bildschirm zeichnet: Die Logik läuft in festen Schritten von 1/60 Sekunde. Gleiche Eingabe ergibt dasselbe Ergebnis. Weil Logik und Darstellung getrennt sind, spielen Tests das Spiel Schritt für Schritt ohne Fenster durch.',
          hint: 'Ändere die Bildrate.',
        },
        resolution: {
          kicker: 'Logische Auflösung',
          title: 'Das Spiel denkt in 450 × 800, egal welcher Bildschirm.',
          text: 'Das Spiel zeichnet in seiner eigenen festen Auflösung. Die Engine skaliert und zentriert das Bild für Smartphone, Tablet oder Monitor, sodass der Spielcode die Bildschirmgröße nie kennen muss.',
          hint: 'Wähle einen Bildschirm.',
        },
        sample: {
          kicker: 'Beispielspiel',
          title: 'Yıldız Avı: Sterne fangen, Meteoren ausweichen.',
          text: 'Das erste Beispielspiel der Engine. Du startest mit 3 Leben; ein Stern bringt einen Punkt, ein Meteor kostet ein Leben, der Rekord wird gespeichert. Mit der Zeit fällt alles schneller und häufiger. Drei Sterne in Folge zeigen eine Serienanzeige, und du kannst mit dem Gamepad spielen. Dazu kommen zwei weitere Beispiele: Kutu Kulesi, in dem du Kisten vom Kran fallen lässt und einen Turm baust, und Küp Koşusu, ein 3D-Lauf auf drei Spuren.',
          hint: 'Diese Kopie folgt den Regeln des Beispielspiels und wurde für den Browser geschrieben; Meteore sind hier als Blöcke gezeichnet. Zum Starten tippen; ziehen oder Pfeiltasten nutzen.',
        },
      },
    },
  },
};
