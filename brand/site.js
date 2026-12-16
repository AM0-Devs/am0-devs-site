// Her sayfada: tema düğmesi, açılır menülerin kapanması, üst menü gölgesi ve kaydırmayla belirme. Bağımlılık yok.
// Tema seçimi localStorage'da 'am0-theme' olarak durur; <head> içindeki satır içi betik onu ilk boyamadan önce uygular.
(() => {
  const root = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: dark)');

  // Tema: düğme o anki temanın tersine geçer. Seçim yapılmadıysa sistem ayarı izlenir.
  const toggle = document.querySelector('.theme-toggle');
  const current = () => root.dataset.theme || (system.matches ? 'dark' : 'light');
  // Tarayıcı çubuğunun rengi (theme-color) elle seçilen temayı izler; seçim yoksa <head>'deki media değerleri geçerli.
  const metas = [...document.querySelectorAll('meta[name="theme-color"]')];
  for (const meta of metas) meta.dataset.base = meta.content;
  const paint = () => {
    const chosen = root.dataset.theme;
    const pick = metas.find((meta) => meta.media.includes(chosen));
    for (const meta of metas) meta.content = pick ? pick.dataset.base : meta.dataset.base;
    if (!toggle) return;
    const theme = current();
    toggle.dataset.current = theme;
    toggle.setAttribute('aria-label', theme === 'dark' ? toggle.dataset.toLight : toggle.dataset.toDark);
  };
  if (toggle) {
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
      const next = current() === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('am0-theme', next); } catch { /* gizli pencere: seçim yalnız bu sayfada kalır */ }
      paint();
    });
    system.addEventListener('change', paint);
  }
  paint();

  // Açılır menüler (dil, mobil menü): Esc, dışarı tıklama veya bağlantı seçimi kapatır; Esc odağı düğmeye döndürür.
  const menus = [...document.querySelectorAll('.lang-menu, .menu-toggle')];
  const close = (except) => { for (const menu of menus) if (menu !== except) menu.open = false; };
  for (const menu of menus) {
    menu.addEventListener('toggle', () => { if (menu.open) close(menu); });
    menu.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape' || !menu.open) return;
      menu.open = false;
      menu.querySelector('summary').focus();
    });
  }
  document.addEventListener('click', (event) => {
    if (!menus.some((menu) => menu.contains(event.target))) close();
  });
  // Mobil menü geniş ekrana geçince açık kalmasın.
  matchMedia('(min-width: 62rem)').addEventListener('change', () => close());

  // Test katılımı düğmeleri JS varken iletişim formuna gider (konu ve ürün seçili); JS yoksa href'teki dolu mailto kalır.
  for (const link of document.querySelectorAll('a[data-form]')) link.href = link.dataset.form;

  // Üst menü sayfa kayınca alt çizgi alır.
  const header = document.querySelector('.site-header');
  if (header) {
    const mark = () => header.classList.toggle('is-scrolled', scrollY > 8);
    addEventListener('scroll', mark, { passive: true });
    mark();
  }

  // Politika sayfaları: elle yazılmış sayfalarda içindekiler başlıklardan kurulur (metne dokunmadan; kimliği olmayan
  // başlığa yalnız tarayıcıda kimlik verilir). Okunan bölüm içindekilerde işaretlenir.
  const toc = document.querySelector('.doc-toc');
  if (toc) {
    const list = toc.querySelector('ol');
    if (toc.hasAttribute('data-toc')) {
      const headings = [...document.querySelectorAll('main h2')];
      if (headings.length >= 3) {
        const used = new Set();
        for (const [index, heading] of headings.entries()) {
          if (!heading.id) {
            let id = `b-${index + 1}`;
            while (document.getElementById(id) || used.has(id)) id += '-';
            heading.id = id;
          }
          used.add(heading.id);
          const item = document.createElement('li');
          const link = document.createElement('a');
          link.href = `#${heading.id}`;
          link.textContent = heading.textContent.trim();
          const scope = heading.closest('[lang]');
          if (scope && scope.lang !== root.lang) link.lang = scope.lang;
          item.append(link);
          list.append(item);
        }
        toc.hidden = false;
      }
    }
    const links = new Map([...toc.querySelectorAll('a[href^="#"]')].map((link) => [decodeURIComponent(link.hash.slice(1)), link]));
    const targets = [...links.keys()].map((id) => document.getElementById(id)).filter(Boolean);
    if (targets.length) {
      // Okunan bölüm: üst çizgiyi (ekranın %25'i) geçen son başlık. Uzun bölümlerde de doğru kalır.
      let pending = false;
      const update = () => {
        pending = false;
        const line = innerHeight * 0.25;
        let active = targets[0];
        for (const target of targets) if (target.getBoundingClientRect().top <= line) active = target;
        for (const [id, link] of links) { if (active.id === id) link.setAttribute('aria-current', 'true'); else link.removeAttribute('aria-current'); }
      };
      addEventListener('scroll', () => { if (!pending) { pending = true; requestAnimationFrame(update); } }, { passive: true });
      update();
    }
  }

  // Kaydırmayla belirme: .reveal görünür alana girince .is-in alır (bir kez). Animasyon styles/base.css'te.
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    for (const item of items) item.classList.add('is-in');
    return;
  }
  // Gizleme yalnız bu betik çalışınca açılır (.reveal-on); ilk ekrandakiler hemen görünür kalır, yanıp sönmez.
  for (const item of items) if (item.getBoundingClientRect().top < innerHeight) item.classList.add('is-in');
  document.documentElement.classList.add('reveal-on');
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-in');
      observer.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  for (const item of items) observer.observe(item);
})();
