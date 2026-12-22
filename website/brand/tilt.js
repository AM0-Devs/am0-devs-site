// TiltMatch eğme demosu (scripts/ui.mjs: tiltDemo). Uygulamadaki sensör kuralının görsel karşılığı:
// telefon masada yatar; uzun ekseni boyunca bir yana ~8°'den fazla eğilip 70 ms öyle kalırsa sıra o tarafa geçer
// (sola eğim 1. oyuncu, sağa eğim 2. oyuncu). ~3,5°'nin altına dönmeden aynı yön yeniden tetiklenmez. Saate dokunmak da
// sırayı değiştirir. Girdi yoksa telefon kısa bir döngüyle kendisi sola ve sağa eğilir; fare, ok tuşları ya da
// (izin istemeyen tarayıcılarda) telefonun eğimi gelince kontrol kullanıcıya geçer, 3 sn sonra döngü geri döner.
// CSS'e --t (-1..1, eğim / MAX) yazılır; 3B dönüş, kenar ışığı, gölge ve yansıma styles/components.css'te.
(() => {
  const MAX = 18;
  const ENTER = 8;
  const EXIT = 3.5;
  const HOLD = 70;
  const START = 300;
  const IDLE = 3000;
  // Döngü: [hedef açı, süre ms]. Düz → sola eğ → düz → sağa eğ.
  const LOOP = [[0, 900], [-14, 1500], [0, 900], [14, 1500]];
  const LOOP_MS = LOOP.reduce((sum, [, ms]) => sum + ms, 0);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (value, limit) => Math.max(-limit, Math.min(limit, value));
  const format = (seconds) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
  const loopGoal = (time) => {
    let at = time % LOOP_MS;
    for (const [goal, ms] of LOOP) {
      if (at < ms) return goal;
      at -= ms;
    }
    return 0;
  };

  for (const demo of document.querySelectorAll('[data-tilt]')) {
    const phone = demo.querySelector('.tilt-phone');
    const sides = [...demo.querySelectorAll('.tilt-side')];
    const clocks = sides.map((side) => side.querySelector('.tilt-time'));
    const times = [START, START];
    let active = 0;
    let angle = reduce ? -10 : 0;
    let goal = 0;
    let armed = true;
    let holdSince = null;
    let lastInput = -Infinity;
    let visible = false;
    let frame = 0;
    let previous = 0;
    let loopStart = 0;
    let start = () => {};
    let shown = '';

    demo.style.setProperty('--t', (angle / MAX).toFixed(4));

    const select = (index) => {
      if (index === active) return;
      active = index;
      sides.forEach((side, i) => side.setAttribute('aria-pressed', i === index));
      if (reduce) return;
      // Sıra geçince kısa bir titreşim ve seçilen yarıda halka (uygulamadaki dokunsal geri bildirimin görsel karşılığı).
      phone.classList.remove('is-buzz');
      void phone.offsetWidth;
      phone.classList.add('is-buzz');
    };
    phone.addEventListener('animationend', () => phone.classList.remove('is-buzz'));
    for (const side of sides) side.addEventListener('click', () => select(Number(side.dataset.side)));

    if (!reduce) setInterval(() => {
      if (!visible || document.hidden) return;
      times[active] -= 1;
      if (times[active] <= 0) times.fill(START);
      clocks.forEach((clock, i) => { clock.textContent = format(times[i]); });
    }, 1000);

    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    }).observe(demo);

    if (reduce) continue;

    const tick = (time) => {
      const step = 1 - Math.exp(-(time - (previous || time)) / 110);
      previous = time;
      if (time - lastInput > IDLE) {
        if (!loopStart) loopStart = time;
        goal = loopGoal(time - loopStart);
      } else loopStart = 0;
      angle += (goal - angle) * step;
      const t = (angle / MAX).toFixed(4);
      if (t !== shown) {
        shown = t;
        demo.style.setProperty('--t', t);
        demo.style.setProperty('--t2', (t * t).toFixed(4));
      }

      if (Math.abs(angle) < EXIT) armed = true;
      if (armed && Math.abs(angle) >= ENTER) {
        holdSince ??= time;
        if (time - holdSince >= HOLD) {
          select(angle < 0 ? 0 : 1);
          armed = false;
          holdSince = null;
        }
      } else holdSince = null;

      frame = visible && !document.hidden ? requestAnimationFrame(tick) : 0;
    };
    start = () => {
      if (frame || !visible || document.hidden) return;
      previous = 0;
      frame = requestAnimationFrame(tick);
    };
    document.addEventListener('visibilitychange', start);

    addEventListener('pointermove', (event) => {
      // Parmak yalnız demonun üstünde yönlendirir; dikey kaydırma tarayıcıda kalır (touch-action: pan-y).
      if (!visible || (event.pointerType === 'touch' && !demo.contains(event.target))) return;
      const box = demo.getBoundingClientRect();
      goal = clamp(((event.clientX - (box.left + box.width / 2)) / (box.width / 2)) * MAX, MAX);
      lastInput = performance.now();
    }, { passive: true });

    // Klavye: odak demodayken Sol/Sağ ok telefonu o yana eğer.
    demo.addEventListener('keydown', (event) => {
      const dir = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
      if (!dir) return;
      event.preventDefault();
      goal = dir * 14;
      lastInput = performance.now();
    });

    // iOS eğim için izin penceresi açar; orada döngü ve dokunma ile yetinilir.
    if (matchMedia('(pointer: coarse)').matches && 'DeviceOrientationEvent' in window && typeof DeviceOrientationEvent.requestPermission !== 'function') {
      // Sol-sağ eğim ekrana göre: telefon yatay tutulunca bu eksen beta olur.
      addEventListener('deviceorientation', (event) => {
        if (event.gamma == null || event.beta == null || !visible) return;
        const turn = (((screen.orientation ? screen.orientation.angle : Number(window.orientation) || 0) % 360) + 360) % 360;
        const side = turn === 90 ? event.beta : turn === 270 ? -event.beta : turn === 180 ? -event.gamma : event.gamma;
        goal = clamp(side, MAX);
        lastInput = performance.now();
      }, { passive: true });
    }
  }
})();

