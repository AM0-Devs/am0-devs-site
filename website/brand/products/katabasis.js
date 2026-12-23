// Katabasis canlı görselleri (scripts/products/katabasis.visuals.mjs). Betik yoksa her görsel son hâlinde durur.
// Döngüler yalnız görünürken çalışır. Küçük sahnedeki hız, can, hasar, kart ve doğuş kuralları oyundan (js/data.js, js/game.js).
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), still = () => calm.matches || document.documentElement.classList.contains('a11y-motion');
  const all = (selector, root) => [...root.querySelectorAll(selector)];
  const { sin, cos, PI, min, max, hypot, atan2, random, round, abs, floor } = Math;
  const TAU = PI * 2;
  const rnd = (a, b) => a + random() * (b - a);
  const clock = (s) => [s / 60, s % 60].map((v) => String(floor(v)).padStart(2, '0')).join(':');
  const mounts = {};

  // Görünürken çalışan kare döngüsü. shown(görünür mü) dışarıya da haber verir.
  function loop(node, frame, shown = () => {}) {
    let id = 0, last = 0, on = false;
    const tick = (now) => { id = requestAnimationFrame(tick); frame(min(.05, (now - last) / 1000), now / 1000); last = now; };
    const sync = () => { const run = on && !document.hidden; if (run && !id) { last = performance.now(); id = requestAnimationFrame(tick); } else if (!run && id) { cancelAnimationFrame(id); id = 0; } };
    new IntersectionObserver(([entry]) => { on = entry.isIntersecting; sync(); shown(on); }).observe(node);
    document.addEventListener('visibilitychange', () => { sync(); shown(on && !document.hidden); });
  }
  const fit = (canvas, cap) => { const k = min(cap, devicePixelRatio || 1), w = round(canvas.clientWidth * k), h = round(canvas.clientHeight * k); if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; } return k; };
  const press = (buttons, on) => buttons.forEach((button) => button.setAttribute('aria-pressed', button === on));

  /* ---------- Menü sahnesi: mangallardan kor, nehirden ruh ışığı ---------- */
  mounts.menu = (root) => {
    const canvas = root.querySelector('canvas'), pan = root.querySelector('.kb-pan'), c = canvas.getContext('2d'), motes = [];
    const born = (m, old) => { const fire = random() < .55, right = random() < .5; Object.assign(m, fire ? { x: right ? .942 : .817, y: right ? .655 : .625, w: .012, c: random() < .3 ? '#ffe07a' : '#ff8a2a', v: rnd(.05, .13), r: rnd(.7, 1.9), life: rnd(1.4, 3.6) } : { x: rnd(.2, .72), y: rnd(.72, .98), w: .03, c: '#7affc8', v: rnd(.012, .035), r: rnd(.8, 2), life: rnd(4, 8) }); m.x += rnd(-m.w, m.w); m.t = old ? rnd(0, m.life) : 0; m.p = rnd(0, TAU); return m; };
    for (let i = 0; i < 70; i++) motes.push(born({}, true));
    loop(root, (dt, now) => {
      if (still()) return;
      const k = fit(canvas, 1.25), W = canvas.width, H = canvas.height; c.clearRect(0, 0, W, H); c.globalCompositeOperation = 'lighter';
      for (const m of motes) { if ((m.t += dt) > m.life) born(m); const q = m.t / m.life; c.globalAlpha = sin(q * PI) * .9; c.fillStyle = m.c; c.beginPath(); c.arc((m.x + sin(now * 1.3 + m.p) * m.w * .5 * q) * W, (m.y - m.v * m.t) * H, m.r * k * (1 - q * .5), 0, TAU); c.fill(); }
      c.globalAlpha = 1;
    });
    root.parentElement.parentElement.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { pan.style.setProperty('--mx', (e.clientX / innerWidth - .5) * 2); pan.style.setProperty('--my', (e.clientY / innerHeight - .5) * 2); } }, { passive: true });
  };

  /* ---------- Koşu: küçük oynanabilir sahne ---------- */
  // Silah, hediye ve parça tabloları data-t içinde gelir. Dünya birimi oyunla aynı, y ekseni 0,6 basık.
  const FOE = { shade: { hp: 12, v: 78, d: 8, r: 18, xp: 1, h: 100, z: 0 }, bat: { hp: 7, v: 128, d: 6, r: 15, xp: 1, h: 70, z: 18 }, skel: { hp: 30, v: 70, d: 11, r: 19, xp: 2, h: 118, z: 0 } };
  const RARE = [['Sıradan', '#c9c3d6'], ['Nadir', '#4aa8ff'], ['Destansı', '#c25aff']];
  const PROPS = [['column', -170, -180], ['brazier', 210, -230], ['statue', 420, -40], ['column2', -420, 90], ['skulls', 130, 130], ['cage', 690, -330], ['brazier', -560, -290], ['column', 760, 60], ['statue', -760, -120], ['brazier', 330, -620], ['skulls', -300, -560], ['column2', 40, -480]]; // 1720x1400 birimde bir yinelenir
  const hero = (i) => [i % 4 * 304, floor(i / 4) * 234, 302, 232, 92, 152, 1.3]; // Aster kareleri düzenli ızgarada
  const river = (x) => 300 + sin(x * .0021) * 120 + sin(x * .0052 + 1) * 46;
  const far = (a, b) => hypot(a.x - b.x, a.y - b.y), ang = (a, b) => atan2(b.y - a.y, b.x - a.x);
  const lvText = (w, l) => { const e = w.lv[l], q = (v) => `%${round(abs(v - 1) * 100)}`; return [e.d && `+${q(e.d)} hasar`, e.a && `+${q(e.a)} alan`, e.n && `+${e.n} ${w.nt}`, e.p && `+${e.p} sıçrama`, e.c && `${q(e.c)} daha hızlı`].filter(Boolean).join(', '); };
  const glows = {}, glow = (col) => {
    if (glows[col]) return glows[col];
    const t = document.createElement('canvas'), c = t.getContext('2d'), g = c.createRadialGradient(64, 64, 0, 64, 64, 64); t.width = t.height = 128;
    g.addColorStop(0, col); g.addColorStop(.4, `${col}66`); g.addColorStop(1, `${col}00`); c.fillStyle = g; c.fillRect(0, 0, 128, 128); return glows[col] = t;
  };

  mounts.oyun = (root) => {
    const { ARMS, GIFTS, PIC, ...T } = JSON.parse(root.dataset.t), $ = (s) => root.querySelector(s), box = $('.kb-game'), canvas = $('canvas'), c = canvas.getContext('2d'), over = $('.kb-over'), go = $('.kb-over button'), cards = $('.kb-cards'), pauseB = $('.kb-pause'), callB = $('.kb-callbar'), dashB = $('.kb-atil'), callR = $('.kb-cagir'), joy = $('.kb-joy'), live = $('[aria-live]'), sheet = new Image(), tile = new Image(), keys = {};
    let G, P, state = 'off', cap = 1.5, slow = 0, seen = false, stick = null, jx = 0, jy = 0, held = 0, s = 1, W = 1, H = 1, cx = 0, cy = 0;
    const X = (x) => W / 2 + (x - cx) * s, Y = (y, z = 0) => H / 2 + ((y - cy) * .6 - z) * s;
    go.hidden = false;

    /* oyun durumu */
    const stats = () => { const st = { might: 1, speed: 1, dash: 1, crit: .05, armor: 1, hp: 1, cd: 1, area: 1 }; for (const g of P.gifts) for (const [k, v] of Object.entries(GIFTS[g.id][3])) k === 'cd' ? st.cd *= (1 + v) ** g.lv : st[k] += v * g.lv; const full = round(120 * st.hp); P.hp += full - P.full; P.full = full; P.st = st; const slot = (n, w) => `<span class="kb-slot"><i class="kb-i" style="--x:${n % 8};--y:${n >> 3}"></i><b>${w.lv}</b></span>`; $('.kb-slots').innerHTML = P.arms.map((w) => slot(ARMS[w.id].i, w)).join(''); $('.kb-slots.is-small').innerHTML = P.gifts.map((g) => slot(GIFTS[g.id][1], g)).join(''); };
    const start = (bot) => {
      P = { x: 0, y: 0, vx: 0, vy: 0, f: 1, aim: 0, hp: 0, full: 0, xp: 0, need: 5, lv: 1, inv: 1.2, dashN: 1, dashC: 0, dashT: 0, an: 0, atk: 0, k: 0, arms: [{ id: 'sword', lv: 1, t: .3 }], gifts: [], call: bot ? .25 : 1, fury: 0, furyT: 0, pend: 0 };
      G = { t: 0, bot, foes: [], drops: [], fx: [], later: [], num: [], kills: 0, gold: 0, next: 0, elite: 70, shake: 0, call: 0, tick: 0 }; stats(); for (let i = 0; i < 8; i++) spawn('shade');
    };
    const power = (w) => { const q = { ...ARMS[w.id].b }; for (const e of ARMS[w.id].lv.slice(0, w.lv - 1)) for (const k in e) k === 'n' || k === 'p' ? q[k] += e[k] : q[k] *= e[k]; q.d *= P.st.might * (w.id === 'sword' ? 1.2 : 1); q.c *= P.st.cd; q.a *= P.st.area; return q; };
    const tough = () => { const m = G.t / 60; return 1 + m * .34 + m * m * .05; };
    const near = (o, r) => G.foes.filter((e) => !e.dead && far(e, o) < r + e.r);
    const closest = (o, r, skip) => near(o, r).filter((e) => !skip?.has(e)).sort((a, b) => far(a, o) - a.r - far(b, o) + b.r)[0];
    const wait = (t, f) => G.later.push({ t, f }), fx = (T, draw, top) => G.fx.push({ t: 0, T, draw, top });
    const spawn = (k, elite) => { const d = FOE[k], a = rnd(0, TAU), q = max(W / s / 2, H / s / 1.2) + rnd(40, 170); G.foes.push({ k, d, elite, x: P.x + cos(a) * q, y: P.y + sin(a) * q, kx: 0, ky: 0, hp: d.hp * tough() * (elite ? 14 : 1), r: d.r * (elite ? 1.6 : 1), sc: elite ? 1.65 : rnd(.94, 1.06), an: rnd(0, 6), f: 1, ph: rnd(0, TAU), hit: 0 }); };
    const drop = (k, e, v) => G.drops.push({ k, x: e.x, y: e.y, v, z: 0, vz: 220, sp: -190 });
    const push = (e, a, v) => { e.kx += cos(a) * v; e.ky += sin(a) * v; };
    const hurt = (e, d, kb, a) => {
      if (e.dead) return; const crit = random() < P.st.crit; d = max(1, round(d * (1 + P.fury * .015) * rnd(.9, 1.1) * (crit ? 2 : 1))); e.hp -= d; e.hit = 1; push(e, a, kb * (e.elite ? .3 : 1)); G.num.push({ x: e.x + rnd(-10, 10), y: e.y, z: e.d.h * e.sc, t: 0, d, col: crit ? '#ffd23a' : '#fff4e0', m: crit ? 30 : 21 });
      if (e.hp > 0) return; e.dead = 1; G.kills++; P.furyT = 3; P.fury = min(20, P.fury + 1); if (G.call <= 0) P.call = min(1, P.call + .0052 / (1 + G.t / 200));
      sparks(e, 34, 7, '#5affb0'); drop('gem', e, e.d.xp * (e.elite ? 8 : 1)); if (random() < .018) drop('coin', e); if (e.elite) { drop('chest', e); G.shake = 9; }
    };
    const hitP = (d) => { if (P.inv > 0 || G.call > 0) return; d = max(1, round(d * (1 + G.t / 60 * .045) * .88 - P.st.armor)); P.hp -= d; P.inv = .6; G.shake = 10; sparks(P, 50, 8, '#ff3040'); G.num.push({ x: P.x, y: P.y, z: 110, t: 0, d, col: '#ff4050', m: 26 }); if (P.hp <= 0) G.bot ? start(true) : end('Styks seni geri aldı'); };

    /* efektler */
    const sparks = ({ x, y }, z, n, col) => { while (n--) { const a = rnd(0, TAU), v = rnd(70, 240), r = rnd(2, 4.5), up = rnd(30, 160); fx(rnd(.25, .6), (k) => { c.fillStyle = col; c.globalAlpha = 1 - k; c.fillRect(X(x + cos(a) * v * k * .5), Y(y + sin(a) * v * k * .5, z + up * k - 160 * k * k), r * s, r * s); }, 1); } };
    const oval = (x, y, r) => { c.beginPath(); c.ellipse(X(x), Y(y), r * s, r * s * .6, 0, 0, TAU); };
    const ring = ({ x, y }, r, col, T, w) => fx(T, (k) => { c.globalAlpha = 1 - k; c.strokeStyle = col; c.lineWidth = w * s * (1 - k * .7); oval(x, y, 10 + (r - 10) * (1 - (1 - k) ** 2)); c.stroke(); });
    // Kılıç izi: ucu incelen hilal, üç kat (kontur, renk, parlak kenar)
    const arc = ({ x, y }, z, a, half, r, T) => fx(T, (k) => { const u = min(1, k * 2.4) * half * 2 / 18; c.globalAlpha = min(1, (1 - k) / .55); for (const [w, col] of [[1, '#0a0610'], [.86, '#ff3040'], [.34, '#ffe0c0']]) { c.fillStyle = col; c.beginPath(); for (let i = 0; i < 38; i++) { const n = i < 19 ? i : 37 - i, m = i < 19 ? r : r * (1 - .42 * w * sin((n / 18) ** 1.7 * PI)); c.lineTo(X(x) + cos(a - half + u * n) * m * s, Y(y, z) + sin(a - half + u * n) * m * s * .6); } c.fill(); } }, 1);
    const zap = (a, b, w) => { const pts = []; for (let j = 0; j < 8; j++) { const u = j / 7, q = j % 7 ? 20 : 0; pts.push([a.x + (b.x - a.x) * u + rnd(-q, q), a.y + (b.y - a.y) * u, (a.up || 30) * (1 - u) + 30 * u + rnd(-q, q)]); } fx(.24, (k) => { c.globalAlpha = 1 - k; for (const [m, col] of [[2.6, '#ffb01a'], [1, '#fffbd0']]) { c.strokeStyle = col; c.lineWidth = w * m * s; c.beginPath(); for (const [x, y, z] of pts) c.lineTo(X(x), Y(y, z)); c.stroke(); } }, 1); };
    const FIRE = {
      sword: (w, q) => { w.k = (w.k || 0) % 3 + 1; const big = w.k === 3, r = (big ? 178 : 138) * q.a, half = big ? 1.75 : 1.15, t = closest(P, 420), a0 = t ? ang(P, t) : P.aim; for (let i = 0; i < q.n; i++) wait(i * .11, () => { const a = a0 + [0, PI, PI / 2][i % 3]; if (!i) { P.atk = .28; P.k = w.k; face(a); } arc(P, 34, a, half, r, big ? .36 : .28); for (const e of near(P, r)) { const b = ang(P, e); if (cos(b - a) > cos(min(PI, half + .2))) hurt(e, q.d * (big ? 1.6 : 1), big ? 330 : 190, b); } }); },
      bolt: (w, q) => { for (let i = 0; i < q.n; i++) wait(i * .07, () => { const seen = G.foes.filter((e) => !e.dead && abs(X(e.x) - W / 2) < W / 2 && abs(Y(e.y) - H / 2) < H / 2); let t = seen[floor(random() * seen.length)]; if (!t) return; zap({ x: t.x + rnd(-70, 70), y: t.y, up: 620 }, t, 5); sparks(t, 10, 8, '#fff6b0'); ring(t, 60, '#ffe14a', .3, 14); hurt(t, q.d, 60, 0); const hit = new Set([t]); for (let j = 0; j < q.p; j++) { const n = closest(t, 210 * q.a, hit); if (!n) break; hit.add(n); zap(t, n, 3); hurt(n, q.d * .65, 40, 0); t = n; } }); },
      wave: (w, q) => { for (let i = 0; i < q.n; i++) wait(i * .34, () => { const o = { x: P.x, y: P.y }, r = 250 * q.a, hit = new Set(); ring(o, r, '#8fe0ff', .5, 26); ring(o, r * .8, '#1a50d0', .6, 40); for (let j = 1; j < 8; j++) wait(j * .06, () => { for (const e of near(o, r * j / 7)) if (!hit.has(e)) { hit.add(e); hurt(e, q.d, 620, ang(o, e)); } }); }); },
    };
    const face = (a) => { if (abs(cos(a)) > .1) P.f = cos(a) < 0 ? -1 : 1; };
    const dash = () => { if (state !== 'play' || P.dashN < 1 || P.dashT > 0) return; const [x, y] = input(); P.dashN = 0; P.dashT = .17; P.dashA = x || y ? atan2(y, x) : P.aim; P.inv = max(P.inv, .3); face(P.dashA); ring(P, 75, '#ff5a3a', .3, 14); };
    // Kan Tufanı: 2,2 sn kan kasırgası, sonunda iki dev kesik
    const sweep = (r, m, kb) => { for (const e of near(P, r)) hurt(e, 46 * P.st.might * tough() ** .85 * m, kb, ang(P, e)); };
    const storm = () => { state = 'play'; G.call = 2.2; G.shake = 16; ring(P, 520, '#ff3a3a', .6, 60); sweep(250, 1, 700); };
    const call = () => { if (state !== 'play' || P.call < 1) return; P.call = 0; if (still()) return storm(); state = 'cine'; cutIn(box, { src: `${T.root}cagri-ares.webp`, god: 'Ares', call: 'Kan Tufanı', say: 'Kes, sonra düşün.', col: '#ff3a3a' }, 1.35, () => { if (state === 'cine') { storm(); if (!seen) pause(); } }); };

    // Seyirci hâlinde Aster yakındaki düşmandan kaçıp taşlara yönelir
    const bot = () => { let x = cos(G.t * .7) * .5, y = sin(G.t * .7) * .5 - (P.y > 130); for (const e of near(P, 170)) { const m = 90 / (far(P, e) || 1), a = ang(e, P); x += cos(a) * m; y += sin(a) * m; } const g = closestDrop(); if (g) { const a = ang(P, g); x += cos(a) * 1.7; y += sin(a) * 1.7; } const m = hypot(x, y) || 1; return [x / m, y / m]; };
    const closestDrop = () => G.drops.filter((d) => far(d, P) < 420).sort((a, b) => far(a, P) - far(b, P))[0];
    const input = () => { if (G.bot) return bot(); const x = jx + (keys.r || 0) - (keys.l || 0), y = jy + (keys.d || 0) - (keys.u || 0), m = max(1, hypot(x, y)); return [x / m, y / m]; };

    function step(dt) {
      const m = G.t / 60, st = P.st, [ix, iy] = input(); G.t += dt; G.shake = max(0, G.shake - dt * 40);
      for (const l of G.later.splice(0)) (l.t -= dt) <= 0 ? l.f() : G.later.push(l);
      P.inv -= dt; P.atk -= dt; if (!P.dashN && (P.dashC += dt * st.dash / 1.5) >= 1) { P.dashC = 0; P.dashN = 1; } if ((P.furyT -= dt) <= 0) P.fury = 0;
      if (P.dashT > 0) { P.dashT -= dt; P.vx = cos(P.dashA) * 1150; P.vy = sin(P.dashA) * 1150; for (const e of near(P, 62)) if (!(e.cut > G.t)) { e.cut = G.t + .4; hurt(e, 34 * tough() * st.might, 260, P.dashA); } }
      else { const v = 205 * st.speed * (abs(P.y - river(P.x)) < 46 ? .8 : 1) * (G.call > 0 ? 1.5 : 1), q = min(1, dt * 16); P.vx += (ix * v - P.vx) * q; P.vy += (iy * v - P.vy) * q; if (ix || iy) { P.aim = atan2(iy, ix); if (P.atk <= 0) face(P.aim); } }
      const v = hypot(P.vx, P.vy); P.x += P.vx * dt; P.y += P.vy * dt; P.mv = v > 30; P.an += dt * (P.mv ? v / 132 : .8);
      for (const e of G.foes) {
        const D = far(P, e), a = ang(e, P) + (e.d.z ? sin(G.t * 3 + e.ph) * .75 : 0), q = e.d.v * (e.elite ? 1.12 : 1) * (!e.d.z && abs(e.y - river(e.x)) < 46 ? .68 : 1); e.hit = max(0, e.hit - dt * 8);
        e.x += (cos(a) * q + e.kx) * dt; e.y += (sin(a) * q + e.ky) * dt; e.kx *= 1 - 7 * dt; e.ky *= 1 - 7 * dt; e.an += dt * q / 92 / e.sc; if (abs(P.x - e.x) > 8) e.f = P.x < e.x ? -1 : 1;
        for (const o of G.foes) { const l = far(e, o), w = (e.r + o.r) * .85; if (l > 0 && l < w) { e.x += (e.x - o.x) * (w / l - 1) * .22; e.y += (e.y - o.y) * (w / l - 1) * .22; } }
        if (D < e.r + 15) { const g = G; hitP(e.d.d); if (state === 'end' || g !== G) return; }
      }
      for (const w of P.arms) if ((w.t -= dt) <= 0) { const q = power(w); w.t = q.c; FIRE[w.id](w, q); }
      if (G.call > 0) { if ((G.tick -= dt) <= 0) { G.tick = .13; arc(P, rnd(10, 150), G.t * 17, 1.5, rnd(170, 290), .22); sweep(225, .75, 130); } if ((G.call -= dt) <= 0) { P.inv = .8; for (const i of [0, 1]) wait(i * .18, () => { arc(P, 40, P.aim + i * PI, 1.7, 470, .45); G.shake = 18; sweep(420, 3, 700); }); } }
      G.foes = G.foes.filter((e) => !e.dead);
      G.drops = G.drops.filter((d) => {
        d.vz -= 620 * dt; d.z = max(0, d.z + d.vz * dt); const q = far(P, d), a = ang(d, P); if (d.k === 'chest' ? q > 46 : !d.got && q > 92) return true;
        if (d.k === 'chest') { chest(); return false; } d.got = 1; d.sp += 1500 * dt; d.x += cos(a) * d.sp * dt; d.y += sin(a) * d.sp * dt; if (d.sp < 0 || q > d.sp * dt + 22) return true;
        if (d.k === 'coin') G.gold += round(rnd(3, 8)); else for (P.xp += d.v; P.xp >= P.need; P.pend++) { P.xp -= P.need; P.need = round(5 + P.lv * 5.2 + P.lv++ ** 1.75 * .72); } return false;
      });
      if ((G.next -= dt) <= 0) { G.next = .5; for (let i = min(16 + m * 19 - G.foes.length, 2 + m * 1.3); i > 0; i--) { const r = rnd(0, 10 - m * .9 + (m > .6 && 4) + (m > 1.4 && 5 + m * .3)) - 10 + m * .9; spawn(r < 0 ? 'shade' : r < 4 ? 'bat' : 'skel'); } }
      if (G.t > G.elite) { G.elite += 62; spawn(random() < .5 ? 'shade' : 'skel', true); }
      if (P.pend) level(); if (G.t >= 120) G.bot ? start(true) : end('Koşu bitti');
    }

    /* kartlar ve sandık */
    const pool = () => [[ARMS, P.arms, 8, 3, .9], [GIFTS, P.gifts, 5, 2.2, .6]].flatMap(([all_, mine, top, q, fresh]) => Object.keys(all_).map((id) => { const own = mine.find((w) => w.id === id), lv = own?.lv ?? 0; return { id, d: all_[id], arm: all_ === ARMS, mine, own, lv, left: top - lv, q: own ? q : P.arms.some((w) => ARMS[w.id].w === id) ? 1.5 : fresh }; })).filter((x) => x.left > 0);
    const take = (x, n) => { if (x.own) x.own.lv += n; else x.mine.push({ id: x.id, lv: n, t: .3 }); stats(); };
    const chest = () => { const own = pool().filter((x) => x.own), x = own[floor(random() * own.length)]; G.gold += round(rnd(20, 45)); if (x) take(x, 1); ring(P, 260, '#ffc84a', .6, 40); sparks(P, 40, 26, '#ffd870'); };
    const text = (x) => { if (!x.arm) return x.d[2] + (x.n > 1 ? ` (${x.n} kat)` : ''); const l = []; for (let k = max(1, x.lv); k < x.lv + x.n; k++) l.push(lvText(x.d, k - 1)); return [x.lv ? '' : x.d.t, ...l].filter(Boolean).join(' '); };
    function level() {
      const from = pool(), out = []; P.pend--; while (out.length < 3 && from.length) { let r = rnd(0, from.reduce((a, b) => a + b.q, 0)), i = -1; while (r >= 0 && i < from.length - 1) r -= from[++i].q; const x = from.splice(i, 1)[0], z = random(); x.r = min(z < .06 ? 2 : z < .27 ? 1 : 0, x.left - 1); x.n = x.r + 1; out.push(x); }
      if (!out.length) return; if (G.bot) { const x = out.find((o) => o.arm) || out[0]; return take(x, x.n); }
      state = 'level'; held = performance.now() + 420; stickOff(); live.textContent = T.level; cards.hidden = false;
      cards.innerHTML = out.map((x, i) => { const n = x.arm ? x.d.i : x.d[1], mate = x.arm ? GIFTS[x.d.w][0] : ''; return `<button type="button" class="kb-card" style="--c:${x.arm ? x.d.c : '#f2b24a'};--r:${RARE[x.r][1]}"><i class="kb-i" style="--x:${n % 8};--y:${n >> 3}"></i><span><b>${x.arm ? x.d.n : x.d[0]}</b><span><em>${RARE[x.r][0]}</em><small>${x.lv ? `Seviye ${x.lv} → ${x.lv + x.n}` : x.arm ? 'Yeni silah' : 'Yeni hediye'}</small></span><span>${text(x)}</span>${mate && `<span class="is-e">Evrim eşi: ${mate}</span>`}</span><kbd aria-hidden="true">${i + 1}</kbd></button>`; }).join('');
      all('button', cards).forEach((b, i) => b.addEventListener('click', () => { if (performance.now() < held) return; take(out[i], out[i].n); P.inv = .7; for (const e of near(P, 210)) push(e, ang(P, e), 500); cards.hidden = true; live.textContent = ''; state = 'play'; canvas.focus({ preventScroll: true }); }));
      cards.firstChild.focus({ preventScroll: true });
    }
    const panel = (next, title, label, res = '') => { const own = box.contains(document.activeElement); state = next; stickOff(); if (next === 'end') held = performance.now() + 420; $('.kb-over .kb-h').textContent = title; $('.kb-res').innerHTML = res; go.textContent = label; over.classList.add('is-end'); over.hidden = false; if (own) go.focus({ preventScroll: true }); };
    const end = (title) => { panel('end', title, 'Yeniden in', [[clock(G.t), 'süre'], [P.lv, 'seviye'], [G.kills, 'leş'], [G.gold, 'obol']].map(([a, b]) => `<span><b>${a}</b>${b}</span>`).join('')); box.classList.remove('is-play'); live.textContent = T.end.replace('{t}', clock(G.t)).replace('{l}', P.lv).replace('{k}', G.kills); };
    const pause = () => { if (state === 'play') panel('pause', 'Durakladı', 'Devam et'); };
    const ready = () => { if (!sheet.src) { sheet.src = `${T.root}oyun.webp`; tile.src = `${T.root}zemin.webp`; } return Promise.all([sheet.decode(), tile.decode()]); };
    go.addEventListener('click', () => performance.now() > held && ready().then(() => { if (state !== 'pause') start(false); state = 'play'; over.hidden = true; box.classList.add('is-play', 'is-live'); for (const b of [callB, dashB, callR, pauseB]) b.hidden = false; canvas.tabIndex = 0; canvas.setAttribute('role', 'application'); canvas.focus({ preventScroll: true }); }).catch(() => {}));

    /* çizim */
    const draw = (q, x, y, k, f = 1) => { k /= q[6]; c.save(); c.translate(x, y); c.scale(f * k, k); c.drawImage(sheet, q[0], q[1], q[2], q[3], -q[4] * q[6], -q[5] * q[6], q[2], q[3]); c.restore(); };
    const light = (col, x, y, w, h, a) => { c.globalCompositeOperation = 'lighter'; c.globalAlpha = a; c.drawImage(glow(col), x - w * s, y - h * s, w * 2 * s, h * 2 * s); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; };
    const effects = (top) => { for (const f of G.fx) if (!f.top === !top) f.draw(f.t / f.T); c.globalAlpha = 1; };
    function paint(now) {
      fit(canvas, cap); W = canvas.width; H = canvas.height; s = H / (W < H ? 760 : 620); const q = still() ? 0 : G.shake / 2; cx = P.x + rnd(-q, q); cy = P.y - 24 + rnd(-q, q); c.lineJoin = 'round';
      const pat = paint.pat ??= c.createPattern(tile, 'repeat'), z = 961.6 * s / tile.width; pat.setTransform(new DOMMatrix([z, 0, 0, z, X(0), Y(0)])); c.fillStyle = pat; c.fillRect(0, 0, W, H);
      for (const [dy, w, col, move] of [[0, 74, '#0a1013'], [-4, 66, '#6c9089'], [3, 60, '#0b2a26'], [12, 44, '#075a4a'], [12, 30, '#17a878'], [6, 5, '#8affd2', 1.6], [20, 4, '#2cf0a0', -1.2]]) { c.beginPath(); for (let i = -20; i < W + 30; i += 14) { const x = (i - W / 2) / s + cx; c.lineTo(i, Y(river(x) + dy) + (move ? sin(x * .03 + now * move) * 4 * s : 0)); } c.strokeStyle = col; c.lineWidth = w * s; c.stroke(); }
      light('#ff8a4a', X(P.x), Y(P.y), 300, 180, .34); effects();
      const items = [...G.foes, ...G.drops, P]; PROPS.forEach(([prop, x, y]) => { x += round((P.x - x) / 1720) * 1720; y += round((P.y - y) / 1400) * 1400; if (abs(y - river(x)) > 95) items.push({ prop, x, y }); });
      for (const e of items.sort((a, b) => a.y - b.y)) {
        const x = X(e.x), y = Y(e.y), r = e.r || (e.prop ? 42 : e === P ? 24 : 0); if (x < -150 * s || x > W + 150 * s || y < -60 * s || y > H + 290 * s) continue;
        if (r) { c.globalAlpha = .5; c.fillStyle = '#04060a'; oval(e.x, e.y, r); c.fill(); c.globalAlpha = 1; }
        if (e === P) { if (G.call > 0) light('#ff3a3a', x, y - 100 * s, 260, 230, .7); c.globalAlpha = P.inv > 0 && P.inv < .6 && floor(now * 18) % 2 ? .55 : 1; draw(hero(P.dashT > 0 ? 11 : P.atk > 0 ? 7 + P.k : P.mv ? 2 + floor(P.an * 6) % 6 : floor(P.an) % 2), x, y, s * 1.2, P.f); c.globalAlpha = 1; }
        else if (e.prop) { if (e.prop === 'brazier') light('#ff7a1e', x, y, 230, 138, .55); if (P.y < e.y && e.y - P.y < 260 && abs(e.x - P.x) < 70) c.globalAlpha = .45; draw(PIC[e.prop], x, y, s); c.globalAlpha = 1; if (e.prop === 'brazier') for (let i = 0; i < 4; i++) { const u = (now * 1.7 + e.x + i / 4) % 1; light(i & 1 ? '#ffc04a' : '#ff6a1a', x + sin(now * 5 + i) * 4 * s, y - (72 + u * 50) * s, 26 - u * 16, 30 - u * 13, 1 - u); } }
        else if (!e.d) { if (e.k === 'chest') light('#ffc84a', x, y - 180 * s, 40, 240, .5); draw(PIC[e.k === 'gem' ? `gem${e.v > 12 ? 2 : e.v > 3 ? 1 : 0}` : e.k], x, y - (e.k === 'chest' ? 0 : e.z + 12 + sin(now * 3 + e.x) * 3) * s, s * (e.k === 'gem' ? .8 : 1)); }
        else { const pic = PIC[e.k][floor(e.an * 4) % 4], up = y - e.d.z * s; if (e.elite) light('#ffc84a', x, y - 70 * s, 95, 105, .75); draw(pic, x, up, s * e.sc, e.f); if (e.hit > .3) { c.globalCompositeOperation = 'lighter'; c.globalAlpha = e.hit * .8; draw(pic, x, up, s * e.sc, e.f); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; } }
      }
      effects(1); c.textAlign = 'center'; c.strokeStyle = '#0a0610';
      for (const n of G.num) { const u = n.t / .7, m = n.m * s * min(1.15, .7 + u * 3); c.globalAlpha = min(1, (1 - u) / .4); c.font = `900 ${m}px "Cinzel KB", Georgia, serif`; c.lineWidth = m * .22; c.fillStyle = n.col; const at = [n.d, X(n.x), Y(n.y, n.z + 46 * u)]; c.strokeText(...at); c.fillText(...at); } c.globalAlpha = 1;
    }
    const hud = () => { const put = (q, v) => { $(q).textContent = v; }, set = (q, v) => $(q).style.setProperty('--f', v); set('.kb-xp', P.xp / P.need); set('.kb-hp', max(0, P.hp / P.full)); set('.kb-dash', P.dashN || P.dashC); set('.kb-trait', P.fury / 20); set('.kb-callbar', P.call); put('.kb-clock', clock(G.t)); put('.kb-lv', `Seviye ${P.lv}`); put('.kb-kills', `${G.kills} leş`); put('.kb-gold', `${G.gold} obol`); put('.kb-hp b', `${max(0, P.hp)} / ${P.full}`); put('.kb-trait span', P.fury ? `+%${round(P.fury * 1.5)}` : ''); box.classList.toggle('is-full', P.call >= 1); dashB.classList.toggle('is-on', P.dashN > 0); };
    const age = (l, dt, T) => l.filter((f) => (f.t += dt) < (f.T || T));

    loop(box, (dt, now) => {
      if (dt > .03 && cap > .8 && ++slow > 40) { cap *= .8; slow = 0; } // yavaş cihazda çözünürlük düşer
      if (state === 'demo' && still()) return;
      if (state === 'play' || state === 'demo') { step(dt); G.fx = age(G.fx, dt); G.num = age(G.num, dt, .7); hud(); }
      if (state !== 'off') paint(now);
    }, (now) => {
      seen = now; if (!seen) return pause();
      ready().then(() => { if (state !== 'off' || still()) return; fit(canvas, cap); start(true); state = 'demo'; for (let i = 0; i < 1500; i++) step(1 / 30); G.fx = []; G.num = []; box.classList.add('is-live'); }).catch(() => {});
    });

    /* girdi */
    const MAP = { KeyW: 'u', ArrowUp: 'u', KeyS: 'd', ArrowDown: 'd', KeyA: 'l', ArrowLeft: 'l', KeyD: 'r', ArrowRight: 'r' };
    box.addEventListener('keydown', (e) => {
      if (MAP[e.code]) e.preventDefault(); if (state === 'level') return all('button', cards)['123'.indexOf(e.key)]?.click();
      if (e.code === 'Escape') state === 'pause' ? go.click() : pause(); if (state !== 'play' || e.target !== canvas) return;
      if (MAP[e.code]) keys[MAP[e.code]] = 1; else if (e.code === 'KeyQ') call(); else if (e.code === 'Space') { e.preventDefault(); if (!e.repeat) dash(); }
    });
    addEventListener('keyup', (e) => { keys[MAP[e.code]] = 0; }); canvas.addEventListener('blur', () => { for (const k in keys) keys[k] = 0; });
    const stickOff = () => { stick = null; jx = jy = 0; joy.classList.remove('is-on'); };
    canvas.addEventListener('pointerdown', (e) => { if (state !== 'play' || stick) return; canvas.setPointerCapture(e.pointerId); const r = box.getBoundingClientRect(); stick = { id: e.pointerId, x: e.clientX, y: e.clientY }; joy.style.transform = `translate(${stick.x - r.left}px, ${stick.y - r.top}px)`; joy.firstChild.style.transform = ''; joy.classList.add('is-on'); });
    canvas.addEventListener('pointermove', (e) => { if (e.pointerId !== stick?.id) return; const x = (e.clientX - stick.x) / 46, y = (e.clientY - stick.y) / 46, m = max(1, hypot(x, y)); jx = x / m; jy = y / m; if (hypot(jx, jy) < .16) jx = jy = 0; joy.firstChild.style.transform = `translate(${x / m * 46}px, ${y / m * 46}px)`; });
    for (const n of ['pointerup', 'pointercancel']) canvas.addEventListener(n, (e) => { if (e.pointerId === stick?.id) stickOff(); });
    pauseB.addEventListener('click', pause); for (const b of [callB, callR]) b.addEventListener('click', () => { call(); canvas.focus({ preventScroll: true }); }); dashB.addEventListener('pointerdown', (e) => { e.preventDefault(); dash(); });
  };

  /* ---------- Tanrı inişi ---------- */
  function cutIn(host, d, sec, done = () => {}) {
    let cut = host.querySelector('.kb-cut'); if (!cut) { cut = document.createElement('div'); cut.className = 'kb-cut'; cut.setAttribute('aria-hidden', 'true'); host.append(cut); }
    const god = new Image(); god.alt = ''; god.src = d.src; cut.innerHTML = `<s></s><u></u><u></u><div><b>${d.god}</b><p>${d.call}</p><em>${d.say}</em></div>`; cut.style.setProperty('--c', d.col); cut.style.setProperty('--t', `${sec}s`);
    clearTimeout(cut.timer); cut.classList.remove('is-on');
    cut.god = god; god.decode().catch(() => {}).then(() => { if (cut.god !== god) return; cut.firstChild.after(god); void cut.offsetWidth; cut.classList.toggle('is-still', still()); cut.classList.add('is-on'); cut.timer = setTimeout(() => { cut.classList.remove('is-on'); done(); }, sec * 1000); });
  }
  mounts.secim = (root) => {
    const buttons = all('.kb-hr', root), screen = root.firstElementChild;
    buttons.forEach((button) => button.addEventListener('click', () => { press(buttons, button); all('[data-for]', root).forEach((item) => { item.hidden = item.dataset.for !== button.dataset.v; }); }));
    all('.kb-callbar', root).forEach((button) => button.addEventListener('click', () => cutIn(screen, JSON.parse(button.dataset.god), 3.2)));
    const levels = all('.kb-diffs button', root); levels.forEach((button) => button.addEventListener('click', () => { press(levels, button); root.querySelector('.kb-dn').textContent = `${button.firstChild.textContent}.`; root.querySelector('.kb-dd').textContent = button.dataset.d; }));
  };

  /* ---------- Evrim: seviye 8'e çıkar, eşi gelir, sandık açılır ---------- */
  mounts.evrim = (root) => {
    const data = JSON.parse(root.dataset.r), $ = (s) => root.querySelector(s), altar = $('.kb-altar'), open = altar.querySelector('.kb-btn'), [tabs, sides, picks] = ['.kb-tabs button', '.kb-side', '.kb-picks'].map((s) => all(s, root)), found = new Set([5]), names = all('.kb-ttl > *', root), gloss = $('.kb-gloss');
    let now = data[5], timer = 0;
    const set = (el, n) => { el.style.setProperty('--x', n % 8); el.style.setProperty('--y', n >> 3); };
    const fill = (done) => { const n = now, w = [n.was, n.evo, n.text]; names.forEach((el, i) => { if (i < 3) el.textContent = done ? w[i] : ['', '?', ''][i]; }); names[3].innerHTML = n.who; if (gloss) gloss.textContent = done ? n.gloss : root.dataset.w; altar.classList.toggle('is-open', done); altar.classList.toggle('is-rdy', !done); open.hidden = done; };
    const choose = (n) => {
      now = data[n]; clearInterval(timer); altar.classList.remove('is-burst'); altar.style.setProperty('--c', now.col); press(all('.kb-picks button', root), $(`[data-n="${n}"]`));
      const [a, b] = sides.map((s) => s.querySelector('.kb-slot')); set(a.firstChild, now.ia); set(b.firstChild, now.ib); [now.na, now.nb].forEach((t, i) => { sides[i].lastChild.textContent = t; }); set($('.kb-foc .kb-i'), now.i);
      const lv = a.querySelector('b'), full = now.duo ? '' : 8; b.classList.toggle('is-max', !!now.duo); const end = () => { names[0].parentElement.ariaBusy = 'false'; lv.textContent = full; a.classList.add('is-max'); fill(found.has(n)); if (!found.has(n)) names[0].textContent = 'Evrim hazır: sandık aç'; };
      if (found.has(n) || now.duo || still()) return end(); let l = 1; lv.textContent = 1; a.classList.remove('is-max'); fill(false); open.hidden = true; names[0].textContent = 'Sv 1/8'; names[0].parentElement.ariaBusy = 'true'; timer = setInterval(() => { lv.textContent = ++l; names[0].textContent = `Sv ${l}/8`; if (l > 7) { clearInterval(timer); end(); } }, 90);
    };
    root.addEventListener('click', (e) => { const b = e.target.closest('[data-n]'); if (b) choose(+b.dataset.n); });
    tabs.forEach((tab, i) => tab.addEventListener('click', () => { press(tabs, tab); picks.forEach((p, j) => { p.hidden = i !== j; }); choose(i ? 16 : 5); }));
    open.addEventListener('click', () => { const n = data.indexOf(now), b = $(`[data-n="${n}"]`); found.add(n); b.classList.add('is-found'); $('.kb-count b').textContent = found.size; void altar.offsetWidth; fill(true); altar.classList.add('is-burst'); b.focus({ preventScroll: true }); });
  };

  /* ---------- İniş: saat kaydırıcısı ---------- */
  mounts.inis = (root) => {
    const range = root.querySelector('input'), regions = JSON.parse(root.dataset.r), $ = (s) => root.querySelector(s), foes = all('.kb-foes li', root), pairs = all('.kb-bosses > div', root), marks = all('.kb-track button', root), bars = all('.kb-bosses u i', root);
    const show = () => {
      const t = +range.value, m = t / 60, stop = floor(t / 180) - 1, fight = stop >= 0 && t - (stop + 1) * 180 < 30, region = min(3, max(0, stop + (fight ? 0 : 1))), next = fight ? stop : min(3, stop + 1), left = (next + 1) * 180 - t;
      root.dataset.region = region; $('.kb-clock').textContent = clock(t); $('.kb-where .kb-h').textContent = regions[region][0]; $('.kb-where small').textContent = regions[region][1]; $('.kb-nb').textContent = !fight && left <= 40 ? `${next === 3 ? 'Ölüm geliyor' : 'Boss'}: ${left}` : '';
      foes.forEach((li) => li.classList.toggle('is-off', m < +li.dataset.a || (li.dataset.z ?? region) != region));
      pairs.forEach((div, i) => { div.hidden = i !== next; div.classList.toggle('is-lit', fight && i === next); }); bars.forEach((bar) => { bar.style.width = `${100 - (fight ? (t % 180) / 30 * 90 : 0)}%`; });
      marks.forEach((b, i) => { if (fight && i === stop) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); }); range.setAttribute('aria-valuetext', `${clock(t)}, ${regions[region][0]}`);
    };
    range.value = 360; range.addEventListener('input', show); marks.forEach((b) => b.addEventListener('click', () => { range.value = b.dataset.t; show(); })); show();
  };

  /* ---------- Hikâye ve Gece Aynası ---------- */
  mounts.hikaye = (root) => {
    const lines = JSON.parse(root.dataset.l), box = root.querySelector('.kb-box'), [name, text] = box.children, faces = all('.kb-face img', root), sub = root.querySelector('.kb-sub'), [next, skip] = all('button', root); let at = 0, timer = 0;
    const stop = () => { clearInterval(timer); timer = 0; text.textContent = lines[at][2]; text.ariaBusy = 'false'; };
    const say = (i) => { at = i; const [who, title, line, gloss] = lines[i], me = who === 'aster'; clearInterval(timer); name.textContent = title; box.classList.toggle('is-me', me); faces.forEach((f, j) => f.classList.toggle('is-on', me === !j)); if (sub) sub.textContent = gloss; let k = 0; if (still()) { text.textContent = line; return; } text.textContent = ''; text.ariaBusy = 'true'; timer = setInterval(() => { text.textContent = line.slice(0, k += 2); if (k >= line.length) stop(); }, 28); };
    next.addEventListener('click', () => { if (timer) stop(); else say((at + 1) % lines.length); }); skip.addEventListener('click', () => { say(lines.length - 1); stop(); });
  };
  mounts.ayna = (root) => all('button', root).forEach((b) => b.addEventListener('click', () => { const l = +b.dataset.l + 1, m = +b.dataset.m; if (l > m) return; b.dataset.l = l; all('em i', b).forEach((i, n) => i.classList.toggle('is-on', n < l)); b.querySelector('.sr-only').textContent = `${l} / ${m}`; b.querySelector('em > span:last-child').textContent = l < m ? `${b.dataset.c * (l + 1)} obol` : 'Tamam'; if (l === m) b.setAttribute('aria-disabled', 'true'); }));

  for (const root of all('[data-kb]', document)) mounts[root.dataset.kb]?.(root);
})();
