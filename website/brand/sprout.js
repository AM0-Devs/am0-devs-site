// Sprout canlı ekranları. İki parça:
// 1) SproutPlant: uygulamanın bitki çizeri (Sprout lib/presentation/widgets/plant_widget.dart, PlantPainter) SVG'ye
//    çevrilmiş hâli. Derleme sırasında scripts/product-visuals.mjs aynı kodu çalıştırıp JS'siz görünümü üretir.
// 2) Sayfadaki Sprout görselleri ([data-sprout-*]): sulayınca büyüyen bahçe, tek bitkinin evreleri, solma ve istatistik.
//    Puan kuralları uygulamadaki gibi (growth_constants.dart, growth_engine.dart): günlük tamamlama 4 puan,
//    seri çarpanı 1 + (seri - 1) * 0,1 (en çok 2), puan 0-100. Evre değişince saksı 650 ms elastik "pop" yapar,
//    puan 900 ms easeOutBack ile, solma 900 ms easeInOut ile değişir.
(function (global) {
  const C = { leaf: '#4caf50', leafDark: '#2e7d32', stem: '#558b2f', wilted: '#9c8a55', soil: '#5d4037', pot: '#c8693f', potRim: '#b05a33', bark: '#795548', seed: '#8d6e63' };
  const ACCENT = { flower: '#e85d75', sunflower: '#ffc53d', tree: '#d64545', cactus: '#ff8fb1' };
  const TYPES = ['flower', 'sunflower', 'tree', 'cactus'];
  const STAGE_MAX = [20, 45, 70, 90, 100];
  const stageOf = (score) => STAGE_MAX.findIndex((max) => score <= max);
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const n = (v) => Math.round(v * 100) / 100;
  const mix = (from, to, t) => {
    const a = parseInt(from.slice(1), 16);
    const b = parseInt(to.slice(1), 16);
    const ch = (s) => Math.round(lerp((a >> s) & 255, (b >> s) & 255, t));
    return `#${((1 << 24) | (ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).slice(1)}`;
  };

  // Bitkinin SVG içeriği. Tuval 100 x 100; viewBox (VIEW) taşan taç ve çiçeğe yer bırakır.
  function svg(score, type, wilt = 0) {
    const w = 100;
    const h = 100;
    const cx = w / 2;
    const groundY = h - h * 0.24;
    const tint = (c) => mix(c, C.wilted, wilt * 0.85);
    const out = [];
    const quad = (a, b, c, t) => { const u = 1 - t; return [a[0] * u * u + b[0] * 2 * u * t + c[0] * t * t, a[1] * u * u + b[1] * 2 * u * t + c[1] * t * t]; };
    const leaf = ([x, y], angle, len) => {
      out.push(`<g transform="translate(${n(x)} ${n(y)}) rotate(${n(angle * 180 / Math.PI)})"><path d="M0 0Q${n(len * 0.35)} ${n(-len * 0.5)} 0 ${n(-len)}Q${n(-len * 0.35)} ${n(-len * 0.5)} 0 0Z" fill="${tint(C.leaf)}"/><path d="M0 0V${n(-len * 0.8)}" stroke="${tint(C.leafDark)}" stroke-width="${n(len * 0.05)}"/></g>`);
    };
    const flower = ([x, y], bloom, scale = 1) => {
      const sun = type === 'sunflower';
      const petals = sun ? 14 : 6;
      const r = lerp(w * scale * 0.04, sun ? w * scale * 0.16 : w * scale * 0.12, bloom);
      for (let i = 0; i < petals; i++) {
        const a = (i * 360) / petals + wilt * 0.4 * 180 / Math.PI;
        out.push(`<ellipse transform="translate(${n(x)} ${n(y)}) rotate(${n(a)})" cx="0" cy="${n(-r * 0.6)}" rx="${n(r * (sun ? 0.35 : 0.7) / 2)}" ry="${n(r * (0.9 - wilt * 0.3) / 2)}" fill="${tint(ACCENT[type])}"/>`);
      }
      out.push(`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r * (sun ? 0.45 : 0.3))}" fill="${tint(sun ? '#6d4c41' : '#ffd54f')}"/>`);
    };

    // Saksı
    const topW = w * 0.46;
    const bottomW = w * 0.34;
    out.push(`<path d="M${n(cx - topW / 2)} ${n(groundY + h * 0.03)}H${n(cx + topW / 2)}L${n(cx + bottomW / 2)} ${h}H${n(cx - bottomW / 2)}Z" fill="${C.pot}"/>`);
    out.push(`<rect x="${n(cx - (topW + w * 0.06) / 2)}" y="${n(groundY + h * 0.02 - h * 0.035)}" width="${n(topW + w * 0.06)}" height="${n(h * 0.07)}" rx="${n(h * 0.02)}" fill="${C.potRim}"/>`);
    out.push(`<ellipse cx="${cx}" cy="${n(groundY - h * 0.005)}" rx="${n(topW / 2)}" ry="${n(h * 0.0175)}" fill="${C.soil}"/>`);

    const plant = [];
    const base = [cx, groundY];
    const s = score / 100;
    out.push('<g class="sp-plant">');
    if (score <= STAGE_MAX[0]) {
      // Tohum ve ilk filiz
      const p = clamp(score / STAGE_MAX[0], 0, 1);
      out.push(`<ellipse transform="translate(${n(base[0] - w * 0.03)} ${n(base[1] - h * 0.01)}) rotate(-22.9)" rx="${n(w * 0.045)}" ry="${n(w * 0.03)}" fill="${tint(C.seed)}"/>`);
      if (p > 0) {
        const top = [base[0], base[1] - h * 0.02 - h * 0.12 * p];
        out.push(`<path d="M${base[0]} ${n(base[1] - h * 0.03)}L${n(top[0])} ${n(top[1])}" stroke="${tint(C.stem)}" stroke-width="${n(w * 0.018)}" stroke-linecap="round"/>`);
        leaf(top, -Math.PI / 3 - wilt * 0.8, w * 0.07 * p);
        leaf(top, Math.PI / 3 + wilt * 0.8, w * 0.07 * p);
      }
    } else if (type === 'cactus') {
      const bodyH = lerp(h * 0.14, h * 0.52, s);
      const bodyW = lerp(w * 0.1, w * 0.18, s);
      const lean = wilt * 0.25;
      const fill = tint(C.leaf);
      plant.push(`<rect x="${n(-bodyW / 2)}" y="${n(-bodyH)}" width="${n(bodyW)}" height="${n(bodyH)}" rx="${n(bodyW / 2)}" fill="${fill}"/>`);
      plant.push(`<path d="M0 ${n(-bodyH + bodyW * 0.4)}V${n(-bodyW * 0.2)}" stroke="${tint(C.leafDark)}" stroke-width="${n(w * 0.008)}"/>`);
      if (score > STAGE_MAX[1]) {
        const armP = clamp((score - 45) / 25, 0, 1);
        for (const side of [-1, 1]) {
          const armH = bodyH * 0.35 * armP * (side < 0 ? 1 : 0.8);
          const armW = bodyW * 0.55;
          const x = side * (bodyW / 2 + armW * 0.6);
          const y = -bodyH * (side < 0 ? 0.45 : 0.6);
          plant.push(`<rect x="${n(x - armW / 2)}" y="${n(y - armH)}" width="${n(armW)}" height="${n(armH + armW * 0.5)}" rx="${n(armW / 2)}" fill="${fill}"/>`);
          plant.push(`<rect x="${n(side < 0 ? x - armW / 2 : -bodyW / 2)}" y="${n(y)}" width="${n(bodyW / 2 + armW * 1.1)}" height="${n(armW * 0.5)}" rx="${n(armW / 4)}" fill="${fill}"/>`);
        }
      }
      out.push(`<g transform="translate(${base[0]} ${base[1]}) rotate(${n(lean * 180 / Math.PI)})">${plant.join('')}</g>`);
      if (score > STAGE_MAX[2]) {
        // Çiçek gövdenin tepesinde; dönüş geri alınır (PlantPainter._paintCactus).
        const top = [base[0] + Math.sin(lean) * bodyH, base[1] - Math.cos(lean) * bodyH];
        flower(top, clamp((score - 70) / 30, 0, 1), 0.6);
      }
    } else {
      const stemH = lerp(h * 0.14, h * 0.62, s);
      const droop = wilt * w * 0.22;
      const top = [base[0] + droop, base[1] - stemH * (1 - wilt * 0.2)];
      const control = [base[0] - droop * 0.2, base[1] - stemH * 0.7];
      const isTree = type === 'tree';
      out.push(`<path d="M${base[0]} ${base[1]}Q${n(control[0])} ${n(control[1])} ${n(top[0])} ${n(top[1])}" fill="none" stroke="${tint(isTree && score > 45 ? C.bark : C.stem)}" stroke-width="${n(lerp(w * 0.02, isTree ? w * 0.06 : w * 0.03, s))}" stroke-linecap="round"/>`);
      const leafCount = [0, 2, 4, 6, 8][stageOf(score)];
      const leafLen = lerp(w * 0.1, w * 0.17, s);
      for (let i = 0; i < leafCount; i++) {
        const t = leafCount === 2 ? 0.95 : 0.3 + 0.62 * (i / (leafCount - 1));
        const side = i % 2 === 0 ? -1 : 1;
        leaf(quad(base, control, top, t), side * (Math.PI / 4) + wilt * side * 0.9, leafLen * (0.75 + 0.25 * t));
      }
      if (isTree) {
        if (score > STAGE_MAX[1]) {
          const r = lerp(w * 0.08, w * 0.26, s);
          const c = [top[0], top[1] - r * 0.35 + wilt * r * 0.3];
          out.push(`<circle cx="${n(c[0] - r * 0.55)}" cy="${n(c[1] + r * 0.2)}" r="${n(r * 0.7)}" fill="${tint(C.leafDark)}"/><circle cx="${n(c[0] + r * 0.55)}" cy="${n(c[1] + r * 0.2)}" r="${n(r * 0.7)}" fill="${tint(C.leafDark)}"/><circle cx="${n(c[0])}" cy="${n(c[1] - r * 0.25)}" r="${n(r * 0.8)}" fill="${tint(C.leaf)}"/>`);
          if (score > STAGE_MAX[2] && wilt < 0.5) {
            const fr = w * 0.022 * clamp((score - 70) / 30, 0.4, 1);
            for (const [ox, oy] of [[-0.5, 0.1], [0.45, 0.25], [0.05, -0.45], [-0.15, 0.45], [0.6, -0.2]]) {
              out.push(`<circle cx="${n(c[0] + ox * r)}" cy="${n(c[1] + oy * r)}" r="${n(fr)}" fill="${ACCENT.tree}"/>`);
            }
          }
        }
      } else if (score > STAGE_MAX[2]) {
        flower(top, clamp((score - 70) / 30, 0, 1));
      }
    }
    out.push('</g>');
    return out.join('');
  }
  const VIEW = '-14 -28 128 128';
  const plantSvg = (score, type, wilt = 0, label = '') =>
    `<svg class="sp-svg" viewBox="${VIEW}"${label ? ` role="img" aria-label="${label}"` : ' aria-hidden="true"'}>${svg(score, type, wilt)}</svg>`;

  global.SproutPlant = { svg, plantSvg, stageOf, ACCENT, TYPES, STAGE_MAX };
  if (typeof document === 'undefined') return;

  // ---------- Sayfadaki canlı Sprout görselleri ----------
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const easeOutBack = (t) => { const c1 = 1.70158; const c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
  const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
  const multiplier = (streak) => (streak <= 0 ? 1 : Math.min(2, 1 + (streak - 1) * 0.1));
  const fill = (text, values) => text.replace(/\{(\w+)\}/g, (_, key) => values[key]);
  const onVisible = (element, callback, threshold = 0.45) => {
    if (!('IntersectionObserver' in window)) { callback(); return; }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      callback();
    }, { threshold });
    observer.observe(element);
  };

  // Bir bitki kutusu: puan ve solma değerini canlandırarak yeniden çizer; evre değişince "pop".
  class Plant {
    constructor(box) {
      this.box = box;
      this.type = box.dataset.type;
      this.score = Number(box.dataset.score);
      this.wilt = Number(box.dataset.wilt || 0);
      this.frame = 0;
    }
    draw() {
      const svgEl = this.box.querySelector('svg');
      svgEl.innerHTML = svg(clamp(this.score, 0, 100), this.type, clamp(this.wilt, 0, 1));
    }
    to({ score = this.score, wilt = this.wilt }) {
      const from = { score: this.score, wilt: this.wilt };
      const stageChanged = stageOf(score) !== stageOf(from.score);
      cancelAnimationFrame(this.frame);
      if (reduce) { this.score = score; this.wilt = wilt; this.draw(); return stageChanged; }
      if (stageChanged) {
        this.box.classList.remove('is-pop');
        void this.box.offsetWidth;
        this.box.classList.add('is-pop');
      }
      const start = performance.now();
      const step = (now) => {
        const t = Math.min(1, (now - start) / 900);
        this.score = lerp(from.score, score, easeOutBack(t));
        this.wilt = lerp(from.wilt, wilt, easeInOut(t));
        this.draw();
        if (t < 1) this.frame = requestAnimationFrame(step);
        else { this.score = score; this.wilt = wilt; }
      };
      this.frame = requestAnimationFrame(step);
      return stageChanged;
    }
    setType(type) { this.type = type; this.draw(); }
  }
  for (const box of document.querySelectorAll('.sp-pot')) box.addEventListener('animationend', () => box.classList.remove('is-pop'));

  // Kısa bildirim (uygulamadaki SnackBar).
  const toast = (screen, text) => {
    const el = screen.querySelector('.sp-toast');
    if (!el) return;
    el.textContent = text;
    el.classList.add('shown');
    clearTimeout(el._timer);
    el._timer = setTimeout(() => { el.classList.remove('shown'); el.textContent = ''; }, 2600);
  };

  // 1) Bahçem: her kartta Sula / Tamamlandı. Sulayınca puan, seri ve günün halkası güncellenir.
  for (const garden of document.querySelectorAll('[data-sprout-garden]')) {
    const t = JSON.parse(garden.dataset.text);
    const cards = [...garden.querySelectorAll('[data-habit]')];
    const ring = garden.querySelector('.sp-ring');
    const message = garden.querySelector('.sp-banner p');
    let touched = false;
    const updateBanner = () => {
      const done = cards.filter((card) => card.dataset.done === 'true').length;
      ring.style.setProperty('--p', done / cards.length);
      ring.querySelector('b').textContent = `${done}/${cards.length}`;
      message.textContent = done === cards.length ? t.allWatered : fill(t.thirsty, { n: cards.length - done });
    };
    for (const card of cards) {
      const plant = new Plant(card.querySelector('.sp-pot'));
      const button = card.querySelector('button');
      const status = card.querySelector('.sp-status');
      const name = card.querySelector('.scr-h').textContent;
      const base = { score: plant.score, streak: Number(card.dataset.streak) };
      const render = (done) => {
        const streak = base.streak + (done ? 1 : 0);
        card.dataset.done = done;
        button.setAttribute('aria-pressed', done);
        button.querySelector('span').textContent = done ? t.done : t.water;
        status.querySelector('span').textContent = t.stages[stageOf(done ? base.score + 4 * multiplier(streak) : base.score)];
        status.querySelector('b').textContent = streak;
        const changed = plant.to({ score: done ? Math.min(100, base.score + 4 * multiplier(streak)) : base.score });
        if (changed && done) toast(garden, fill(t.advanced, { name, stage: t.stages[stageOf(base.score + 4 * multiplier(streak))] }));
        updateBanner();
      };
      card._render = render;
      button.addEventListener('click', () => { touched = true; render(card.dataset.done !== 'true'); });
    }
    // Kendiliğinden kısa tanıtım: görünür olunca, kullanıcı dokunmadıysa ilk kart sulanır.
    if (!reduce) onVisible(garden, () => setTimeout(() => { if (!touched) cards[0]._render(true); }, 900));
  }

  // 2) Tek bitki: her dokunuş bir gün; puan uygulamanın formülüyle artar, 100'e varınca baştan.
  for (const grow of document.querySelectorAll('[data-sprout-grow]')) {
    const t = JSON.parse(grow.dataset.text);
    const plant = new Plant(grow.querySelector('.sp-pot'));
    const button = grow.querySelector('button');
    const meter = grow.querySelector('.sp-meter');
    const stage = grow.querySelector('[data-stage]');
    const streakOut = grow.querySelector('[data-streak-out]');
    const scoreOut = grow.querySelector('[data-score-out]');
    const gainOut = grow.querySelector('[data-gain]');
    const start = { score: plant.score, streak: Number(grow.dataset.streak) };
    let streak = start.streak;
    let target = start.score;
    let touched = false;
    const show = (score) => {
      meter.style.setProperty('--v', score / 100);
      meter.setAttribute('aria-valuenow', Math.round(score));
      stage.textContent = t.stages[stageOf(score)];
      streakOut.textContent = streak;
      scoreOut.textContent = Math.round(score);
    };
    const water = () => {
      if (target >= 100) {
        streak = start.streak;
        target = start.score;
        plant.to({ score: start.score });
        gainOut.textContent = '';
        show(start.score);
        button.querySelector('span').textContent = t.water;
        return;
      }
      streak += 1;
      const gain = 4 * multiplier(streak);
      const next = Math.min(100, target + gain);
      target = next;
      gainOut.textContent = `+${gain.toLocaleString(document.documentElement.lang, { maximumFractionDigits: 1 })}`;
      gainOut.classList.remove('is-up');
      void gainOut.offsetWidth;
      gainOut.classList.add('is-up');
      plant.to({ score: next });
      show(next);
      if (next >= 100) button.querySelector('span').textContent = t.again;
    };
    button.addEventListener('click', () => { touched = true; water(); });
    if (!reduce) onVisible(grow, () => setTimeout(() => { if (!touched) water(); }, 700));
  }

  // 3) Evreler: tür seçimi beş bitkiyi birden değiştirir.
  for (const stages of document.querySelectorAll('[data-sprout-stages]')) {
    const plants = [...stages.querySelectorAll('.sp-pot')].map((box) => new Plant(box));
    const chips = [...stages.querySelectorAll('[data-type]')].filter((el) => el.tagName === 'BUTTON');
    stages.addEventListener('click', (event) => {
      const chip = event.target.closest('button[data-type]');
      if (!chip) return;
      for (const item of chips) item.setAttribute('aria-pressed', item === chip);
      stages.style.setProperty('--accent-plant', ACCENT[chip.dataset.type]);
      for (const plant of plants) plant.setType(chip.dataset.type);
    });
  }

  // 4) Solma: görünür olunca bitki solar; Sula ile toparlanır, tekrar basınca yeniden solar.
  for (const wiltBox of document.querySelectorAll('[data-sprout-wilt]')) {
    const t = JSON.parse(wiltBox.dataset.text);
    const plant = new Plant(wiltBox.querySelector('.sp-pot'));
    const button = wiltBox.querySelector('button');
    const status = wiltBox.querySelector('.sp-status');
    const healthy = plant.score;
    let wilted = false;
    const set = (wilt) => {
      wilted = wilt;
      wiltBox.classList.toggle('is-wilted', wilt);
      button.setAttribute('aria-pressed', !wilt);
      status.textContent = wilt ? fill(t.wilting, { n: 3 }) : t.recovered;
      plant.to(wilt ? { score: healthy - 12, wilt: 1 } : { score: healthy, wilt: 0 });
    };
    button.addEventListener('click', () => set(!wilted));
    onVisible(wiltBox, () => setTimeout(() => set(true), reduce ? 0 : 600));
  }

  // 5) İstatistik: 7 / 30 gün seçimi.
  for (const stats of document.querySelectorAll('[data-sprout-stats]')) {
    const buttons = [...stats.querySelectorAll('[data-range]')];
    stats.addEventListener('click', (event) => {
      const button = event.target.closest('[data-range]');
      if (!button) return;
      for (const item of buttons) item.setAttribute('aria-pressed', item === button);
      stats.dataset.show = button.dataset.range;
    });
    onVisible(stats, () => stats.classList.add('is-on'), 0.3);
  }
})(globalThis);
