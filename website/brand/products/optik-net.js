// Optik Net görsellerinin etkileşimi (scripts/products/optik-net.visuals.mjs). Net kuralı uygulamadaki gibi (Scoring.kt):
// doğru - yanlış / 4 (TYT, AYT) ya da / 3 (LGS); çift işaret yanlış, boş etkisiz, iptal sayılmaz. Sürekli çalışan döngü yok.
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const still = () => reduced.matches || document.documentElement.classList.contains('a11y-motion');
  const all = (root, selector) => [...root.querySelectorAll(selector)];
  const fmt = (value, dec = ',') => value.toFixed(2).replace('-', '−').replace('.', dec);
  const fill = (value, data) => value.replace(/\{(\w)\}/g, (_, key) => data[key]);
  const press = (items, on) => items.forEach((item) => item.setAttribute('aria-pressed', item === on));
  // Ekran değişince odak kaybolmasın: gizlenen düğme odaktaysa yeni ekrana taşınır.
  const show = (root, name) => {
    const had = root.contains(document.activeElement);
    for (const item of all(root, '[data-scr]')) item.hidden = item.dataset.scr !== name;
    const next = root.querySelector(`[data-scr="${name}"]`);
    if (had && !next.contains(document.activeElement)) { next.tabIndex = -1; next.style.outline = 'none'; next.focus({ preventScroll: true }); }
  };

  // ---------- Açılış: tara, oku, kaydet ----------
  for (const root of document.querySelectorAll('[data-ox-hero]')) {
    const t = JSON.parse(root.dataset.text);
    const app = root.querySelector('.ox-app');
    const wait = root.querySelector('[data-wait]');
    const live = root.querySelector('[data-live]');
    let timer = 0;
    let loud = false;
    const done = () => {
      root.classList.remove('is-scan', 'is-fresh');
      root.classList.add('is-new');
      wait.hidden = true;
      show(app, 'review');
      if (loud) live.textContent = t.read;
    };
    const scan = () => {
      clearTimeout(timer);
      root.classList.remove('is-new', 'is-fresh');
      if (still()) { done(); return; }
      wait.hidden = false;
      root.classList.add('is-scan');
    };
    root.querySelector('.ox-beam').addEventListener('animationend', done);
    root.addEventListener('click', (event) => {
      const button = event.target.closest('button');
      if (!button) return;
      loud = true;
      clearTimeout(timer);
      if ('scan' in button.dataset) { live.textContent = ''; scan(); }
      if (button.dataset.to) { wait.hidden = true; root.classList.remove('is-scan'); live.textContent = button.closest('[data-scr]').dataset.scr === 'review' ? t.saved : ''; show(app, button.dataset.to); }
    });
    if (still() || !('IntersectionObserver' in window)) continue;
    show(app, 'exam');
    root.classList.add('is-fresh');
    new IntersectionObserver(([entry], observer) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      timer = setTimeout(scan, 1100);
    }, { threshold: .3 }).observe(root);
  }

  // ---------- Baloncuk işaretleme ----------
  for (const root of document.querySelectorAll('[data-ox-read]')) {
    const sets = JSON.parse(root.dataset.sets);
    const t = JSON.parse(root.dataset.text);
    const rows = all(root, '[data-row]');
    const kinds = all(root, '[data-kind]');
    const out = (name) => root.querySelector(`[data-${name}]`);
    const fresh = (i) => ({ ...sets[i], marks: [...sets[i].marks] });
    let set = fresh(0);
    let at = [0, 0];
    const verdict = (i) => (set.key[i] === '-' ? 'off' : !set.marks[i] ? 'blank' : set.marks[i].length > 1 ? 'double' : set.marks[i] === set.key[i] ? 'right' : 'wrong');
    const paint = (message) => {
      const n = { right: 0, wrong: 0, blank: 0, off: 0 };
      rows.forEach((row, i) => {
        const kind = verdict(i) === 'double' ? 'wrong' : verdict(i);
        n[kind]++;
        row.className = `ox-row is-${kind}`;
        row.querySelector('em').textContent = set.key[i] === '-' ? t.cancelled : set.key[i];
        for (const button of all(row, 'button')) {
          const { c } = button.dataset;
          button.hidden = !set.choices.includes(c);
          button.setAttribute('aria-pressed', set.marks[i].includes(c));
          button.tabIndex = i === at[0] && 'ABCDE'.indexOf(c) === at[1] ? 0 : -1;
        }
      });
      const net = n.right - n.wrong / set.penalty;
      out('net').textContent = fmt(net, t.dec);
      out('line').textContent = fill(t.line, { r: n.right, w: n.wrong, b: n.blank });
      out('formula').textContent = `${n.right} − ${n.wrong} / ${set.penalty} = ${fmt(net, t.dec)}`;
      const kept = `${Math.max(0, net) * 10}%`;
      out('kept').style.setProperty('--to', kept);
      out('lost').style.setProperty('--from', kept);
      out('lost').style.setProperty('--to', `${n.right * 10}%`);
      if (message) out('say').textContent = message;
    };
    const say = (i) => fill(t.say[verdict(i)], { q: i + 1, p: fmt(1 / set.penalty, t.dec) });
    root.addEventListener('click', (event) => {
      const button = event.target.closest('button');
      if (!button) return;
      if (button.dataset.kind) {
        set = fresh(button.dataset.kind); // örnek işaretler geri gelir
        at = [0, 0];
        press(kinds, button);
        paint(set.penalty === 3 ? t.say.start3 : t.say.start);
      } else if (button.dataset.c) {
        const i = +button.closest('[data-row]').dataset.row;
        const { c } = button.dataset;
        set.marks[i] = set.marks[i].includes(c) ? set.marks[i].replace(c, '') : set.marks[i] + c;
        at = [i, 'ABCDE'.indexOf(c)];
        paint(say(i));
      } else {
        set.marks = set.marks.map(() => '');
        paint(t.say.empty);
      }
    });
    // Izgarada tek sekme durağı; ok tuşları gezdirir.
    root.querySelector('.ox-grid').addEventListener('keydown', (event) => {
      const [dy, dx] = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[event.key] ?? [];
      if (dy === undefined) return;
      event.preventDefault();
      at = [Math.min(9, Math.max(0, at[0] + dy)), Math.min(set.choices.length - 1, Math.max(0, at[1] + dx))];
      paint();
      rows[at[0]].querySelectorAll('button')[at[1]].focus();
    });
  }

  // ---------- Okunamayan iki soru ----------
  for (const root of document.querySelectorAll('[data-ox-review]')) {
    const { key, marks: start } = JSON.parse(root.dataset.fen);
    const { own, others } = JSON.parse(root.dataset.nets);
    const app = root.querySelector('.ox-app');
    const $ = (selector) => root.querySelector(selector);
    const grid = $('[data-marks]');
    const choice = $('[data-dialog="choice"]');
    const stop = $('[data-dialog="stop"]');
    const toast = $('[data-toast]');
    const sum = (list) => list.reduce((a, b) => a + b, 0);
    let marks = start;
    let few = true;
    let asked = 0;
    let timer = 0;
    const lock = (on) => all(app, '[data-scr]').forEach((item) => { item.inert = on; }); // pencere açıkken arkası kapalı
    const closeAll = () => { choice.hidden = stop.hidden = toast.hidden = true; lock(false); all(root, '.ox-flag').forEach((flag) => flag.classList.remove('is-now')); };
    const paint = () => {
      const open = [...marks].filter((m) => m === '?').length;
      let D = 0, Y = 0, B = 0;
      [...marks].forEach((m, i) => { if (m === '.') B++; else if (m === key[i]) D++; else if (m !== '?') Y++; });
      const net = D - Y / 4;
      const total = sum(own) + net;
      const fen = $('[data-fen].ox-b');
      fen.textContent = `Fen Bilimleri  ·  ${open ? `${open} soru okunamadı` : `${fmt(net)} net`}`;
      fen.classList.toggle('is-warn', open > 0);
      $('[data-sum]').textContent = open ? `${open} soru okunamadı. Okunamayan soruları kontrol et.` : `Net önizlemesi ${fmt(total)}`;
      $('[data-sum]').classList.toggle('is-warn', open > 0);
      $('[data-all]').textContent = few ? 'Tüm soruları göster' : `Sadece kontrol bekleyenler  ·  ${open}`;
      $('[data-all]').hidden = !few && !open;
      const list = [...marks].map((m, i) => [m, i]).filter(([m]) => !few || m === '?');
      grid.classList.toggle('is-few', few);
      grid.replaceChildren(...list.map(([m, i]) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = `ox-b${m === '?' ? ' is-main' : ''}`;
        button.dataset.q = i;
        button.textContent = `${i + 1}\n${{ '.': 'Boş', '?': 'Okunamadı' }[m] ?? m}`;
        return button;
      }));
      if (!list.length) { const note = document.createElement('p'); note.textContent = 'Bu derste kontrol bekleyen soru kalmadı.'; grid.append(note); }
      for (const flag of all(root, '.ox-flag')) flag.classList.toggle('is-done', marks[flag.dataset.flag] !== '?');
      // Sonuç kartı: TYT tahmini = 100 + 4 × Σ ağırlık × net / soru (PracticeScore.kt)
      const nets = [...own, net];
      const result = $('[data-scr="results"]');
      result.querySelector('[data-net]').textContent = `${fmt(total)} net`;
      result.querySelector('[data-rank]').textContent = `${1 + others.filter((n) => n > total + 1e-9).length}.`;
      result.querySelector('[data-score]').textContent = `TYT tahmini ${fmt(100 + 4 * sum([33, 17, 33, 17].map((w, i) => w * nets[i] / [40, 20, 40, 20][i])))}`;
      result.querySelector('[data-avg]').textContent = `32 öğrenci  ·  Ortalama ${fmt((sum(others) + total) / 32)} net`;
      result.querySelector('.ox-line:last-child span').textContent = `${D}D ${Y}Y ${B}B  ·  ${fmt(net)}`;
      return open;
    };
    const ask = (i) => {
      asked = i;
      choice.querySelector('[data-title]').textContent = `${i + 1}. soru`;
      choice.querySelector('svg').setAttribute('viewBox', `11 ${i * 10} 70 10`);
      all(choice, '[data-v]').forEach((button) => button.setAttribute('aria-pressed', button.dataset.v === marks[i]));
      root.querySelector(`.ox-flag[data-flag="${i}"]`)?.classList.add('is-now');
      choice.firstElementChild.setAttribute('aria-label', `Fen Bilimleri, ${i + 1}. soru`);
      choice.hidden = false;
      lock(true);
      choice.querySelector('[data-v]').focus({ preventScroll: true });
    };
    root.addEventListener('click', (event) => {
      const button = event.target.closest('button');
      if (!button) return;
      const { open, q, v } = button.dataset;
      if (open) { if (open === 'marks') few = marks.includes('?'); closeAll(); show(app, open); paint(); }
      else if (q) ask(+q);
      else if (v) {
        marks = marks.slice(0, asked) + v + marks.slice(asked + 1);
        closeAll();
        paint();
        (grid.querySelector(few ? 'button' : `[data-q="${asked}"]`) ?? $('[data-scr="marks"] [data-open]')).focus({ preventScroll: true });
      } else if ('close' in button.dataset) { closeAll(); (grid.querySelector(`[data-q="${asked}"]`) ?? $('[data-save]')).focus({ preventScroll: true }); }
      else if ('all' in button.dataset) { few = !few; paint(); }
      else if ('save' in button.dataset) {
        if (marks.includes('?')) { stop.hidden = false; lock(true); stop.querySelector('[data-open]').focus({ preventScroll: true }); return; }
        show(app, 'results');
        toast.hidden = false;
        clearTimeout(timer);
        timer = setTimeout(() => { toast.hidden = true; }, 2200);
      } else if ('again' in button.dataset) {
        marks = start;
        few = true;
        closeAll();
        show(app, 'review');
        paint();
      }
    });
    root.addEventListener('keydown', (event) => { if (event.key === 'Escape' && (!choice.hidden || !stop.hidden)) root.querySelector('[data-dialog]:not([hidden]) [data-close]').click(); });
    paint();
    root.classList.add('is-ready');
  }

  // ---------- LGS: iki oturum tek öğrencide ----------
  for (const root of document.querySelectorAll('[data-ox-lgs]')) {
    root.querySelector('[data-join]').addEventListener('click', (event) => {
      root.classList.add('is-done');
      root.querySelector('[data-net]').textContent = '60,67 net';
      const live = root.querySelector('[data-live]');
      live.textContent = root.dataset.done;
      live.classList.remove('sr-only');
      live.tabIndex = -1;
      live.focus({ preventScroll: true });
      event.currentTarget.remove();
    });
  }

  // ---------- Sonuçlar: öğrencinin gelişimi ve ders ayrıntısı ----------
  for (const root of document.querySelectorAll('[data-ox-results]')) {
    const shows = all(root, '[data-show]');
    root.addEventListener('click', (event) => {
      const button = event.target.closest('button');
      if (!button) return;
      if (button.dataset.show) {
        press(shows, button);
        for (const item of all(root, '[data-progress]')) item.hidden = item.dataset.progress !== button.dataset.show;
        const panel = root.querySelector('.is-progress');
        root.querySelector('[data-live]').textContent = `Öğrenci gelişimi: ${panel.querySelector('[data-progress]:not([hidden]) .ox-h').textContent}`;
        if (root.scrollWidth > root.clientWidth + 4) root.scrollTo({ left: panel.offsetLeft - (root.clientWidth - panel.clientWidth) / 2, behavior: still() ? 'auto' : 'smooth' });
      } else {
        const list = button.closest('.ox-c').querySelector('[data-courses]');
        list.hidden = !list.hidden;
        button.setAttribute('aria-expanded', !list.hidden);
      }
    });
  }

  // ---------- Karne: test seç ----------
  for (const root of document.querySelectorAll('[data-ox-card]')) {
    const tabs = all(root, '[data-test]');
    tabs.forEach((tab) => tab.addEventListener('click', () => {
      press(tabs, tab);
      for (const mark of all(root, '[data-hl]')) mark.classList.toggle('is-on', mark.dataset.hl === tab.dataset.test);
      for (const lens of all(root, '[data-lens]')) {
        const on = lens.dataset.lens === tab.dataset.test;
        lens.classList.toggle('is-off', !on);
        lens.toggleAttribute('aria-hidden', false);
        if (!on) lens.setAttribute('aria-hidden', 'true');
      }
    }));
  }
})();
