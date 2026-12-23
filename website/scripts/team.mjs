// Ekip. Sıra rütbe sırasıdır (ekip sayfası, ana sayfa ve Hakkımızda yüzleri).
// rank: 1 Lider, 2 Yardımcı lider, 3 Kıdemli geliştirici, 4 Geliştirici. Rütbe rengi styles/tokens.css: .theme-rank-N.
// Unvanlar ranks'ten gelir; kurucu ve `title` verilen kişi ayrıca belirtilir. `note`: unvanın altındaki kısa açıklama.
// `handle` (GitHub), `linkedin`, `email` ve `photo` isteğe bağlı: olmayanın düğmesi çıkmaz, fotoğraf yerine baş harfler gelir.
// Kişiye proje yazılmaz: her projede bütün ekibin emeği var; ekip sayfası projeleri ortak gösterir.
// `focus`: fotoğrafın kırpmada odakta kalacak noktası (object-position); verilmezse 50% 35%.
import { email } from './site-content.mjs';

const ranks = {
  1: { tr: 'Lider', en: 'Lead', de: 'Teamleiter' },
  2: { tr: 'Yardımcı Lider', en: 'Deputy Lead', de: 'Stellvertretender Teamleiter' },
  3: { tr: 'Kıdemli Geliştirici', en: 'Senior Developer', de: 'Senior-Entwickler' },
  4: { tr: 'Geliştirici', en: 'Developer', de: 'Entwickler' },
};
const founder = { tr: 'Kurucu ve Lider', en: 'Founder and Lead', de: 'Gründer und Teamleiter' };

const people = [
  { name: 'Ahmet Asan', slug: 'ahmet-asan', handle: 'Ahmet-Asan', photo: 'ahmet.webp', rank: 1, founder: true, linkedin: 'https://www.linkedin.com/in/ahmet-asan-a792bb387/' },
  { name: 'Mehmet Akif Uğur', slug: 'mehmet-akif-ugur', handle: 'MehmetAkifUgur', photo: 'mehmet.webp', rank: 2, linkedin: 'https://www.linkedin.com/in/mehmet-akif-u%C4%9Fur-317292387/' },
  { name: 'Ömer Faruk Kaya', slug: 'omer-faruk-kaya', handle: 'Omerkyy', photo: 'omer.webp', focus: '50% 20%', rank: 3, linkedin: 'https://www.linkedin.com/in/%C3%B6mer-faruk-kaya-070316402/' },
  { name: 'Egehan Kara', slug: 'egehan-kara', handle: 'egehankara', photo: 'egehan.webp', rank: 3 },
  { name: 'Yusuf Karatepe', slug: 'yusuf-karatepe', handle: 'Youzwf', photo: 'youzwf.webp', rank: 4, linkedin: 'https://www.linkedin.com/in/yusuf-karatepe-54228a387/' },
  { name: 'Emin Kurutaş', slug: 'emin-kurutas', handle: 'EminKurutas', photo: 'emin.webp', rank: 4, linkedin: 'https://www.linkedin.com/in/emin-kuruta%C5%9F-878496387/' },
  {
    name: 'Uğur Kaya', slug: 'ugur-kaya', rank: 4, email,
    title: { tr: 'Yazar', en: 'Writer', de: 'Autor' },
    note: { tr: 'Info ve sosyal medyaya bakıyor', en: 'Looks after info and social media', de: 'Kümmert sich um Info und Social Media' },
  },
];

// profile.tr / .en / .de: görünen unvan.
export const profiles = people.map((person) => ({ ...person, ...(person.title ?? (person.founder ? founder : ranks[person.rank])) }));
export const initials = (profile) => profile.name.split(' ').map((word) => word[0]).join('');
