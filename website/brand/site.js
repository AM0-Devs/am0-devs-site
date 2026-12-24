// Her sayfada: tema düğmesi, açılır menülerin kapanması, üst menü gölgesi ve kaydırmayla belirme. Bağımlılık yok.
// Tema seçimi localStorage'da 'am0-theme' olarak durur; <head> içindeki satır içi betik onu ilk boyamadan önce uygular.
(() => {
  const root = document.documentElement;

  // Tema: Beyaz, Karanlık. Seçim yapılmadıysa data-theme yoktur ve cihaz ayarı geçerlidir. HTML'de yalnız düğme vardır;
  // menüyü bu betik kurar, böylece tema değişince onaylı politika sayfalarının baytları değişmez.
  const themeWords = {
    tr: ['Tema', 'Beyaz', 'Karanlık'],
    en: ['Theme', 'Light', 'Dark'],
    de: ['Design', 'Hell', 'Dunkel'],
  }[root.lang.slice(0, 2)] ?? ['Theme', 'Light', 'Dark'];
  const themes = ['light', 'dark'];
  const systemDark = matchMedia('(prefers-color-scheme: dark)');
  const toggle = document.querySelector('.theme-toggle');
  const current = () => root.dataset.theme || (systemDark.matches ? 'dark' : 'light');
  // Tarayıcı çubuğunun rengi (theme-color) seçilen temanın zeminini izler.
  const metas = [...document.querySelectorAll('meta[name="theme-color"]')];
  const options = [];
  let shut = () => {};
  const paint = () => {
    const color = getComputedStyle(document.body).backgroundColor;
    for (const meta of metas) meta.content = color;
    if (!toggle) return;
    const index = themes.indexOf(current());
    toggle.setAttribute('aria-label', `${themeWords[0]}: ${themeWords[index + 1]}`);
    toggle.querySelector('.theme-dot').className = `theme-dot is-${themes[index]}`;
    options.forEach((option, i) => option.setAttribute('aria-checked', String(i === index)));
  };
  if (toggle) {
    const wrap = document.createElement('div');
    wrap.className = 'theme-menu';
    toggle.replaceWith(wrap);
    const dot = document.createElement('span');
    dot.className = 'theme-dot';
    toggle.append(dot);
    const menu = document.createElement('div');
    menu.className = 'popover';
    menu.id = 'theme-menu';
    menu.setAttribute('role', 'menu');
    menu.setAttribute('aria-label', themeWords[0]);
    menu.hidden = true;
    for (const [index, theme] of themes.entries()) {
      const option = document.createElement('button');
      option.type = 'button';
      option.tabIndex = -1;
      option.setAttribute('role', 'menuitemradio');
      const sample = document.createElement('span');
      sample.className = `theme-dot is-${theme}`;
      option.append(sample, themeWords[index + 1]);
      option.addEventListener('click', () => {
        root.dataset.theme = theme;
        try { localStorage.setItem('am0-theme', theme); } catch { /* gizli pencere: seçim yalnız bu sayfada kalır */ }
        paint();
        shut(true);
      });
      options.push(option);
      menu.append(option);
    }
    const open = () => {
      menu.hidden = false;
      toggle.setAttribute('aria-expanded', 'true');
      options[themes.indexOf(current())].focus();
    };
    shut = (focus) => {
      if (menu.hidden) return;
      menu.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
      if (focus) toggle.focus();
    };
    toggle.setAttribute('aria-haspopup', 'menu');
    toggle.setAttribute('aria-controls', menu.id);
    toggle.setAttribute('aria-expanded', 'false');
    toggle.hidden = false;
    toggle.addEventListener('click', () => (menu.hidden ? open() : shut()));
    menu.addEventListener('keydown', (event) => {
      const at = options.indexOf(document.activeElement);
      const to = { ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: options.length - 1 }[event.key];
      if (to !== undefined) { event.preventDefault(); options[(to + options.length) % options.length].focus(); }
      if (event.key === 'Escape') { event.stopPropagation(); shut(true); }
      if (event.key === 'Tab') shut();
    });
    document.addEventListener('pointerdown', (event) => { if (!wrap.contains(event.target)) shut(); });
    wrap.append(toggle, menu);
  }
  paint();
  systemDark.addEventListener('change', paint);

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