// Eğim göstergesi ([data-tilt-gauge], ürün sayfası): aynı kural sayılarla. Kaydırıcı ya da ok tuşları açıyı verir;
// dokunulmazsa kısa bir döngü oynar. Kadranda açı 5 kat büyütülür; altındaki dik telefon uzun ekseni çevresinde döner (3 kat).
(() => {
  const ENTER = 8;
  const EXIT = 3.5;
  const HOLD = 70;
  const IDLE = 4000;
  const LOOP = [[0, 1200], [-11, 1600], [-2, 1100], [12, 1600], [5, 900], [12, 900], [0, 1100]];
  const LOOP_MS = LOOP.reduce((sum, [, ms]) => sum + ms, 0);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const decimal = (document.documentElement.lang === 'en') ? '.' : ',';
  for (const gauge of document.querySelectorAll('[data-tilt-gauge]')) {
    const text = JSON.parse(gauge.dataset.text);
    const needle = gauge.querySelector('.tg-needle');
    const phone = gauge.querySelector('.tg-phone');
    const degree = gauge.querySelector('.tg-deg');
    const stateOut = gauge.querySelector('[data-state]');
    const chips = [...gauge.querySelectorAll('.tg-p')];
    const slider = gauge.querySelector('input');
    let angle = Number(slider.value);
    let goal = angle;
    let active = 0;
    let armed = false;
    let holdSince = null;
    let lastInput = -Infinity;
    let loopStart = 0;
    let visible = false;
    let frame = 0;
    let previous = 0;
    let shownState = '';
    const setState = (key) => {
      const label = key === 'switched' ? text.states.switched.replace('{player}', text.players[active]) : text.states[key];
      if (label !== shownState) { stateOut.textContent = label; shownState = label; }
    };
    const draw = () => {
      needle.style.setProperty('--a', angle.toFixed(2));
      phone.style.setProperty('--a', angle.toFixed(2));
      degree.textContent = `${angle < -0.05 ? '−' : ''}${Math.abs(angle).toFixed(1).replace('.', decimal)}°`;
    };
    const evaluate = (time) => {
      if (Math.abs(angle) < EXIT) armed = true;
      if (armed && Math.abs(angle) >= ENTER) {
        holdSince ??= time;
        setState('hold');
        if (time - holdSince >= HOLD) {
          active = angle < 0 ? 0 : 1;
          armed = false;
          holdSince = null;
          gauge.dataset.active = active;
          chips.forEach((chip, i) => chip.classList.toggle('is-on', i === active));
          setState('switched');
        }
        return;
      }
      holdSince = null;
      if (armed) setState('ready');
      else if (Math.abs(angle) >= EXIT) setState(Math.abs(angle) >= ENTER ? 'locked' : 'switched');
    };
    const loopGoal = (t) => {
      let at = t % LOOP_MS;
      for (const [g, ms] of LOOP) { if (at < ms) return g; at -= ms; }
      return 0;
    };
    const tick = (time) => {
      const step = 1 - Math.exp(-(time - (previous || time)) / 120);
      previous = time;
      if (!reduce && time - lastInput > IDLE) {
        if (!loopStart) loopStart = time;
        goal = loopGoal(time - loopStart);
        slider.value = goal;
      } else loopStart = 0;
      angle += (goal - angle) * (reduce ? 1 : step);
      draw();
      evaluate(time);
      // Hareket azaltılmışsa döngü yok: girdi gelince bir iki kare çizilir, bekleyen sıra geçişi bitince durur.
      const settled = reduce && holdSince === null;
      frame = visible && !document.hidden && !settled ? requestAnimationFrame(tick) : 0;
    };
    const start = () => { if (!frame && visible && !document.hidden) { previous = 0; frame = requestAnimationFrame(tick); } };
    slider.addEventListener('input', () => { goal = Number(slider.value); lastInput = performance.now(); start(); });
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; start(); }).observe(gauge);
    document.addEventListener('visibilitychange', start);
    draw();
    // Başlangıç: telefon sola eğik, sıra 1. oyuncuda, düze dönmeden aynı yöne geçilemez.
    gauge.dataset.active = 0;
    setState('switched');
  }

  // TiltMatch uygulama ekranları: tavla gecikme halkası ve masa modu koltuk sırası (yalnız görünürken çalışır).
  const setClock = (el, seconds) => {
    const textValue = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
    el.setAttribute('aria-label', textValue);
    const digits = el.querySelectorAll('.sg');
    [...textValue.replace(':', '')].forEach((d, i) => { if (digits[i]) digits[i].dataset.d = d; });
  };
  const everySecond = (root, fn) => {
    let visible = false;
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(root);
    setInterval(() => { if (visible && !document.hidden) fn(); }, 1000);
  };
  // Hazır ayarlar: dokunulan ayar seçili olur (uygulamadaki gibi tek seçim).
  for (const grid of document.querySelectorAll('.tm-presets .tm-grid')) {
    grid.addEventListener('click', (event) => {
      const button = event.target.closest('.tm-preset');
      if (!button) return;
      for (const item of grid.querySelectorAll('.tm-preset')) item.setAttribute('aria-pressed', item === button);
    });
  }
  if (reduce) return;
  for (const screen of document.querySelectorAll('[data-tm-delay]')) {
    const halves = [...screen.querySelectorAll('.tm-half')];
    const ring = screen.querySelector('.tm-ring');
    const clocks = halves.map((half) => half.querySelector('[data-clock]'));
    const moves = halves.map((half) => half.querySelector('small'));
    const label = moves[0].textContent.split(':')[0];
    const times = [600, 600];
    const count = [0, 0];
    let active = 1;
    let delay = 9;
    let turn = 0;
    everySecond(screen, () => {
      if (delay > 0) delay -= 1;
      else times[active] -= 1;
      turn += 1;
      if (turn >= 14) {
        count[active] += 1;
        moves[active].textContent = `${label}: ${count[active]}`;
        active = 1 - active;
        delay = 9;
        turn = 0;
        halves.forEach((half, i) => half.classList.toggle('is-on', i === active));
      }
      ring.style.setProperty('--d', delay / 9);
      ring.querySelector('b').textContent = delay;
      clocks.forEach((clock, i) => setClock(clock, times[i]));
    });
  }
  for (const table of document.querySelectorAll('[data-tm-table]')) {
    const seats = [...table.querySelectorAll('.tm-seat')];
    const order = [2, 3, 1, 0];
    const times = seats.map((seat) => { const [m, s] = seat.querySelector('[data-clock]').getAttribute('aria-label').split(':').map(Number); return m * 60 + s; });
    let index = 0;
    let elapsed = 0;
    everySecond(table, () => {
      const seat = order[index];
      times[seat] = Math.max(0, times[seat] - 1);
      setClock(seats[seat].querySelector('[data-clock]'), times[seat]);
      seats[seat].style.setProperty('--left', `${(times[seat] / 60) * 100}%`);
      elapsed += 1;
      if (elapsed >= 4) {
        elapsed = 0;
        index = (index + 1) % order.length;
        seats.forEach((item, i) => item.classList.toggle('is-on', i === order[index]));
      }
    });
  }
})();
