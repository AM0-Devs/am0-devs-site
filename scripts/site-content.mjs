export const github = 'https://github.com/AM0-Devs';
export const linkedin = 'https://www.linkedin.com/groups/19180009/';
export const email = 'am0.d3vs.info@gmail.com';

const tiltMatchPrivacyTranslations = ['ar', 'fa', 'el', 'es', 'de', 'ru', 'fr', 'it', 'pt'].map(
  (language) => [`tiltmatch-tournament/privacy-policy.html#${language}`, 'privacy', language]
);

export const documents = [
  { app: 'ResVasyon', icon: 'resvasyon.png', draft: true, items: [
    ['resvasyon/gizlilik.html', 'privacy', 'tr'],
    ['resvasyon/privacy-policy.html', 'privacy', 'en'],
    ['resvasyon/kvkk-aydinlatma-metni.html', 'kvkk', 'tr'],
    ['resvasyon/kvkk-privacy-notice.html', 'kvkk', 'en'],
  ] },
  { app: 'Sprout', icon: 'sprout.png', items: [
    ['sprout/gizlilik.html', 'privacy', 'tr'],
    ['sprout/privacy-policy.html', 'privacy', 'en'],
    ['sprout/kullanici-sozlesmesi.html', 'terms', 'tr'],
    ['sprout/terms-of-use.html', 'terms', 'en'],
  ] },
  { app: 'OkulNet', icon: 'okulnet.png', items: [
    ['okulnet/privacy-policy.html', 'privacy', 'en'],
    ['okulnet/gizlilik.html', 'privacyDraft', 'tr'],
    ['okulnet/privacy-notice-draft.html', 'privacyDraft', 'en'],
  ] },
  { app: 'TiltMatch Premium', icon: 'tiltmatch.png', items: [
    ['tiltmatch-premium/privacy-policy.html', 'privacy', 'tr-en'],
    ...tiltMatchPrivacyTranslations,
  ] },
  { app: 'TiltMatch Tournament', icon: 'tiltmatch.png', items: [
    ['tiltmatch-tournament/privacy-policy.html', 'privacy', 'tr-en'],
    ...tiltMatchPrivacyTranslations,
    ['tiltmatch-tournament/satin-alma-kosullari-v1.0.html', 'purchase', 'tr'],
    ['tiltmatch-tournament/purchase-terms-v1.0.html', 'purchase', 'en'],
    ['tiltmatch-tournament/iade-politikasi.html', 'refund', 'tr'],
    ['tiltmatch-tournament/refund-policy.html', 'refund', 'en'],
    ['tiltmatch-tournament/hesap-ve-veri-silme.html', 'deletion', 'tr'],
    ['tiltmatch-tournament/account-and-data-deletion.html', 'deletion', 'en'],
  ] },
];

export const content = {
  tr: {
    skip: 'İçeriğe geç',
    nav: 'Ana menü',
    menu: 'Menü',
    languages: 'Site dili',
    footer: 'Alt menü',
    home: {
      path: '',
      label: 'Ana sayfa',
      title: 'Uygulamalar ve oyunlar geliştiriyoruz.',
      description: 'Okul yönetiminden belge taramaya, günlük ihtiyaçlar için yazılım geliştiriyoruz.',
      action: 'Projeleri incele',
      onPlay: 'Google Play’de',
    },
    about: {
      path: 'hakkimizda',
      label: 'Hakkımızda',
      title: 'Yazılımı birlikte geliştiriyoruz.',
      description: 'AM0 Devs, yazılım geliştirmek ve çalışmalarını paylaşmak için bir araya gelen bir ekip.',
      detail: 'Okul yönetiminden alışkanlık takibine kadar farklı ihtiyaçlara yönelik uygulamalar geliştiriyoruz. Çalışmalarımızı GitHub’da paylaşıyor, topluluğumuzla LinkedIn’de bir araya geliyoruz.',
    },
    projects: {
      path: 'projeler',
      label: 'Projeler',
      title: 'Projelerimiz',
      description: 'Google Play’deki uygulamalarımızı ve üzerinde çalıştığımız projeleri keşfet.',
      published: 'Google Play’de',
      development: 'Geliştirmedeki projeler',
      labels: { all: 'Tümü', apps: 'Uygulamalar', games: 'Oyunlar' },
      filter: 'Proje türü',
      play: 'Google Play’de aç',
      documents: 'Uygulama belgeleri',
    },
    team: {
      path: 'ekip',
      label: 'Ekip',
      title: 'Ekibimiz',
      description: 'AM0 Devs ekibi ve GitHub organizasyon profilimizde yer alan görevleri.',
    },
    documents: {
      path: 'belgeler',
      label: 'Belgeler',
      title: 'Uygulama belgeleri',
      description: 'Gizlilik, kullanım koşulları ve diğer belgeler. Her satırda belgenin mevcut dillerini görebilirsin.',
      draft: 'Taslak',
      kinds: {
        privacy: 'Gizlilik politikası', privacyDraft: 'Gizlilik bildirimi (taslak)', terms: 'Kullanım koşulları', kvkk: 'KVKK aydınlatma metni',
        purchase: 'Satın alma koşulları', refund: 'İade politikası', deletion: 'Hesap ve veri silme',
      },
    },
    contact: {
      path: 'iletisim',
      label: 'İletişim',
      title: 'Bizimle iletişime geç',
      description: 'Uygulamalarımız, geri bildirim veya iş birliği için bize e-posta ile ulaşabilirsin.',
      email: 'E-posta',
      linkedin: 'Topluluk grubumuz',
      github: 'Organizasyon ve projeler',
    },
  },
  en: {
    skip: 'Skip to content',
    nav: 'Main navigation',
    menu: 'Menu',
    languages: 'Site language',
    footer: 'Footer links',
    home: {
      path: 'en',
      label: 'Home',
      title: 'We build apps and games.',
      description: 'We develop software for everyday needs, from school management to document scanning.',
      action: 'Explore projects',
      onPlay: 'On Google Play',
    },
    about: {
      path: 'en/about',
      label: 'About',
      title: 'We build software together.',
      description: 'AM0 Devs is a team that builds software and shares its work.',
      detail: 'Our work spans school management, habit tracking, and more. We share our work on GitHub and connect with our community on LinkedIn.',
    },
    projects: {
      path: 'en/projects',
      label: 'Projects',
      title: 'Our projects',
      description: 'Explore our apps on Google Play and the projects we’re working on.',
      published: 'On Google Play',
      development: 'In development',
      labels: { all: 'All', apps: 'Apps', games: 'Games' },
      filter: 'Project type',
      play: 'Open in Google Play',
      documents: 'App documents',
    },
    team: {
      path: 'en/team',
      label: 'Team',
      title: 'Our team',
      description: 'Meet the AM0 Devs team and the roles listed on our GitHub organization profile.',
    },
    documents: {
      path: 'en/documents',
      label: 'Documents',
      title: 'App documents',
      description: 'Privacy notices, terms, and other app documents, with the available languages listed for each.',
      draft: 'Draft',
      kinds: {
        privacy: 'Privacy policy', privacyDraft: 'Privacy notice (draft)', terms: 'Terms of use', kvkk: 'KVKK privacy notice',
        purchase: 'Purchase terms', refund: 'Refund policy', deletion: 'Account and data deletion',
      },
    },
    contact: {
      path: 'en/contact',
      label: 'Contact',
      title: 'Get in touch',
      description: 'Email us about our apps, feedback, or working together.',
      email: 'Email',
      linkedin: 'Our community group',
      github: 'Organization and projects',
    },
  },
};
