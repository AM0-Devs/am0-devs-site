// Bug Survivor: tek sahne motoru (açılış, liste, tur çizgisi, yama kartları), oyunun kendi sayılarıyla (game/*.gd).
// Yalnız görünürken döner; hareket kapalıysa durur.
(() => {
const root = document.documentElement;
const folder = document.currentScript.src.replace(/\.js.*$/, '/');
const quiet = () => matchMedia('(prefers-reduced-motion: reduce)').matches || root.classList.contains('a11y-motion');
const all = (selector, from = document) => [...from.querySelectorAll(selector)];
const press = (buttons, on) => buttons.forEach((button) => button.setAttribute('aria-pressed', button === on));
const items = (list, texts) => list.replaceChildren(...texts.map((text) => Object.assign(document.createElement('li'), { textContent: text })));
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const { PI, hypot, min, max, floor, random, sin, cos, atan2 } = Math;
const TAU = PI * 2;
const clamp = (v, a, b) => max(a, min(b, v));
const clock = (t) => `${floor(t / 60)}:${String(floor(t % 60)).padStart(2, '0')}`;
const FONT = 'px "Bug Mono", monospace';
const RED = '#e8486b', TEAL = '#3ee0c0', YELLOW = '#ffd23f', INK = '#0b0d1c', EDGE = '#30363d';

// Sprite sayfasının ilk yedi satırı: can, hız, yarıçap, xp, hasar, çıktığı saniye, çizim yarısı, kare süresi, renk.
const KIND = [
  [10, 90, 14, 1, 5, 0, 37, .4, '#f2265f'], [14, 80, 14, 2, 7, 120, 38, .5, '#ff9f1a'], [30, 65, 22, 2, 7, 240, 41, 2.4, '#b044ff'],
  [24, 45, 18, 3, 6, 150, 41, 1.6, '#3dff84'], [12, 100, 13, 2, 5, 200, 44, 1, '#3d8bff'], [16, 85, 14, 3, 6, 300, 40, .8, '#dd2ac6'],
  [18, 80, 15, 2, 6, 360, 38, .8, '#94a3b8'],
];
// Araçların 1-5. seviye değerleri.
const TOOLS = {
  bullet: { damage: [12, 14, 16, 18, 22], count: [1, 1, 2, 2, 3], cooldown: [.6, .55, .5, .45, .4], pierce: [0, 0, 1, 1, 2] },
  aura: { damage: [2, 3, 3, 4, 5], radius: [80, 90, 110, 120, 150], cooldown: [.5, .5, .5, .5, .5] },
  orbit: { count: [2, 2, 3, 3, 4], damage: [6, 7, 8, 9, 11] },
  regex: { damage: [8, 10, 12, 14, 18], cooldown: [3, 2.8, 2.6, 2.3, 2], count: [8, 10, 14, 18, 25] },
  linter: { damage: [3, 4, 5, 6, 8], cooldown: [1.6, 1.5, 1.4, 1.3, 1.1], count: [3, 4, 5, 6, 8], mult: [1.3, 1.4, 1.5, 1.6, 1.8] },
};
const APPS = { taskmgr: ['X', '#ff5470'], cleanup: ['C:', '#4da3ff'], firewall: ['FW', '#ff9f43'] };
const rate = (t) => 1 + 9 * clamp(t / 600, 0, 1) ** 1.3;
const FINAL = .35; // final boss’u varken böcekler seyrelir
const need = (level) => 5 + level * 5 + max(0, level - 5) ** 2 * 2;
const pickKind = (t) => {
  const from = (list) => list.filter((k) => t >= KIND[k][5]);
  const special = from([3, 4, 5, 6]);
  const pool = special.length && random() < .2 ? special : from([0, 1, 2]);
  return pool[floor(random() * pool.length)];
};

// Çizim parçaları
const [sheet, floorTile, body] = ['bugs.webp', 'floor.webp', 'bot.svg'].map((name) => Object.assign(new Image(), { src: folder + name }));
const glows = {};
const glow = (color) => glows[color] ??= (() => {
  const c = Object.assign(document.createElement('canvas'), { width: 64, height: 64 }), g = c.getContext('2d');
  const fade = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  for (const [at, a] of [[0, 'ff'], [.35, '73'], [1, '00']]) fade.addColorStop(at, color + a);
  g.fillStyle = fade;
  g.fillRect(0, 0, 64, 64);
  return c;
})();
const rect = (g, x, y, w, h, fill) => { g.fillStyle = fill; g.fillRect(x, y, w, h); };
const disc = (g, x, y, r, fill) => { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = fill; g.fill(); };
const ring = (g, x, y, r, color, w, a = 0, b = TAU) => { g.beginPath(); g.arc(x, y, r, a, b); g.strokeStyle = color; g.lineWidth = w; g.stroke(); };
const path = (g, points, color, w, fill) => {
  g.beginPath();
  points.forEach((p) => g.lineTo(...p));
  if (fill) { g.closePath(); g.fillStyle = fill; g.fill(); }
  if (w) { g.strokeStyle = color; g.lineWidth = w; g.stroke(); }
};
const say = (g, text, x, y, size, color) => {
  g.font = `700 ${size}${FONT}`;
  g.textAlign = 'center';
  g.lineJoin = 'round';
  g.strokeStyle = INK;
  g.lineWidth = 5;
  g.strokeText(text, x, y);
  g.fillStyle = color;
  g.fillText(text, x, y);
};
// Sahne
const createScene = (host, mode) => {
  const canvas = host.querySelector('canvas');
  const g = canvas.getContext('2d');
  const text = JSON.parse(host.dataset.text);
  const start = JSON.parse(host.dataset.start);
  const pause = host.querySelector('.bs-pause');
  const out = Object.fromEntries(all('[data-o]', host).map((el) => [el.dataset.o, el]));
  const world = ([x, y]) => [s.x + (x - ax * W) / z, s.y + (y - ay * H) / z];
  const api = { step, paint, sync, open, setTime, world, keys: new Set(), aim: null, go: null, paused: quiet(), held: false };
  let s, W = 0, H = 0, z = 1, ax = .5, ay = .5, dpr = 1, seen = false, ready = false, asked = false, frame = 0, bannerEnd = 0;

  const reset = () => {
    api.s = s = {
      ...start, build: { ...start.build }, evo: {}, xp: floor(need(start.level) * .45), x: 0, y: 0, look: [0, 0], dir: [1, 0], time: 4, turn: random() * TAU,
      hp: 100, safe: 1, guard: 0, shield: 0, dead: 0, carry: 0, spin: 0, id: 0, cool: {}, bugs: [], gems: [], shots: [], orbs: [], blasts: [], splats: [],
      holes: [], apps: [], appIn: 0, match: null, final: false, pull: false,
    };
  };

  // araçlar
  const power = (id) => s.build[id] ?? (s.build.debugger && /bullet|linter/.test(id) ? 5 : 0);
  const stat = (id, key) => {
    const value = TOOLS[id][key][power(id) - 1];
    const evo = s.evo[id];
    if (evo === 'power' && key === 'damage') return value * 1.7;
    if (evo === 'speed' && key === 'cooldown') return value * .65;
    if (evo !== 'scale') return value;
    if (key === 'radius') return value * 1.4;
    return key === 'count' ? value + (id === 'regex' ? 3 : 2) : key === 'pierce' ? value + 1 : value;
  };
  const damage = (id) => stat(id, 'damage') * (1 + .15 * (s.build.might ?? 0));
  const due = (id, dt) => {
    if (!power(id)) return false;
    s.cool[id] = (s.cool[id] ?? .4) - dt;
    if (s.cool[id] > 0) return false;
    s.cool[id] += stat(id, 'cooldown') * (1 - .08 * (s.build.haste ?? 0));
    return true;
  };
  const near = (reach, n, test = () => true) => s.bugs.filter((b) => b.d < reach && test(b)).sort((a, b) => a.d - b.d).slice(0, n);
  const shown = (b) => Math.abs(b.x - s.x + (ax - .5) * W / z) < W / z / 2 && Math.abs(b.y - s.y + (ay - .5) * H / z) < H / z / 2;
  const lint = (b) => { b.mark = 4; b.mult = stat('linter', 'mult'); };

  const add = (kind, x, y, extra) => {
    const [hp, speed, r] = KIND[kind];
    const b = { id: s.id++, kind, x, y, hp: hp * (1 + s.t / 240), speed: speed * (1 + s.t / 1200), r, flash: 0, mark: 0, still: 0, orb: 0, state: 0, wait: 0, d: 999, ...extra };
    b.top = b.hp0 = b.hp;
    s.bugs.push(b);
    return b;
  };
  // Görünen alanın hemen dışında bir nokta.
  const edge = () => {
    const w = W / z + 100, h = H / z + 100, at = random() * (w + h), far = random() < .5;
    return [s.x - ax * W / z - 50 + (at < w ? at : far * w), s.y - ay * H / z - 50 + (at < w ? far * h : at - w)];
  };
  const spawn = (at) => {
    const kind = pickKind(s.t);
    const b = add(kind, ...at);
    if (kind === 4) b.twin = add(4, at[0] + 46, at[1] + 20, { twin: b, second: 1 });
  };
  const hit = (b, dmg) => {
    if (b.hp <= 0) return;
    b.hp -= dmg * (b.mark > 0 ? b.mult : 1);
    b.flash = .1;
    if (b.hp > 0) return;
    const { x, y, kind } = b;
    s.kills++;
    s.splats.push({ x, y, r: b.r * 1.7, c: KIND[kind][8], left: 2.5 });
    s.gems.push({ x, y, v: KIND[kind][3] * (1 + floor(s.t / 150)) });
    if (kind === 2) for (const side of [-14, 14]) add(0, x + side, y, { hp: b.hp0 / 2 });
    if (kind === 6) s.holes.push({ x, y, left: 3 });
  };

  const fire = (dt) => {
    const { x, y } = s;
    const [target] = near(600, 1);
    const way = target ? atan2(target.y - y, target.x - x) : atan2(s.dir[1], s.dir[0]);
    if (target && due('bullet', dt)) for (let n = stat('bullet', 'count'), k = 0; k < n; k++) s.shots.push({ x, y, a: way + (k - (n - 1) / 2) * PI / 18, left: .9, pierce: stat('bullet', 'pierce'), hit: new Set() });
    if (due('aura', dt)) for (const b of near(stat('aura', 'radius') + 10, 99)) hit(b, damage('aura'));
    if (due('linter', dt)) for (const b of near(600, stat('linter', 'count'), (o) => o.mark <= 0)) { lint(b); hit(b, damage('linter')); }
    if (due('regex', dt)) { // ekranda en çok hangi tür varsa ona
      const list = near(1000, 99, shown);
      const count = (kind) => list.filter((b) => b.kind === kind).length;
      const kind = [0, 1, 2, 3, 4, 5, 6].sort((a, b) => count(b) - count(a))[0];
      const hits = list.filter((b) => b.kind === kind).slice(0, stat('regex', 'count'));
      if (hits.length) s.match = { at: hits.map((b) => [b.x, b.y]), left: .45 };
      for (const b of hits) hit(b, damage('regex'));
    }
    const tests = power('orbit') && stat('orbit', 'count');
    s.spin += 3.5 * (s.evo.orbit === 'speed' ? 1.6 : 1) * dt;
    s.orbs = Array.from({ length: tests }, (_, k) => [x + cos(s.spin + TAU * k / tests) * 110, y + sin(s.spin + TAU * k / tests) * 110]);
    for (const [ox, oy] of s.orbs) for (const b of s.bugs) if (b.orb < s.time && dist(b, { x: ox, y: oy }) < b.r + 12) { b.orb = s.time + .4; hit(b, damage('orbit')); }
    for (const o of s.shots) {
      o.x += cos(o.a) * 700 * dt;
      o.y += sin(o.a) * 700 * dt;
      o.left -= dt;
      const b = s.bugs.find((e) => e.hp > 0 && !o.hit.has(e) && dist(e, o) < e.r + 7);
      if (!b) continue;
      o.hit.add(b);
      if (s.build.debugger) { b.still = .8; lint(b); }
      hit(b, damage('bullet'));
      if (--o.pierce < 0) o.left = 0;
    }
    s.shots = s.shots.filter((o) => o.left > 0);
  };

  // hareket: klavye, dokunulan yer, fare ya da kendi kendine
  const steer = (dt) => {
    const { keys, aim, go } = api;
    if (keys.size) return [keys.has('d') - keys.has('a'), keys.has('s') - keys.has('w')];
    if (go && hypot(go[0] - s.x, go[1] - s.y) > 14) return [go[0] - s.x, go[1] - s.y];
    api.go = null;
    if (aim && s.time - aim[2] < 5) {
      const to = [aim[0] - ax * W, aim[1] - ay * H];
      return hypot(...to) < 26 ? [0, 0] : to.map((v) => v / max(110, hypot(...to)));
    }
    s.turn += (random() - .5) * dt * 3;
    const way = [cos(s.turn) * .5, sin(s.turn) * .5];
    const pull = (o, k) => { way[0] += (o.x - s.x) * k; way[1] += (o.y - s.y) * k; };
    for (const b of s.bugs) if (b.d < 190) pull(b, (b.d - 190) / 70 / max(b.d, 20));
    const gem = s.gems.filter((o) => dist(o, s) > 90).sort((a, b) => dist(a, s) - dist(b, s))[0];
    if (gem) pull(gem, .9 / dist(gem, s));
    return way.map((v) => v / max(.8, hypot(...way)) * .85);
  };

  const crawl = (b, dt, way) => {
    const dx = s.x - b.x, dy = s.y - b.y, d = b.d = hypot(dx, dy) || 1;
    for (const name of ['flash', 'mark', 'still', 'wait']) b[name] -= dt;
    if (d > 1500) [b.x, b.y] = edge();
    if (b.still > 0) return;
    let v = b.speed * dt;
    if (b.kind === 1) { // Glitch: dur, titre, atıl
      if (b.wait <= 0 && (b.state || d < 260)) {
        if (!b.state) b.a = atan2(dy, dx);
        b.state = (b.state + 1) % 3;
        b.wait = [1.5, .5, .45][b.state];
      }
      if (b.state === 2) { b.x += cos(b.a) * v * 3; b.y += sin(b.a) * v * 3; }
      if (b.state) v = 0;
    }
    if (b.kind === 3 && b.top < b.hp0 * 2.5) { // Memory Leak: yaşadıkça şiş
      b.hp *= 1 + .05 * dt;
      b.top *= 1 + .05 * dt;
      b.r = 18 * (1 + (b.top / b.hp0 - 1) / 1.5);
    }
    if (b.kind === 5 && b.wait <= 0 && d < 260 && (way[0] * -dx + way[1] * -dy) / d > .4) { // Heisenbug: üstüne gidince ışınlan
      const a = atan2(-dy, -dx) + (random() < .5 ? 1.6 : -1.6);
      b.x = s.x + cos(a) * 240;
      b.y = s.y + sin(a) * 240;
      b.wait = 1.5;
      return;
    }
    b.x += dx / d * v;
    b.y += dy / d * v;
    if (d < b.r + 18) hurt(KIND[b.kind][4]);
  };

  const hurt = (dmg) => {
    if (s.safe > 0 || s.shield > 0) return;
    s.safe = .5;
    if (s.guard <= 0) { s.guard = 25; s.blasts.push({ x: s.x, y: s.y, r: 70, c: YELLOW, left: .25 }); return; } // Checkpoint
    if (mode === 'time' || (s.hp -= dmg) > 0) return;
    s.dead = 3;
    banner(text.crashed, 3);
  };

  const settle = (dt) => {
    const live = s.bugs = s.bugs.filter((b) => b.hp > 0);
    live.forEach((a, i) => {
      for (let j = i + 1; j < live.length; j++) {
        const b = live[j], dx = b.x - a.x, dy = b.y - a.y, room = a.r + b.r, d = hypot(dx, dy) || 1;
        if (d >= room) continue;
        const push = (room - d) / d / 4;
        a.x -= dx * push; a.y -= dy * push; b.x += dx * push; b.y += dy * push;
      }
    });
    for (const o of s.holes) if (o.left < 2.2 && dist(o, s) < 48) hurt(5);
    for (const name of ['splats', 'holes', 'blasts']) s[name] = s[name].filter((o) => (o.left -= dt) > 0);
    if (s.match && (s.match.left -= dt) <= 0) s.match = null;
    const reach = 100 + 40 * (s.build.magnet ?? 0);
    s.gems = s.gems.filter((o) => {
      const d = dist(s, o);
      if (d < 24) { s.xp += o.v; return false; }
      if (d < reach || s.pull) { const k = min(1, 600 * dt / d); o.x += (s.x - o.x) * k; o.y += (s.y - o.y) * k; }
      return d < 1600;
    });
    s.pull &&= s.gems.length > 0;
    for (; s.xp >= need(s.level); s.level++) {
      s.xp -= need(s.level);
      s.blasts.push({ x: s.x, y: s.y, r: 130, c: TEAL, left: .3 });
      if (host.classList.contains('is-live')) api.onLevel?.();
    }
  };

  function step(dt) {
    s.time += dt;
    if (bannerEnd && s.time > bannerEnd) banner('');
    if (s.dead) { if ((s.dead -= dt) <= 0) reset(); return; }
    s.t += dt;
    if (mode !== 'time' && s.t > 355) s.t = start.t; // 6:00'daki boss'tan önce başa sar
    let way = steer(dt);
    const size = hypot(...way);
    if (size > 1) way = way.map((v) => v / size);
    const speed = 220 * (1 + .1 * (s.build.speed ?? 0)) * dt;
    s.x += way[0] * speed;
    s.y += way[1] * speed;
    if (size > .1) s.dir = way;
    s.look = s.look.map((v, i) => v + (way[i] - v) * min(1, 10 * dt));
    for (const name of ['safe', 'shield', 'guard']) s[name] -= dt;
    if (mode === 'time') { if (s.t >= 600 && !s.final) setTime(600); api.onTime?.(); }
    for (s.carry += rate(s.t) * (s.final ? FINAL : start.rush ?? 1) * dt; s.carry >= 1; s.carry--) if (s.bugs.length < 130) spawn(edge());
    for (const b of s.bugs) crawl(b, dt, way);
    fire(dt);
    settle(dt);
    if (host.dataset.bs === 'hero' && s.apps.length < 2 && (s.appIn -= dt) <= 0) { // masaüstü simgeleri
      const [old] = s.apps, id = Object.keys(APPS).filter((name) => name !== old?.id)[floor(random() * 2)];
      const wide = ax > .6, room = (1 - ax) * W / z - 70, turn = (key) => old ? old[key] > s[key] ? -1 : 1 : random() < .5 ? -1 : 1; // metnin altına ve üst üste düşmesin
      const [dx, dy] = wide ? [room - random() * (room + 130), turn('y') * (165 + random() * 50)] : [turn('x') * min(230, room), random() * 140 - 95];
      s.apps.push({ id, x: s.x + dx, y: s.y + dy });
      s.appIn = 5;
    }
    s.apps = s.apps.filter((a) => dist(a, s) < 450 && (ax < .6 || (a.x - s.x) * z > (.7 - ax) * W)); // uzaklaşan ya da başlığın altına giren kapanır
    hud();
  }

  function open(x, y, reach = 70) {
    const app = s.apps.find((a) => hypot(a.x - x, a.y - y) < reach);
    if (!app) return false;
    s.apps = s.apps.filter((a) => a !== app);
    if (app.id === 'taskmgr') { s.blasts.push({ x: s.x, y: s.y, r: 480, c: RED, left: .35 }); for (const b of near(480, 999)) hit(b, 1e4); }
    if (app.id === 'cleanup') s.pull = true;
    if (app.id === 'firewall') s.shield = 8;
    banner(text.apps[app.id]);
    return true;
  }

  // göstergeler
  function banner(line, time = 2) {
    const [title, small] = line.split('|');
    out.banner.classList.toggle('is-on', Boolean(line));
    out.banner.classList.toggle('is-red', s.dead > 0);
    if (line) { out.banner.firstChild.textContent = title; out.banner.lastChild.textContent = small ?? ''; }
    bannerEnd = line && s.time + time;
  }
  function hud() {
    const share = s.xp / need(s.level);
    const values = { clock: s.final ? `+${clock(s.t - 600)}` : clock(s.t), kills: `${text.bugs} ${s.kills}`, lv: `${text.lv} ${s.level}` };
    for (const name in values) if (out[name].textContent !== values[name]) out[name].textContent = values[name];
    out.bar.style.setProperty('--v', share);
  }

  // çizim
  const light = (spots, alpha) => {
    g.globalCompositeOperation = 'lighter';
    g.globalAlpha = alpha;
    for (const [x, y, r, color] of spots) g.drawImage(glow(color), x - r, y - r, r * 2, r * 2);
    g.globalAlpha = 1;
    g.globalCompositeOperation = 'source-over';
  };
  const dash = (draw, size, offset = 0) => { g.setLineDash([size]); g.lineDashOffset = offset; draw(); g.setLineDash([]); };
  const drawBug = (b) => {
    const { kind, r, id } = b, { time } = s;
    const loop = KIND[kind][7], cell = r * 1.2 / KIND[kind][6] * 128;
    let { x, y } = b, col = floor((time / loop + id * .37) % 1 * 8), angle = 0, sx = 1, sy = 1;
    disc(g, x, y + r * .75, r * 1.05, '#0b0d1c40');
    if (kind === 0) angle = .09 * sin(time * 16 + id);
    if (kind === 1) {
      angle = b.state ? b.a : atan2(s.y - y, s.x - x);
      if (b.state === 1) x += sin(time * 70) * 1.5;
      if (b.state === 2) { sx = 1.25; sy = .85; }
    }
    if (kind === 2) col = clamp(floor((1 - b.hp / b.top) * 8), 0, 7);
    if (kind === 3) { sx = 1 + .05 * sin(time * 4 + id); sy = 2 - sx; }
    if (kind > 3) y -= .08 * r * sin(time * 5 + id);
    if (kind === 4) {
      col = b.second ?? 0;
      if (!b.second && b.twin.hp > 0) dash(() => path(g, [[x, y], [b.twin.x, b.twin.y]], '#3d8bffcc', 2.5), 7);
    }
    g.save();
    g.translate(x, y);
    g.rotate(angle);
    g.scale(sx, sy);
    g.globalAlpha = b.flash > 0 ? .55 : kind === 5 ? .7 + .3 * sin(time * 5 + id) : 1;
    g.drawImage(sheet, col * 128, kind * 128, 128, 128, -cell / 2, -cell / 2, cell, cell);
    g.restore();
    if (kind === 4) say(g, b.second ? 'T2' : 'T1', x, y - r * 1.2 - 6, 13, b.second ? '#1af0ff' : '#6fb0ff');
    if (kind === 3) say(g, `${floor(64 * b.top / b.hp0)}MB`, x, y - r * 1.1 - 10, 14, '#3dff84');
    if (b.mark > 0) { // Linter'ın kırmızı alt çizgisi
      const steps = 2 * floor(r / 3);
      const zig = Array.from({ length: steps + 1 }, (_, k) => [x - r + 2 * r * k / steps, y + r + 6 + (k % 2 ? -3 : 3)]);
      path(g, zig, INK, 5);
      path(g, zig, RED, 2.5);
    }
  };

  function paint() {
    if (!W || !ready) return;
    const { x: px, y: py, time } = s;
    const ox = ax * W / z - px, oy = ay * H / z - py, r = W / z - ox, d = H / z - oy;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.scale(z, z);
    g.translate(ox, oy);
    for (let y = floor(-oy / 1152) * 1152; y < d; y += 1152) for (let x = floor(-ox / 1728) * 1728; x < r; x += 1728) g.drawImage(floorTile, x, y);
    if (power('aura')) {
      const reach = stat('aura', 'radius');
      disc(g, px, py, reach, `${TEAL}14`);
      dash(() => ring(g, px, py, reach, `${TEAL}99`, 3), reach * TAU / 24, -time * 40);
    }
    for (const o of s.splats) {
      g.globalAlpha = min(.5, o.left * .3);
      dash(() => ring(g, o.x, o.y, o.r * .4, o.c, o.r * .3), o.r * .25);
    }
    g.globalAlpha = 1;
    for (const { x, y, left } of s.holes) {
      if (left < 2.2) { disc(g, x, y, 40, '#2c0a14d9'); say(g, 'NULL', x, y + 7, 18, '#94a3b8'); }
      dash(() => ring(g, x, y, 40 + max(0, left - 2.2) * 30, '#f2265f', 3), 9);
    }
    light(s.gems.map((o) => [o.x, o.y, 30, YELLOW]), .45);
    for (const { x, y, v } of s.gems) { const k = v >= 8 ? 14 : 8; path(g, [[x, y - k], [x + k, y], [x, y + k], [x - k, y], [x, y - k]], INK, 2, YELLOW); }
    for (const { id, x, y } of s.apps) {
      const [glyph, color] = APPS[id];
      if (hypot(x - px, y - py) < 80) rect(g, x - 52, y - 48, 104, 124, '#4da3ff4d');
      rect(g, x - 32, y - 32, 76, 76, '#00000080');
      rect(g, x - 38, y - 38, 76, 76, color);
      rect(g, x - 34, y - 34, 68, 68, '#161b22');
      say(g, glyph, x, y + 11, 32, color);
      say(g, text.apps[id].split('|')[2], x, y + 64, 18, '#e6edf3');
    }
    s.bugs.forEach(drawBug);
    if (!s.dead) { // Base botu: gövde bot.svg, gözler gittiği yöne bakar ve kırpar
      const up = 1.45 * cos(TAU * time / 3) - 1.45, open = time % 4 < .12 ? 2 : 12;
      disc(g, px, py + 9.5, 31, '#00000059');
      g.drawImage(body, px - 40.6, py - 40.6 + up, 81.2, 81.2);
      for (const eye of [-8, 8]) rect(g, px + eye - 3 + s.look[0] * 4, py - .8 - open / 2 + up + s.look[1] * 4, 6, open, '#38f0c8');
    }
    if (s.guard <= 0) ring(g, px, py, 44, `${YELLOW}a6`, 3);
    if (mode !== 'time') { rect(g, px - 24, py + 37, 48, 10, INK); rect(g, px - 22, py + 39, .44 * max(0, s.hp), 6, RED); }
    if (s.shield > 0) path(g, Array.from({ length: 7 }, (_, k) => [px + cos(time + TAU * k / 6) * 58, py + sin(time + TAU * k / 6) * 58]), '#ff9f43', 5);
    for (const o of s.shots) { disc(g, o.x, o.y, 8, INK); disc(g, o.x, o.y, 6, RED); disc(g, o.x - 2, o.y - 2, 2, '#f2f4ffcc'); }
    for (const o of s.blasts) { g.globalAlpha = min(1, o.left * 3); disc(g, o.x, o.y, o.r, `${o.c}2e`); ring(g, o.x, o.y, o.r * (1.1 - o.left * .8), o.c, 4); }
    if (s.match) { // Regex: eşleşenler köşeli parantez içinde
      g.globalAlpha = min(1, s.match.left * 4);
      for (const [x, y] of s.match.at) for (const k of [-1, 1]) path(g, [[x + k * 14, y - 22], [x + k * 22, y - 22], [x + k * 22, y + 22], [x + k * 14, y + 22]], YELLOW, 3);
      say(g, '/bug+/g', s.match.at[0][0], s.match.at[0][1] - 34, 20, YELLOW);
    }
    g.globalAlpha = 1;
    for (const [x, y] of s.orbs) { disc(g, x, y, 15, INK); disc(g, x, y, 12, TEAL); path(g, [[x - 6, y], [x - 2, y + 5], [x + 7, y - 5]], INK, 3.5); }
    light([[px, py, 125, TEAL], ...s.orbs.map(([x, y]) => [x, y, 52, TEAL]), ...s.shots.map((o) => [o.x, o.y, 34, RED])], .4);
  }

  // Tur çizgisi: seçilen dakikadaki kurulum ve kalabalık.
  function setTime(t, jump) {
    const was = s.final;
    Object.assign(s, { t, final: t >= 600, level: 1 + floor(t / 21), kills: floor(t * rate(t * .55) * .8), build: { bullet: clamp(1 + floor(t / 110), 1, 5) } });
    for (const [id, every] of [['orbit', 100], ['aura', 130], ['regex', 170], ['linter', 260]]) if (t >= every) s.build[id] = min(5, floor(t / every));
    if (s.final) Object.assign(s, { bugs: [], shots: [], gems: [], holes: [] });
    hud();
    if (s.final !== was) banner(s.final ? text.alarm : '', 6);
    if (s.final || !jump) return;
    const goal = min(90, floor(rate(t) * 9));
    s.bugs = s.bugs.filter((b) => t >= KIND[b.kind][5]).slice(0, goal);
    while (s.bugs.length < goal) { const a = random() * TAU, far = 170 + random() * 260; spawn([s.x + cos(a) * far * 1.3, s.y + sin(a) * far * .8]); }
  }

  // döngü
  const measure = () => {
    const style = getComputedStyle(host);
    const read = (name) => Number(style.getPropertyValue(name));
    W = host.clientWidth;
    H = host.clientHeight;
    dpr = min(devicePixelRatio || 1, 1.75, Math.sqrt(2.6e6 / max(1, W * H)));
    z = max(H / read('--units'), .5);
    ax = read('--ax');
    ay = read('--ay');
    canvas.width = max(1, W * dpr);
    canvas.height = max(1, H * dpr);
    paint();
  };
  function sync() {
    if (quiet() && !asked) api.paused = true;
    pause.setAttribute('aria-pressed', api.paused);
    pause.setAttribute('aria-label', api.paused ? text.play : text.pause);
    cancelAnimationFrame(frame);
    frame = 0;
    if (!seen || api.paused || api.held) return;
    let last = performance.now();
    const tick = (now) => {
      if (quiet() && !asked) return sync();
      step(min(.05, max(0, now - last) / 1000));
      last = now;
      paint();
      if (frame) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  }
  reset();
  pause.hidden = false;
  pause.addEventListener('click', () => { api.paused = !api.paused; asked = quiet(); sync(); }); // hareket kapalıyken de elle başlatılabilir
  new ResizeObserver(measure).observe(host);
  new IntersectionObserver(async ([entry]) => {
    seen = entry.isIntersecting;
    if (seen && !ready) {
      await Promise.allSettled([sheet.decode(), floorTile.decode(), body.decode(), document.fonts.load(`700 20${FONT}`)]);
      if (ready) return;
      ready = true;
      measure();
      for (let i = 0; i < 90; i++) step(.05); // sahne dolu başlasın
      Object.assign(s, { t: start.t, kills: start.kills, level: start.level, xp: floor(need(start.level) * .45), hp: 100, dead: 0 });
      if (mode === 'time') setTime(start.t, true);
      hud();
      paint();
      host.classList.add('is-live');
    }
    sync();
  }, { threshold: .05 }).observe(host);
  return api;
};

// Açılış (oynanır) ve liste sahnesi
for (const host of all('[data-bs=hero], [data-bs=stage]')) {
  const scene = createScene(host);
  const plan = ['regex', 'bullet', 'aura', 'orbit']; // seviye atladıkça sırayla kurulan yamalar
  scene.onLevel = () => { const { build, level } = scene.s; const id = plan[level % 4]; build[id] = min(5, build[id] + 1); };
  const zone = host.closest('section, .ls-stage');
  const point = (event) => { const r = host.getBoundingClientRect(); return [event.clientX - r.left, event.clientY - r.top]; };
  zone.addEventListener('pointermove', (event) => { if (event.pointerType === 'mouse') { scene.aim = [...point(event), scene.s.time]; scene.go = null; } });
  zone.addEventListener('pointerleave', () => { scene.aim = null; });
  if (host.dataset.bs === 'stage') continue;
  host.tabIndex = 0; // klavyeyle de yürünür
  let last = { timeStamp: -999 };
  zone.addEventListener('click', (event) => {
    if (event.target.closest('a, button') || scene.paused) return;
    const at = scene.world(point(event));
    const twice = event.timeStamp - last.timeStamp < 450;
    last = event;
    if (!(twice && scene.open(...at)) && event.pointerType !== 'mouse') scene.go = at;
  });
  const KEYS = { ArrowUp: 'w', ArrowDown: 's', ArrowLeft: 'a', ArrowRight: 'd', w: 'w', a: 'a', s: 's', d: 'd' };
  host.addEventListener('keydown', (event) => {
    if (event.target !== host || scene.paused || event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key === 'Enter') scene.open(scene.s.x, scene.s.y, 80);
    else if (KEYS[event.key]) scene.keys.add(KEYS[event.key]);
    else return;
    event.preventDefault();
  });
  host.addEventListener('keyup', (event) => scene.keys.delete(KEYS[event.key]));
  host.addEventListener('blur', () => scene.keys.clear());
}

// Tur çizgisi: 0:00'dan 10:00'a
for (const el of all('[data-bs-time]')) {
  const scene = createScene(el.querySelector('[data-bs=time]'), 'time');
  const { notes } = JSON.parse(el.dataset.bsTime);
  const range = el.querySelector('input');
  const note = el.querySelector('.bs-note');
  const fmt = (v) => v.toLocaleString(root.lang, { maximumFractionDigits: 1 });
  const show = (t) => {
    range.style.setProperty('--v', t / 600);
    range.setAttribute('aria-valuetext', clock(t));
    const [speed, tough] = all('[data-r]', el);
    speed.textContent = fmt(rate(t) * (t < 600 ? 1 : FINAL));
    tough.textContent = `×${fmt(1 + t / 240)}`;
    for (const item of all('.bs-kinds li', el)) item.classList.toggle('is-off', t < item.dataset.from);
    const line = notes.findLast(([from]) => t >= from)[1];
    if (note.textContent !== line) note.textContent = line;
  };
  range.addEventListener('input', () => { scene.setTime(Number(range.value), true); show(scene.s.t); scene.paint(); });
  let last = -1;
  scene.onTime = () => { // saniyede bir; süre kendiliğinden dolunca da son nota geçer
    const t = min(600, floor(scene.s.t));
    if (t !== last) { last = t; range.value = t - t % 10; show(t); }
  };
}

// Yama kartları: seç, sahnede çalışsın
for (const el of all('[data-bs-lab]')) {
  const { t, tools, offer: first } = JSON.parse(el.dataset.bsLab);
  const host = el.querySelector('[data-bs=lab]');
  const [panel, title, row, strip, toast] = ['.bs-cards', '.bs-h', '.bs-row', '.bs-strip', '.bs-toast'].map((name) => host.querySelector(name));
  const scene = createScene(host);
  const evolve = [];
  const begin = JSON.parse(host.dataset.start).build;
  const pause = host.querySelector('.bs-pause');
  let offer = first, busy = false;
  const roll = () => {
    const { build } = scene.s;
    if (evolve.length) { const id = evolve.shift(); return ['power', 'speed', 'scale'].map((kind) => `${kind}/${id}`); }
    if (build.bullet === 5 && build.linter === 5) return ['debugger', ...deck(2)];
    return deck(3);
  };
  const deck = (n) => { // dört araç yuvası: dolunca yeni araç gelmez
    const { build } = scene.s;
    const full = Object.keys(build).filter((id) => !tools[id].passive).length >= 4;
    const open = (id) => id !== 'debugger' && (build[id] ?? 0) < 5 && (tools[id].passive || build[id] || !full) && !(build.debugger && /bullet|linter/.test(id));
    return Object.keys(tools).filter(open).sort(() => random() - .5).slice(0, n);
  };
  const card = (id, n) => {
    const [kind, of] = id.split('/');
    const tool = tools[of ?? id], level = scene.s.build[id] ?? 0;
    const name = of ? `${tool.title}: ${t.kinds[kind]}` : tool.title;
    const line = of ? (kind === 'speed' && of === 'orbit' ? t.evo.spin : t.evo[kind] ?? tool.scale) : level ? tool.up[level - 1] : tool.text;
    const file = `0${n}_${name.toLowerCase().replace(/: | /g, '_')}.${of ? 'patch' : tool.passive ? 'cfg' : 'ts'}`;
    return `<button type="button" class="bs-card${level ? '' : ' is-new'}" style="--c:${tool.color}"><span class="bs-tab">${file}</span><b class="bs-ico">${tool.icon}</b><em>${of ? t.evolution : level ? `${t.lv} ${level} → ${level + 1}` : t.fresh}</em><strong>${name}</strong><span class="bs-desc">${line}</span><span class="bs-foot">${t.install}<i>[${n}]</i></span></button>`;
  };
  const chips = () => {
    strip.innerHTML = Object.entries(scene.s.build).map(([id, level]) => `<li><b class="bs-ico" style="--c:${tools[id].color}">${tools[id].icon}</b>${scene.s.evo[id] ? 'EVO' : level}<span class="sr-only">${tools[id].title}</span></li>`).join('');
  };
  const hold = (on) => {
    // Odak kartlardaysa kapanınca duraklat düğmesine, oradayken kart gelince ilk karta geçer.
    const focus = (on ? host : panel).contains(document.activeElement);
    scene.held = panel.classList.toggle('is-open', on);
    panel.inert = !on;
    scene.sync();
    if (focus) (on ? row.firstChild : pause).focus({ preventScroll: true });
  };
  const deal = () => {
    offer = roll();
    if (!offer.length) { Object.assign(scene.s, { build: { ...begin }, evo: {} }); offer = roll(); } // her şey 5. seviyede: baştan
    const inside = row.contains(document.activeElement);
    title.textContent = offer[0].includes('/') ? t.evolve : offer[0] === 'debugger' ? t.refactor : t.ready;
    row.innerHTML = offer.map((id, i) => card(id, i + 1)).join('');
    chips();
    if (inside) row.firstChild.focus({ preventScroll: true });
    hold(true);
  };
  const take = (n) => {
    const id = offer[n], { build, evo, cool } = scene.s;
    if (!id || busy || !scene.held) return;
    const [kind, of] = id.split('/');
    busy = true;
    row.children[n].classList.add('is-taken');
    toast.textContent = `> ${t.applied} [${n + 1}]: ${row.children[n].querySelector('strong').textContent.toUpperCase()}`;
    toast.classList.add('is-on');
    if (of) evo[of] = kind;
    else {
      if (id === 'debugger') { delete build.bullet; delete build.linter; }
      build[id] = (build[id] ?? 0) + 1;
      if (build[id] === 5 && !tools[id].passive) evolve.push(id);
      cool[id] = .3;
    }
    setTimeout(() => {
      busy = false;
      scene.s.xp = floor(need(scene.s.level) * .5); // tanıtımda sonraki kart çabuk gelsin
      if (evolve.length) { deal(); return; }
      chips();
      hold(false);
      if (scene.paused) { scene.step(.4); scene.paint(); setTimeout(deal, 1500); } // hareketsiz: tek kare, sonra yeni kartlar
    }, 260);
    setTimeout(() => toast.classList.remove('is-on'), 2100);
  };
  row.addEventListener('click', (event) => take([...row.children].indexOf(event.target.closest('button'))));
  panel.addEventListener('keydown', (event) => take(event.key - 1));
  scene.onLevel = deal;
  scene.held = true;
}

// Bir düğme takımı: seçilen düğmenin data-text'i alttaki satıra yazılır (tarifler, haritalar, modeller).
for (const el of all('[data-bs-pick]')) {
  const buttons = all('[data-text]', el);
  const about = el.querySelector('.bs-about');
  buttons.forEach((button) => button.addEventListener('click', () => { press(buttons, button); about.textContent = button.dataset.text; }));
}

// Bug Takibi: dokun, ezilsin
for (const el of all('[data-bs-tracker]')) {
  const tiles = all('button.bs-tile', el);
  for (const tile of tiles.slice(7)) { // haritaya özel türler: ezilene kadar ???
    tile.classList.add('is-hidden');
    tile.ariaLabel = '???';
    tile.querySelector('small').textContent = 'x 0';
  }
  for (const tile of tiles) tile.addEventListener('click', () => {
    const count = tile.querySelector('small');
    count.textContent = `x ${Number(count.textContent.slice(2)) + 1}`;
    tile.classList.remove('is-hidden', 'is-hit');
    tile.ariaLabel = null;
    void tile.offsetWidth;
    tile.classList.add('is-hit');
  });
  new IntersectionObserver(([entry]) => el.classList.toggle('is-seen', entry.isIntersecting)).observe(el);
}

// Harita sürümleri
for (const el of all('[data-bs-maps]')) {
  const { rules, data, open } = JSON.parse(el.dataset.bsMaps);
  const maps = all('.bs-map', el), versions = all('.bs-ver button', el);
  let version = versions.findIndex((button) => button.ariaPressed === 'true');
  const show = () => {
    press(versions, versions[version]);
    const map = maps.findIndex((button) => button.ariaPressed === 'true');
    items(el.querySelector('.bs-rules'), version ? [...rules[map].slice(0, version), data + (1 + version * .25).toLocaleString(root.lang)] : [open]);
  };
  maps.forEach((button) => button.addEventListener('click', show));
  versions.forEach((button, i) => button.addEventListener('click', () => { version = i; show(); }));
}

// Eğitim: DATA harca, geri al
for (const el of all('[data-bs-train]')) {
  const t = JSON.parse(el.dataset.bsTrain);
  const rows = all('[data-costs]', el).map((item) => ({ item, costs: item.dataset.costs.split(','), rank: 0 }));
  const show = () => {
    const ranks = rows.reduce((sum, { rank }) => sum + rank, 0);
    const left = rows.reduce((sum, { costs, rank }) => costs.slice(0, rank).reduce((a, b) => a - b, sum), t.bank);
    el.querySelector('[data-bank]').textContent = `${t.data} ${left}`;
    el.querySelector('[data-model]').textContent = `${t.model} v${1 + floor(ranks / 10)}.${ranks % 10}`;
    for (const { item, costs, rank } of rows) {
      const button = item.querySelector('button');
      item.querySelector('[data-pips]').textContent = '■'.repeat(rank) + '□'.repeat(costs.length - rank);
      button.textContent = costs[rank] ? `${t.train} ${costs[rank]}` : t.max;
      button.ariaLabel = `${item.querySelector('b').textContent}: ${button.textContent}`;
      button.setAttribute('aria-disabled', !(costs[rank] <= left));
    }
  };
  for (const row of rows) row.item.querySelector('button').addEventListener('click', (event) => { if (event.target.ariaDisabled !== 'true') { row.rank++; show(); } });
  el.querySelector('[data-refund]').addEventListener('click', () => { for (const row of rows) row.rank = 0; show(); });
  show();
}
})();
