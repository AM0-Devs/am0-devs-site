// AM0 Devs geneli politikalar. Her politika TR ve EN olarak oluşturulur. `de` metni olanların Almanca sayfası da üretilir
// (gizlilik, çerez); ötekiler için Almanca site İngilizce sürüme bağlanır.
// `draft: true` olan sayfalar "Taslak" rozetiyle ve noindex ile yayımlanır. Ekip incelemesinden sonra
// `draft` değerini false yapın ve `updated` tarihini değiştirin.
// Metinler hukuki danışmanlık yerine geçmez; tüzel kişilik ve adres bilgisi site-content.mjs > company içindedir.
import { policyEmail as email } from './site-content.mjs';

const mail = `<a href="mailto:${email}">${email}</a>`;

export const policies = [
  {
    key: 'privacy',
    slug: { tr: 'gizlilik', en: 'privacy', de: 'datenschutz' },
    draft: true,
    updated: '2026-12-22',
    tr: {
      title: 'Gizlilik politikası',
      description: 'AM0 Devs web sitesinde, GitHub depolarımızda ve bize e-posta ile ulaştığında hangi verilerin işlendiğini açıklar.',
      sections: [
        ['Kapsam', [
          'Bu politika AM0 Devs web sitesini, GitHub’daki AM0-Devs organizasyonunu ve bize e-posta ile gönderdiğin başvuru ve talepleri kapsar. Her uygulamanın ve oyunun ayrı gizlilik metni <a href="{root}belgeler/">Politikalar ve belgeler</a> sayfasındadır. Veri sorumlusu AM0 Devs’tir.',
        ]],
        ['Bu web sitesi', [
          'Sitede hesap, reklam ve analiz aracı yoktur. İletişim formuna yazdıkların hiçbir sunucuya gönderilmez; form yalnız e-posta uygulamanda dolu bir taslak açar. Yazı tipleri ve görseller bu siteden yüklenir, üçüncü taraf betik çalışmaz. “E-postayı kopyala” düğmesi adresi yalnızca cihazının panosuna yazar.',
          'Tema ve erişilebilirlik seçimlerin tarayıcında saklanır. İnsan doğrulamasını geçtiğinde 2 saatlik bir güvenlik çerezi alırsın. Hepsi <a href="{root}belgeler/cerezler/">çerez beyanında</a> tek tek yazar.',
          'Site Google’ın Firebase Hosting hizmetinde, bir kopyası da GitHub Pages üzerinde barındırılır. Google ve GitHub, hizmeti sunmak ve güvenliği sağlamak için ziyaretçinin IP adresi ve tarayıcı bilgisi gibi sunucu kayıtları tutabilir. Biz bu kayıtları ziyaretçileri tanımak veya izlemek için kullanmayız. Ayrıntılar için <a href="https://firebase.google.com/support/privacy">Firebase gizlilik bilgilerine</a> ve <a href="https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement">GitHub Gizlilik Bildirimi</a>’ne bakabilirsin.',
        ]],
        ['İnsan doğrulaması ve Zero sohbeti', [
          'İletişim formunu veya sohbeti açmak için düğmeye bastığında tarayıcın Google Cloud’daki sunucumuza bir doğrulama isteği gönderir. İstekte tek kullanımlık bir kod, düğmeye basma biçimin ve basma süresi bulunur; formdaki bilgiler bulunmaz. Sohbet ve sunucu doğrulaması sitenin GitHub Pages kopyasında çalışmaz.',
          'Kötüye kullanımı önlemek için aynı ağdan ve aynı oturumdan gelen istekleri sayarız. Sayaçlar Google’ın Firestore veritabanında durur. IP adresin oraya yazılmaz; yerine adresten gizli bir anahtarla üretilen kod yazılır. Bir sayaç en geç 25 saat sonra silinecekler arasına girer, Google’ın silmesi bundan biraz daha uzun sürebilir.',
          'Zero’ya yazdığın ileti, konuşmanın son bölümüyle birlikte (en çok 6 ileti) yanıt üretmesi için yapay zekâ hizmeti Anthropic’e gönderilir. Bu isteğe IP adresini veya çerezini eklemeyiz. İletileri ve yanıtları sunucumuzda saklamayız; konuşma yalnız açık sayfada durur ve sayfadan ayrılınca silinir. Sohbete kişisel bilgi yazma.',
          'Sunucumuz sohbet isteklerinin dilini, ileti sayısını, son iletinin uzunluğunu, sonucunu ve maliyetini kaydeder. İletinin içeriği ve IP adresin bu kayda girmez. Google Cloud’un kendi istek kayıtlarında IP adresin ve tarayıcı bilgin bulunabilir.',
        ]],
        ['GitHub depolarımız', [
          'Kaynak kodumuz ve ekip çalışmamız GitHub’daki AM0-Devs organizasyonundadır. Bir depoda issue, pull request, yorum veya commit gönderdiğinde GitHub kullanıcı adın, profilindeki herkese açık bilgiler ve gönderdiğin içerik o depoda saklanır. Herkese açık depolarda bunları herkes görebilir.',
          'Bu verileri GitHub kendi <a href="https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement">gizlilik bildirimine</a> göre işler. Katkılar depo geçmişinin parçası olarak kalır. Yanlışlıkla kişisel bilgi paylaştıysan bize yaz, ilgili yorumu veya içeriği düzenleriz ya da kaldırırız.',
        ]],
        ['E-posta ile başvurular ve talepler', [
          `Sitedeki iletişim bağlantıları e-posta uygulamanda konusu hazır bir ileti açar; sen göndermeden bize bir şey ulaşmaz. ${mail} adresine yazdığında e-posta adresini, adını, mesajını ve eklediğin dosyaları (örneğin özgeçmiş veya portfolyo) yalnızca sana cevap vermek ve başvurunu ya da talebini değerlendirmek için kullanırız.`,
          'Yazışmalar e-posta sağlayıcımız Google’ın Gmail hizmetinde saklanır. Talep sonuçlanana kadar tutulur. Sonuçlandığında, sürmekte olan bir çalışma için gerekmiyorsa sileriz. Daha önce silinmesini istersen sileriz.',
        ]],
        ['Test katılımı ve Google Play', [
          'Bir uygulamanın test sürümüne katılmak istediğinde, seni Google Play Console’da test kullanıcısı olarak eklemek için Google hesabının e-posta adresini kullanırız. Test programına Google Play’in kendi koşulları uygulanır ve test sırasında Google Play, uygulamanın gizlilik metninde yazan verileri işler.',
          'Test bittiğinde veya istediğin anda adresini test listesinden çıkarırız. Test geri bildirimin, bir hatayı düzeltmek için gerektiği sürece saklanır.',
        ]],
        ['Paylaşım', [
          'Bu bilgileri satmayız ve reklam amacıyla kullanmayız. Yalnızca yukarıda adı geçen hizmet sağlayıcılar bu verileri işler: Google, GitHub ve sohbet iletileri için Anthropic. Bu sağlayıcıların sunucuları yurt dışında olabilir.',
        ]],
        ['Hakların', [
          `Hakkında hangi bilgileri tuttuğumuzu öğrenmek, düzeltilmesini veya silinmesini istemek için ${mail} adresine yaz. Türkiye’de 6698 sayılı KVKK, Avrupa Birliği’nde GDPR kapsamındaki haklarını kullanabilirsin. Ayrıntılar <a href="{root}belgeler/kvkk-aydinlatma/">KVKK aydınlatma metninde</a>.`,
        ]],
        ['Değişiklikler', [
          'Bu politikayı değiştirdiğimizde sayfanın üstündeki tarihi güncelleriz.',
        ]],
      ],
    },
    en: {
      title: 'Privacy policy',
      description: 'What data is processed on the AM0 Devs website, in our GitHub repositories, and when you email us.',
      sections: [
        ['Scope', [
          'This policy covers the AM0 Devs website, the AM0-Devs organization on GitHub, and the applications and requests you send us by email. Each app and game has its own privacy notice on the <a href="{root}en/documents/">Policies and documents</a> page. AM0 Devs is the data controller.',
        ]],
        ['This website', [
          'The site has no accounts, ads, or analytics. What you type in the contact form isn’t sent to any server; the form only opens a prefilled draft in your email app. Fonts and images load from this site, and no third-party scripts run. The “Copy email” button only writes the address to your device’s clipboard.',
          'Your theme and accessibility choices are kept in your browser. When you pass the human check, you get a security cookie that lasts 2 hours. The <a href="{root}en/documents/cookies/">cookie statement</a> lists each of these.',
          'The site is hosted on Google’s Firebase Hosting, with a copy on GitHub Pages. Google and GitHub may keep server logs such as visitor IP addresses and browser details to run and secure the service. We don’t use these logs to identify or track visitors. See <a href="https://firebase.google.com/support/privacy">Privacy and Security in Firebase</a> and the <a href="https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement">GitHub General Privacy Statement</a> for details.',
        ]],
        ['Human check and Zero chat', [
          'When you press the button to open the contact form or the chat, your browser sends a verification request to our server on Google Cloud. The request contains a one-time code, how you pressed the button, and for how long; it contains nothing from the form. The chat and the server check don’t run on the GitHub Pages copy of this site.',
          'To prevent abuse, we count requests from the same network and the same session. The counters are kept in Google’s Firestore database. Your IP address isn’t written there; we write a code derived from it with a secret key instead. A counter is due for deletion after 25 hours at most, and Google may take a little longer to delete it.',
          'What you write to Zero is sent to the AI service Anthropic, together with the latest part of the conversation (6 messages at most), to generate a reply. We don’t add your IP address or cookie to that request. We don’t store messages or replies on our server; the conversation exists only on the open page and is gone when you leave it. Don’t include personal information in the chat.',
          'For chat requests, our server logs the language, the number of messages, the length of the last message, the result, and the cost. The message content and your IP address aren’t part of this log. Google Cloud’s own request logs may contain your IP address and browser details.',
        ]],
        ['Our GitHub repositories', [
          'Our source code and team work live in the AM0-Devs organization on GitHub. When you open an issue or pull request, comment, or push a commit to one of our repositories, your GitHub username, your public profile details, and what you submit are stored in that repository. In public repositories, anyone can see them.',
          'GitHub processes this data under its own <a href="https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement">privacy statement</a>. Contributions stay in the repository history. If you shared personal information by mistake, email us and we’ll edit or remove the comment or content.',
        ]],
        ['Applications and requests by email', [
          `Contact links on this site open a message with a prefilled subject in your email app; nothing reaches us until you send it. When you email ${mail}, we use your email address, name, message, and any attachments (such as a CV or portfolio) only to reply and to review your application or request.`,
          'Messages are stored in Gmail, our email provider’s service from Google. We keep them until the request is resolved. Once it is resolved, we delete them unless they are needed for ongoing work. If you ask us to delete them sooner, we will.',
        ]],
        ['Testing and Google Play', [
          'If you want to join an app’s test version, we use your Google account email address to add you as a tester in the Google Play Console. Google Play’s own terms apply to the test program, and during the test Google Play processes the data described in that app’s privacy notice.',
          'We remove your address from the tester list when the test ends or whenever you ask. Your test feedback is kept as long as needed to fix the issue it reports.',
        ]],
        ['Sharing', [
          'We don’t sell this information or use it for advertising. Only the service providers named above process it: Google, GitHub, and, for chat messages, Anthropic. Their servers may be outside your country.',
        ]],
        ['Your rights', [
          `Email ${mail} to find out what we hold about you or to ask for it to be corrected or deleted. You can exercise your rights under Türkiye’s data protection law (KVKK) or, in the European Union, the GDPR. See the <a href="{root}en/documents/kvkk-notice/">KVKK privacy notice</a> for details.`,
        ]],
        ['Changes', [
          'When we change this policy, we update the date at the top of the page.',
        ]],
      ],
    },
    de: {
      title: 'Datenschutzerklärung',
      description: 'Welche Daten auf der Website von AM0 Devs, in unseren GitHub-Repositorys und bei E-Mails an uns verarbeitet werden.',
      sections: [
        ['Geltungsbereich', [
          'Diese Erklärung gilt für die Website von AM0 Devs, die Organisation AM0-Devs auf GitHub und für Bewerbungen und Anfragen, die du uns per E-Mail schickst. Jede App und jedes Spiel hat eigene Datenschutzhinweise auf der Seite <a href="{root}de/dokumente/">Richtlinien und Dokumente</a>. Verantwortlich für die Verarbeitung ist AM0 Devs.',
        ]],
        ['Diese Website', [
          'Die Website hat keine Konten, keine Werbung und keine Analysewerkzeuge. Was du in das Kontaktformular eingibst, wird an keinen Server gesendet; das Formular öffnet nur einen ausgefüllten Entwurf in deinem Mailprogramm. Schriften und Bilder kommen von dieser Website, Skripte von Dritten laufen nicht. Die Schaltfläche zum Kopieren der E-Mail-Adresse schreibt die Adresse nur in die Zwischenablage deines Geräts.',
          'Deine Auswahl für Design und Barrierefreiheit bleibt in deinem Browser. Wenn du bestätigst, dass du ein Mensch bist, bekommst du ein Sicherheits-Cookie, das 2 Stunden gilt. Der <a href="{root}de/dokumente/cookies/">Cookie-Hinweis</a> führt alles einzeln auf.',
          'Die Website liegt bei Firebase Hosting von Google, eine Kopie bei GitHub Pages. Google und GitHub können Serverprotokolle wie IP-Adressen und Browserangaben speichern, um den Dienst zu betreiben und zu schützen. Wir nutzen diese Protokolle nicht, um Besucher zu erkennen oder zu verfolgen. Einzelheiten stehen in den <a href="https://firebase.google.com/support/privacy">Datenschutzinformationen von Firebase</a> und in der <a href="https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement">Datenschutzerklärung von GitHub</a>.',
        ]],
        ['Bestätigung und Chat mit Zero', [
          'Vor dem Kontaktformular und dem Chat bestätigst du per Schaltfläche, dass du ein Mensch bist. Dabei sendet dein Browser eine Prüfanfrage an unseren Server bei Google Cloud. Sie enthält einen einmaligen Code, die Art, wie du gedrückt hast, und die Dauer, aber nichts aus dem Formular. Auf der Kopie bei GitHub Pages gibt es weder den Chat noch die Prüfung durch den Server.',
          'Um Missbrauch zu verhindern, zählen wir Anfragen aus demselben Netz und derselben Sitzung. Die Zähler liegen in der Datenbank Firestore von Google. Deine IP-Adresse steht dort nicht; stattdessen speichern wir einen Code, der mit einem geheimen Schlüssel aus ihr berechnet wird. Ein Zähler wird nach höchstens 25 Stunden zum Löschen freigegeben, das Löschen durch Google kann etwas länger dauern.',
          'Was du Zero schreibst, wird zusammen mit dem letzten Teil des Gesprächs (höchstens 6 Nachrichten) an den KI-Dienst Anthropic gesendet, der die Antwort erzeugt. Deine IP-Adresse und dein Cookie fügen wir nicht hinzu. Nachrichten und Antworten speichern wir nicht auf unserem Server; das Gespräch besteht nur auf der geöffneten Seite und ist weg, wenn du sie verlässt. Gib im Chat keine persönlichen Daten ein.',
          'Zu Chat-Anfragen protokolliert unser Server Sprache, Anzahl der Nachrichten, Länge der letzten Nachricht, Ergebnis und Kosten. Der Inhalt der Nachricht und deine IP-Adresse gehören nicht dazu. Die eigenen Anfrageprotokolle von Google Cloud können deine IP-Adresse und Browserangaben enthalten.',
        ]],
        ['Unsere GitHub-Repositorys', [
          'Unser Quellcode und unsere Teamarbeit liegen in der Organisation AM0-Devs auf GitHub. Wenn du in einem Repository ein Issue, einen Pull Request, einen Kommentar oder einen Commit einreichst, werden dein GitHub-Benutzername, die öffentlichen Angaben deines Profils und dein Beitrag dort gespeichert. In öffentlichen Repositorys kann das jeder sehen.',
          'GitHub verarbeitet diese Daten nach der eigenen <a href="https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement">Datenschutzerklärung</a>. Beiträge bleiben Teil des Repository-Verlaufs. Hast du versehentlich persönliche Daten geteilt, schreib uns; wir bearbeiten oder entfernen den Kommentar oder Inhalt.',
        ]],
        ['Bewerbungen und Anfragen per E-Mail', [
          `Kontaktlinks auf dieser Website öffnen in deinem Mailprogramm eine Nachricht mit fertigem Betreff; bei uns kommt erst etwas an, wenn du sie abschickst. Wenn du an ${mail} schreibst, verwenden wir deine E-Mail-Adresse, deinen Namen, deine Nachricht und Anhänge (etwa Lebenslauf oder Portfolio) nur, um dir zu antworten und deine Bewerbung oder Anfrage zu prüfen.`,
          'Nachrichten liegen in Gmail, dem Dienst unseres E-Mail-Anbieters Google. Wir bewahren sie auf, bis die Anfrage erledigt ist. Danach löschen wir sie, sofern sie nicht für eine laufende Arbeit nötig sind. Auf deinen Wunsch löschen wir sie früher.',
        ]],
        ['Tests und Google Play', [
          'Wenn du an der Testversion einer App teilnehmen möchtest, verwenden wir die E-Mail-Adresse deines Google-Kontos, um dich in der Google Play Console als Tester einzutragen. Für das Testprogramm gelten die Bedingungen von Google Play, und während des Tests verarbeitet Google Play die Daten, die in den Datenschutzhinweisen der App stehen.',
          'Wir entfernen deine Adresse aus der Testerliste, wenn der Test endet oder sobald du es verlangst. Dein Feedback bewahren wir auf, solange es zum Beheben des gemeldeten Fehlers nötig ist.',
        ]],
        ['Weitergabe', [
          'Wir verkaufen diese Daten nicht und nutzen sie nicht für Werbung. Nur die oben genannten Dienstleister verarbeiten sie: Google, GitHub und, für Chatnachrichten, Anthropic. Ihre Server können außerhalb deines Landes stehen.',
        ]],
        ['Deine Rechte', [
          `Schreib an ${mail}, wenn du wissen möchtest, welche Daten wir über dich haben, oder wenn du sie berichtigen oder löschen lassen willst. In der Europäischen Union kannst du deine Rechte nach der DSGVO ausüben, in der Türkei die Rechte nach dem Datenschutzgesetz KVKK. Einzelheiten dazu stehen in den <a href="{root}en/documents/kvkk-notice/" hreflang="en">KVKK-Hinweisen auf Englisch</a>.`,
        ]],
        ['Änderungen', [
          'Wenn wir diese Erklärung ändern, aktualisieren wir das Datum oben auf der Seite.',
        ]],
      ],
    },
  },
  {
    key: 'kvkk',
    slug: { tr: 'kvkk-aydinlatma', en: 'kvkk-notice' },
    draft: true,
    updated: '2026-12-22',
    tr: {
      title: 'KVKK aydınlatma metni',
      description: 'AM0 Devs web sitesi ve iletişim kanalları için 6698 sayılı Kanun kapsamında aydınlatma metni.',
      sections: [
        ['Veri sorumlusu', [
          'Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu’nun 10. maddesi uyarınca veri sorumlusu sıfatıyla {company} tarafından hazırlanmıştır. İletişim: ' + mail + '.',
        ]],
        ['İşlenen veriler ve amaçlar', [
          '<strong>İletişim verileri</strong> (ad, e-posta adresi, mesaj içeriği): sorularına cevap vermek, iş birliği taleplerini değerlendirmek.',
          '<strong>Başvuru ve test katılım verileri</strong> (başvuruda paylaştığın bilgiler ve dosyalar, test için Google hesabı e-posta adresi): başvuruyu değerlendirmek ve seni Google Play’de test kullanıcısı olarak eklemek. Talep sonuçlanana veya test bitene kadar tutulur.',
          '<strong>GitHub katkı verileri</strong> (kullanıcı adı, issue, pull request ve yorum içerikleri): depolarımızda birlikte çalışmak. Bu veriler GitHub’da depo geçmişinin parçası olarak kalır.',
          '<strong>Sohbet iletileri</strong> (Zero’ya yazdıkların): yanıt üretmek için Anthropic’e gönderilir. Sunucumuzda saklamayız.',
          '<strong>İşlem güvenliği verileri</strong> (IP adresi gibi teknik kayıtlar, IP adresinden üretilen istek sayaçları, oturum çerezi): sitenin barındırıldığı Google ve GitHub, hizmeti sunmak ve güvenliğini sağlamak için; biz, insan doğrulamasında ve sohbette kötüye kullanımı önlemek için işleriz. Sayaçlar en geç 25 saat sonra silinecekler arasına girer, Google’ın silmesi bundan biraz daha uzun sürebilir. Çerez 2 saat geçerlidir.',
        ]],
        ['Hukuki sebep ve toplama yöntemi', [
          'Veriler, bize e-posta göndermen, GitHub depolarımıza katkı vermen, sitedeki insan doğrulamasını kullanman ve Zero’ya yazman yoluyla elektronik ortamda toplanır. İletişim verileri Kanun’un 5/2-c (sözleşmenin kurulması veya ifası) ve 5/2-f (meşru menfaat) bentlerine dayanılarak işlenir.',
        ]],
        ['Aktarım', [
          'Veriler, e-posta ve barındırma hizmeti aldığımız sağlayıcıların yurt dışındaki sunucularında saklanabilir. Bu aktarım Kanun’un 9. maddesine uygun şekilde yapılır.',
          'Zero’ya yazdığın iletiler yanıt üretmesi için Anthropic’e aktarılır. Verilerini bu sağlayıcılar dışında bir üçüncü kişiyle paylaşmayız.',
        ]],
        ['Hakların', [
          'Kanun’un 11. maddesi uyarınca verilerinin işlenip işlenmediğini öğrenme, bilgi talep etme, düzeltilmesini veya silinmesini isteme, aktarıldığı kişileri öğrenme, itiraz etme ve zararının giderilmesini talep etme haklarına sahipsin. Başvurunu ' + mail + ' adresine gönderebilirsin. Başvurular en geç 30 gün içinde ücretsiz olarak sonuçlandırılır.',
          'Ayrıntılı bilgi için <a href="https://www.kvkk.gov.tr/">Kişisel Verileri Koruma Kurumu</a> sitesine bakabilirsin.',
        ]],
      ],
    },
    en: {
      title: 'KVKK privacy notice',
      description: 'Privacy notice for the AM0 Devs website and contact channels under Türkiye’s Law No. 6698 (KVKK).',
      sections: [
        ['Data controller', [
          'This notice is provided by {company} as data controller under Article 10 of Türkiye’s Personal Data Protection Law No. 6698 (KVKK). Contact: ' + mail + '.',
        ]],
        ['Data we process and why', [
          '<strong>Contact data</strong> (name, email address, message content): to answer your questions and to review collaboration requests.',
          '<strong>Application and testing data</strong> (what you share in an application, attachments, and your Google account email for testing): to review the application and to add you as a tester on Google Play. Kept until the request is resolved or the test ends.',
          '<strong>GitHub contribution data</strong> (username, issue, pull request, and comment content): to work together in our repositories. This data stays on GitHub as part of the repository history.',
          '<strong>Chat messages</strong> (what you write to Zero): sent to Anthropic to generate a reply. We don’t store them on our server.',
          '<strong>Security data</strong> (technical logs such as IP addresses, request counters derived from the IP address, and the session cookie): processed by Google and GitHub, which host this site, to run and secure the service, and by us to prevent abuse of the human check and the chat. Counters are due for deletion after 25 hours at most, and Google may take a little longer to delete them. The cookie is valid for 2 hours.',
        ]],
        ['Legal basis and collection', [
          'Data is collected electronically when you email us, contribute to our GitHub repositories, use the human check on this site, or write to Zero. Contact data is processed under Article 5/2-c (establishing or performing a contract) and 5/2-f (legitimate interest) of the Law.',
        ]],
        ['Transfers', [
          'Data may be stored on servers abroad operated by our email and hosting providers. Such transfers comply with Article 9 of the Law.',
          'What you write to Zero is transferred to Anthropic to generate a reply. We don’t share your data with any third party other than these providers.',
        ]],
        ['Your rights', [
          'Under Article 11 of the Law, you have the right to learn whether your data is processed, request information, ask for correction or deletion, learn who it was transferred to, object, and claim compensation. Send your request to ' + mail + '. Requests are answered free of charge within 30 days.',
          'For more information, visit the <a href="https://www.kvkk.gov.tr/">Personal Data Protection Authority</a>.',
        ]],
      ],
    },
  },
  {
    key: 'cookies',
    slug: { tr: 'cerezler', en: 'cookies', de: 'cookies' },
    draft: true,
    updated: '2026-12-23',
    tr: {
      title: 'Çerez beyanı',
      description: 'AM0 Devs web sitesinde çerez ve benzeri teknolojilerin kullanımı.',
      sections: [
        ['Kullandığımız tek çerez', [
          'Site yalnız <code>__session</code> adlı güvenlik çerezini kullanır. Bu çerez, iletişim formunu veya Zero sohbetini açarken insan doğrulamasını geçtiğinde verilir ve 2 saat sonra geçerliliğini yitirir.',
          'İçinde rastgele bir oturum numarası, bitiş zamanı ve bizim imzamız vardır; adın, e-postan veya IP adresin yoktur. Tarayıcın onu yalnız doğrulama ve sohbet isteklerinde sunucumuza gönderir. Sohbetin kötüye kullanılmasını önlemeye yarar.',
          'Reklam veya analiz çerezi, piksel ve izleme betiği kullanmayız.',
        ]],
        ['Tarayıcında saklanan diğer kayıtlar', [
          '<code>am0-theme</code>: tema menüsünden seçtiğin tema (AM0, Beyaz ya da Karanlık). Sen silene kadar kalır.',
          '<code>am0-a11y</code>: erişilebilirlik menüsündeki seçimlerin. Sen silene kadar kalır.',
          '<code>am0-verified</code>: bu sekmede doğrulamayı geçtiğin bilgisi. Sekme kapanınca silinir.',
          '<code>am0-session</code>: güvenlik çerezinin bitiş zamanı. Sekme kapanınca silinir.',
        ]],
        ['Silme ve onay', [
          'Bu dört kayıt çerez değildir ve sunucuya gönderilmez. Çerezi ve kayıtları izleme için kullanmayız. Hepsini tarayıcının site verilerini silerek kaldırabilirsin. Kullandığın özelliğin çalışması için gerekli olduklarından onay istemiyoruz.',
        ]],
        ['Dış bağlantılar', [
          'Google Play, GitHub ve LinkedIn gibi sitelere verdiğimiz bağlantılara tıkladığında o sitelerin kendi çerez politikaları geçerli olur.',
        ]],
        ['Uygulamalar', [
          'Bu beyan yalnızca web sitesini kapsar. TiltMatch ve Sprout’ta Google AdMob reklamları vardır; reklam kimliği ve kişiselleştirme tercihleri her uygulamanın kendi gizlilik metninde anlatılır. Tüm uygulama metinleri <a href="{root}belgeler/">Politikalar ve belgeler</a> sayfasındadır.',
        ]],
      ],
    },
    en: {
      title: 'Cookie statement',
      description: 'How the AM0 Devs website uses cookies and similar technologies.',
      sections: [
        ['The one cookie we use', [
          'The site uses a single security cookie named <code>__session</code>. You get it when you pass the human check to open the contact form or the Zero chat, and it expires after 2 hours.',
          'It contains a random session number, an expiry time, and our signature; it doesn’t contain your name, email address, or IP address. Your browser sends it to our server only with verification and chat requests. It helps prevent abuse of the chat.',
          'We don’t use advertising or analytics cookies, tracking pixels, or tracking scripts.',
        ]],
        ['Other data kept in your browser', [
          '<code>am0-theme</code>: the theme you pick in the theme menu (AM0, Light or Dark). Kept until you delete it.',
          '<code>am0-a11y</code>: your choices in the accessibility menu. Kept until you delete them.',
          '<code>am0-verified</code>: that you passed the check in this tab. Deleted when the tab closes.',
          '<code>am0-session</code>: when the security cookie expires. Deleted when the tab closes.',
        ]],
        ['Deletion and consent', [
          'These four entries aren’t cookies and aren’t sent to a server. We don’t use the cookie or the entries for tracking. You can remove all of them by clearing the site’s data in your browser. Because the features you use need them to work, we don’t ask for consent.',
        ]],
        ['External links', [
          'When you follow a link to sites such as Google Play, GitHub, or LinkedIn, their own cookie policies apply.',
        ]],
        ['Apps', [
          'This statement covers the website only. TiltMatch and Sprout show Google AdMob ads; the advertising ID and personalization choices are explained in each app’s own privacy notice. All app notices are on the <a href="{root}en/documents/">Policies and documents</a> page.',
        ]],
      ],
    },
    de: {
      title: 'Cookie-Hinweis',
      description: 'Wie die Website von AM0 Devs Cookies und ähnliche Techniken nutzt.',
      sections: [
        ['Unser einziges Cookie', [
          'Die Website nutzt ein einziges Sicherheits-Cookie mit dem Namen <code>__session</code>. Du bekommst es, wenn du vor dem Kontaktformular oder dem Chat mit Zero bestätigst, dass du ein Mensch bist. Es läuft nach 2 Stunden ab.',
          'Es enthält eine zufällige Sitzungsnummer, den Ablaufzeitpunkt und unsere Signatur, aber weder deinen Namen noch deine E-Mail-Adresse oder IP-Adresse. Dein Browser sendet es nur bei Prüf- und Chat-Anfragen an unseren Server. Es hilft, Missbrauch des Chats zu verhindern.',
          'Werbe- und Analyse-Cookies, Zählpixel und Tracking-Skripte nutzen wir nicht.',
        ]],
        ['Weitere Einträge in deinem Browser', [
          '<code>am0-theme</code>: das Design, das du im Design-Menü auswählst (AM0, Hell oder Dunkel). Bleibt, bis du es löschst.',
          '<code>am0-a11y</code>: deine Auswahl im Barrierefreiheit-Menü. Bleibt, bis du sie löschst.',
          '<code>am0-verified</code>: dass du die Bestätigung in diesem Tab abgeschlossen hast. Wird beim Schließen des Tabs gelöscht.',
          '<code>am0-session</code>: wann das Sicherheits-Cookie abläuft. Wird beim Schließen des Tabs gelöscht.',
        ]],
        ['Löschen und Einwilligung', [
          'Diese vier Einträge sind keine Cookies und werden an keinen Server gesendet. Weder das Cookie noch die Einträge dienen dem Tracking. Du kannst alles entfernen, indem du die Websitedaten in deinem Browser löschst. Weil die Funktionen, die du nutzt, sie brauchen, fragen wir nicht nach einer Einwilligung.',
        ]],
        ['Externe Links', [
          'Wenn du einem Link zu Google Play, GitHub oder LinkedIn folgst, gelten die Cookie-Richtlinien dieser Websites.',
        ]],
        ['Apps', [
          'Dieser Hinweis gilt nur für die Website. TiltMatch und Sprout zeigen Werbung über Google AdMob; Werbe-ID und Einstellungen zur Personalisierung erklären die Datenschutzhinweise der jeweiligen App. Alle App-Texte findest du unter <a href="{root}de/dokumente/">Richtlinien und Dokumente</a>.',
        ]],
      ],
    },
  },
  {
    key: 'conduct',
    slug: { tr: 'davranis-kurallari', en: 'code-of-conduct' },
    draft: true,
    updated: '2026-12-15',
    tr: {
      title: 'Davranış kuralları',
      description: 'AM0 Devs ekibi, katkı verenler ve topluluğumuz için ortak davranış kuralları.',
      sections: [
        ['Kimleri kapsar', [
          'Bu kurallar ekip üyelerimiz, katkı verenler ve GitHub ile LinkedIn topluluğumuzda yer alan herkes için geçerlidir.',
        ]],
        ['Beklediğimiz davranışlar', [
          'Herkese saygılı ve nazik davran. Farklı görüşlere ve deneyim seviyelerine açık ol.',
          'Yapıcı geri bildirim ver ve al. Eleştiriyi kişiye değil işe yönelt.',
          'Kullanıcı verisine, gizli bilgilere ve paylaşılan hesaplara özen göster.',
        ]],
        ['Kabul etmediğimiz davranışlar', [
          'Taciz, ayrımcılık, hakaret ve tehdit.',
          'Başkalarının kişisel bilgilerini izinsiz paylaşmak.',
          'Başkasına ait kod, görsel veya içeriği izinsiz kullanmak.',
        ]],
        ['Bildirim', [
          `Bir ihlal gördüğünde ${mail} adresine yaz. Bildirimler gizli tutulur ve ekip yöneticileri tarafından değerlendirilir. Kuralları ihlal edenler uyarılabilir veya topluluktan çıkarılabilir.`,
        ]],
      ],
    },
    en: {
      title: 'Code of conduct',
      description: 'Shared rules of conduct for the AM0 Devs team, contributors, and community.',
      sections: [
        ['Who it applies to', [
          'These rules apply to our team members, contributors, and everyone in our GitHub and LinkedIn community.',
        ]],
        ['What we expect', [
          'Be respectful and kind. Stay open to different views and experience levels.',
          'Give and receive constructive feedback. Critique the work, not the person.',
          'Take care with user data, confidential information, and shared accounts.',
        ]],
        ['What we don’t accept', [
          'Harassment, discrimination, insults, and threats.',
          'Sharing other people’s personal information without permission.',
          'Using someone else’s code, images, or content without permission.',
        ]],
        ['Reporting', [
          `If you see a violation, email ${mail}. Reports are kept confidential and reviewed by team leads. People who break these rules may be warned or removed from the community.`,
        ]],
      ],
    },
  },
  {
    key: 'security',
    slug: { tr: 'guvenlik', en: 'security' },
    draft: true,
    updated: '2026-12-09',
    tr: {
      title: 'Güvenlik açığı bildirimi',
      description: 'Uygulamalarımızda veya sitemizde bulduğun bir güvenlik açığını bize nasıl bildirebileceğin.',
      sections: [
        ['Nasıl bildirilir', [
          `Açığı ${mail} adresine “Güvenlik” konu başlığıyla gönder. Etkilenen uygulamayı ve sürümü, açığı yeniden üretme adımlarını ve olası etkisini yaz.`,
        ]],
        ['Bizden ne beklemelisin', [
          'Bildirimini aldığımızı birkaç iş günü içinde onaylarız, inceleme süresince seni bilgilendiririz ve düzeltme yayımlandığında haber veririz. İstersen düzeltme notunda adına teşekkür ederiz.',
        ]],
        ['Lütfen yapma', [
          'Başka kullanıcıların verilerine erişme, verileri değiştirme veya silme.',
          'Hizmeti aksatacak yük testleri veya sosyal mühendislik girişimleri.',
          'Açığı düzeltilmeden önce herkese açık paylaşma.',
        ]],
      ],
    },
    en: {
      title: 'Security disclosure',
      description: 'How to report a security vulnerability you found in our apps or website.',
      sections: [
        ['How to report', [
          `Email ${mail} with “Security” in the subject. Include the affected app and version, steps to reproduce, and the possible impact.`,
        ]],
        ['What to expect', [
          'We confirm receipt within a few business days, keep you updated while we investigate, and let you know when a fix ships. If you like, we’ll credit you in the release notes.',
        ]],
        ['Please don’t', [
          'Access, change, or delete other users’ data.',
          'Run load tests that disrupt the service or attempt social engineering.',
          'Disclose the issue publicly before it’s fixed.',
        ]],
      ],
    },
  },
];
