// Ürün sayfası görsellerinin etkileşimi (scripts/product-visuals.mjs): Blok Bulmaca tahtası, modlar ve temalar;
// Last Hope rotası, optik ve kartlar; AM0 Engine döngüsü, çözünürlük ve Yıldız Avı. Her biri yalnız görünürken çalışır.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fill = (text, values) => text.replace(/\{(\w+)\}/g, (_, key) => values[key]);
  const pressOne = (group, button) => { for (const item of group.querySelectorAll('button')) item.setAttribute('aria-pressed', item === button); };
  const watch = (element, callback, threshold = 0) => {
    const observer = new IntersectionObserver(([entry]) => callback(entry.isIntersecting), { threshold });
    observer.observe(element);
  };

  // ---------- Blok Bulmaca: Macera 3. bölüm (scripts/adventure.gd). ----------
  // Parça seç (tıkla ya da 1-3), tahtada göster (fare / ok tuşları), yerleştir (tıkla ya da Enter) ya da parçayı sürükle-bırak.
  // Dolan satır ve sütunlar temizlenir; aynı hamlede birden çoğu kombo. Süreler oyundaki gibi: yerleşme 0,18 s, temizleme 0,25 s.
  const COMBO = ['#ffdb55', '#ffae69', '#ff84a7', '#ff79d3', '#dc98ff'];
  for (const root of document.querySelectorAll('[data-bb]')) {
    const level = JSON.parse(root.dataset.level);
    const t = JSON.parse(root.dataset.text);
    const boardEl = root.querySelector('.bb-board');
    const cells = [...boardEl.children];
    const trayButtons = [...root.querySelectorAll('[data-piece]')];
    const linesOut = root.querySelector('[data-lines]');
    const message = root.querySelector('.bb-msg');
    const again = root.querySelector('.bb-again');
    const initial = cells.map((cell) => cell.dataset.c ?? null);
    let grid;
    let lines;
    let selected = null;
    let cursor = [0, 0];
    let busy = false;
    const shapeOf = (button) => button.dataset.shape.split('/').map((row) => [...row]);
    const colorOf = (button) => button.querySelector('i[data-c]').dataset.c;
    const fits = (shape, r, c) => shape.every((row, y) => row.every((ch, x) => ch !== '#' || (r + y < 8 && c + x < 8 && grid[(r + y) * 8 + c + x] === null)));
    const paint = () => cells.forEach((cell, i) => { if (grid[i] === null) delete cell.dataset.c; else cell.dataset.c = grid[i]; });
    const clearPreview = () => cells.forEach((cell) => cell.classList.remove('is-preview', 'is-cursor'));
    const preview = (r, c) => {
      clearPreview();
      cells[r * 8 + c].classList.add('is-cursor');
      if (!selected) return;
      const shape = shapeOf(selected);
      if (!fits(shape, r, c)) return;
      const color = getComputedStyle(root).getPropertyValue(`--t${colorOf(selected)}`);
      shape.forEach((row, y) => row.forEach((ch, x) => {
        if (ch !== '#') return;
        const cell = cells[(r + y) * 8 + c + x];
        cell.classList.add('is-preview');
        cell.style.setProperty('--pc', color);
      }));
    };
    const reset = () => {
      grid = [...initial];
      lines = 0;
      selected = null;
      busy = false;
      paint();
      clearPreview();
      linesOut.textContent = 0;
      message.textContent = '';
      again.hidden = true;
      trayButtons.forEach((button) => { button.classList.remove('is-used'); button.disabled = false; button.setAttribute('aria-pressed', 'false'); });
    };
    const select = (button) => {
      if (busy || button.classList.contains('is-used')) return;
      selected = selected === button ? null : button;
      trayButtons.forEach((item) => item.setAttribute('aria-pressed', item === selected));
      preview(...cursor);
    };
    const finish = () => {
      const left = trayButtons.filter((button) => !button.classList.contains('is-used'));
      if (lines >= level.goal) message.textContent = t.done;
      else if (!left.length || !left.some((button) => { const shape = shapeOf(button); for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) if (fits(shape, r, c)) return true; return false; })) message.textContent = t.stuck;
      else return;
      again.hidden = false;
      trayButtons.forEach((button) => { button.disabled = true; });
    };
    const place = (r, c) => {
      if (!selected || busy) return;
      const shape = shapeOf(selected);
      if (!fits(shape, r, c)) return;
      const color = colorOf(selected);
      const placed = [];
      shape.forEach((row, y) => row.forEach((ch, x) => { if (ch === '#') { grid[(r + y) * 8 + c + x] = color; placed.push((r + y) * 8 + c + x); } }));
      selected.classList.add('is-used');
      selected.setAttribute('aria-pressed', 'false');
      selected = null;
      clearPreview();
      paint();
      placed.forEach((i) => { cells[i].classList.remove('is-land'); void cells[i].offsetWidth; cells[i].classList.add('is-land'); });
      const full = new Set();
      let count = 0;
      for (let y = 0; y < 8; y++) if ([...Array(8).keys()].every((x) => grid[y * 8 + x] !== null)) { count++; for (let x = 0; x < 8; x++) full.add(y * 8 + x); }
      for (let x = 0; x < 8; x++) if ([...Array(8).keys()].every((y) => grid[y * 8 + x] !== null)) { count++; for (let y = 0; y < 8; y++) full.add(y * 8 + x); }
      if (!count) { finish(); return; }
      busy = true;
      lines += count;
      linesOut.textContent = Math.min(lines, level.goal);
      if (count > 1) {
        message.textContent = `${t.combo} ×${count}`;
        message.style.color = COMBO[Math.min(count - 2, COMBO.length - 1)];
        message.classList.remove('is-combo');
        void message.offsetWidth;
        message.classList.add('is-combo');
      } else message.textContent = '';
      full.forEach((i) => cells[i].classList.add('is-clear'));
      setTimeout(() => {
        full.forEach((i) => { grid[i] = null; cells[i].classList.remove('is-clear'); });
        paint();
        busy = false;
        message.style.color = '';
        finish();
      }, reduce ? 0 : 260);
    };
    const cellAt = (event) => {
      const index = cells.indexOf(event.target.closest('.bb-board > i'));
      return index < 0 ? null : [Math.floor(index / 8), index % 8];
    };
    boardEl.addEventListener('pointermove', (event) => { const at = cellAt(event); if (at && event.pointerType === 'mouse') { cursor = at; preview(...at); } });
    boardEl.addEventListener('pointerleave', clearPreview);
    boardEl.addEventListener('click', (event) => { const at = cellAt(event); if (at) { cursor = at; place(...at); } });
    for (const button of trayButtons) button.addEventListener('click', () => { if (!dragged) select(button); dragged = false; });
    // Sürükle-bırak (fare ve dokunma): parça tepsiden tutulur, tahtada silüeti parmağın ortasında görünür, bırakınca oturur.
    let drag = null;
    let dragged = false;
    const dragCell = (event, shape) => {
      const cell = document.elementFromPoint(event.clientX, event.clientY)?.closest('.bb-board > i');
      const index = cells.indexOf(cell);
      if (index < 0) return null;
      const r = Math.floor(index / 8) - Math.floor((shape.length - 1) / 2);
      const c = (index % 8) - Math.floor((shape[0].length - 1) / 2);
      return [Math.max(0, Math.min(8 - shape.length, r)), Math.max(0, Math.min(8 - shape[0].length, c))];
    };
    for (const button of trayButtons) {
      button.addEventListener('pointerdown', (event) => {
        if (busy || button.classList.contains('is-used') || event.button > 0) return;
        drag = { button, x: event.clientX, y: event.clientY, moved: false, at: null };
        button.setPointerCapture(event.pointerId);
      });
      button.addEventListener('pointermove', (event) => {
        if (!drag || drag.button !== button) return;
        if (!drag.moved && Math.hypot(event.clientX - drag.x, event.clientY - drag.y) < 6) return;
        if (!drag.moved) {
          drag.moved = true;
          selected = button;
          trayButtons.forEach((item) => item.setAttribute('aria-pressed', item === button));
          button.classList.add('is-dragging');
        }
        drag.at = dragCell(event, shapeOf(button));
        if (drag.at) { cursor = drag.at; preview(...drag.at); } else clearPreview();
      });
      const end = () => {
        if (!drag || drag.button !== button) return;
        button.classList.remove('is-dragging');
        if (drag.moved) {
          dragged = true;
          if (drag.at) place(...drag.at);
          else clearPreview();
        }
        drag = null;
      };
      button.addEventListener('pointerup', end);
      button.addEventListener('pointercancel', () => { if (drag) drag.at = null; end(); });
    }
    root.addEventListener('keydown', (event) => {
      if (/^[1-3]$/.test(event.key)) { const button = trayButtons[Number(event.key) - 1]; select(button); boardEl.focus(); event.preventDefault(); return; }
      if (event.target !== boardEl) return;
      const move = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[event.key];
      if (move) {
        event.preventDefault();
        cursor = [Math.max(0, Math.min(7, cursor[0] + move[0])), Math.max(0, Math.min(7, cursor[1] + move[1]))];
        preview(...cursor);
        boardEl.setAttribute('aria-label', `${boardEl.getAttribute('aria-label').split(' · ')[0]} · ${fill(t.cell, { r: cursor[0] + 1, c: cursor[1] + 1 })}`);
      } else if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); place(...cursor); }
    });
    boardEl.addEventListener('focus', () => preview(...cursor));
    boardEl.addEventListener('blur', clearPreview);
    again.addEventListener('click', reset);
    reset();
  }
  // Tema seçimi: hem tahtanın altındaki düğmeler hem tema bölümündeki küçük tahtalar aynı tahtayı boyar.
  const boards = [...document.querySelectorAll('[data-bb]')];
  const themeButtons = [...document.querySelectorAll('[data-bb-theme]')];
  for (const button of themeButtons) {
    button.addEventListener('click', () => {
      const theme = button.dataset.bbTheme;
      for (const board of boards) board.dataset.theme = theme;
      for (const item of themeButtons) item.setAttribute('aria-pressed', item.dataset.bbTheme === theme);
    });
  }
  for (const menu of document.querySelectorAll('[data-bb-modes]')) {
    const details = [...menu.querySelector('template').content.children].map((span) => span.textContent);
    const out = menu.querySelector('.bb-detail');
    menu.querySelector('.bb-menu').addEventListener('click', (event) => {
      const button = event.target.closest('button');
      if (!button) return;
      pressOne(button.parentElement, button);
      out.textContent = details[Number(button.dataset.detail)];
    });
  }

  // ---------- Last Hope ----------
  // Rota: 37,5 sn'lik sorti 12 sn'ye sıkıştırılmış döngüde; dalgalar 0, 6,5 ve 17,5. saniyede belirir.
  for (const route of document.querySelectorAll('[data-hope-route]')) {
    const path = route.querySelector('.lh-path');
    const convoy = route.querySelector('.lh-convoy');
    const waves = [...route.querySelectorAll('.lh-wave')];
    const bar = route.querySelector('.lh-bar');
    const length = path.getTotalLength();
    const TOTAL = 37.5;
    const LOOP = 12000;
    const show = (seconds) => {
      const p = path.getPointAtLength((seconds / TOTAL) * length);
      convoy.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);
      waves.forEach((wave) => wave.classList.toggle('is-on', seconds >= Number(wave.dataset.at)));
      bar.style.setProperty('--t', seconds / TOTAL);
    };
    if (reduce) { show(20); continue; }
    route.classList.add('is-live');
    let frame = 0;
    let begin = 0;
    const tick = (time) => {
      begin ||= time;
      const loop = ((time - begin) % (LOOP + 1500)) / LOOP;
      show(Math.min(1, loop) * TOTAL);
      frame = requestAnimationFrame(tick);
    };
    watch(route, (visible) => { if (visible && !frame) frame = requestAnimationFrame(tick); else if (!visible) { cancelAnimationFrame(frame); frame = 0; } });
  }
  // Optik ve silahlar: seri top 24, alan atışı 4 mermi; ikisi bağımsız. Boşalınca kısa bir bekleyişle dolar.
  for (const optic of document.querySelectorAll('[data-hope-optic]')) {
    const zoom = optic.querySelector('.lh-optic-btn');
    zoom.addEventListener('click', () => {
      const on = !optic.classList.contains('is-zoom');
      optic.classList.toggle('is-zoom', on);
      zoom.setAttribute('aria-pressed', on);
    });
    for (const weapon of optic.querySelectorAll('[data-weapon]')) {
      const max = Number(weapon.dataset.max);
      const out = weapon.querySelector('[data-ammo]');
      let ammo = max;
      let reloading = false;
      const flash = (name) => { optic.classList.remove(name); void optic.offsetWidth; optic.classList.add(name); };
      weapon.addEventListener('click', () => {
        if (reloading) return;
        ammo -= 1;
        flash(weapon.dataset.weapon === 'area' ? 'is-blast' : 'is-fire');
        if (ammo <= 0) {
          reloading = true;
          setTimeout(() => { ammo = max; reloading = false; out.textContent = ammo; weapon.style.setProperty('--f', 1); }, 1200);
        }
        out.textContent = ammo;
        weapon.style.setProperty('--f', ammo / max);
      });
    }
  }
  // Kartlar: üç karttan biri seçilir; iki yenileme hakkı. Kart türleri Last Hope belgelerinden.
  for (const box of document.querySelectorAll('[data-hope-cards]')) {
    const cards = JSON.parse(box.dataset.cards);
    const hand = box.querySelector('.lh-hand');
    const slots = [...hand.children];
    const reroll = box.querySelector('.lh-reroll');
    let left = 2;
    let current = [0, 1, 2];
    const render = () => slots.forEach((slot, i) => {
      const [name, text] = cards[current[i]];
      slot.querySelector('b').textContent = name;
      slot.querySelector('small').textContent = text;
      slot.querySelector('span').textContent = box.dataset.choose;
      slot.setAttribute('aria-pressed', 'false');
      slot.classList.remove('is-new');
      void slot.offsetWidth;
      slot.classList.add('is-new');
    });
    hand.addEventListener('click', (event) => {
      const card = event.target.closest('.lh-card');
      if (!card) return;
      for (const item of slots) {
        const on = item === card && item.getAttribute('aria-pressed') !== 'true';
        item.setAttribute('aria-pressed', on);
        item.querySelector('span').textContent = on ? box.dataset.chosen : box.dataset.choose;
      }
      hand.classList.toggle('has-choice', slots.some((item) => item.getAttribute('aria-pressed') === 'true'));
    });
    reroll.addEventListener('click', () => {
      if (!left) return;
      left -= 1;
      const missing = [0, 1, 2, 3].find((i) => !current.includes(i));
      const out = (left + 1) % 3;
      current[out] = missing;
      hand.classList.remove('has-choice');
      render();
      reroll.querySelector('b').textContent = left;
      reroll.disabled = !left;
    });
  }

  // ---------- AM0 Engine ----------
  for (const loop of document.querySelectorAll('[data-engine-loop]')) {
    const template = loop.querySelector('template').innerHTML;
    const label = loop.querySelector('[data-rate-label]');
    loop.querySelector('.el-rates').addEventListener('click', (event) => {
      const button = event.target.closest('button');
      if (!button) return;
      pressOne(button.parentElement, button);
      loop.dataset.rate = button.dataset.rate;
      label.textContent = template.replace('{n}', button.dataset.rate);
    });
  }
  for (const res of document.querySelectorAll('[data-engine-res]')) {
    res.querySelector('.er-devices').addEventListener('click', (event) => {
      const button = event.target.closest('button');
      if (!button) return;
      pressOne(button.parentElement, button);
      res.dataset.device = button.dataset.device;
    });
  }

  // Yıldız Avı (am0-engine samples/yildiz-avi): 450 x 800, 3 can, yıldız +1 skor, blok -1 can, en iyi skor.
  // Mantık sabit 1/60 sn adımlarla ilerler (motorun döngüsü gibi); çizim tarayıcının kare hızında.
  for (const game of document.querySelectorAll('[data-engine-game]')) {
    const canvas = game.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    const startButton = game.querySelector('.eg-start');
    const W = 450;
    const H = 800;
    const PW = 80;
    const PH = 18;
    const PY = H - 70;
    const SPEED = 460;
    let seed = 12345;
    const rng = (a, b) => { seed = (seed * 1664525 + 1013904223) >>> 0; return a + (seed / 2 ** 32) * (b - a); };
    const keys = new Set();
    let pointer = null;
    let state;
    let best = 0;
    let frame = 0;
    let acc = 0;
    let last = 0;
    let visible = false;
    const reset = () => { state = { x: (W - PW) / 2, items: [], score: 0, lives: 3, over: false, timer: 0.5, elapsed: 0 }; };
    const step = (dt) => {
      const s = state;
      if (s.over) return;
      s.elapsed += dt;
      let dir = 0;
      if (keys.has('ArrowLeft')) dir -= 1;
      if (keys.has('ArrowRight')) dir += 1;
      if (dir) s.x += dir * SPEED * dt;
      else if (pointer !== null) s.x += Math.max(-SPEED * dt, Math.min(SPEED * dt, pointer - (s.x + PW / 2)));
      s.x = Math.max(0, Math.min(W - PW, s.x));
      s.timer -= dt;
      if (s.timer <= 0) {
        s.timer = Math.max(0.3, 0.85 - s.elapsed * 0.01);
        const good = rng(0, 1) < 0.7;
        const size = good ? 30 : 34;
        s.items.push({ x: rng(0, W - size), y: -size, size, speed: Math.min(520, rng(170, 240) + s.elapsed * 5), good });
      }
      for (const it of s.items) it.y += it.speed * dt;
      s.items = s.items.filter((it) => {
        const hit = it.x < s.x + PW && it.x + it.size > s.x && it.y < PY + PH && it.y + it.size > PY;
        if (hit) { if (it.good) s.score += 1; else s.lives -= 1; return false; }
        return it.y <= H;
      });
      if (s.lives <= 0) { s.lives = 0; best = Math.max(best, s.score); s.over = true; }
    };
    const star = (x, y, size) => {
      const cx = x + size / 2;
      const cy = y + size / 2;
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const r = i % 2 ? size * 0.2 : size * 0.5;
        const a = (i * Math.PI) / 5 - Math.PI / 2;
        ctx.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a));
      }
      ctx.closePath();
      ctx.fill();
    };
    const draw = () => {
      const s = state;
      ctx.fillStyle = 'rgb(18,22,38)';
      ctx.fillRect(0, 0, W, H);
      for (const it of s.items) {
        ctx.fillStyle = it.good ? 'rgb(255,210,60)' : 'rgb(225,70,80)';
        if (it.good) star(it.x, it.y, it.size); else ctx.fillRect(it.x, it.y, it.size, it.size);
      }
      ctx.fillStyle = 'rgb(90,200,255)';
      ctx.fillRect(s.x, PY, PW, PH);
      ctx.fillStyle = 'rgb(235,235,245)';
      ctx.font = '700 26px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`SKOR ${s.score}`, 16, 40);
      ctx.textAlign = 'right';
      ctx.fillText(`CAN ${s.lives}`, W - 16, 40);
      if (s.over) {
        ctx.fillStyle = 'rgba(0,0,0,.63)';
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = 'rgb(235,235,245)';
        ctx.textAlign = 'center';
        ctx.font = '800 44px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillText('OYUN BITTI', W / 2, 340);
        ctx.font = '700 28px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillText(`EN IYI ${best}`, W / 2, 392);
        ctx.font = '600 16px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillText('Tekrar icin dokun / Space', W / 2, 438);
      }
    };
    const tick = (time) => {
      const dt = Math.min(0.25, (time - (last || time)) / 1000);
      last = time;
      acc += dt;
      while (acc >= 1 / 60) { step(1 / 60); acc -= 1 / 60; }
      draw();
      frame = visible && !document.hidden ? requestAnimationFrame(tick) : 0;
    };
    const run = () => { if (!frame && visible && game.classList.contains('is-playing')) { last = 0; frame = requestAnimationFrame(tick); } };
    const begin = () => { reset(); game.classList.add('is-playing'); canvas.tabIndex = 0; canvas.focus({ preventScroll: true }); run(); };
    startButton.addEventListener('click', begin);
    const toX = (event) => { const box = canvas.getBoundingClientRect(); return ((event.clientX - box.left) / box.width) * W; };
    canvas.addEventListener('pointerdown', (event) => { if (state?.over) { reset(); return; } pointer = toX(event); canvas.setPointerCapture(event.pointerId); });
    canvas.addEventListener('pointermove', (event) => { if (pointer !== null) pointer = toX(event); });
    canvas.addEventListener('pointerup', () => { pointer = null; });
    canvas.addEventListener('pointercancel', () => { pointer = null; });
    canvas.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { keys.add(event.key); event.preventDefault(); }
      if ((event.key === ' ' || event.key === 'Enter') && state?.over) { reset(); event.preventDefault(); }
    });
    canvas.addEventListener('keyup', (event) => keys.delete(event.key));
    canvas.addEventListener('blur', () => keys.clear());
    watch(game, (on) => { visible = on; run(); });
    document.addEventListener('visibilitychange', run);
  }
})();
