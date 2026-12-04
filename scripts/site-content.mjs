export const github = 'https://github.com/AM0-Devs';
export const linkedin = 'https://www.linkedin.com/groups/19180009/';
export const email = 'am0.d3vs.info@gmail.com';

export const profiles = [
  { name: 'Egehan Kara', handle: 'egehankara', photo: 'egehan.png', role: 'member' },
  { name: 'Ahmet Asan', handle: 'Ahmet-Asan', photo: 'ahmet.png', role: 'contributor' },
  { name: 'Mehmet Akif Uğur', handle: 'MehmetAkifUgur', photo: 'mehmet.jpg', role: 'contributor' },
  { name: 'Ömer Faruk Kaya', handle: 'Omerkyy', photo: 'omer.jpg', role: 'contributor' },
];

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
  { app: 'OkulNet', icon: 'okulnet.png', items: [['okulnet/privacy-policy.html', 'privacy', 'en']] },
  { app: 'TiltMatch Premium', icon: 'tiltmatch.png', items: [['tiltmatch-premium/privacy-policy.html', 'privacy', 'tr-en']] },
  { app: 'TiltMatch Tournament', icon: 'tiltmatch.png', items: [
    ['tiltmatch-tournament/privacy-policy.html', 'privacy', 'tr-en'],
    ['tiltmatch-tournament/purchase-terms-v1.0.html', 'purchase', 'en'],
    ['tiltmatch-tournament/refund-policy.html', 'refund', 'en'],
    ['tiltmatch-tournament/account-and-data-deletion.html', 'deletion', 'en'],
  ] },
];

export const content = {
  tr: {
    skip: 'İçeriğe geç',
    nav: 'Ana menü',
    menu: 'Menü',
    languages: 'Site dili',
    home: {
      path: '',
      label: 'Ana sayfa',
      title: 'Uygulamalar ve oyunlar geliştiriyoruz.',
      description: 'Birlikte yazılım geliştiriyor ve çalışmalarımızı GitHub’da paylaşıyoruz.',
      action: 'Çalışmalarımızı incele',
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
      description: 'AM0 Devs’in geliştirdiği mobil uygulamalar ve oyunlar.',
      labels: { all: 'Tümü', apps: 'Uygulamalar', games: 'Oyunlar' },
      filter: 'Proje türü',
      play: 'Google Play’de aç',
      documents: 'Uygulama belgeleri',
    },
    team: {
      path: 'ekip',
      label: 'Ekip',
      title: 'Ekip ve katkılar',
      description: 'GitHub’daki ekip profilleri ve uygulama belgelerine katkıda bulunan kişiler.',
      member: 'Ekip üyesi',
      contributor: 'Belge katkıları',
    },
    documents: {
      path: 'belgeler',
      label: 'Belgeler',
      title: 'Uygulama belgeleri',
      description: 'Gizlilik, kullanım koşulları ve diğer belgeler. Her satırda belgenin mevcut dillerini görebilirsin.',
      draft: 'Taslak',
      kinds: {
        privacy: 'Gizlilik politikası', terms: 'Kullanım koşulları', kvkk: 'KVKK aydınlatma metni',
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
    home: {
      path: 'en',
      label: 'Home',
      title: 'We build apps and games.',
      description: 'We build software together and share our work on GitHub.',
      action: 'Explore our work',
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
      description: 'Mobile apps and games developed by AM0 Devs.',
      labels: { all: 'All', apps: 'Apps', games: 'Games' },
      filter: 'Project type',
      play: 'Open in Google Play',
      documents: 'App documents',
    },
    team: {
      path: 'en/team',
      label: 'Team',
      title: 'Team and contributors',
      description: 'Public team profiles and the people who contribute to our app documentation.',
      member: 'Team member',
      contributor: 'Documentation contributor',
    },
    documents: {
      path: 'en/documents',
      label: 'Documents',
      title: 'App documents',
      description: 'Privacy notices, terms, and other app documents, with the available languages listed for each.',
      draft: 'Draft',
      kinds: {
        privacy: 'Privacy policy', terms: 'Terms of use', kvkk: 'KVKK privacy notice',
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
