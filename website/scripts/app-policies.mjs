// Uygulama gizlilik ve satın alma metinlerinin taslakları. Çalıştır: node scripts/app-policies.mjs
// Her belge TR ve EN olarak <uygulama>/<dosya>.html yoluna yazılır; taslaklar noindex ile çıkar.
// Yayındaki (mağazaya bağlı) belgeler burada üretilmez ve değiştirilmez. Taslak onaylanınca
// belgeye `draft: false` ekle, `updated` tarihini değiştir ve sayfayı policy-apps.json'a bağla.
import { mkdir, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { docArticle, draftTag, formatDate } from './pages/docs.mjs';
import { policyEmail as email } from './site-content.mjs';
import { bySlug, content, docBar, docFooter, docHead, languageNames, productIcon } from './ui.mjs';

const root = new URL('../', import.meta.url);
const mail = `<a href="mailto:${email}">${email}</a>`;
const updated = '2026-12-16';

const link = {
  firebase: 'https://firebase.google.com/support/privacy',
  partners: { tr: 'https://policies.google.com/technologies/partner-sites?hl=tr', en: 'https://policies.google.com/technologies/partner-sites' },
  adsSettings: 'https://adssettings.google.com/',
  mlkit: 'https://developers.google.com/ml-kit/android-data-disclosure',
  mlkitTerms: 'https://developers.google.com/ml-kit/terms',
  firebaseData: 'https://firebase.google.com/docs/android/play-data-disclosure',
  metTerms: 'https://api.met.no/doc/TermsOfService',
  met: 'https://www.met.no/en/About-us/privacy',
  backup: 'https://support.google.com/android/answer/2819582',
  playRefund: { tr: 'https://support.google.com/googleplay/answer/2479637?hl=tr', en: 'https://support.google.com/googleplay/answer/2479637' },
  playTerms: { tr: 'https://play.google.com/about/play-terms/?hl=tr', en: 'https://play.google.com/about/play-terms/' },
};

const copy = {
  tr: {
    draft: 'Taslak. Ekip incelemesinden ve GitHub onayından sonra yürürlüğe girer.',
    updated: 'Son güncelleme',
  },
  en: {
    draft: 'Draft. Takes effect after team review and approval on GitHub.',
    updated: 'Last updated',
  },
};

// Ortak bölümler
const ads = (app) => ({
  tr: ['reklamlar', 'Reklamlar', [
    `${app}, reklam göstermek için Google AdMob kullanır. Google Mobile Ads SDK reklam sunmak, ölçmek ve sahtekârlığı önlemek için IP adresi, reklam kimliği gibi cihaz tanımlayıcıları, uygulama etkileşimleri ve tanılama bilgilerini toplayabilir. IP adresinden yaklaşık konum tahmin edilebilir.`,
    `Kişiselleştirilmiş reklamları Android ayarlarındaki Reklamlar bölümünden kapatabilir, reklam kimliğini sıfırlayabilir veya silebilirsin. Google hesabınla gördüğün reklamları <a href="${link.adsSettings}">Google reklam ayarlarından</a> yönetebilirsin. Google’ın bu verileri nasıl kullandığı: <a href="${link.partners.tr}">Google, iş ortaklarının uygulamalarındaki verileri nasıl kullanır?</a>`,
  ]],
  en: ['ads', 'Ads', [
    `${app} uses Google AdMob to show ads. The Google Mobile Ads SDK may collect the IP address, device identifiers such as the advertising ID, app interactions, and diagnostics to serve and measure ads and to prevent fraud. The IP address may be used to estimate approximate location.`,
    `You can turn off personalized ads, reset, or delete your advertising ID in the Ads section of Android settings. To manage the ads you see with your Google account, use <a href="${link.adsSettings}">Google Ad Settings</a>. How Google uses this data: <a href="${link.partners.en}">How Google uses information from sites or apps that use our services</a>.`,
  ]],
});

const planned = (sentence) => ({
  tr: ['planlanan', 'Planlanan özellikler', [
    `${sentence.tr} Henüz uygulamada yok. Eklendiğinde bu metin güncellenir ve hangi verilerin işlendiği yazılır.`,
  ]],
  en: ['planned', 'Planned features', [
    `${sentence.en} They are not in the app yet. When they are added, this notice will be updated to say what data is processed.`,
  ]],
});

const rights = {
  tr: ['iletisim', 'Haklar ve iletişim', [
    `Bu metin için veri sorumlusu AM0 Devs’tir. Hakkında tuttuğumuz bilgileri öğrenmek, düzeltilmesini veya silinmesini istemek için ${mail} adresine yaz. Türkiye’de 6698 sayılı KVKK’nın 11. maddesi, Avrupa Birliği’nde GDPR kapsamındaki haklarını kullanabilirsin. E-postanda parola veya kart bilgisi paylaşma.`,
    'Bu metni değiştirdiğimizde üstteki tarihi güncelleriz.',
  ]],
  en: ['contact', 'Your rights and contact', [
    `AM0 Devs is the data controller for this notice. To find out what we hold about you, or to ask for it to be corrected or deleted, email ${mail}. You can exercise your rights under Article 11 of Türkiye’s KVKK (Law No. 6698) or, in the European Union, the GDPR. Don’t include passwords or card details in your email.`,
    'When we change this notice, we update the date at the top.',
  ]],
};

const pick = (lang, ...blocks) => blocks.map((block) => block[lang]);

const apps = [
  {
    dir: 'tiltmatch', app: 'TiltMatch',
    docs: [
      {
        file: { tr: 'gizlilik.html', en: 'privacy-notice.html' },
        nav: { tr: 'Gizlilik', en: 'Privacy' },
        title: { tr: 'TiltMatch gizlilik politikası', en: 'TiltMatch privacy notice' },
        intro: {
          tr: 'Bu metin, AM0 Devs’in geliştirdiği TiltMatch Android uygulamasının Google Play sürümünü kapsar. Eski TiltMatch Premium ve TiltMatch Tournament belgelerinin yerine geçecek tek TiltMatch belge setinin parçasıdır.',
          en: 'This notice covers the Google Play version of TiltMatch, the Android app built by AM0 Devs. It is part of the single TiltMatch document set that will replace the older TiltMatch Premium and TiltMatch Tournament documents.',
        },
        sections: (lang) => [
          ...pick(lang, {
            tr: ['oyuncu-saati', 'Hesapsız kullanım', [
              'Oyuncu saati için hesap gerekmez. Oyuncu adları, skorlar, maç geçmişi ve ayarlar cihazda tutulur. Eğme hareketi telefonun hareket sensörleriyle cihazda işlenir. Android’in yedekleme ayarları yerel verilerin bir kopyasını Google hesabında tutabilir.',
            ]],
            en: ['player-clock', 'Using the app without an account', [
              'The player clock needs no account. Player names, scores, match history, and settings stay on the device. The tilt gesture is detected on the device with its motion sensors. Android backup settings may keep a copy of local data in your Google account.',
            ]],
          }, {
            tr: ['organizator-hesabi', 'Organizatör hesabı ve turnuva kodları', [
              'Turnuva paketi almak için e-posta adresi ve parolayla organizatör hesabı açarsın. Giriş ve parola sıfırlama Google Firebase Authentication ile yapılır. Hesaba bağlı paketler, turnuva kodları ve sipariş kayıtları Cloud Firestore’da tutulur.',
              'Bir oyuncu turnuva kodu girdiğinde kod Firebase üzerinden doğrulanır ve kodun son kullanım zamanı ile kullanım sayısı güncellenebilir. Cihaz sınırı olan kodlarda rastgele bir kurulum tanımlayıcısı ve son bağlantı zamanı sınırı uygulamak için işlenir. Bu tanımlayıcı kurulumları birbirinden ayırabilir. Kod girmek için oyuncu hesabı gerekmez.',
            ]],
            en: ['organizer-account', 'Organizer accounts and tournament codes', [
              'To buy a tournament pack, you create an organizer account with an email address and password. Sign-in and password reset run on Google Firebase Authentication. Packs, tournament codes, and order records linked to the account are stored in Cloud Firestore.',
              'When a player enters a tournament code, it is checked through Firebase, and the code’s last-use time and usage count may be updated. For codes with a device limit, a random installation ID and the latest connection time are processed to enforce the limit. This ID can tell installations apart. Entering a code needs no player account.',
            ]],
          }, {
            tr: ['satin-alma', 'Uygulama içi satın alımlar', [
              'TiltMatch’te tek seferlik satın alımlar yapılabilir. Ödeme Google Play Faturalandırma ile alınır. Kart ve ödeme bilgilerini Google işler, biz görmeyiz. Satın almayı doğrulamak ve paketi hesabına bağlamak için sipariş numarası, ürün kimliği, satın alma durumu ve zamanı sunucumuzda işlenir. Koşullar ve iade: <a href="satin-alma-ve-iade.html">Satın alma ve iade</a>.',
            ]],
            en: ['purchases', 'In-app purchases', [
              'TiltMatch offers one-time purchases. Payment is taken through Google Play Billing. Google handles your card and payment details; we don’t see them. To verify a purchase and link the pack to your account, our server processes the order number, product ID, purchase state, and time. Terms and refunds: <a href="purchases-and-refunds.html">Purchases and refunds</a>.',
            ]],
          }),
          ads('TiltMatch')[lang],
          ...pick(lang, {
            tr: ['saklayicilar', 'Hizmet sağlayıcılar ve saklama', [
              `Hesap, veritabanı, sunucu işlevleri, ödeme ve reklam altyapısını Google sağlar (Firebase, Google Play, AdMob). Veriler Google’ın yurt dışındaki sunucularında işlenebilir. <a href="${link.firebase}">Firebase gizlilik bilgileri</a>`,
              'Hesap ve paket kayıtları hesap açık kaldığı sürece tutulur. Turnuva kodu ve cihaz sınırı kayıtları kodu yönetmek için gerektiği sürece tutulur. İade, uyuşmazlık veya yasal yükümlülük için gereken sınırlı işlem kayıtları bu amaçlar sürdükçe saklanabilir.',
            ]],
            en: ['providers', 'Service providers and retention', [
              `Google provides the account, database, server functions, payment, and ad infrastructure (Firebase, Google Play, AdMob). Data may be processed on Google servers outside your country. <a href="${link.firebase}">Privacy and Security in Firebase</a>`,
              'Account and pack records are kept while the account is open. Tournament code and device-limit records are kept as long as needed to manage the code. Limited transaction records needed for refunds, disputes, or legal obligations may be kept for as long as those purposes require.',
            ]],
          }, {
            tr: ['hesap-silme', 'Hesap ve veri silme', [
              `Uygulamada organizatör hesabına giriş yap ve hesap silme talebi seçeneğini kullan. Uygulamaya giremiyorsan hesabın kayıtlı e-posta adresinden ${mail} adresine yaz ve hesabın tamamının mı, belirli verilerin mi silinmesini istediğini belirt.`,
              'Talebi doğrular, bekleyen ödeme ve iadeleri inceleriz. Silme tamamlandığında hesap bilgileri, hesaba bağlı paketler ve cihaz kayıtları silinir, turnuva kodlarına erişim sona erer. Yukarıda yazan sınırlı işlem kayıtları saklanabilir. Hesapsız kullanımdaki yerel veriler için Android ayarlarından TiltMatch’in depolama verilerini temizle veya uygulamayı kaldır.',
            ]],
            en: ['account-deletion', 'Deleting your account and data', [
              `Sign in to your organizer account in the app and use the account deletion request option. If you can’t open the app, email ${mail} from the address on your account and say whether you want the whole account or specific data deleted.`,
              'We verify the request and check pending payments and refunds. When deletion is complete, your account details, linked packs, and device records are deleted, and access to your tournament codes ends. The limited transaction records described above may be kept. For local data from use without an account, clear TiltMatch’s storage in Android settings or uninstall the app.',
            ]],
          }, rights),
        ],
      },
      {
        file: { tr: 'satin-alma-ve-iade.html', en: 'purchases-and-refunds.html' },
        nav: { tr: 'Satın alma ve iade', en: 'Purchases and refunds' },
        title: { tr: 'TiltMatch satın alma ve iade koşulları', en: 'TiltMatch purchases and refunds' },
        intro: {
          tr: 'Bu koşullar TiltMatch’teki uygulama içi satın alımlar için geçerlidir. Satın alımlar Google Play üzerinden yapılır ve Google Play Faturalandırma ile işlenir.',
          en: 'These terms apply to in-app purchases in TiltMatch. Purchases are made on Google Play and processed through Google Play Billing.',
        },
        sections: (lang) => pick(lang, {
          tr: ['ne-aliyorsun', 'Ne satın alıyorsun', [
            'Turnuva paketleri tek seferlik satın alımdır ve otomatik olarak yenilenmez. Ödemeden önce uygulamada paketin süresi, cihaz sınırı, reklamlı mı reklamsız mı olduğu ve fiyatı gösterilir. Kesin tutarı ve para birimini Google Play onaylar.',
          ]],
          en: ['what-you-buy', 'What you buy', [
            'Tournament packs are one-time purchases and don’t renew automatically. Before you pay, the app shows the pack’s duration, device limit, whether it includes ads, and its price. Google Play confirms the final amount and currency.',
          ]],
        }, {
          tr: ['teslimat', 'Teslimat', [
            'Organizatör hesabı ve internet bağlantısı gerekir. Paket, ödeme doğrulanınca başlar. Turnuva kodu ve bitiş zamanı uygulamada görünür. Kodu yalnızca katılımcılarla paylaş. Kod görünmüyorsa siparişi verdiğin hesaba giriş yapıp satın almayı yeniden doğrula. Sorun sürerse Google Play sipariş numarasıyla bize yaz.',
          ]],
          en: ['delivery', 'Delivery', [
            'You need an organizer account and an internet connection. The pack starts when payment is verified. The tournament code and end time appear in the app. Share the code only with participants. If the code doesn’t appear, sign in to the account you ordered with and verify the purchase again. If the problem continues, email us with your Google Play order number.',
          ]],
        }, {
          tr: ['iade', 'İade', [
            `İadeleri Google Play kurallarına göre Google Play yürütür. Talebini <a href="${link.playRefund.tr}">Google Play iade sayfasından</a> ilet. Çift ödeme, teslim edilmeyen kod veya paketin açıklandığı gibi çalışmaması durumunda ${mail} adresine Google Play sipariş numarası ve kısa bir açıklamayla da yazabilirsin. Kart bilgisi, parola veya turnuva kodu gönderme.`,
            'Tam iade onaylandığında iade edilen paketin turnuva koduna erişim sona erer.',
          ]],
          en: ['refunds', 'Refunds', [
            `Google Play handles refunds under its own rules. Request one on the <a href="${link.playRefund.en}">Google Play refund page</a>. If you were charged twice, didn’t receive a code, or the pack doesn’t work as described, you can also email ${mail} with your Google Play order number and a short description. Don’t send card details, passwords, or tournament codes.`,
            'Once a full refund is approved, access to that pack’s tournament code ends.',
          ]],
        }, {
          tr: ['yasal', 'Yasal haklar ve iletişim', [
            `Tüketici mevzuatından doğan zorunlu hakların saklıdır. Google Play’den yapılan satın alımlara <a href="${link.playTerms.tr}">Google Play Hizmet Şartları</a> da uygulanır. Satın almayla işlenen veriler için <a href="gizlilik.html#satin-alma">gizlilik politikasına</a> bak. Sorular: ${mail}.`,
          ]],
          en: ['legal', 'Legal rights and contact', [
            `Your mandatory consumer rights are not affected. Purchases on Google Play are also subject to the <a href="${link.playTerms.en}">Google Play Terms of Service</a>. For the data processed with a purchase, see the <a href="privacy-notice.html#purchases">privacy notice</a>. Questions: ${mail}.`,
          ]],
        }),
      },
    ],
  },
  {
    dir: 'okulnet', app: 'OkulNet',
    docs: [{
      file: { tr: 'gizlilik.html', en: 'privacy-notice-draft.html' },
      title: { tr: 'OkulNet gizlilik bildirimi', en: 'OkulNet privacy notice' },
      intro: {
        tr: 'OkulNet; okul yönetimi, öğretmenler, öğrenciler ve veliler için ders programı, duyuru, yoklama, randevu ve veli başvurusu işlevleri sunan bir Android uygulamasıdır. Bu metin Google Play sürümünü kapsar. Okulla yapılacak görev paylaşımı ve saklama yükümlülükleri yayından önce doğrulanacaktır.',
        en: 'OkulNet is an Android app that gives school administrators, teachers, students, and parents schedules, announcements, attendance, appointments, and parent applications. This notice covers the Google Play version. The division of responsibilities with the school and record-keeping duties will be confirmed before publication.',
      },
      sections: (lang) => [
        ...pick(lang, {
          tr: ['hesap', 'Hesap ve öğrenciyle eşleştirme', [
            'Hesap ve erişim için ad, soyad, kullanıcı adı, rol, giriş bilgileri ve varsa profil görseli işlenir. Sınıf ve okul numarası öğrenci kayıtlarıyla eşleştirilir. Veli başvurusunda ve öğrenciye erişim doğrulamasında veli telefonu, öğrencinin okul numarası, sınıfı ve gerektiğinde doğum tarihi kullanılır.',
          ]],
          en: ['account', 'Accounts and student linking', [
            'Names, usernames, roles, sign-in details, and optional profile images are processed for accounts and access. Class and school number link users to student records. Parent applications and student-link checks use the parent’s phone number and the student’s school number, class, and, when needed, date of birth.',
          ]],
        }, {
          tr: ['okul-islevleri', 'Okul işlevleri, dosyalar ve bildirimler', [
            'Yoklama, randevu, ders programı, duyuru ve takip kayıtları bu işlevleri sağlamak için Cloud Firestore’da tutulur. Duyurulara eklenen dosyalar Firebase Storage’da saklanır. Dosyaları Android’in dosya seçicisiyle sen seçersin. Uygulama kamera iznini ve fotoğraf ya da video okuma izinlerini istemez.',
            'Bildirimler için cihazın Firebase Cloud Messaging tanımlayıcısı kullanılır. Bildirimleri Android ayarlarından kapatabilirsin. Oturum ve tercih bilgilerinin bir kısmı cihazda saklanır.',
          ]],
          en: ['school-features', 'School features, files, and notifications', [
            'Attendance, appointments, schedules, announcements, and follow-up records are stored in Cloud Firestore to provide these features. Files attached to announcements are stored in Firebase Storage. You choose files with the Android file picker. The app doesn’t request camera permission or permission to read photos or videos.',
            'Notifications use the device’s Firebase Cloud Messaging token. You can turn notifications off in Android settings. Some session and preference data is stored on the device.',
          ]],
        }, {
          tr: ['erisim', 'Kimler erişir', [
            `Okul yönetimi, öğretmenler, öğrenciler ve veliler kayıtlara rollerine ve kullandıkları işlevlere göre erişir. Veritabanı, dosya depolama ve bildirim altyapısını Google Firebase sağlar; veriler Google’ın yurt dışındaki sunucularında işlenebilir. <a href="${link.firebase}">Firebase gizlilik bilgileri</a>`,
            'OkulNet’te reklam ve uygulama içi satın alma yoktur.',
          ]],
          en: ['access', 'Who can see the data', [
            `School administrators, teachers, students, and parents see records based on their role and the features they use. Google Firebase provides the database, file storage, and messaging infrastructure; data may be processed on Google servers outside your country. <a href="${link.firebase}">Privacy and Security in Firebase</a>`,
            'OkulNet has no ads and no in-app purchases.',
          ]],
        }, {
          tr: ['hesap-silme', 'Hesap ve veri silme', [
            `Uygulamada kendi kendine hesap silme yoktur. Hesabının kapatılmasını veya verilerinin silinmesini istemek için ${mail} adresine okulunu ve kullanıcı adını yazarak başvur. Talebi okulla birlikte değerlendiririz. Okulun saklaması gereken kayıtlar varsa bunu ve süresini sana bildiririz. Parola veya öğrenciye ait belge gönderme.`,
          ]],
          en: ['account-deletion', 'Deleting your account and data', [
            `There is no self-service account deletion in the app. To have your account closed or your data deleted, email ${mail} with your school and username. We review the request together with the school. If the school must keep some records, we tell you which ones and for how long. Don’t send passwords or students’ documents.`,
          ]],
        }),
        rights[lang],
      ],
    }],
  },
  {
    dir: 'resvasyon', app: 'ResVasyon',
    docs: [{
      file: { tr: 'gizlilik.html', en: 'privacy-policy.html' },
      title: { tr: 'ResVasyon gizlilik politikası', en: 'ResVasyon privacy policy' },
      intro: {
        tr: 'ResVasyon işletmeleri bulup rezervasyon yapmanı sağlayan bir Android uygulamasıdır. Henüz yayımlanmadı. Bu metin yayına hazırlanan sürümü kapsar.',
        en: 'ResVasyon is an Android app for finding businesses and making reservations. It hasn’t been released yet. This notice covers the version being prepared for release.',
      },
      sections: (lang) => [
        ...pick(lang, {
          tr: ['hesap', 'Hesap ve profil', [
            'Hesap açarken adını, e-posta adresini ve parolanı girersin. Giriş ve parola sıfırlama Google Firebase Authentication ile yapılır. Profiline isteğe bağlı olarak telefon, kısa açıklama ve fotoğraf ekleyebilirsin. Fotoğrafı cihazından sen seçersin.',
          ]],
          en: ['account', 'Account and profile', [
            'To create an account, you enter your name, email address, and password. Sign-in and password reset run on Google Firebase Authentication. You can add a phone number, a short bio, and a photo to your profile. You choose the photo from your device.',
          ]],
        }, {
          tr: ['rezervasyon', 'Rezervasyonlar, değerlendirmeler ve işletme başvuruları', [
            'Rezervasyonda işletme, tarih, saat, rezervasyon kodu, seçtiğin hizmet veya kişi sayısı ve varsa notun Cloud Firestore’da kaydedilir. Rezervasyon kodu cihazında QR kod olarak gösterilir. Rezervasyon yaptığın işletme randevu bilgilerini, e-posta adresini ve notunu görebilir.',
            'Tamamlanan bir rezervasyonu değerlendirirsen adın, puanın ve yorumun diğer kullanıcılara gösterilir. Kayıtta hesap e-postası ve rezervasyon kimliği de tutulur. İşletme başvurusu yaparsan iletişim, adres, fotoğraf, çalışma saatleri ve hizmet bilgileri başvuruyu incelemek ve onaylanan işletmeyi listelemek için kullanılır.',
          ]],
          en: ['reservations', 'Reservations, reviews, and business applications', [
            'A reservation stores the business, date, time, reservation code, the service or party size you chose, and any note in Cloud Firestore. The reservation code is shown on your device as a QR code. The business you book with can see the booking details, your email address, and your note.',
            'If you review a completed reservation, your name, rating, and comment are shown to other users. The record also keeps your account email and reservation ID. If you apply as a business, your contact details, address, photos, opening hours, and services are used to review the application and to list the approved business.',
          ]],
        }, {
          tr: ['cihaz', 'Cihazdaki kayıtlar ve bildirimler', [
            'Dil ve görünüm tercihleri ile deneme modundaki rezervasyonlar yalnızca cihazında tutulur ve işletmeye gönderilmez. İzin verirsen uygulama randevu hatırlatması için cihazda yerel bildirim planlar. Bildirimleri Android ayarlarından kapatabilirsin.',
            `Hesap ve uygulama kayıtları Google Firebase’de işlenir; Google, Firebase Authentication verilerini ABD’de işlediğini belirtir. <a href="${link.firebase}">Firebase gizlilik bilgileri</a> · Ayrıntılı KVKK bilgisi: <a href="kvkk-aydinlatma-metni.html">KVKK aydınlatma metni</a>.`,
          ]],
          en: ['device', 'On-device data and notifications', [
            'Language and display preferences, and reservations made in demo mode, stay on your device and aren’t sent to businesses. If you allow it, the app schedules local notifications on the device to remind you of bookings. You can turn notifications off in Android settings.',
            `Account and app records are processed on Google Firebase; Google states that Firebase Authentication data is processed in the United States. <a href="${link.firebase}">Privacy and Security in Firebase</a> · KVKK details: <a href="kvkk-privacy-notice.html">KVKK privacy notice</a>.`,
          ]],
        }, {
          tr: ['hesap-silme', 'Hesap ve veri silme', [
            `Hesabını ve verilerini sildirmek için hesabının kayıtlı e-posta adresinden ${mail} adresine yaz. Talebi doğruladıktan sonra hesap, profil ve rezervasyon kayıtlarını sileriz ve işlemi sana bildiririz. Profilindeki bilgileri uygulamadan istediğin zaman düzenleyebilirsin. Rezervasyon QR kodunu veya parolanı paylaşma.`,
          ]],
          en: ['account-deletion', 'Deleting your account and data', [
            `To have your account and data deleted, email ${mail} from the address on your account. After verifying the request, we delete your account, profile, and reservation records and let you know. You can edit your profile details in the app at any time. Don’t share your reservation QR code or password.`,
          ]],
        }),
        planned({ tr: 'ResVasyon’a reklam eklenmesi planlanıyor.', en: 'Ads are planned for ResVasyon.' })[lang],
        rights[lang],
      ],
    }],
  },
  {
    dir: 'optik-net', app: 'Optik Net',
    docs: [{
      draft: false, updated: '2026-12-23',
      file: { tr: 'gizlilik.html', en: 'privacy-policy.html' },
      title: { tr: 'Optik Net gizlilik politikası', en: 'Optik Net privacy policy' },
      intro: {
        tr: 'Optik Net, AM0 Devs’in geliştirdiği bir Android deneme sınavı okuyucusudur (<code>tr.optiknet.app</code>). Hesap istemez; reklam ve uygulama içi satın alma içermez. Öğrenci kayıtları telefonda durur, AM0 Devs’e gönderilmez. Bu metin 0.33 sürümünü anlatır; sınıf listesi, tarayıcıdan aktarma, öğrenci karnesi ve uygulama içinden paylaşma 0.31 ve öncesinde yoktur.',
        en: 'Optik Net is an Android practice exam reader developed by AM0 Devs (<code>tr.optiknet.app</code>). It needs no account and has no ads or in-app purchases. Student records stay on the phone and aren’t sent to AM0 Devs. This policy describes version 0.33; class lists, scanner import, student report cards, and in-app sharing don’t exist in 0.31 and earlier.',
      },
      sections: (lang) => [
        ...pick(lang, {
          tr: ['kamera-ve-dosyalar', 'Kamera ve açtığın dosyalar', [
            '<strong>Optik tara</strong> ve yeniden çekme düğmeleri Google Play Hizmetleri’nin belge tarayıcısını açar. Kamerayı bu tarayıcı kullanır, Optik Net yalnız onayladığın görüntüyü alır. Uygulamanın Android’e bildirdiği izinler arasında kamera da vardır; bu sürüm o izni senden istemez.',
            'Dosyaları Android’in dosya seçicisiyle sen açarsın: fotoğraf, PDF, cevap anahtarı, optik okuyucunun TXT, DAT ya da CSV dosyası ve Excel ya da CSV sınıf listesi. <strong>Tarama klasörünü seç</strong> dersen uygulama o klasördeki bütün PDF ve görüntüleri okur, alt klasörlere girmez. Başka dosyalarına erişmez.',
          ]],
          en: ['camera-and-files', 'Camera and the files you open', [
            'The scan (<strong>Optik tara</strong>) and retake buttons open the document scanner in Google Play services. That scanner uses the camera, and Optik Net receives only the image you confirm. Camera is among the permissions the app declares to Android, but this version doesn’t ask you for it.',
            'You open files with the Android file picker: photos, PDFs, answer keys, TXT, DAT, or CSV files from an optical reader, and class lists in Excel or CSV. If you choose a scan folder (<strong>Tarama klasörünü seç</strong>), the app reads every PDF and image directly in that folder, but not in its subfolders. It doesn’t access your other files.',
          ]],
        }, {
          tr: ['ogrenci-bilgileri', 'Hangi öğrenci bilgileri işlenir', [
            'Formdan, okuyucu dosyasından, sınıf listesinden ya da senin yazdıklarından şu bilgiler gelebilir: ad soyad, öğrenci numarası, sınıf, şube, okul ya da kurum kodu, alan, grup, sınav numarası, oturum, telefon, kitapçık ve cevaplar. El yazısıyla yazılmış ad da okunabilir. Bazı formlarda T.C. kimlik numarası ya da telefon için ortak bir alan vardır. Bu alan doluysa değeri kayıtta saklanır, ancak uygulamada ayrıca gösterilmez. Alan yalnız kaydetmeden önce açabildiğin siyah-beyaz tarama görüntüsünde görünür.',
            'Sınıf listesinden yalnız numara, ad, sınıf, şube ve telefon alınır. Kâğıttaki ya da okuyucu dosyasındaki numara listeyle eşleşirse eksik ad, sınıf, şube ve telefon öğrencinin sınav kaydına eklenir.',
            'TYT ve AYT kâğıdında din kültürü muafiyeti işareti varsa uygulama bunu okuyabilir ve onayladığın kayıtta hangi felsefe sorularının sayılacağını belirlemek için saklar. Muafiyet, Excel dosyasındaki ve karnedeki ders adından anlaşılabilir. Bu bilgi öğrencinin dini inancına işaret edebilir; paylaşmadan önce buna dikkat et.',
            'Bilgiler kâğıdı doğru öğrenciyle eşleştirmek, net ve tahmini puan hesaplamak, sıralama ve gelişim göstermek için kullanılır. Hesaplama telefonda yapılır.',
          ]],
          en: ['student-information', 'Which student information is processed', [
            'The following can come from the form, a reader file, a class list, or what you type: name, student number, class, section, school or institution code, track, group, exam number, session, phone number, booklet, and answers. A handwritten name can be read too. Some forms have one shared field for a Turkish national ID number or a phone number. If it is filled in, its value is stored in the record, but the app doesn’t show it separately. The field is visible only in the black-and-white scan you can open before saving.',
            'From a class list, the app takes only the number, name, class, section, and phone number. When the number on a sheet or in a reader file matches the list, any missing name, class, section, and phone number are added to that student’s exam record.',
            'If a TYT or AYT sheet has a mark for exemption from the religious culture course, the app can read it and stores it in the record you confirm, to decide which philosophy questions count. The exemption can be inferred from the course name in the Excel file and on the report card. It may point to a student’s religious belief, so take care before you share these files.',
            'This information is used to match a sheet to the right student, calculate net and estimated scores, and show rankings and progress. The calculations run on the phone.',
          ]],
        }, {
          tr: ['google', 'Google bileşenleri ve internet', [
            `Optik Net’in kendi kodu internete bağlanmaz ve AM0 Devs’in bu uygulama için bir sunucusu yoktur. İnternet izni, uygulamadaki Google ML Kit bileşenlerinden gelir. Yazı tanıma ve belge tarama telefonda çalışır; Google, işlenen görüntülerin, yazıların ve sonuçların sunucularına gönderilmediğini belirtir (<a href="${link.mlkitTerms}">ML Kit koşulları</a>). Google Play Hizmetleri tarayıcının parçalarını indirebilir.`,
            `ML Kit hata bulmak, hizmeti iyileştirmek ve kötüye kullanımı saptamak için Google’a kullanım ve performans ölçümleri gönderir. Bunlar arasında telefonun markası, modeli ve Android sürümü, uygulamanın adı ve sürümü, kurulum ve cihaz tanımlayıcıları, işlem türü ve süresi, işlenen verinin boyutu, ayarlar ve hata kodları bulunur. Bu veriler HTTPS ile şifrelenerek iletilir ve AM0 Devs’e gelmez. <a href="${link.mlkit}">Google’ın ML Kit veri açıklaması</a>`,
          ]],
          en: ['google', 'Google components and the internet', [
            `Optik Net’s own code doesn’t connect to the internet, and AM0 Devs runs no server for this app. The internet permission comes from the Google ML Kit components in the app. Text recognition and document scanning run on the phone; Google states that the images, text, and results they process aren’t sent to its servers (<a href="${link.mlkitTerms}">ML Kit terms</a>). Google Play services may download parts of the scanner.`,
            `ML Kit sends usage and performance metrics to Google to find errors, improve the service, and detect misuse. These include the phone’s make, model, and Android version, the app’s name and version, installation and device identifiers, the type and duration of each operation, the size of the data processed, settings, and error codes. This data is encrypted in transit over HTTPS and doesn’t reach AM0 Devs. <a href="${link.mlkit}">Google’s ML Kit data disclosure</a>`,
          ]],
        }, {
          tr: ['saklama-ve-silme', 'Saklama ve silme', [
            'Denemeler, cevap anahtarları, sonuçlar ve sınıf listesi uygulamanın telefondaki özel alanında durur. Uygulamada parola kilidi yoktur; telefonunu ekran kilidiyle koru. Android’in bulut yedeği bu uygulama için kapalıdır. Yine de Android 12 ve sonrasında bazı telefonlar, yeni telefona doğrudan veri aktarırken bu kayıtları da kopyalayabilir. Kayıtlar kendiliğinden silinmez, sen silene kadar kalır.',
            '<strong>Denemeyi sil</strong> o denemeyi, cevap anahtarlarını ve bütün sonuçlarını kaldırır. Tek bir öğrencinin sonucu ayrı silinemez. Sınıf listesini <strong>Listeyi gör</strong> ve <strong>Listeyi sil</strong> ile kaldırırsın; listeden sınav kayıtlarına eklenmiş bilgiler kalır.',
            'Tarama görüntüsü sonuçla birlikte kaydedilmez. Yine de tarayıcının bıraktığı görüntüler, PDF’ten çıkarılan sayfalar ve son paylaştığın rapor, uygulamanın telefondaki geçici alanında kalabilir. Denemeyi silmek bunları kaldırmaz. Android ayarlarında uygulamanın önbelleğini temizlersen geçici dosyalar, verilerini temizler ya da uygulamayı kaldırırsan bütün yerel kayıtlar silinir.',
          ]],
          en: ['retention-and-deletion', 'Retention and deletion', [
            'Exams, answer keys, results, and the class list stay in the app’s private storage on the phone. The app has no password lock, so protect your phone with a screen lock. Android cloud backup is turned off for this app. On Android 12 and later, however, some phones may still copy these records when you transfer data directly to a new phone. Records aren’t deleted automatically; they remain until you delete them.',
            'Deleting an exam (<strong>Denemeyi sil</strong>) removes that exam, its answer keys, and all its results. One student’s result can’t be deleted separately. You remove the class list with <strong>Listeyi gör</strong> and then <strong>Listeyi sil</strong>; information already added to exam records from the list remains.',
            'The scan image isn’t saved with the result. However, images left by the scanner, pages extracted from PDFs, and the last report you shared can remain in the app’s temporary storage on the phone. Deleting an exam doesn’t remove them. Clearing the app’s cache in Android settings deletes the temporary files; clearing its data or uninstalling the app deletes all local records.',
          ]],
        }, {
          tr: ['raporlar', 'Raporlar ve paylaşma', [
            'Raporu kaydedersen dosya seçtiğin konuma yazılır. Paylaşırsan dosyayı Android’in paylaşım ekranında seçtiğin uygulama alır. Bulut konumu ya da başka bir uygulama seçtiğinde dosya o hizmetin kurallarına tabi olur. Kaydettiğin ve gönderdiğin dosyaları ayrıca silmen gerekir.',
            'Excel dosyasında ad, öğrenci numarası, sınıf, şube, kitapçık ve sonuçlar bulunur. Varsa telefon, okul kodu, alan, grup, sınav numarası ve oturum da eklenir. PDF sonuç listesinde ve öğrenci karnesinde telefon yoktur. Karne, öğrencinin bütün cevaplarını gösterir. Tek karne paylaşırsan öğrencinin adı ya da numarası dosya adında ve ileti metninde de geçer.',
            'Formdaki ortak T.C. kimlik/telefon alanı bu raporların hiçbirine yazılmaz. Öğrenci numarası olarak T.C. kimlik numarası kaydedilirse o numara raporlarda görünür. Sınıf listesinde ya da okuyucu dosyasında T.C. kimlik numarası sütunu varsa uygulama onu öğrenci numarası olarak alabilir. Dosyayı yüklemeden önce bu sütunu sil ve okul numarasını kullan. Kaydettiğin siyah-beyaz tarama, kâğıtta görünen her şeyi içerir.',
          ]],
          en: ['reports', 'Reports and sharing', [
            'If you save a report, the file is written to the location you choose. If you share it, the app you pick on the Android share screen receives it. When you choose a cloud location or another app, that service’s rules apply to the file. You need to delete saved and sent files separately.',
            'The Excel file contains names, student numbers, classes, sections, booklets, and results. Phone number, school code, track, group, exam number, and session are added if available. The PDF results list and the student report card contain no phone number. The report card shows all of the student’s answers. If you share a single report card, the student’s name or number also appears in the file name and message text.',
            'The shared national ID/phone field on the form isn’t written to any of these reports. If a national ID number is saved as the student number, it appears in reports. If a class list or reader file has a national ID column, the app may take it as the student number. Remove that column before you load the file, and use school numbers instead. A black-and-white scan you save contains everything visible on the sheet.',
          ]],
        }, {
          tr: ['kurum', 'Okul ve kurumların sorumluluğu', [
            'Öğrenci kayıtlarını hangi amaçla ve ne kadar süre tutacağına uygulamayı kullanan okul, kurum ya da öğretmen karar verir. Öğrencileri ve velileri bilgilendirmek ve hukuki dayanağı belirlemek de ona aittir. Kayıtlara biz erişemediğimiz için bilgi alma, düzeltme ve silme istekleri o okula ya da kuruma yapılır.',
            `Uygulamanın gizliliğiyle ilgili soruların için ${mail} adresine yaz. E-posta adresini ve mesajını sana yanıt vermek için kullanır, yazışmanın ve varsa hukuki yükümlülüğün gerektirdiği süre boyunca saklarız. Bu yazışmaların veri sorumlusu AM0 Devs’tir; e-postalar Google’ın Gmail hizmetinde durur. KVKK’nın 11. maddesi ya da GDPR kapsamında bilgi almak, düzeltme veya silme istemek için aynı adrese yazabilirsin. E-postana öğrenci kâğıdı ya da kimlik numarası ekleme.`,
            'Bu metni değiştirdiğimizde üstteki tarihi güncelleriz.',
          ]],
          en: ['institution', 'Responsibility of schools and institutions', [
            'The school, institution, or teacher using the app decides why and for how long student records are kept. They are also responsible for informing students and parents and for determining the legal basis. Because we can’t access the records, requests for access, correction, or deletion go to that school or institution.',
            `For questions about the app’s privacy, email ${mail}. We use your email address and message to reply to you and keep them for as long as the correspondence or any legal obligation requires. AM0 Devs is the data controller for this correspondence, and the emails are held in Google’s Gmail service. To ask for access, correction, or deletion under Article 11 of KVKK or the GDPR, write to the same address. Don’t attach student sheets or ID numbers to your email.`,
            'When we change this policy, we update the date at the top.',
          ]],
        }),
      ],
    }],
  },
  {
    dir: 'solma', app: 'Solma',
    docs: [{
      draft: false, updated: '2026-12-23',
      file: { tr: 'gizlilik.html', en: 'privacy-policy.html' },
      title: { tr: 'Solma gizlilik politikası', en: 'Solma privacy policy' },
      intro: {
        tr: 'Solma, AM0 Devs’in geliştirdiği bir Android çiçek widget’ıdır (<code>dev.egehan.solma</code>). Tek başına oynarken çiçeğin telefonunda durur. Arkadaşlarınla ortak çiçek açarsan ya da bir gruba katılırsan yazdığın ad ve çiçeğin bilgileri Google Firebase’de saklanır. Bu metin henüz yayımlanmamış 0.3.0 sürümünü anlatır.',
        en: 'Solma is an Android flower widget developed by AM0 Devs (<code>dev.egehan.solma</code>). When you play alone, your flower stays on your phone. If you start a shared flower with friends or join a group, the name you type and the flower’s details are stored on Google Firebase. This policy describes version 0.3.0, which hasn’t been released yet.',
      },
      sections: (lang) => [
        ...pick(lang, {
          tr: ['telefonda', 'Telefonunda duranlar', [
            'Çiçeğin adı ve türü, seçtiğin şehir ve koordinatları, serin, rekorun, son sonuç, günün havası, sulama durumu ve görünüm seçimlerin uygulamanın telefondaki özel alanında durur. Bir gruptaysan davet kodu ve üyelerin adları da buradadır. Solma konumunu okumaz; şehri uygulamanın içindeki listeden sen seçersin.',
            `Android yedeklemesi açıksa bu bilgiler senin Google hesabındaki yedeğe girebilir ve yeni telefonuna aktarılabilir. Yedek bize gelmez. Yedeklemeyi Android ayarlarından kapatabilirsin. <a href="${link.backup}">Android yedekleme ayarları</a>`,
          ]],
          en: ['on-your-phone', 'What stays on your phone', [
            'Your flower’s name and type, the city you chose and its coordinates, your streak, record, last result, the day’s weather, watering status, and appearance choices stay in the app’s private storage on the phone. If you’re in a group, the invite code and members’ names are there too. Solma doesn’t read your location; you choose the city from a list inside the app.',
            `If Android backup is on, this information can be included in the backup in your own Google account and moved to a new phone. The backup doesn’t reach us. You can turn backup off in Android settings. <a href="${link.backup}">Android backup settings</a>`,
          ]],
        }, {
          tr: ['hava', 'Hava tahmini', [
            `Çiçek ekiliyken telefonun hava tahminini doğrudan Norveç Meteoroloji Enstitüsü’nden (MET Norway) alır. Ortak çiçekte havayı ilk öğrenen telefon MET Norway’e sorar, ötekiler Firestore’dan okur. İstekte şehrin yaklaşık 1 km’ye yuvarlanmış koordinatı ile uygulamanın adı ve sürümü gider; bağlantı nedeniyle IP adresin de görünür. Adın, davet kodun ya da bir kullanıcı kimliği gönderilmez. MET Norway, IP adresini ve istenen koordinatı Oslo’daki kayıtlarında tuttuğunu, giriş istemeyen hava hizmetlerinde IP adreslerini en çok 90 gün sakladığını belirtir. <a href="${link.metTerms}">MET Norway hava hizmeti koşulları</a>, <a href="${link.met}">MET Norway gizlilik bilgileri</a>`,
            'Widget ana ekrandaysa bu istek uygulama kapalıyken de yapılır; bir gruptaysan telefonun arka planda Firebase’e de bağlanır. Widget’ı kaldırırsan arka planda hiçbir şey çalışmaz.',
          ]],
          en: ['weather', 'Weather forecast', [
            `While a flower is planted, your phone gets the forecast directly from the Norwegian Meteorological Institute (MET Norway). For a shared flower, the first phone to need the forecast asks MET Norway and the others read it from Firestore. The request contains the city’s coordinates, rounded to about 1 km, and the app’s name and version; your IP address is visible because of the connection. Your name, invite code, or a user ID isn’t sent. MET Norway states that it keeps the IP address and requested coordinates in its logs in Oslo, and that it stores IP addresses for up to 90 days for weather services that need no login. <a href="${link.metTerms}">MET Norway weather API terms</a>, <a href="${link.met}">MET Norway privacy information</a>`,
            'If the widget is on your home screen, this request is also made while the app is closed; if you’re in a group, your phone also connects to Firebase in the background. If you remove the widget, nothing runs in the background.',
          ]],
        }, {
          tr: ['ortak-cicek', 'Arkadaşlarla ortak çiçek', [
            'Firebase, tek başına oynarken çalışmaz. <strong>Arkadaş ekle</strong> deyip <strong>Davet et</strong> ile onayladığında ya da <strong>Kodla katıl</strong> penceresinde <strong>Katıl</strong> (çiçeğin varsa <strong>Sök ve katıl</strong>) dediğinde başlar. Gruptayken uygulama açıldığında ve widget yenilendiğinde yeniden bağlanır. E-posta, telefon numarası ya da parola istenmez; Firebase senin için rastgele kimlikli anonim bir hesap açar. Yanlış bir kod denersen de bu hesap açılmış olabilir.',
            'Google Cloud Firestore’da şunlar saklanır: yazdığın ad, gruba katılma zamanın, sulama zamanların, anonim kimliğin, grubun sahibinin kim olduğu (anonim kimlikle), üye sayısı, her gün kaç kişinin suladığı, davet kodu, çiçeğin adı ve türü, şehri, koordinatları ve saat dilimi, günlük hava, seri, rekor ve son sonuç. Kendi çiçeğini ortak yaparsan o günkü sulaman, serin ve rekorun da gönderilir. Gerçek adını yazman gerekmez, takma ad kullanabilirsin.',
            'Bu bilgiler ortak çiçeği bütün üyelerin telefonunda aynı tutmak için gereklidir. Ortak çiçek açmaz ve davet kodu denemezsen hiçbiri Firebase’e gönderilmez.',
          ]],
          en: ['shared-flower', 'Shared flower with friends', [
            'Firebase doesn’t run when you play alone. It starts when you tap <strong>Arkadaş ekle</strong> (add a friend) and confirm with <strong>Davet et</strong> (invite), or when you tap <strong>Katıl</strong> (join), or <strong>Sök ve katıl</strong> (dig up and join) if you have a flower, in the <strong>Kodla katıl</strong> (join with a code) window. While you’re in a group, it connects again when the app opens and when the widget refreshes. No email, phone number, or password is requested; Firebase creates an anonymous account with a random ID for you. This account may also be created if you try a wrong code.',
            'Google Cloud Firestore stores the name you type, when you joined the group, when you watered, your anonymous ID, who owns the group (as an anonymous ID), the number of members, how many people watered each day, the invite code, the flower’s name and type, its city, coordinates, and time zone, the daily weather, the streak, the record, and the last result. If you turn your own flower into a shared one, that day’s watering, your streak, and your record are sent too. You don’t have to type your real name; you can use a nickname.',
            'This information is needed to keep the shared flower the same on every member’s phone. If you don’t start a shared flower or try an invite code, none of it is sent to Firebase.',
          ]],
        }, {
          tr: ['kim-gorur', 'Kim neyi görür', [
            'Grup üyeleri birbirinin adını ve ortak çiçeği görür; birbirinin anonim kimliğini ve katılma zamanını da teknik olarak okuyabilir. Kimin suladığını uygulama göstermez ve öteki üyeler bu kaydı okuyamaz; yine de iki kişilik bir grupta sonuçtan anlaşılabilir. Davet kodunu bilen biri, grup dolu değilse onay beklemeden katılabilir. Katılmasa da çiçeğin adını, türünü, şehrini ve koordinatlarını, serisini, rekorunu ve sonucunu, üye sayısını ve grup sahibinin anonim kimliğini okuyabilir. Kod değiştirilemez ve üye çıkarılamaz; kodu yalnız tanıdıklarınla paylaş.',
            'Firebase projesini yöneten ekip üyeleri, destek ve silme istekleri için kayıtlara teknik olarak erişebilir; buna sulama kayıtları da dahildir.',
          ]],
          en: ['who-sees-what', 'Who sees what', [
            'Group members see each other’s names and the shared flower; they can also technically read each other’s anonymous IDs and join times. The app doesn’t show who watered, and other members can’t read that record; in a group of two, though, it can be worked out from the result. Anyone who knows the invite code can join without approval if the group isn’t full. Even without joining, they can read the flower’s name, type, city and coordinates, streak, record, and result, the number of members, and the group owner’s anonymous ID. The code can’t be changed and members can’t be removed, so share the code only with people you know.',
            'Team members who manage the Firebase project can technically access the records, including watering records, to handle support and deletion requests.',
          ]],
        }, {
          tr: ['google-firebase', 'Google Firebase ve yurt dışı', [
            `Ortak çiçeğin altyapısını Google sağlar ve kayıtlar Google’ın yurt dışındaki sunucularında işlenir. Google, Firebase Authentication’ın yalnız ABD’de çalıştığını ve giriş sırasındaki IP adreslerini birkaç hafta tuttuğunu belirtir. Firebase ayrıca telefonun modelini, Android sürümünü ve uygulama tanımlayıcısını alır. Veriler aktarılırken HTTPS ile korunur, sunucuda da şifreli saklanır. <a href="${link.firebase}">Firebase gizlilik bilgileri</a>, <a href="${link.firebaseData}">Firebase’in Android’de topladığı veriler</a>`,
            'Ortak çiçek ve hava bilgisi, istediğin özelliği sunmak için işlenir (KVKK m. 5/2-c, GDPR m. 6/1-b). Google’ın güvenlik amaçlı IP kayıtları, kötüye kullanımı önlemeye yönelik meşru menfaate dayanır (KVKK m. 5/2-f, GDPR m. 6/1-f).',
          ]],
          en: ['google-firebase', 'Google Firebase and processing abroad', [
            `Google provides the infrastructure for the shared flower, and records are processed on Google servers outside Türkiye. Google states that Firebase Authentication runs only in the United States and keeps IP addresses from sign-in for a few weeks. Firebase also receives the phone’s model, Android version, and an app identifier. Data is protected with HTTPS in transit and is encrypted on the server. <a href="${link.firebase}">Privacy and Security in Firebase</a>, <a href="${link.firebaseData}">Data Firebase collects on Android</a>`,
            'Shared flower and weather data is processed to provide the feature you ask for (KVKK Art. 5/2-c, GDPR Art. 6(1)(b)). Google’s security logs of IP addresses rely on the legitimate interest in preventing abuse (KVKK Art. 5/2-f, GDPR Art. 6(1)(f)).',
          ]],
        }, {
          tr: ['saklama-ve-silme', 'Saklama ve silme', [
            '<strong>Gruptan ayrıl</strong> deyip <strong>Ayrıl</strong> ile onayladığında adın ve katılma zamanın Firestore’dan; davet kodu, üye adları ve çiçeğin adı telefonundan silinir. Bunun için internet gerekir. Son çiçeğin türü, şehri ve koordinatları ile Firebase’in anonim oturumu, uygulamayı kaldırana ya da verilerini temizleyene kadar telefonunda kalır. Sunucuda ortak çiçeğin kaydı, anonim kimliğine bağlı sulama zamanların ve anonim hesabın kalır. Bunlar için kendiliğinden silinme süresi yoktur; isteğin üzerine sileriz.',
            'Gruptan ayrılmadan uygulamayı kaldırır ya da verilerini temizlersen yalnız telefondaki kayıtlar silinir, adın grupta kalır. Yeni telefona geçince de grup üyeliğin taşınmaz ve eski adın grupta kalır. Bu yüzden uygulamayı kaldırmadan ya da telefon değiştirmeden önce gruptan ayrıl.',
            `Sunucudaki kayıtlarının silinmesini istiyorsan gruptan ayrılmadan önce ${mail} adresine davet kodunu ve grupta kullandığın adı yaz. Ayrılınca adın silinir; kalan sulama kayıtlarının ve anonim hesabın sana ait olduğunu belirleyemeyebiliriz. Ayrıldıysan kodla birlikte gruba katıldığın ve ayrıldığın yaklaşık tarihleri yaz. Ayrılınca kod telefonundan da silinir, onu önceden not et. İsteğini en geç 30 gün içinde sonuçlandırırız. Google, silinen Authentication hesaplarını yedeklerinden en geç 180 günde kaldırdığını belirtir.`,
          ]],
          en: ['retention-and-deletion', 'Retention and deletion', [
            'When you tap <strong>Gruptan ayrıl</strong> (leave group) and confirm with <strong>Ayrıl</strong> (leave), your name and join time are deleted from Firestore, and the invite code, members’ names, and flower’s name are deleted from your phone. This needs an internet connection. The last flower’s type, city, and coordinates, and Firebase’s anonymous sign-in, stay on your phone until you uninstall the app or clear its data. On the server, the shared flower’s record, your watering times linked to your anonymous ID, and your anonymous account remain. They have no automatic deletion period; we delete them on request.',
            'If you uninstall the app or clear its data without leaving the group, only the records on the phone are deleted and your name stays in the group. Your group membership doesn’t move to a new phone either, and your old name stays in the group. Leave the group before you uninstall the app or change phones.',
            `To have your records on the server deleted, email ${mail} with the invite code and the name you use in the group before you leave it. Leaving deletes your name, and we may then be unable to tell which watering records and anonymous account are yours. If you have already left, send the code and the approximate dates you joined and left. The code is also removed from your phone when you leave, so note it down beforehand. We complete your request within 30 days. Google states that deleted Authentication accounts are removed from its backups within 180 days.`,
          ]],
        }, {
          tr: ['paylasma', 'Paylaşma', [
            'Çiçeğini paylaşırsan telefonunda bir resim hazırlanır: çiçek, adı ve kaç gündür yaşadığı. Şehir, davet kodu ve üye adları resimde yoktur. Son resim, yenisini paylaşana ya da uygulamanın önbelleğini temizleyene kadar uygulamanın önbelleğinde kalabilir. Davet kodunu paylaşırsan yalnız kod gönderilir. İkisi de Android’in paylaşım ekranında seçtiğin uygulamaya gider.',
            'Solma’da reklam, uygulama içi satın alma, kullanım analizi ve hata raporu aracı yoktur. Uygulama bildirim göndermez.',
          ]],
          en: ['sharing', 'Sharing', [
            'If you share your flower, a picture is prepared on your phone with the flower, its name, and how many days it has lived. The city, invite code, and members’ names aren’t in the picture. The last picture can stay in the app’s cache until you share a new one or clear the app’s cache. If you share the invite code, only the code is sent. Both go to the app you pick on the Android share screen.',
            'Solma has no ads, in-app purchases, usage analytics, or crash reporting tool. The app doesn’t send notifications.',
          ]],
        }),
        ...pick(lang, {
          tr: ['iletisim', 'Haklar ve iletişim', [
            `Bu metinde anlatılan kişisel verilerin sorumlusu (veri sorumlusu) AM0 Devs’tir. Hakkında tuttuğumuz bilgileri öğrenmek, düzeltilmesini veya silinmesini istemek için ${mail} adresine yaz. Türkiye’de 6698 sayılı KVKK’nın 11. maddesi, Avrupa Birliği’nde GDPR kapsamındaki haklarını kullanabilirsin. Yanıtımızdan memnun kalmazsan Türkiye’de Kişisel Verileri Koruma Kurulu’na, Avrupa Birliği’nde ülkendeki veri koruma kurumuna şikâyette bulunabilirsin.`,
            'Bu metni değiştirdiğimizde üstteki tarihi güncelleriz.',
          ]],
          en: ['contact', 'Your rights and contact', [
            `AM0 Devs is the data controller for the personal data described here. To find out what we hold about you, or to ask for it to be corrected or deleted, email ${mail}. You can exercise your rights under Article 11 of Türkiye’s KVKK (Law No. 6698) or, in the European Union, the GDPR. If you aren’t satisfied with our answer, you can complain to the Personal Data Protection Board in Türkiye or, in the European Union, to your country’s data protection authority.`,
            'When we change this policy, we update the date at the top.',
          ]],
        }),
      ],
    }],
  },
  {
    dir: 'blok-bulmaca', app: 'Blok Bulmaca',
    docs: [{
      file: { tr: 'gizlilik.html', en: 'privacy-policy.html' },
      title: { tr: 'Blok Bulmaca gizlilik politikası', en: 'Blok Bulmaca privacy policy' },
      intro: {
        tr: 'Blok Bulmaca, AM0 Devs’in Godot ile geliştirdiği bir mobil bulmaca oyunudur. Henüz yayımlanmadı. Bu metin geliştirilmekte olan sürümü kapsar.',
        en: 'Blok Bulmaca is a mobile puzzle game built by AM0 Devs with Godot. It hasn’t been released yet. This notice covers the version in development.',
      },
      sections: (lang) => [
        ...pick(lang, {
          tr: ['veriler', 'Veriler', [
            'Oyun hesap istemez ve bize kullanım verisi, analiz veya hata raporu göndermez. İlerleme, skorlar ve ayarlar yalnızca cihazdaki oyun klasöründe tutulur.',
            '1’e 1 VS modunda oyun ağa bağlanır: aynı yerel ağdaki bir cihazla ya da oda koduyla VS sunucusu üzerinden eşleşirsin. Odayı kuran cihaz veya sunucu, maç sürerken oda kodunu, oyuncuların hazır durumunu ve skorları yalnızca belleğinde tutar. Bağlantı kurulurken cihazının IP adresi bu cihaza veya sunucuya ulaşır. Bu bilgiler bir hesaba bağlanmaz; oda, oyunculardan biri ayrılınca kapanır. VS modunu kullanmazsan oyun ağa bağlanmaz.',
            ' Oyun titreşim için Android’in titreşim iznini kullanır. Yerel verileri Android ayarlarından oyunun depolama verilerini temizleyerek veya oyunu kaldırarak silebilirsin.',
          ]],
          en: ['data', 'Data', [
            'The game needs no account and sends us no usage data, analytics, or crash reports. Progress, scores, and settings stay in the game’s folder on your device.',
            'In 1v1 VS mode the game connects to a network: you pair with a device on the same local network or through the VS server with a room code. While a match is on, the hosting device or the server keeps the room code, the players’ ready state, and the scores in memory only. When the connection opens, your device’s IP address reaches that device or the server. None of this is tied to an account, and the room closes when either player leaves. If you don’t use VS mode, the game doesn’t connect to a network.',
            ' The game uses Android’s vibration permission for haptic feedback. To delete local data, clear the game’s storage in Android settings or uninstall it.',
          ]],
        }),
        planned({ tr: 'Reklam ve uygulama içi satın alma eklenmesi planlanıyor.', en: 'Ads and in-app purchases are planned.' })[lang],
        rights[lang],
      ],
    }],
  },
  {
    dir: 'last-hope', app: 'Last Hope',
    docs: [{
      file: { tr: 'gizlilik.html', en: 'privacy-policy.html' },
      title: { tr: 'Last Hope gizlilik politikası', en: 'Last Hope privacy policy' },
      intro: {
        tr: 'Last Hope, AM0 Devs’in Unreal Engine 5 ile geliştirdiği bir mobil oyundur. Henüz yayımlanmış bir sürümü yok.',
        en: 'Last Hope is a mobile game built by AM0 Devs with Unreal Engine 5. No version has been released yet.',
      },
      sections: (lang) => [
        ...pick(lang, {
          tr: ['veriler', 'Veriler', [
            'Yayımlanmış bir sürüm olmadığı için oyun şu an kimseden veri toplamıyor. İlk sürümden önce bu metne oyunun cihazda ve sunucuda hangi verileri işlediği eklenecek.',
          ]],
          en: ['data', 'Data', [
            'Since no version has been released, the game doesn’t collect data from anyone. Before the first release, this notice will be updated to list the data the game processes on the device and on servers.',
          ]],
        }),
        planned({ tr: 'Reklam ve uygulama içi satın alma eklenmesi planlanıyor.', en: 'Ads and in-app purchases are planned.' })[lang],
        rights[lang],
      ],
    }],
  },
  {
    dir: 'am0-engine', app: 'AM0 Engine',
    docs: [{
      file: { tr: 'gizlilik.html', en: 'privacy-policy.html' },
      title: { tr: 'AM0 Engine gizlilik bildirimi', en: 'AM0 Engine privacy notice' },
      intro: {
        tr: 'AM0 Engine, AM0 Devs’in C++20 ile geliştirdiği 2D ve 2.5D oyun motorudur. Henüz yayımlanmadı.',
        en: 'AM0 Engine is the 2D and 2.5D game engine AM0 Devs builds in C++20. It hasn’t been released yet.',
      },
      sections: (lang) => [
        ...pick(lang, {
          tr: ['veriler', 'Motor veri toplamaz', [
            'Motorun şu anki sürümü kullanım verisi, hata raporu veya başka bir bilgi göndermez; ağ bağlantısı kurmaz. Projelerin ve ayarların yalnızca kendi bilgisayarında kalır.',
            'Motorla yapılan bir oyunun veri kullanımından o oyunu yayımlayan sorumludur. AM0 Devs oyunları için her oyunun kendi gizlilik metnine bak.',
          ]],
          en: ['data', 'The engine collects no data', [
            'The current version of the engine sends no usage data, crash reports, or other information, and open no network connections. Your projects and settings stay on your own computer.',
            'Whoever publishes a game made with the engine is responsible for that game’s data use. For AM0 Devs games, see each game’s own privacy notice.',
          ]],
        }),
        rights[lang],
      ],
    }],
  },
];

const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Sayfa kabuğu (üst çubuk, alt dönüş, makale düzeni) bütün politika sayfalarında ortaktır: ui.mjs docBar/docFooter,
// pages/docs.mjs docArticle. Burada yalnız metin ve sayfa bilgisi verilir.
function page(dir, app, doc, docs, lang) {
  const other = lang === 'tr' ? 'en' : 'tr';
  const text = copy[lang];
  const site = content[lang].documents;
  const root = '../';
  const draft = doc.draft !== false;
  const changed = doc.updated ?? updated;
  const date = formatDate(lang, changed);
  const reading = {
    crumb: { app, title: doc.title[lang], draft },
    menu: [
      { title: site.languageGroup, links: ['tr', 'en'].map((code) => ({ href: doc.file[code], label: languageNames[code], lang: code, hreflang: true, current: code === lang })) },
      { title: site.docsGroup(app), links: docs.length < 2 ? [] : docs.map((item) => ({ href: item.file[lang], label: item.nav[lang], current: item === doc })) },
    ],
  };
  const tabs = docs.length < 2 ? '' : `
        <nav class="doc-tabs" aria-label="${site.docsGroup(app)}">${docs.map((item) => `<a href="${item.file[lang]}"${item === doc ? ' aria-current="page"' : ''}>${item.nav[lang]}</a>`).join('')}</nav>`;
  const article = docArticle({
    language: lang,
    kicker: `${productIcon(bySlug(dir), root, 32)}<span>${app}</span>`,
    title: doc.title[lang],
    meta: `${text.updated}: <time datetime="${changed}">${date}</time>${draft ? ` ${draftTag(lang)}` : ''}`,
    notice: draft ? text.draft : '',
    tabs,
    bodyStart: `
    <p>${doc.intro[lang]}</p>`,
    sections: doc.sections(lang).map(([id, heading, paragraphs]) => ({ id, heading, html: `
    <h2 id="${id}">${heading}</h2>${paragraphs.map((paragraph) => `
    <p>${paragraph}</p>`).join('')}` })),
  });
  return `<!doctype html>
<!-- Generated by scripts/app-policies.mjs. -->
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
${docHead(root)}
${draft ? '  <meta name="robots" content="noindex">\n' : ''}  <meta name="description" content="${escape(doc.intro[lang].replace(/ \(<code>.*?<\/code>\)/, '').split('. ')[0])}.">
  <title>${doc.title[lang]} | AM0 Devs</title>
  <link rel="alternate" hreflang="${other}" href="${doc.file[other]}">
  <link rel="stylesheet" href="../style.css">
</head>
<body class="page-documents">
${docBar(lang, root, reading)}  <main id="main" class="doc" tabindex="-1">
    ${article}
  </main>
${docFooter(lang, root)}</body>
</html>
`;
}

// Üretilen belgeler: [[website/ altındaki yol, HTML]].
export function appPolicyPages() {
  const pages = [];
  for (const { dir, app, docs } of apps) {
    for (const doc of docs) {
      for (const lang of ['tr', 'en']) pages.push([`${dir}/${doc.file[lang]}`, page(dir, app, doc, docs, lang)]);
    }
  }
  return pages;
}

export async function writeAppPolicies() {
  const pages = appPolicyPages();
  for (const [path, html] of pages) {
    await mkdir(new URL(path.replace(/[^/]+$/, ''), root), { recursive: true });
    await writeFile(new URL(path, root), html);
  }
  return pages.length;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(`${await writeAppPolicies()} uygulama belgesi yazıldı.`);
}
