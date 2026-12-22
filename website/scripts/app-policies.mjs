// Uygulama gizlilik ve satın alma metinlerinin taslakları. Çalıştır: node scripts/app-policies.mjs
// Her belge TR ve EN olarak <uygulama>/<dosya>.html yoluna yazılır; taslaklar noindex ile çıkar.
// Yayındaki (mağazaya bağlı) belgeler burada üretilmez ve değiştirilmez. Taslak onaylanınca
// belgeye `draft: false` ekle, `updated` tarihini değiştir ve sayfayı policy-apps.json'a bağla.
import { mkdir, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { docArticle, draftTag, formatDate } from './pages/docs.mjs';
import { email } from './site-content.mjs';
import { bySlug, content, docBar, docFooter, docHead, languageNames, productIcon } from './ui.mjs';

const root = new URL('../', import.meta.url);
const mail = `<a href="mailto:${email}">${email}</a>`;
const updated = '2026-12-16';

const link = {
  firebase: 'https://firebase.google.com/support/privacy',
  partners: { tr: 'https://policies.google.com/technologies/partner-sites?hl=tr', en: 'https://policies.google.com/technologies/partner-sites' },
  adsSettings: 'https://adssettings.google.com/',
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
  const date = formatDate(lang, updated);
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
    meta: `${text.updated}: <time datetime="${updated}">${date}</time>${draft ? ` ${draftTag(lang)}` : ''}`,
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
${draft ? '  <meta name="robots" content="noindex">\n' : ''}  <meta name="description" content="${escape(doc.intro[lang].split('. ')[0])}.">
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
