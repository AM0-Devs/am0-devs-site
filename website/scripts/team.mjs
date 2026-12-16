// Ekip. Sıra rütbe sırasıdır (ekip sayfası, kişi sayfalarındaki önceki/sonraki geçişi, ana sayfa ve Hakkımızda yüzleri).
// rank: 1 Lider, 2 Yardımcı lider, 3 Kıdemli geliştirici, 4 Geliştirici. Rütbe rengi styles/tokens.css: .theme-rank-N.
// Unvanlar ranks'ten gelir; kurucu ayrıca belirtilir. Kişi sayfası metinleri scripts/team-stories.mjs.
// `focus`: fotoğrafın 4:5 kırpmada odakta kalacak noktası (object-position); verilmezse 50% 35%.
export const ranks = {
  1: { tr: 'Lider', en: 'Lead', de: 'Teamleiter' },
  2: { tr: 'Yardımcı Lider', en: 'Deputy Lead', de: 'Stellvertretender Teamleiter' },
  3: { tr: 'Kıdemli Geliştirici', en: 'Senior Developer', de: 'Senior-Entwickler' },
  4: { tr: 'Geliştirici', en: 'Developer', de: 'Entwickler' },
};
const founder = { tr: 'Kurucu ve Lider', en: 'Founder and Lead', de: 'Gründer und Teamleiter' };

const people = [
  { name: 'Ahmet Asan', slug: 'ahmet-asan', handle: 'Ahmet-Asan', photo: 'ahmet.png', rank: 1, founder: true, linkedin: 'https://www.linkedin.com/in/ahmet-asan-a792bb387/' },
  { name: 'Mehmet Akif Uğur', slug: 'mehmet-akif-ugur', handle: 'MehmetAkifUgur', photo: 'mehmet.jpg', rank: 2, linkedin: 'https://www.linkedin.com/in/mehmet-akif-u%C4%9Fur-317292387/' },
  { name: 'Ömer Faruk Kaya', slug: 'omer-faruk-kaya', handle: 'Omerkyy', photo: 'omer.jpg', focus: '50% 20%', rank: 3, linkedin: 'https://www.linkedin.com/in/%C3%B6mer-faruk-kaya-070316402/' },
  { name: 'Egehan Kara', slug: 'egehan-kara', handle: 'egehankara', photo: 'egehan.png', rank: 3, linkedin: 'https://www.linkedin.com/in/egehan-kara-b3a549290/' },
  { name: 'Yusuf Karatepe', slug: 'yusuf-karatepe', handle: 'Youzwf', photo: 'youzwf.jpg', rank: 4, linkedin: 'https://www.linkedin.com/in/yusuf-karatepe-54228a387/' },
  { name: 'Emin Kurutaş', slug: 'emin-kurutas', handle: 'EminKurutas', photo: 'emin.jpg', rank: 4, linkedin: 'https://www.linkedin.com/in/emin-kuruta%C5%9F-878496387/' },
];

// profile.tr / .en / .de: görünen unvan.
export const profiles = people.map((person) => ({ ...person, ...(person.founder ? founder : ranks[person.rank]) }));
