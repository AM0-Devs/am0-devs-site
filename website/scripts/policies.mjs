// Şirket geneli politikalar. Her politika TR ve EN olarak oluşturulur; Almanca sayfa İngilizce sürüme bağlanır.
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
    updated: '2026-12-15',
    tr: {
      title: 'Gizlilik politikası',
      description: 'AM0 Devs web sitesini ziyaret ettiğinde ve bize yazdığında hangi verilerin işlendiğini açıklar.',
      sections: [
        ['Kapsam', [
          'Bu politika AM0 Devs web sitesi ve bize e-posta ile ulaştığında paylaştığın bilgiler için geçerlidir. Uygulamalarımızın kendi gizlilik politikaları <a href="{root}belgeler/">Politikalar ve belgeler</a> sayfasındadır.',
        ]],
        ['Sitede toplanan veriler', [
          'Sitede hesap, form, reklam, analiz aracı veya çerez yoktur. Yazı tipleri ve görseller kendi sunucumuzdan yüklenir, üçüncü taraf betik çalışmaz.',
          'Site Google’ın Firebase Hosting hizmetinde, bir kopyası da GitHub Pages üzerinde barındırılır. Google ve GitHub, hizmeti sunmak ve güvenliği sağlamak için ziyaretçinin IP adresi gibi teknik kayıtları tutabilir. Bu kayıtlara erişimimiz yoktur. Ayrıntılar için <a href="https://firebase.google.com/support/privacy">Firebase gizlilik bilgilerine</a> ve <a href="https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement">GitHub Gizlilik Bildirimi</a>’ne bakabilirsin.',
        ]],
        ['Bize yazdığında', [
          `${mail} adresine yazdığında e-posta adresini, adını ve mesajında paylaştığın bilgileri yalnızca sana cevap vermek, iş birliği sürecini yürütmek için kullanırız.`,
          'Bu bilgileri satmayız ve reklam amacıyla kullanmayız. Yazışmalar e-posta sağlayıcımızda saklanır ve amaç ortadan kalktığında silinir.',
        ]],
        ['Hakların', [
          'Hakkında hangi bilgileri tuttuğumuzu öğrenmek, düzeltilmesini veya silinmesini istemek için bize e-posta gönderebilirsin. Türkiye’de 6698 sayılı KVKK, Avrupa Birliği’nde GDPR kapsamındaki haklarını kullanabilirsin. Ayrıntılar <a href="{root}belgeler/kvkk-aydinlatma/">KVKK aydınlatma metninde</a>.',
        ]],
        ['Değişiklikler', [
          'Bu politikayı değiştirdiğimizde sayfanın üstündeki tarihi güncelleriz.',
        ]],
      ],
    },
    en: {
      title: 'Privacy policy',
      description: 'What data is processed when you visit the AM0 Devs website or write to us.',
      sections: [
        ['Scope', [
          'This policy covers the AM0 Devs website and the information you share when you contact us by email. Each app has its own privacy policy on the <a href="{root}en/documents/">Policies and documents</a> page.',
        ]],
        ['Data collected on this site', [
          'The site has no accounts, forms, ads, analytics, or cookies. Fonts and images are served from our own site, and no third-party scripts run.',
          'The site is hosted on Google’s Firebase Hosting, with a copy on GitHub Pages. Google and GitHub may keep technical logs such as visitor IP addresses to run and secure the service. We have no access to these logs. See <a href="https://firebase.google.com/support/privacy">Privacy and Security in Firebase</a> and the <a href="https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement">GitHub General Privacy Statement</a> for details.',
        ]],
        ['When you write to us', [
          `When you email ${mail}, we use your email address, name, and whatever you include in your message only to reply and to handle collaboration requests.`,
          'We don’t sell this information or use it for advertising. Messages are stored with our email provider and deleted once they are no longer needed.',
        ]],
        ['Your rights', [
          'Email us to find out what we hold about you or to ask for it to be corrected or deleted. You can exercise your rights under Türkiye’s data protection law (KVKK) or, in the European Union, the GDPR. See the <a href="{root}en/documents/kvkk-notice/">KVKK privacy notice</a> for details.',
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
    updated: '2026-12-15',
    tr: {
      title: 'KVKK aydınlatma metni',
      description: 'AM0 Devs web sitesi ve iletişim kanalları için 6698 sayılı Kanun kapsamında aydınlatma metni.',
      sections: [
        ['Veri sorumlusu', [
          'Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu’nun 10. maddesi uyarınca veri sorumlusu sıfatıyla {company} tarafından hazırlanmıştır. İletişim: ' + mail + '.',
        ]],
        ['İşlenen veriler ve amaçlar', [
          '<strong>İletişim verileri</strong> (ad, e-posta adresi, mesaj içeriği): sorularına cevap vermek, iş birliği taleplerini değerlendirmek.',
          '<strong>İşlem güvenliği verileri</strong> (IP adresi gibi teknik kayıtlar): sitenin barındırıldığı Google (Firebase Hosting) ve GitHub tarafından hizmetin sunulması ve güvenliği için işlenir. Bu kayıtlara erişimimiz yoktur.',
        ]],
        ['Hukuki sebep ve toplama yöntemi', [
          'Veriler, bize e-posta göndermen yoluyla elektronik ortamda toplanır. İletişim verileri Kanun’un 5/2-c (sözleşmenin kurulması veya ifası) ve 5/2-f (meşru menfaat) bentlerine dayanılarak işlenir.',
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
          '<strong>Security data</strong> (technical logs such as IP addresses): processed by Google (Firebase Hosting) and GitHub, which host this site, to run and secure the service. We have no access to these logs.',
        ]],
        ['Legal basis and collection', [
          'Data is collected electronically when you email us. Contact data is processed under Article 5/2-c (establishing or performing a contract) and 5/2-f (legitimate interest) of the Law.',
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
    updated: '2026-12-09',
    tr: {
      title: 'Çerez beyanı',
      description: 'AM0 Devs web sitesinde çerez ve benzeri teknolojilerin kullanımı.',
      sections: [
        ['Çerez kullanmıyoruz', [
          'Bu site çerez, yerel depolama, piksel veya izleme betiği kullanmaz. Bu nedenle çerez onayı istemiyoruz.',
        ]],
        ['Dış bağlantılar', [
          'Google Play, GitHub ve LinkedIn gibi sitelere verdiğimiz bağlantılara tıkladığında o sitelerin kendi çerez politikaları geçerli olur.',
        ]],
        ['Uygulamalar', [
          'Uygulamalarımızın reklam ve analiz araçları hakkındaki bilgiler her uygulamanın kendi gizlilik politikasındadır.',
        ]],
      ],
    },
    en: {
      title: 'Cookie statement',
      description: 'How the AM0 Devs website uses cookies and similar technologies.',
      sections: [
        ['We don’t use cookies', [
          'This site doesn’t use cookies, local storage, tracking pixels, or tracking scripts, so we don’t ask for cookie consent.',
        ]],
        ['External links', [
          'When you follow a link to sites such as Google Play, GitHub, or LinkedIn, their own cookie policies apply.',
        ]],
        ['Apps', [
          'Information about ads and analytics in our apps is in each app’s own privacy policy.',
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
