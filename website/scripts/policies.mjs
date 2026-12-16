// AM0 Devs geneli politikalar. Her politika TR ve EN olarak oluşturulur; Almanca sayfa İngilizce sürüme bağlanır.
// `draft: true` olan sayfalar "Taslak" rozetiyle ve noindex ile yayımlanır. Ekip incelemesinden sonra
// `draft` değerini false yapın ve `updated` tarihini değiştirin.
// Metinler hukuki danışmanlık yerine geçmez; tüzel kişilik ve adres bilgisi site-content.mjs > company içindedir.
import { email } from './site-content.mjs';

const mail = `<a href="mailto:${email}">${email}</a>`;

export const policies = [
  {
    key: 'privacy',
    slug: { tr: 'gizlilik', en: 'privacy' },
    draft: true,
    updated: '2026-12-16',
    tr: {
      title: 'Gizlilik politikası',
      description: 'AM0 Devs web sitesinde, GitHub depolarımızda ve bize e-posta ile ulaştığında hangi verilerin işlendiğini açıklar.',
      sections: [
        ['Kapsam', [
          'Bu politika AM0 Devs web sitesini, GitHub’daki AM0-Devs organizasyonunu ve bize e-posta ile gönderdiğin başvuru ve talepleri kapsar. Her uygulamanın ve oyunun ayrı gizlilik metni <a href="{root}belgeler/">Politikalar ve belgeler</a> sayfasındadır. Veri sorumlusu AM0 Devs’tir.',
        ]],
        ['Bu web sitesi', [
          'Sitede hesap, reklam, analiz aracı veya çerez yoktur. İletişim formu veri saklamaz ve göndermez; yalnız e-posta uygulamanda dolu bir taslak açar. Tema tercihin yalnız bu cihazda, tarayıcının yerel depolamasında <code>am0-theme</code> anahtarıyla tutulur. Yazı tipleri ve görseller bu siteden yüklenir, üçüncü taraf betik çalışmaz. “E-postayı kopyala” düğmesi adresi yalnızca cihazının panosuna yazar.',
          'Site Google’ın Firebase Hosting hizmetinde, bir kopyası da GitHub Pages üzerinde barındırılır. Google ve GitHub, hizmeti sunmak ve güvenliği sağlamak için ziyaretçinin IP adresi ve tarayıcı bilgisi gibi sunucu kayıtları tutabilir. Biz bu kayıtları ziyaretçileri tanımak veya izlemek için kullanmayız. Ayrıntılar için <a href="https://firebase.google.com/support/privacy">Firebase gizlilik bilgilerine</a> ve <a href="https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement">GitHub Gizlilik Bildirimi</a>’ne bakabilirsin.',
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
          'Bu bilgileri satmayız ve reklam amacıyla kullanmayız. Yalnızca yukarıda adı geçen hizmet sağlayıcılar (Google ve GitHub) bu verileri işler. Bu sağlayıcıların sunucuları yurt dışında olabilir.',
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
          'The site has no accounts, ads, analytics, or cookies. The contact form doesn’t store or send anything; it only opens a prefilled draft in your email app. Your theme choice is kept only on this device, in your browser’s local storage under the key <code>am0-theme</code>. Fonts and images load from this site, and no third-party scripts run. The “Copy email” button only writes the address to your device’s clipboard.',
          'The site is hosted on Google’s Firebase Hosting, with a copy on GitHub Pages. Google and GitHub may keep server logs such as visitor IP addresses and browser details to run and secure the service. We don’t use these logs to identify or track visitors. See <a href="https://firebase.google.com/support/privacy">Privacy and Security in Firebase</a> and the <a href="https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement">GitHub General Privacy Statement</a> for details.',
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
          'We don’t sell this information or use it for advertising. Only the service providers named above (Google and GitHub) process it. Their servers may be outside your country.',
        ]],
        ['Your rights', [
          `Email ${mail} to find out what we hold about you or to ask for it to be corrected or deleted. You can exercise your rights under Türkiye’s data protection law (KVKK) or, in the European Union, the GDPR. See the <a href="{root}en/documents/kvkk-notice/">KVKK privacy notice</a> for details.`,
        ]],
        ['Changes', [
          'When we change this policy, we update the date at the top of the page.',
        ]],
      ],
    },
  },
  {
    key: 'kvkk',
    slug: { tr: 'kvkk-aydinlatma', en: 'kvkk-notice' },
    draft: true,
    updated: '2026-12-16',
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
          '<strong>İşlem güvenliği verileri</strong> (IP adresi gibi teknik kayıtlar): sitenin barındırıldığı Google (Firebase Hosting) ve GitHub tarafından hizmetin sunulması ve güvenliği için işlenir. Bu kayıtlara erişimimiz yoktur.',
        ]],
        ['Hukuki sebep ve toplama yöntemi', [
          'Veriler, bize e-posta göndermen ve GitHub depolarımıza katkı vermen yoluyla elektronik ortamda toplanır. İletişim verileri Kanun’un 5/2-c (sözleşmenin kurulması veya ifası) ve 5/2-f (meşru menfaat) bentlerine dayanılarak işlenir.',
        ]],
        ['Aktarım', [
          'Veriler, e-posta ve barındırma hizmeti aldığımız sağlayıcıların yurt dışındaki sunucularında saklanabilir. Bu aktarım Kanun’un 9. maddesine uygun şekilde yapılır. Verilerini başka bir üçüncü kişiyle paylaşmayız.',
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
          '<strong>Security data</strong> (technical logs such as IP addresses): processed by Google (Firebase Hosting) and GitHub, which host this site, to run and secure the service. We have no access to these logs.',
        ]],
        ['Legal basis and collection', [
          'Data is collected electronically when you email us or contribute to our GitHub repositories. Contact data is processed under Article 5/2-c (establishing or performing a contract) and 5/2-f (legitimate interest) of the Law.',
        ]],
        ['Transfers', [
          'Data may be stored on servers abroad operated by our email and hosting providers. Such transfers comply with Article 9 of the Law. We don’t share your data with any other third party.',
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
    slug: { tr: 'cerezler', en: 'cookies' },
    draft: true,
    updated: '2026-12-16',
    tr: {
      title: 'Çerez beyanı',
      description: 'AM0 Devs web sitesinde çerez ve benzeri teknolojilerin kullanımı.',
      sections: [
        ['Çerez kullanmıyoruz', [
          'Bu site çerez, piksel veya izleme betiği kullanmaz.',
          'Tek istisna tema tercihidir: üst menüdeki tema düğmesine basarsan seçimin (yalnız “light” ya da “dark”) tarayıcının yerel depolamasında <code>am0-theme</code> anahtarıyla, yalnız bu cihazda saklanır. Sunucuya gönderilmez, izleme için kullanılmaz; tarayıcının site verilerini silerek kaldırabilirsin. Site işlevi için gerekli olduğundan onay istemiyoruz.',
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
        ['We don’t use cookies', [
          'This site doesn’t use cookies, tracking pixels, or tracking scripts.',
          'The one exception is your theme choice: if you press the theme button in the top bar, your choice (only “light” or “dark”) is kept in your browser’s local storage under the key <code>am0-theme</code>, on this device only. It is not sent to any server or used for tracking, and you can remove it by clearing the site’s data in your browser. Because it is needed for the site to work as you chose, we don’t ask for consent.',
        ]],
        ['External links', [
          'When you follow a link to sites such as Google Play, GitHub, or LinkedIn, their own cookie policies apply.',
        ]],
        ['Apps', [
          'This statement covers the website only. TiltMatch and Sprout show Google AdMob ads; the advertising ID and personalization choices are explained in each app’s own privacy notice. All app notices are on the <a href="{root}en/documents/">Policies and documents</a> page.',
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
