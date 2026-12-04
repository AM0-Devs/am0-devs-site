export const github = 'https://github.com/AM0-Devs';
export const linkedin = 'https://www.linkedin.com/groups/19180009/';

export const documents = [
  { app: 'ResVasyon', items: [
    ['resvasyon/gizlilik.html', 'privacy', 'tr'],
    ['resvasyon/privacy-policy.html', 'privacy', 'en'],
    ['resvasyon/kvkk-aydinlatma-metni.html', 'kvkk', 'tr'],
    ['resvasyon/kvkk-privacy-notice.html', 'kvkk', 'en'],
  ] },
  { app: 'Sprout', items: [
    ['sprout/gizlilik.html', 'privacy', 'tr'],
    ['sprout/privacy-policy.html', 'privacy', 'en'],
    ['sprout/kullanici-sozlesmesi.html', 'terms', 'tr'],
    ['sprout/terms-of-use.html', 'terms', 'en'],
  ] },
  { app: 'OkulNet', items: [['okulnet/privacy-policy.html', 'privacy', 'en']] },
  { app: 'TiltMatch Premium', items: [['tiltmatch-premium/privacy-policy.html', 'privacy', 'tr-en']] },
  { app: 'TiltMatch Tournament', items: [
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
    languages: 'Site dili',
    home: {
      path: '',
      label: 'Ana sayfa',
      title: 'Birlikte yazılım geliştiriyoruz.',
      description: 'AM0 Devs, yazılım geliştirmek ve çalışmalarını paylaşmak için bir araya gelen bir ekip.',
      action: 'Çalışmalarımızı incele',
    },
    about: {
      path: 'hakkimizda',
      label: 'Hakkımızda',
      title: 'Hakkımızda',
      description: 'AM0 Devs, yazılım geliştirmek ve çalışmalarını paylaşmak için bir araya gelen bir ekip.',
      detail: 'Herkese açık çalışmalarımızı GitHub’da yayımlıyoruz. LinkedIn grubumuz toplulukla bağlantı kurduğumuz yer.',
    },
    projects: {
      path: 'projeler',
      label: 'Projeler',
      title: 'Herkese açık çalışmalar',
      description: 'GitHub organizasyonumuzda yayımladığımız çalışmaları inceleyebilirsin.',
      website: 'Ekip, çalışmalar ve uygulama belgelerini bir araya getiren AM0 Devs sitesi.',
      policies: 'Uygulamaların gizlilik politikaları, kullanım koşulları ve diğer belgeleri.',
      action: 'GitHub deposu',
    },
    team: {
      path: 'ekip',
      label: 'Ekip',
      title: 'Ekip ve katkılar',
      description: 'GitHub’da herkese açık ekip üyeliği ve projelere yapılan katkılar.',
      members: 'Herkese açık ekip üyeliği',
      contributors: 'Uygulama belgelerine katkıda bulunanlar',
    },
    documents: {
      path: 'belgeler',
      label: 'Belgeler',
      title: 'Uygulama belgeleri',
      description: 'Gizlilik politikalarını, kullanım koşullarını ve diğer belgeleri uygulamaya göre bulabilirsin.',
      kinds: {
        privacy: 'Gizlilik politikası', terms: 'Kullanım koşulları', kvkk: 'KVKK aydınlatma metni',
        purchase: 'Satın alma koşulları', refund: 'İade politikası', deletion: 'Hesap ve veri silme',
      },
    },
    contact: {
      path: 'iletisim',
      label: 'İletişim',
      title: 'Bizimle iletişime geç',
      description: 'Toplulukla tanışmak ve çalışmalarımızı takip etmek için bize LinkedIn ve GitHub’dan ulaşabilirsin.',
      linkedin: 'LinkedIn grubunu aç',
      github: 'GitHub organizasyonunu aç',
    },
  },
  en: {
    skip: 'Skip to content',
    nav: 'Main navigation',
    languages: 'Site language',
    home: {
      path: 'en',
      label: 'Home',
      title: 'We build software together.',
      description: 'AM0 Devs is a team that builds software and shares its work.',
      action: 'Explore our work',
    },
    about: {
      path: 'en/about',
      label: 'About',
      title: 'About us',
      description: 'AM0 Devs is a team that builds software and shares its work.',
      detail: 'We publish our public work on GitHub and connect with the community through our LinkedIn group.',
    },
    projects: {
      path: 'en/projects',
      label: 'Projects',
      title: 'Our public work',
      description: 'Explore the work published in our GitHub organization.',
      website: 'The AM0 Devs website brings together our team, our work, and our app documents.',
      policies: 'Privacy policies, terms of use, and other documents for our apps.',
      action: 'GitHub repository',
    },
    team: {
      path: 'en/team',
      label: 'Team',
      title: 'Team and contributors',
      description: 'Public GitHub membership and contributions to our projects.',
      members: 'Public team membership',
      contributors: 'App documentation contributors',
    },
    documents: {
      path: 'en/documents',
      label: 'Documents',
      title: 'App documents',
      description: 'Find privacy policies, terms of use, and other documents by app.',
      kinds: {
        privacy: 'Privacy policy', terms: 'Terms of use', kvkk: 'KVKK privacy notice',
        purchase: 'Purchase terms', refund: 'Refund policy', deletion: 'Account and data deletion',
      },
    },
    contact: {
      path: 'en/contact',
      label: 'Contact',
      title: 'Get in touch',
      description: 'Find our community and follow our work on LinkedIn and GitHub.',
      linkedin: 'Open the LinkedIn group',
      github: 'Open the GitHub organization',
    },
  },
};
