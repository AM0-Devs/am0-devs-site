// Optik Net. Kaynak: uygulamanın kodu (0.33): Scoring.kt, PracticeScore.kt, ExamStore.kt, ScanImport.kt, ReaderFile.kt, Roster.kt,
// ExamAnalysis.kt, StudentCard.kt, MainActivity.kt. Okuma doğruluğu ve hız ölçülmedi, yazılmaz; puanlar tahminidir.
export default {
  project: {
    slug: 'optik-net',
    name: 'Optik Net',
    type: 'apps',
    icon: 'products/optik-net/icon.svg',
    step: 'development',
    version: '0.33',
    eta: '2027-2',
    stores: ['Google Play'],
    ads: false,
    purchases: false,
    policies: [['privacy', { tr: 'optik-net/gizlilik.html', en: 'optik-net/privacy-policy.html' }]],
    tech: ['Kotlin', 'Android', 'Kotlin Multiplatform', 'ML Kit'],
    tr: 'TYT, AYT ve LGS deneme kâğıtlarını okuyup net hesaplayan ve her öğrenciye karne hazırlayan Android uygulaması.',
    en: 'An Android app that reads answer sheets from practice exams for Turkey’s TYT, AYT, and LGS entrance exams, works out net scores, and makes a report card for every student.',
    de: 'Eine Android-App, die Antwortbögen von Probeprüfungen für die türkischen Aufnahmeprüfungen TYT, AYT und LGS liest, Nettopunkte berechnet und für jede Person ein Ergebnisblatt erstellt.',
    case: {
      tr: {
        problem: 'Deneme kâğıtlarını elle okumak, net hesaplamak ve her öğrenciye sonuç hazırlamak uzun iş; toplu okutmak için de ayrı bir optik okuyucu cihaz gerekiyor.',
        solution: 'Cevap kâğıtlarını telefonun kamerasından, fotoğraftan ya da tarayıcı dosyasından okuyan, emin olmadığı soruyu öğretmene soran ve sonuçları karneye döken bir uygulama geliştiriyoruz.',
        features: [
          'TYT, AYT ve LGS: soru sayıları, şıklar ve net kuralı hazır; 5‑7. sınıflar için kısa LGS denemesi',
          'A, B, C ve D kitapçıklarının cevap anahtarı fotoğraftan, PDF’ten ya da elle',
          'Okunamayan soru tahmin edilmez; kâğıttaki satırla birlikte öğretmene sorulur',
          'Çok sayfalı PDF, görüntüler, tarama klasörü ve optik okuyucunun TXT, DAT, CSV dosyasından toplu aktarma; Excel ya da CSV sınıf listesi',
          'Sıralama, 100–500 arası tahmini puan, soru analizi, şube analizi ve öğrenci gelişimi',
          'Her öğrenciye tek sayfa A4 karne; sonuç listesi Excel ve PDF',
          'Arayüz Türkçe; Android 9 ve üstü telefonlar için',
        ],
      },
      en: {
        problem: 'Reading practice exam sheets by hand, working out net scores, and preparing results for every student is slow work, and reading them in bulk takes a separate optical mark reader.',
        solution: 'We’re building an app that reads answer sheets from the phone’s camera, a photo, or a scanner file, asks the teacher when it isn’t sure about a question, and turns the results into report cards.',
        features: [
          'TYT, AYT, and LGS with question counts, choices, and the net rule built in, plus shorter LGS exams for grades 5–7',
          'Answer keys for booklets A, B, C, and D from a photo, a PDF, or by hand',
          'No guessing on unreadable questions; the teacher sees that row of the paper and decides',
          'Bulk import from multi-page PDFs, images, a scan folder, or an optical reader’s TXT, DAT, or CSV file; class lists from Excel or CSV',
          'Rankings, an estimated score from 100 to 500, question analysis, class analysis, and student progress',
          'A one-page A4 report card for every student; the results list as Excel and PDF',
          'Turkish interface, for phones with Android 9 or later',
        ],
      },
      de: {
        problem: 'Bögen von Probeprüfungen von Hand zu lesen, Nettopunkte auszurechnen und für alle die Ergebnisse vorzubereiten, ist mühsam. Wer viele auf einmal lesen will, braucht dafür einen eigenen Belegleser.',
        solution: 'Wir entwickeln eine App, die Antwortbögen über die Smartphone-Kamera, ein Foto oder eine Scannerdatei liest, bei unklaren Fragen nachfragt und für jede Person ein Ergebnisblatt erstellt.',
        features: [
          'TYT, AYT und LGS mit Fragenzahl, Antwortmöglichkeiten und Nettoregel; kürzere LGS-Prüfungen für die Klassen 5 bis 7',
          'Lösungsschlüssel für die Hefte A, B, C und D per Foto, PDF oder von Hand',
          'Bei unlesbaren Fragen wird nicht geraten; die Lehrkraft sieht die Zeile auf dem Bogen und entscheidet',
          'Sammelimport aus mehrseitigen PDFs, Bildern, einem Scanordner oder der TXT-, DAT- oder CSV-Datei eines Beleglesers; Klassenlisten aus Excel oder CSV',
          'Rangliste, geschätzte Punktzahl von 100 bis 500, Fragenanalyse, Klassenanalyse und Entwicklung einzelner Schüler',
          'Ein A4-Ergebnisblatt pro Person; die Ergebnisliste als Excel und PDF',
          'Oberfläche auf Türkisch, für Smartphones ab Android 9',
        ],
      },
    },
  },
  layout: {
    hero: 'own',
    sections: [
      { id: 'read', visual: 'oxRead', layout: 'band' },
      { id: 'review', visual: 'oxReview', layout: 'split' },
      { id: 'import', visual: 'oxImport', layout: 'trio' },
      { id: 'results', visual: 'oxResults', layout: 'wide' },
      { id: 'card', visual: 'oxCard', layout: 'flip' },
    ],
  },
  story: {
    tr: {
      intro: 'Deneme kâğıdını telefonla okut, ders ders neti gör, her öğrenciye tek sayfalık karne ver.',
      whoTitle: 'Kimin için',
      who: [
        ['Deneme yapan öğretmenler', 'Kâğıtları ayrı bir cihaz olmadan, telefonun kamerasıyla ya da fotoğraftan okutmak isteyenler.'],
        ['Okullar ve dershaneler', 'Tarayıcının PDF’ini, tarama klasörünü ya da optik okuyucunun dosyasını toplu aktarmak isteyenler.'],
        ['Rehber öğretmenler', 'Soruları, şubeleri ve bir öğrencinin denemelerini karşılaştırmak isteyenler.'],
      ],
      sections: {
        read: {
          kicker: 'İşaretten nete',
          title: 'Baloncuğu doldur, net değişsin.',
          text: 'Önce kitapçığın cevap anahtarını eklersin: fotoğraftan ya da PDF’ten okutur, harfleri yapıştırır ya da tek tek seçersin. Sonra öğrencinin kâğıdını Google’ın belge tarayıcısıyla tarar ya da fotoğrafını seçersin. Uygulama cevapları anahtarla karşılaştırıp her testin netini yazar: doğru sayısından yanlışların götürdüğü düşülür. TYT, AYT ve LGS’nin soru sayıları hazırdır; 5‑7. sınıfların LGS denemesinde bu sayıları azaltabilirsin.',
          facts: [['4', 'yanlış, TYT ve AYT’de bir doğruyu götürür'], ['3', 'yanlış, LGS’de bir doğruyu götürür']],
          hint: 'Bir soruda iki şıkkı birden işaretlemeyi dene.',
        },
        review: {
          kicker: 'Son söz sende',
          title: 'Okuyamadığı soruyu sana sorar.',
          text: 'Uygulama okuyamadığı soruyu tahmin etmez, sarı renkle ayırır. Dokununca kâğıttaki o satırı görür, şıkkı sen seçersin. Puana giren bir soru okunamadıysa sonuç kaydedilmez. Kâğıdın hazır form düzenlerinden birine uymuyorsa uygulama baloncukları kendisi bulmaya çalışır. Aynı öğrenci ikinci kez okutulursa seni uyarır. Excel ya da CSV sınıf listesi yüklediysen kâğıtta eksik kalan ad, sınıf ve şubeyi öğrenci numarasından tamamlar.',
          hint: 'Fen Bilimleri’ne dokun, iki soruyu kâğıda bakıp tamamla.',
        },
        import: {
          kicker: 'Toplu aktarma',
          title: 'Bütün sınıfı tek seferde al.',
          items: [
            ['Tarayıcıdan', 'Çok sayfalı PDF, birden çok görüntü ya da bir tarama klasörü seç. Sorunsuz okunan A ve B kitapçıkları kendiliğinden kaydedilir, zaten kayıtlı öğrenci atlanır, kalanları sen kontrol edersin.'],
            ['Optik okuyucudan', 'Masaüstü optik okuyucunun kaydettiği TXT, DAT ya da CSV dosyasını seç. Uygulama numara, ad, kitapçık ve cevap sütunlarını bulup gösterir; Aktar’a basmadan hiçbir şey kaydedilmez. Burada da yalnız A ve B kitapçıkları kaydedilir.'],
            ['LGS’nin iki oturumu', 'Sözel ve sayısal kâğıtları ayrı ayrı okut; öğrenci numarasıyla birleşirler. İki oturumun kitapçığı farklıysa her bölüm kendi anahtarıyla hesaplanır.'],
          ],
        },
        results: {
          kicker: 'Sonuçlar',
          title: 'Hangi soru zorladı, hangi şube önde?',
          text: 'Öğrenciler toplam nete göre sıralanır; ad ya da numarayla ararsın. Soru analizi en zor soruları ve en çok seçilen yanlış şıkkı, şube analizi her dersin genel ortalamadan farkını gösterir. Gelişim ekranında bir öğrencinin aynı türdeki denemeleri alt alta durur. AYT’de SAY, EA ve SÖZ puanı için bir TYT denemesi bağlarsın; TYT’nin payı %40’tır. Puanlar tahminidir, resmî sonucun yerine geçmez.',
          facts: [['100–500', 'tahmini puan aralığı'], ['10', 'en zor soru, doğru oranına göre']],
          hint: 'Bir öğrencinin Gelişim düğmesine dokun.',
        },
        card: {
          kicker: 'Karne ve raporlar',
          title: 'Her öğrenciye tek sayfa karne.',
          text: 'Karnede toplam net, genel sıra ve sınıf sırası, tahmini puan, sınıf ve genel ortalamalar, bir de anahtarla birlikte bütün cevaplar bulunur. Bir öğrencinin karnesini PDF olarak paylaşırsın; bütün karneleri tek PDF’te paylaşır ya da kaydedersin. Sonuç listesi Excel ve yatay A4 PDF olarak çıkar. Hesap açman gerekmez, kayıtlar telefonda durur. Uygulamada yedek alma yok; uygulamayı silersen kayıtlar da silinir.',
          facts: [['A4', 'tek sayfa, bir öğrenci'], ['30', 'öğrenci, liste PDF’inin her sayfasında']],
          hint: 'Bir test seç, cevapları yakından gör.',
        },
      },
    },
    en: {
      intro: 'Scan practice exam sheets with your phone, see the net score for each subject, and give every student a one-page report card.',
      whoTitle: 'Who it’s for',
      who: [
        ['Teachers who run practice exams', 'For reading sheets with the phone’s camera or from a photo, without a separate device.'],
        ['Schools and tutoring centers', 'For importing a scanner’s PDF, a scan folder, or an optical reader’s file in one go.'],
        ['School counselors', 'For comparing questions, classes, and one student’s exams over time.'],
      ],
      sections: {
        read: {
          kicker: 'From mark to net score',
          title: 'Fill a bubble and the net score changes.',
          text: 'First you add the booklet’s answer key: read it from a photo or PDF, paste the letters, or pick them one by one. Then you scan the student’s sheet with Google’s document scanner or choose a photo of it. The app checks the answers against the key and shows a net score for each test: correct answers minus what the wrong ones cancel. Question counts for TYT and AYT (university entrance) and LGS (high school entrance) are built in; for LGS practice in grades 5–7 you can lower them.',
          facts: [['4', 'wrong answers cancel one correct one in TYT and AYT'], ['3', 'wrong answers cancel one correct one in LGS']],
          hint: 'Try marking two choices for one question.',
        },
        review: {
          kicker: 'You have the last word',
          title: 'When it can’t read a question, it asks you.',
          text: 'When the app can’t read a question, it doesn’t guess; it marks the question in amber. Tap it to see that row of the paper and choose the answer yourself. A result can’t be saved while a question that counts is still unread. If your sheet matches none of the built-in form layouts, the app tries to find the bubbles itself. If the same student is scanned twice, it warns you. If you’ve loaded a class list from Excel or CSV, it uses the student number to fill in a name, grade, or class missing from the sheet.',
          hint: 'Tap Fen Bilimleri (science) and complete the two questions by checking the paper.',
        },
        import: {
          kicker: 'Bulk import',
          title: 'Import the whole class at once.',
          items: [
            ['From a scanner', 'Choose a multi-page PDF, several images, or a scan folder. Booklets A and B that read cleanly are saved automatically, students already saved are skipped, and you check the rest.'],
            ['From an optical reader', 'Choose the TXT, DAT, or CSV file saved by a desktop optical mark reader. The app finds and shows the number, name, booklet, and answer columns; nothing is saved until you press Aktar (import). Here, too, only booklets A and B are saved.'],
            ['Both LGS sessions', 'Scan the verbal and the numeric sheet separately; the student number joins them. If the two sessions use different booklets, each part is scored with its own key.'],
          ],
        },
        results: {
          kicker: 'Results',
          title: 'Which question was hard, which class is ahead?',
          text: 'Students are ranked by total net score, and you can search by name or number. Question analysis shows the hardest questions and the wrong choice picked most often; class analysis shows how far each subject is from the overall average. The progress screen lists one student’s exams of the same type. For the AYT scores SAY, EA, and SÖZ, you link a TYT exam, which counts for 40%. Scores are estimates and don’t replace an official result.',
          facts: [['100–500', 'range of the estimated score'], ['10', 'hardest questions, by share of correct answers']],
          hint: 'Tap a student’s Gelişim (progress) button.',
        },
        card: {
          kicker: 'Report cards and lists',
          title: 'A one-page report card for every student.',
          text: 'The card shows the total net score, overall and class rank, the estimated score, class and overall averages, and every answer with the key. Share one student’s card as a PDF, or share or save all of them in a single PDF. The results list comes out as Excel and as a landscape A4 PDF. You don’t need an account, and records stay on the phone. The app has no backup, so deleting it deletes the records too.',
          facts: [['A4', 'one page per student'], ['30', 'students on each page of the list PDF']],
          hint: 'Choose a test to see the answers up close.',
        },
      },
    },
    de: {
      intro: 'Scanne Antwortbögen mit dem Smartphone, sieh die Nettopunkte in jedem Fach und gib allen ein Ergebnisblatt auf einer Seite.',
      whoTitle: 'Für wen',
      who: [
        ['Lehrkräfte mit Probeprüfungen', 'Bögen ohne eigenes Gerät lesen, mit der Smartphone-Kamera oder von einem Foto.'],
        ['Schulen und Nachhilfezentren', 'Das PDF eines Scanners, einen Scanordner oder die Datei eines Beleglesers auf einmal importieren.'],
        ['Beratungslehrkräfte', 'Fragen, Klassen und die Prüfungen einzelner Schüler vergleichen.'],
      ],
      sections: {
        read: {
          kicker: 'Vom Kreis zum Netto',
          title: 'Fülle einen Kreis, und die Nettopunkte ändern sich.',
          text: 'Zuerst fügst du den Lösungsschlüssel des Hefts hinzu: per Foto oder PDF, als eingefügte Buchstaben oder einzeln ausgewählt. Dann scannst du den Bogen mit dem Dokumentenscanner von Google oder wählst ein Foto davon aus. Die App vergleicht die Antworten mit dem Schlüssel und zeigt die Nettopunkte je Test: richtige Antworten minus das, was die falschen aufheben. Die Fragenzahlen für TYT und AYT (Hochschulzugang) und LGS (Zugang zur Oberschule) sind hinterlegt; für LGS-Übungen der Klassen 5 bis 7 kannst du sie verringern.',
          facts: [['4', 'falsche Antworten heben bei TYT und AYT eine richtige auf'], ['3', 'falsche Antworten heben bei LGS eine richtige auf']],
          hint: 'Markiere bei einer Frage einmal zwei Antworten.',
        },
        review: {
          kicker: 'Du entscheidest',
          title: 'Was die App nicht lesen kann, fragt sie dich.',
          text: 'Kann die App eine Frage nicht lesen, rät sie nicht, sondern markiert sie gelb. Tippst du darauf, siehst du die Zeile auf dem Bogen und wählst die Antwort selbst. Solange eine gewertete Frage unlesbar ist, lässt sich das Ergebnis nicht speichern. Passt dein Bogen zu keinem der eingebauten Layouts, versucht die App, die Kreise selbst zu finden. Wird jemand zweimal gescannt, warnt sie dich. Hast du eine Klassenliste als Excel oder CSV geladen, ergänzt sie anhand der Schülernummer, was auf dem Bogen fehlt: Name, Stufe oder Klasse.',
          hint: 'Tippe auf Fen Bilimleri (Naturwissenschaften) und ergänze die zwei Fragen anhand des Bogens.',
        },
        import: {
          kicker: 'Sammelimport',
          title: 'Importiere die ganze Klasse auf einmal.',
          items: [
            ['Vom Scanner', 'Wähle ein mehrseitiges PDF, mehrere Bilder oder einen Scanordner. Sauber gelesene Hefte A und B werden automatisch gespeichert, bereits gespeicherte Personen übersprungen, den Rest prüfst du.'],
            ['Vom Belegleser', 'Wähle die TXT-, DAT- oder CSV-Datei, die ein optischer Belegleser gespeichert hat. Die App findet die Spalten für Nummer, Name, Heft und Antworten und zeigt sie dir; gespeichert wird erst, wenn du auf Aktar (Importieren) tippst. Auch hier werden nur die Hefte A und B gespeichert.'],
            ['Beide LGS-Teile', 'Lies den sprachlichen und den mathematisch-naturwissenschaftlichen Bogen einzeln ein; die Schülernummer führt sie zusammen. Haben die Teile verschiedene Hefte, wird jeder mit seinem eigenen Schlüssel gewertet.'],
          ],
        },
        results: {
          kicker: 'Ergebnisse',
          title: 'Welche Frage war schwer, welche Klasse liegt vorn?',
          text: 'Die Rangliste folgt den gesamten Nettopunkten; suchen kannst du nach Name oder Nummer. Die Fragenanalyse zeigt die schwersten Fragen und die am häufigsten gewählte falsche Antwort, die Klassenanalyse den Abstand jedes Fachs zum Gesamtschnitt. Unter „Entwicklung“ stehen alle Prüfungen derselben Art einer Person untereinander. Für die AYT-Punktzahlen SAY, EA und SÖZ verknüpfst du eine TYT-Prüfung; sie zählt 40 %. Die Punktzahlen sind Schätzungen und ersetzen kein offizielles Ergebnis.',
          facts: [['100–500', 'Bereich der geschätzten Punktzahl'], ['10', 'schwerste Fragen nach Anteil richtiger Antworten']],
          hint: 'Tippe bei jemandem auf Gelişim (Entwicklung).',
        },
        card: {
          kicker: 'Ergebnisblatt und Listen',
          title: 'Ein Ergebnisblatt pro Person, auf einer Seite.',
          text: 'Das Blatt zeigt die gesamten Nettopunkte, Gesamt- und Klassenrang, die geschätzte Punktzahl, Klassen- und Gesamtschnitt und alle Antworten mit der Lösung. Ein einzelnes Blatt teilst du als PDF; alle zusammen teilst oder speicherst du in einem PDF. Die Ergebnisliste gibt es als Excel und als A4-PDF im Querformat. Ein Konto brauchst du nicht, die Daten bleiben auf dem Smartphone. Eine Sicherung gibt es nicht: Löschst du die App, sind auch die Daten weg.',
          facts: [['A4', 'eine Seite pro Person'], ['30', 'Personen auf jeder Seite des Listen-PDFs']],
          hint: 'Wähle einen Test und sieh dir die Antworten aus der Nähe an.',
        },
      },
    },
  },
  facts: {
    source: '0167c27babc9',
    text: `TYT, AYT ve LGS deneme kâğıtlarını okuyup net hesaplayan, her öğrenciye karne hazırlayan öğretmen uygulaması. Arayüzü Türkçe, Android 9 ve üstü.
- Net: TYT ve AYT’de 4, LGS’de 3 yanlış bir doğruyu götürür. Çift işaret yanlış sayılır, iptal edilen soru sayılmaz.
- Okutma: Önce A, B, C ya da D kitapçığının cevap anahtarını fotoğraftan, PDF’ten ya da elle eklersin. Sonra kâğıdı kamerayla taratır ya da fotoğrafını seçersin. Uygulama okuyamadığı soruyu tahmin etmez, sana sorar; doğruluk oranı açıklanmadı.
- Toplu aktarma: Çok sayfalı PDF, görüntüler, tarama klasörü ya da optik okuyucunun TXT, DAT, CSV dosyası; sorunsuz okunan A ve B kitapçıkları kaydedilir, kalan tarama sayfalarını sen kontrol edersin.
- LGS’nin sözel ve sayısal kâğıtları öğrenci numarasıyla birleşir. Excel ya da CSV sınıf listesi yüklersen kâğıtta eksik kalan ad, sınıf ve şube numaradan tamamlanır.
- Sonuçlar: Sıralama, soru ve şube analizi, öğrenci gelişimi, 100–500 arası tahmini puan. Puan resmî sonuç değildir.
- Raporlar: Her öğrenciye tek sayfa A4 karne (PDF); sonuç listesi Excel ve PDF.
- Hesap gerekmez, öğrenci kayıtları telefonda durur. Uygulamayı silersen kayıtlar da silinir; uygulama içinde yedek alma yok.`,
  },
};
