// Solma canlı görselleri. İki parça:
// 1) SolmaArt: uygulamanın piksel çizeri (Solma Plant.kt, Pot.kt, Can.kt, PixelArt.kt, WidgetLook.kt, SolmaWidget.kt) ve oyun
//    kuralları (Game.kt). Derlemede scripts/products/solma.visuals.mjs aynı kodu çalıştırıp JS'siz görünümü PNG olarak üretir.
// 2) Sayfadaki görseller ([data-so-*]). Kareler uygulamadaki gibi: sahne 12 kare / 160 ms, widget 4 kare / 450 ms.
(function (global) {
// Çizimler: [ad, renkler, satırlar, ...]. Çiçekte sonrakiler boynu bükük hâl ve sallanan parçalar [satır, satır, sütun, sütun, faz].
const PLANTS = {
  gerbera: ['Gerbera', '#FF70A5 #D52E69 #FFDA45', '....pp..pp..../..pppqppqppp../..ppqpyypqpp../...pqyyyyqp.../..ppqpyypqpp../..pppqppqppp../....ppggpp..../.ggg..gg..ggg./..hgggghgggh../......gh......', '............../.....gggg...../...qqq..gg..../.pppppq.gh..../..pqyyppgh..../pppqyyqpgh.gg./.pppqqppggggh./.p.pp.p.hgh.../.......gg...../......gh......', [[0,6,0,13,0]]],
  tulip: ['Lale', '#FF416C #BE1648 #FF91A6', '...p..pp..p.../...ppqppqpp.../...pyppppqp.../...pyppppqp.../....qppppq..../......gh....../..g...gh...g../..gg..gh..gg../...ggghhggh.../....hgghhh....', '............../............../....gggg....../...gg..gg...../..qqqq.gg..g../.qppppqgg.gg../.ppypppgggh.../.pp.yp.ggh..../.......gg...../......gg......', [[0,4,0,13,0]]],
  sunflower: ['Ayçiçeği', '#FFDA19 #E58B00 #743B20', '.....p..p...../..p.pppppp.p../...pqyyyyqp.../.pppyyqyyyppp./.pppyyyqyyppp./...pqyyyyqp.../..p.pppppp.p../..gg..gh..gg../..hggggggggh../......gh......', '............../............../..pp..pp....../.pppppppgg..../..pqyyyqpg..../.ppyyyyypp..../..pqyyyqpg.gg./.pppppppggggh./..pp..ppghh.../......gg......', [[0,6,0,13,0]]],
  rose: ['Gül', '#F52E48 #A41035 #FF8290', '.....pppp...../...pppqqppp.../...pqqyypqp.../...pqpyqpqp.../...qppqqppq.../....qqppqq..../...h..gg..h.../..ggg.gg.ggg../...hggggggh.../......gh......', '............../............../....gggg....../...hh..gg...../..qppq.gg...../.qpyppqgg.gg../.ppqqypggggh../.qpppqqggh..../..qqq.gg....../......gg......', [[0,5,0,13,0]]],
  cactus: ['Kaktüs', '#FF4F91 #C32769 #FFDE35', '.....pyyp...../.....qppq...../.....hggg...../..gg.hghg...../..gg.hggg.gg../..ggghggg.gg../...hhhghgggg../.....hggghh.../.....hghg...../.....hggg.....', '............../............../...pp........./..pypqgg....../...hggggg...../..g..hggg.gg../..ggghggg.gg../...hhhgggggh../.....hggghh.../.....hggg.....', [[0,1,0,13,0]]],
  lavender: ['Lavanta', '#9652E8 #6526AE #D69AFF', '......yp....../..yp..pq..yp../..pq.yppq.pq../.yppq.pq.yppq./..pq.yppq.pq../...g..pq..g.../...gg.gg.gg.../....g.gg.g..../..gg.gggg.gg../...hhhgghhh...', '............../............../...yp........./..qppggg....../.pyq...gg...../.qp..ppgg...../....ypqgg..g../...pq..gggg.../.....gggh...../......gg......', [[0,4,0,4,0],[0,5,5,8,1],[0,4,9,13,2]]],
};
const POTS = {
  classic: ['Klasik', '#E47C39 #A94725 #FFAA61 #C85C2C', '.133111111112./.111111111112./..2222222222../..2111111142../...22222222...'],
  striped: ['Çizgili', '#5984DB #304B91 #A5D4FF #FFF0CB', '..2333333332../.211441144112./.233443344332./.211441144112./..2222222222..'],
  mug: ['Kupa', '#ED6179 #A52E50 #FFADB0 #FFF0D6', '..333333332.../..13111111222./..131441112.2./..11111111222./...2222222....'],
  cat: ['Kedi', '#FFE1AC #C47A43 #FF8E91 #493347', '.211111111112./.231111111132./.111411114111./.133114411331./..2222222222..'],
  bucket: ['Teneke Kova', '#93AEC2 #506983 #D6E9F3 #34465E', '.333333333333./42131111111224/4.2311111112.4/.442111111244./...44444444...'],
  rocket: ['Roket', '#E3E9F4 #E34450 #56DFFF #39476D', '...33333333.../...11144111.../..2114334112../.222114411222./.22.444444.22.'],
};
const CANS = {
  can: ['Klasik', '#529DDF #265B9B #A5D9FF #E1F3FF', '.......22222../......22...22./......2.....2./444...2222222./2442..2333312./..21112111112./...2111111112./....221111112./.....21111112./.....22222222.'],
  bottle: ['Pet şişe', '#9BDDF5 #3A86B0 #E6FAFF #2E6FD0', '......44....../......22....../.....2312...../....231112..../....231112..../....444444..../....434444..../....444444..../....231112..../....222222....', '.........422../......244412../.....2144412../....21144412../...211144432../...231343422../....23244...../.....2......../............../..............', -108, 3, 6],
  teapot: ['Çaydanlık', '#E64B49 #922B38 #FF9990 #FFD17A', '.......44...../......2442..../.....222222.../22..23333122../.22.2111112.2./.2123111112.2./..211111112.2./...211111122../....2111112.../.....22222....'],
  elephant: ['Fil', '#9DAFC4 #53667F #D6E3EF #F2A6AA', '.....2222...../....23311222../...2311441122./...2111441112./22.2121441112./2122111111112./.211111111112./.222221111112./.....212..212./.....222..222.'],
};
const LEAF = ' #00a04a #00753a';
const DRIED = '#a06a3c #7d5030 #5f3a28 #a06a3c #7d5030';
const DROWNED = '#9a78a8 #7a5a8c #c9a86a #4d8a73 #3a6b5a';
const palette = (keys, hex) => Object.fromEntries(hex.split(' ').map((color, i) => [keys[i], color]));
const rowsOf = (art) => art.split('/');
const spriteOf = (set, id) => [rowsOf(set[id][2]), set === PLANTS ? palette('pqygh', set[id][1] + LEAF) : palette('1234', set[id][1])];

const rgb = {};
const channels = (hex) => rgb[hex] ??= [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
class Pixels {
  constructor(w, h) { this.w = w; this.h = h; this.data = new Uint8ClampedArray(w * h * 4); }
  box(x, y, w, h, color) {
    const [r, g, b] = color ? channels(color) : [0, 0, 0];
    for (let j = Math.max(0, y); j < Math.min(this.h, y + h); j++) for (let i = Math.max(0, x); i < Math.min(this.w, x + w); i++) this.data.set([r, g, b, color ? 255 : 0], (j * this.w + i) * 4);
    return this;
  }
  sprite(rows, x, y, size, colors) {
    rows.forEach((line, r) => [...line].forEach((ch, c) => { if (colors[ch]) this.box(x + c * size, y + r * size, size, size, colors[ch]); }));
    return this;
  }
  fill(paint) { for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) this.box(x, y, 1, 1, paint(x, y)); return this; }
}

// Arka planlar (x, y) ve çerçeveler (d: dıştan içe derinlik, i: kenar boyunca yer).
const SUNSET = ['#5b3a78', '#9a4a86', '#d9607f', '#f58a6b', '#ffb765', '#ffd98a'];
const BACKS = {
  clear: ['Saydam'], sky: ['Gökyüzü'], plain: ['Düz renk'],
  stars: ['Yıldızlı', (x, y) => ({ 0: '#f6edc3', 30: '#6b78b8' })[(x * 7 + y * 13) % 61] ?? '#1d2b53'],
  sunset: ['Gün batımı', (x, y) => SUNSET[Math.min(5, Math.floor((y + (x + y) % 2 * 2) / 7))]],
  checks: ['Kareli', (x, y) => ['#ffffff', '#ffc4d6', '#ff8fb1'][(x >> 2) % 2 + (y >> 2) % 2]],
  dots: ['Puantiye', (x, y) => (x % 4 > 1 && y % 4 > 1 && (x % 8 > 3) === (y % 8 > 3) ? '#ffffff' : '#8fd3c1')],
  stripes: ['Çizgili', (x) => ((x >> 2) % 2 ? '#ffd27d' : '#fff1cf')],
};
const FRAMES = {
  none: ['Yok'],
  wood: ['Ahşap', (d, i) => (d !== 1 ? '#7a4522' : i % 9 === 4 ? '#935a30' : '#a8683a')],
  white: ['Beyaz', (d) => (d ? '#ffffff' : '#c9cce0')],
  gold: ['Altın', (d, i) => (d !== 1 ? '#b57a12' : i % 6 < 2 ? '#fff1a8' : '#ffd23f')],
  candy: ['Şeker', (d, i) => (Math.floor((i + d) / 3) % 2 ? '#ffffff' : '#e8455f')],
  ivy: ['Sarmaşık', (d, i) => {
    const k = i % 12;
    if (k === 5 && d === 1) return '#ffd23f';
    if (k > 3 && k < 7 && (d === 1 || k === 5)) return '#ff77a8';
    return d === 1 ? '#00753a' : i % 4 === d ? '#00a04a' : null;
  }],
  stone: ['Taş', (d, i) => (!d || i % 7 === 3 ? '#5d6478' : d === 1 ? '#b9c4d6' : '#8d97ab')],
  neon: ['Neon', (d) => (d === 1 ? '#d9fbff' : '#29adff')],
};
function border(id, cols, rows, sharp) {
  const paint = FRAMES[id][1];
  return paint && new Pixels(cols, rows).fill((x, y) => {
    const dx = Math.min(x, cols - 1 - x);
    let dy = Math.min(y, rows - 1 - y);
    if (!sharp && dx + dy < 2) return null;
    if (!sharp && dx === 1 && dy === 1) dy = 0; // yumuşak köşede dış çizgi kopmasın
    const d = Math.min(dx, dy);
    return d > 2 ? null : paint(d, Math.max(dx, dy));
  });
}

const MOON = rowsOf('.mmm/mm../mm../.mmm');
const COLORS = { b: '#29adff', s: '#ffd23f', c: '#ffffff', m: '#f6edc3', w: '#ffffff', h: '#8a5630', i: '#b9c4d6' };
const icon = (rows, colors) => new Pixels(rows[0].length, rows.length).sprite(rows, 0, 0, 1, colors);

const half = (rows) => [...rows, ...[...rows].reverse()];
const SUNS = [
  half(rowsOf('.......rr......./.......rr......./................/................/......ssss....../.....ssssss...../....ssssssss..../rr..ssssssss..rr')),
  half(rowsOf('................/................/..rr........rr../..rr........rr../......ssss....../.....ssssss...../....ssssssss..../....ssssssss....')),
];
const PUFF = rowsOf('.....cccc...../..ccccccccc.../.cccccccccccc./cccccccccccccc/.dddddddddddd.');
const BOLT = rowsOf('..s/.ss/ss./.ss/.s./s..');
const SHOVEL = ['hhhhh', 'h...h', 'hhhhh', ...Array(7).fill('..h..'), ...Array(5).fill('iiiii'), '.iii.', '..i..'];
const SHADES = { storm: '#6a7090 #50557a', rain: '#6b7a90 #536176', night: '#7d8bb5 #55638f', day: '#ffffff #a9bccb' };
const SKY = { sun: ['#a8e0f5', '#6fbf73'], cloud: ['#c3d3dc', '#7bb08a'], rain: ['#8fa3b8', '#5d8a78'], snow: ['#c9d8ea', '#ffffff'], hot: ['#ffc06b', '#d99a4e'], storm: ['#3a3f5c', '#2f4a4a'] };
const BREEZE = [0, 1, 0, -1];
const GUST = [0, 1, 2, 1];
const STARS = [[60, 15], [170, 23], [100, 31], [250, 9], [740, 17], [850, 25], [920, 13], [780, 30], [640, 5], [950, 32]];
const DROPS = [[50, 0], [140, 5], [230, 9], [760, 3], [850, 8], [940, 1]];
const MORE = [[95, 7], [185, 2], [275, 5], [715, 10], [805, 0], [895, 5]];
const LEAF_DROPS = [[4, 10], [22, 8], [5, 19], [21, 20], [14, 7]];

// PixelArt.kt scene(). o: plant, pot, cols, weather, night, dead, frame, pouring, bare, wet, standing, digging, back.
// Siteye özgü tek ek: cx (saksının ortası), geniş açılış sahnesinde çiçek yana kayabilsin diye.
function scene(o) {
  const { cols, pot, weather = 'sun', night = false, dead = null, frame = 0, bare = false, back = null } = o;
  const art = new Pixels(cols, 40);
  if (back) art.fill(back);
  const [sky, ground] = dead === 'dried' ? ['#f3d9a4', '#d99a4e'] : dead === 'drowned' ? ['#1d2b53', '#24485a']
    : night && weather !== 'storm' ? ['#1d2b53', weather === 'snow' ? '#c9d8ea' : '#24485a'] : SKY[weather];
  if (!bare && !back) art.box(0, 0, cols, 40, sky).box(0, 34, cols, 6, ground);
  const beat = Math.floor(frame / 3);
  const wind = BREEZE[beat % 4];
  const at = (x) => Math.floor(x * cols / 1000);
  const wetSky = weather === 'rain' || weather === 'storm';
  if (!dead && !bare) {
    const clear = weather === 'sun' || weather === 'hot';
    if (clear && night) {
      STARS.forEach(([x, y], i) => { if ((i + beat) % 4 && !(o.cx && x < 600)) art.box(at(x), y, 1, 1, COLORS.m); });
      art.sprite(MOON, cols - 10, 3, 2, COLORS);
    } else if (clear) art.sprite(SUNS[beat % 2], cols - 17, 1, 1, palette('sr', weather === 'hot' ? '#ff6b35 #ff9a4d' : '#ffd23f #ffe58a'));
    else {
      const shades = palette('cd', SHADES[wetSky ? weather : night ? 'night' : 'day']);
      art.sprite(PUFF, 1 + wind, 1, 1, shades).sprite(PUFF, cols - 16 - wind, 2, 1, shades);
      if (cols >= 80) art.sprite(PUFF, (cols >> 2) + wind, 4, 1, shades).sprite(PUFF, Math.floor(cols * 3 / 4) - 14 - wind, 5, 1, shades);
    }
    if (weather === 'hot' && !night) [80, 220, 780, 920].forEach((x, i) => {
      for (let y = 0; y < 6; y++) art.box(at(x) + ((y >> 1) + beat + i) % 2, 31 - y - (((frame + i * 3) % 12) >> 1), 1, 1, COLORS.m);
    });
    if (weather === 'snow') {
      const white = back ? COLORS.i : COLORS.w;
      if (!back) for (let x = 0; x < cols; x += 9) art.box(x, 33, 5, 1, ground);
      [...DROPS, ...MORE].forEach(([x, start], i) => {
        const size = i < DROPS.length ? 2 : 1;
        for (let y = (start + frame) % 12 + 2; y < 33; y += 12) art.box(at(x) + BREEZE[(beat + i) % 4], y, size, size, white);
      });
    }
    if (wetSky) (weather === 'storm' ? [...DROPS, ...MORE] : DROPS).forEach(([x, start]) => {
      const column = (y) => (weather === 'storm' ? (at(x) + y) % cols : at(x));
      const phase = (start + frame * 3) % 12;
      for (let y = phase + 2; y < 34; y += 12) for (let p = 0; p < 3; p++) art.box(column(y + p), y + p, 1, 1, COLORS.b);
      if (phase >= 6) art.box(column(34) - 1, 34, 1, 1, COLORS.b); else art.box(column(34) + 1, 35, 1, 1, COLORS.b);
    });
    if (weather === 'storm' && frame < 3) art.sprite(BOLT, cols - 12, 7, 2, COLORS);
  }

  const x = (o.cx ?? cols >> 1) - 14;
  const [potRows, potColors] = spriteOf(POTS, pot);
  art.box(x + 6, 25, 16, 1, o.wet || wetSky ? '#66492b' : '#c0955f');
  if (o.plant) {
    const [rows, colors] = spriteOf(PLANTS, o.plant);
    const [, , , drooping, sway] = PLANTS[o.plant];
    const pose = (hex) => art.sprite(rowsOf(drooping), x, 6, 2, hex ? palette('pqygh', hex) : colors);
    if (o.digging) {
      const lift = Math.max(0, frame - 4) * 4;
      art.sprite(rows, x, 6 - lift, 2, colors).sprite(SHOVEL, x + 19, lift ? 11 - lift : 2 + Math.min(3, frame) * 3, 1, COLORS);
    } else if (dead === 'drowned') {
      pose(DROWNED);
      const rim = [...potRows[0]];
      const left = x + rim.findIndex((ch) => ch !== '.') * 2;
      const right = x + rim.findLastIndex((ch) => ch !== '.') * 2 + 2;
      art.box(left - 1, 24, right - left + 2, 2, COLORS.b).box(left - 2, 26 + (frame >> 1), 1, 2, COLORS.b).box(right + 1, 26 + ((frame + 6) % 12 >> 1), 1, 2, COLORS.b);
    } else if (dead) pose(DRIED);
    else {
      const partOf = (r, c) => sway.find(([r0, r1, c0, c1]) => r >= r0 && r <= r1 && c >= c0 && c <= c1);
      const shift = (part) => (part ? weather === 'storm' ? GUST[(frame + part[4]) % 4] : BREEZE[(beat + part[4]) % 4] : 0);
      if (weather === 'hot') pose();
      // Önce duran sap ve yapraklar, üstüne sallanan çiçek başları.
      else for (const moving of [false, true]) rows.forEach((line, r) => [...line].forEach((ch, c) => {
        const part = partOf(r, c);
        if (colors[ch] && !!part === moving) art.box(x + c * 2 + shift(part), 6 + r * 2, 2, 2, colors[ch]);
      }));
      if (weather === 'snow') for (let c = 0; c < 14; c++) {
        const r = rows.findIndex((line) => line[c] !== '.');
        if (r >= 0) art.box(x + c * 2 + shift(partOf(r, c)), 6 + r * 2, 2, 1, COLORS.w);
      }
    }
  }
  art.sprite(potRows, x, 26, 2, potColors);
  if (weather === 'snow' && !dead) [...potRows[0]].forEach((ch, c) => { if (ch !== '.') art.box(x + c * 2, 26, 2, 1, COLORS.w); });
  if (o.plant && bare && wetSky && !dead) LEAF_DROPS.forEach(([dx, y], i) => art.box(x + dx, y + Math.max(0, (frame + i * 5) % 12 - 6), 1, 2, COLORS.b));
  if (o.standing) { const [rows, colors] = spriteOf(CANS, o.standing); art.sprite(rows, cols - 14, 28, 1, colors); }
  if (o.pouring) {
    const [, , rows, poured, , spout = 0] = CANS[o.pouring];
    art.sprite(rowsOf(poured ?? rows), x + 20 - spout, 2, 1, spriteOf(CANS, o.pouring)[1]);
    for (let i = 0; i < 3; i++) art.box(x + 18 + i * 2, 9 + (frame * 3 + i * 4) % 14, 1, 2, COLORS.b);
  }
  return art;
}

// Widget'ın bütünü (SolmaWidget.kt views): ölçüler dp. s: plant, pot, back, frame, sharp, name, day.
function widget(s, w = 230, h = 190) {
  const edge = s.frame === 'none' ? 0 : Math.floor(3 * h / 44);
  const lines = +s.name + +s.day;
  const sceneH = Math.max(40, h - 2 * edge - (lines ? 12 + lines * 20 : 0));
  const cols = Math.min(140, Math.max(28, Math.floor(40 * (w - 2 * edge) / sceneH)));
  const paint = s.back === 'plain' ? () => s.box ?? '#fdf9ff' : BACKS[s.back][1];
  const draw = (frame) => scene({ ...s, cols, frame, bare: s.back !== 'sky', back: paint });
  // Yumuşak köşe: çerçevesizde bütün widget, saydamda yalnız yazı şeridi (CSS keser).
  const soft = s.sharp || edge ? '' : s.back === 'clear' ? 'bar' : 'all';
  return { edge, soft, draw, border: border(s.frame, Math.min(180, Math.max(12, Math.floor(44 * w / h))), 44, s.sharp) };
}

// Oyun kuralları (Game.kt). Sonuç: grew, dried, drowned.
const need = (weather, members) => (weather === 'rain' || weather === 'storm' ? 0 : weather === 'hot' ? Math.min(2, members) : 1);
const outcome = (weather, count, members) => (count < need(weather, members) ? 'dried' : count > need(weather, Infinity) ? 'drowned' : 'grew');
const cause = (weather, result, shared) => {
  const rain = !need(weather, 1);
  if (result === 'grew') return rain ? 'Yağmur suladı' : shared ? 'Sulandı' : 'Suladın';
  if (result === 'dried') return shared && weather === 'hot' ? 'Yeterince sulanmadı' : 'Sulanmadı';
  return shared ? (rain ? 'Yağmur yağarken sulandı' : 'Fazla sulandı') : 'Yağmur yağarken suladın';
};
const LABEL = { grew: 'büyüdü', dried: 'kurudu', drowned: 'boğuldu' };

const picture = (set, id) => icon(...spriteOf(set, id));

global.SolmaArt = { PLANTS, POTS, CANS, BACKS, FRAMES, COLORS, Pixels, scene, widget, border, icon, picture };
if (typeof document === 'undefined') return;

// ---------- Sayfadaki görseller ----------
const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const still = () => reduced.matches || root.classList.contains('a11y-motion');
const systemDark = matchMedia('(prefers-color-scheme: dark)');
const isDark = () => (root.dataset.theme ? root.dataset.theme === 'dark' : systemDark.matches);
const fill = (text, values) => text.replace(/\{(\w+)\}/g, (_, key) => values[key]);
const all = (selector, from = document) => [...from.querySelectorAll(selector)];
const press = (buttons, chosen) => buttons.forEach((button) => button.setAttribute('aria-pressed', button === chosen));
const refreshers = [];
const refresh = () => refreshers.forEach((run) => run());
reduced.addEventListener('change', refresh);
systemDark.addEventListener('change', refresh);
document.addEventListener('visibilitychange', refresh);
new MutationObserver(refresh).observe(root, { attributes: true, attributeFilter: ['class', 'data-theme'] });

function paint(canvas, art) {
  if (canvas.width !== art.w || canvas.height !== art.h) { canvas.width = art.w; canvas.height = art.h; }
  canvas.getContext('2d').putImageData(new ImageData(art.data, art.w, art.h), 0, 0);
  canvas.style.backgroundImage = 'none';
}

// Tuvali yalnız görünürken oynatır. draw(kare) resmi verir. once(): bir kez oynayan hareket (su dökme, sökme), bitince done.
function player(canvas, draw, ms = 160, step = 1) {
  let frame = 0;
  let timer = 0;
  let visible = null;
  let special = null;
  const show = () => paint(canvas, special ? special.draw(special.frame) : draw(frame));
  const tick = () => {
    if (special && ++special.frame >= special.count) { const { done } = special; special = null; done?.(); }
    else frame = (frame + step) % 12;
    show();
  };
  const sync = () => {
    const run = visible && !document.hidden && !still();
    if (run && !timer) timer = setInterval(tick, ms);
    if (!run && timer) { clearInterval(timer); timer = 0; }
    if (still()) { frame = 0; if (special) { const { done } = special; special = null; done?.(); } }
    show();
  };
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }).observe(canvas);
  refreshers.push(sync);
  return {
    show,
    once(count, drawOnce, done) {
      if (still() || visible === false) { done?.(); show(); return; } // tuval ekranda değilse hareket beklemez, sonuç hemen gelir
      special = { count, draw: drawOnce, done, frame: 0 };
      show();
    },
    cancel() { special = null; },
  };
}

// Geniş sahne (açılış ve liste): sütun sayısı kutuya göre, saksı sağ yarıda ya da ortada. Kaba dokununca su dökülür.
for (const pano of all('[data-so-pano]')) {
  const canvas = pano.querySelector('canvas');
  const side = pano.dataset.soPano === 'side';
  const state = { plant: 'gerbera', pot: 'classic', standing: 'can', weather: 'sun', wet: false };
  let cols = 44;
  const draw = (frame, extra) => scene({ ...state, cols, frame, night: isDark(), cx: side ? cols - 22 : undefined, ...extra });
  const play = player(canvas, draw);
  new ResizeObserver(() => {
    const unit = pano.clientHeight / 40;
    if (!unit) return;
    cols = Math.max(28, Math.ceil(pano.clientWidth / unit));
    canvas.style.width = `${cols * unit}px`;
    play.show();
  }).observe(pano);
  pano.querySelector('.so-tap')?.addEventListener('click', () => {
    pano.classList.add('is-watered');
    play.once(12, (frame) => draw(frame, { standing: null, pouring: 'can' }));
    state.wet = true;
  });
  const cycle = pano.parentElement.querySelector('.so-cycle');
  cycle?.addEventListener('click', () => {
    const items = all('[data-w]', cycle);
    const next = (items.findIndex((item) => !item.hidden) + 1) % items.length;
    items.forEach((item, i) => { item.hidden = i !== next; });
    state.weather = items[next].dataset.w;
    state.wet = false;
    play.show();
  });
}

// Hava oyunu: havayı ziyaretçi seçer; sulama, 21.00, seri, rekor ve ilk günün affı uygulamadaki gibi (Game.kt, MainActivity.kt).
for (const game of all('[data-so-game]')) {
  const t = JSON.parse(game.dataset.soGame);
  const q = (selector) => game.querySelector(selector);
  const room = q('.so-room');
  const picks = all('.so-pick', game);
  const s = { weather: 'sun', plant: 0, streak: 12, best: 18, watered: false, spared: false, result: null, note: 'Dün: Suladın, büyüdü.' };
  const [name, kind] = [() => t.flowers[s.plant][1], () => t.flowers[s.plant][0]];
  const draw = (frame, extra) => scene({
    plant: kind(), pot: 'classic', standing: 'can', cols: 73, frame, weather: s.weather, wet: s.watered,
    night: !!s.result, dead: s.result && s.result !== 'grew' ? s.result : null, ...extra,
  });
  const play = player(q('canvas'), draw);
  const say = (key, more) => { q('.so-say').textContent = fill(t.say[key], { name: name(), n: s.streak, ...more }); };
  const render = () => {
    const lived = s.result && s.result !== 'grew' ? s.lived : s.streak;
    q('.so-streak').textContent = `${lived} gün`;
    q('.so-best').textContent = `Rekor ${s.best}`;
    q('.so-name').textContent = name();
    q('.so-note').textContent = s.note;
    all('[data-w]', q('.so-card')).forEach((item) => { item.hidden = item.dataset.w !== s.weather; });
    const water = q('.so-water');
    water.disabled = s.watered;
    water.classList.toggle('is-done', s.watered);
    water.lastElementChild.textContent = s.watered ? 'Suladın' : 'Sula';
    room.classList.toggle('is-result', !!s.result);
    picks.forEach((button) => { button.disabled = !!s.result; });
    q('.so-nine').disabled = !!s.result;
    if (s.result) {
      q('.so-verdict').textContent = `${name()} ${LABEL[s.result]}`;
      q('.so-cause').textContent = `${cause(s.weather, s.result, false)}. ${s.result === 'grew' ? `Bugün ${s.streak}. günü.` : `${s.lived} gün yaşadı.`}`;
      q('.so-next').textContent = s.result === 'grew' ? 'Yeni güne geç' : 'Yeni çiçek ek';
    }
    play.show();
  };
  const water = () => {
    if (s.watered || s.result) return;
    s.watered = true;
    render();
    play.once(12, (frame) => draw(frame, { standing: null, pouring: 'can' }));
    say('watered');
    q('.so-nine').focus({ preventScroll: true }); // Sula kapanınca klavye sıradaki adımda kalsın
  };
  q('.so-water').addEventListener('click', water);
  q('.so-can-touch').addEventListener('click', water);
  picks.forEach((button) => button.addEventListener('click', () => {
    s.weather = button.dataset.w;
    press(picks, button);
    render();
    say(s.watered ? 'watered' : 'pick', { weather: button.textContent.trim() });
  }));
  q('.so-nine').addEventListener('click', () => {
    play.cancel();
    const result = outcome(s.weather, +s.watered, 1);
    if (result !== 'grew' && !s.streak && !s.spared) {
      // İlk gün hatası: sonuç sayfası açılmaz, bahçe yeni güne geçer.
      s.spared = true;
      s.note = result === 'drowned' ? 'Dün yağmurda suladın ama ilk günüydü, affetti.' : 'Dün sulanmadı ama ilk günüydü, affetti.';
      s.watered = false;
      render();
      say('spared');
      return;
    }
    s.result = result;
    s.lived = s.streak;
    s.streak = result === 'grew' ? s.streak + 1 : 0;
    s.best = Math.max(s.best, s.streak);
    render();
    say(result === 'grew' ? (s.watered ? 'grew' : 'rained') : result);
    if (game.contains(document.activeElement) || document.activeElement === document.body) q('.so-next').focus({ preventScroll: true });
  });
  q('.so-next').addEventListener('click', () => {
    if (s.result === 'grew') s.note = `Dün: ${cause(s.weather, 'grew', false)}, büyüdü.`;
    else { s.plant = (s.plant + 1) % t.flowers.length; s.spared = false; s.note = 'İlk günü, bugün ölmez.'; }
    const fresh = s.result !== 'grew';
    s.result = null;
    s.watered = false;
    render();
    say(fresh ? 'planted' : 'day');
    q('.so-water').focus({ preventScroll: true });
  });
  play.show();
}

// Ana ekrandan sulama (WaterActivity.kt): emzik çiçeğin üstünde 1,2 sn kalınca sulanır; kap parmağı izler, bırakınca yerine döner.
for (const home of all('[data-so-drag]')) {
  const t = JSON.parse(home.dataset.soDrag);
  const q = (selector) => home.querySelector(selector);
  const [can, art, place, pill, meter, time, auto] = ['.so-hand', '.so-hand canvas', '.so-place', '.so-pill', '.so-meter i', '.so-meter span', '.so-auto'].map(q);
  const drops = all('.so-drop', home);
  let done = false;
  const play = player(place.querySelector('canvas'), (frame) => scene({ plant: 'gerbera', pot: 'classic', cols: 43, frame, bare: true, wet: done }), 450, 3);
  let x = 0; let y = 0; let grab = null; let guided = false; let angle = 0; let poured = 0; let doneAt = 0; let last = 0; let loop = 0;
  const text = () => {
    meter.style.width = `${Math.min(100, poured / 12)}%`;
    time.textContent = fill(t.time, { n: (Math.min(1200, poured) / 1000).toFixed(1).replace('.', t.comma) });
  };
  const finish = () => {
    done = true;
    doneAt = performance.now();
    grab = null;
    pill.textContent = 'Sulandı';
    auto.textContent = t.again;
    auto.removeAttribute('aria-disabled');
    if (document.activeElement === can) auto.focus({ preventScroll: true });
    home.querySelector('.so-say').textContent = t.done;
    play.show();
  };
  const step = (now) => {
    loop = 0;
    const passed = last ? Math.min(now - last, 50) : 0;
    last = now;
    const area = place.getBoundingClientRect();
    const box = can.getBoundingClientRect();
    const unit = area.height / 40;
    const spout = box.left - area.left - area.width / 2;
    const middle = box.top + box.height / 2 - area.top;
    const over = spout > -14 * unit && spout < 16 * unit && middle > -30 * unit && middle < 20 * unit;
    const pouring = !doneAt && (grab || guided) && over;
    if (pouring) { poured += passed; if (poured >= 1200) finish(); }
    const ease = Math.min(1, passed / 90);
    angle += ((pouring || doneAt ? -35 : 0) - angle) * ease;
    if (guided && !doneAt) {
      // Emzik çiçeğin ortasına, kap saksıdan yukarı.
      x += (-(spout) + 4 * unit) * ease * .35;
      y += (6 * unit - middle) * ease * .35;
    } else if (!grab && !doneAt) { x -= x * ease; y -= y * ease; }
    can.style.transform = `translate(${x}px, ${y}px)`;
    art.style.transform = `rotate(${angle}deg)`;
    const flowing = pouring || doneAt && now - doneAt < 250;
    pill.hidden = !!pouring;
    drops.forEach((drop, i) => {
      drop.hidden = !flowing;
      if (!flowing) return;
      const from = middle + box.height * .3;
      const to = Math.max(25 * unit, from + unit);
      drop.style.transform = `translate(${area.width / 2 + spout + (i % 3) * 1.6 * unit}px, ${from + (to - from) * ((now / 420 + i / 9) % 1)}px)`;
    });
    text();
    if (doneAt && now - doneAt > 900) { can.classList.add('is-gone'); pill.hidden = true; return; }
    if (grab || guided || doneAt || Math.abs(x) + Math.abs(y) > .5 || Math.abs(angle) > .5) wake();
    else { x = y = angle = 0; last = 0; can.style.transform = art.style.transform = ''; }
  };
  const wake = () => { if (!loop) loop = requestAnimationFrame(step); };
  can.addEventListener('pointerdown', (event) => {
    if (done) return;
    can.setPointerCapture(event.pointerId);
    grab = [event.clientX - x, event.clientY - y];
    last = 0;
    wake();
  });
  can.addEventListener('pointermove', (event) => { if (grab) { x = event.clientX - grab[0]; y = event.clientY - grab[1]; } });
  for (const type of ['pointerup', 'pointercancel']) can.addEventListener(type, () => { grab = null; });
  const guide = () => {
    if (guided && !done) return;
    if (done) {
      done = guided = false;
      x = y = angle = poured = doneAt = last = 0;
      can.classList.remove('is-gone');
      can.style.transform = art.style.transform = '';
      pill.hidden = false;
      pill.textContent = 'Kabı çiçeğe sürükle';
      auto.textContent = t.auto;
      home.querySelector('.so-say').textContent = '';
      text();
      play.show();
    } else if (still()) { poured = 1200; finish(); text(); can.classList.add('is-gone'); } else { guided = true; auto.setAttribute('aria-disabled', 'true'); last = 0; wake(); }
  };
  auto.addEventListener('click', guide);
  can.addEventListener('click', (event) => { if (!event.detail && !done) guide(); });
}

// Ortak çiçek: solda gerçekte kimin suladığı, uygulamada yalnız sonuç (outcomeOf, causeOf shared).
for (const group of all('[data-so-group]')) {
  const t = JSON.parse(group.dataset.soGroup);
  const members = all('.so-member', group);
  const picks = all('.so-pick', group);
  const canvas = group.querySelector('.so-window canvas:not(.so-border)');
  let weather = 'sun';
  let result = 'grew';
  const play = player(canvas, (frame) => scene({ plant: 'tulip', pot: 'cat', standing: 'elephant', cols: 60, frame, weather, night: true, dead: result === 'grew' ? null : result }));
  const render = () => {
    const count = members.filter((button) => button.getAttribute('aria-pressed') === 'true').length;
    result = outcome(weather, count, members.length);
    group.querySelector('.so-verdict').textContent = `Lokum ${LABEL[result]}`;
    group.querySelector('.so-streak').textContent = result === 'grew' ? '13 gün' : '12 gün';
    group.querySelector('.so-cause').textContent = `${cause(weather, result, true)}. ${result === 'grew' ? 'Bugün 13. günü.' : '12 gün yaşadı.'}`;
    group.querySelector('.so-say').textContent = fill(t.say, { n: count, need: t.need[need(weather, members.length)], result: t.result[result] });
    play.show();
  };
  members.forEach((button) => button.addEventListener('click', () => { button.setAttribute('aria-pressed', button.getAttribute('aria-pressed') !== 'true'); render(); }));
  picks.forEach((button) => button.addEventListener('click', () => { weather = button.dataset.w; press(picks, button); render(); }));
}

// Görünüm atölyesi: sekmeler, seçimler ve pencerede widget'ın kendisi (LookPage.kt, WidgetPage.kt).
for (const look of all('[data-so-look]')) {
  const s = JSON.parse(look.dataset.soLook);
  const box = look.querySelector('.so-w');
  const [view, edge] = ['.so-w-scene', '.so-border'].map((selector) => box.querySelector(selector));
  const hand = box.querySelector('.so-w-can');
  let model;
  const play = player(view, (frame) => model.draw(frame), 450, 3);
  const render = () => {
    s.box = isDark() ? '#343056' : '#fdf9ff';
    model = widget(s);
    box.style.setProperty('--edge', model.edge);
    box.dataset.soft = model.soft;
    box.querySelector('.so-w-name').hidden = !s.name;
    box.querySelector('.so-w-day').hidden = !s.day;
    hand.hidden = !s.show;
    paint(hand, picture(CANS, s.can));
    edge.hidden = !model.border;
    if (model.border) paint(edge, model.border);
    const corners = look.querySelector('.so-corners');
    const hasCorner = s.frame !== 'none' || s.back !== 'clear' || s.name || s.day;
    corners.classList.toggle('is-off', !hasCorner);
    all('button', corners).forEach((button) => { button.disabled = !hasCorner; });
    play.show();
  };
  const tabs = all('[role="tab"]', look);
  const panels = all('[role="tabpanel"]', look);
  const open = (tab, focus) => {
    tabs.forEach((item) => { item.setAttribute('aria-selected', item === tab); item.tabIndex = item === tab ? 0 : -1; });
    panels.forEach((panel) => { panel.hidden = panel.id !== tab.getAttribute('aria-controls'); });
    if (focus) tab.focus();
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => open(tab));
    tab.addEventListener('keydown', (event) => {
      const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[event.key];
      if (to === undefined) return;
      event.preventDefault();
      open(tabs[(to + tabs.length) % tabs.length], true);
    });
  });
  all('[data-pick]', look).forEach((button) => button.addEventListener('click', () => {
    const [key, value] = button.dataset.pick.split(':');
    s[key] = key === 'sharp' ? value === '1' : value;
    press(all(`[data-pick^="${key}:"]`, look), button);
    render();
  }));
  all('input', look).forEach((input) => input.addEventListener('change', () => { s[input.name] = input.checked; render(); }));
  refreshers.push(render);
  render();
}

// Şehir araması: sonuçlar uygulamadaki listeden; kalan süre şehrin kendi saatiyle hesaplanır (Game.kt gameDay, timeLeft).
for (const city of all('[data-so-city]')) {
  const picks = all('.so-query', city);
  const show = (button) => {
    const results = JSON.parse(button.dataset.results);
    city.querySelector('.so-typed').textContent = button.textContent.trim();
    city.querySelector('.so-found').replaceChildren(...results.map((label) => Object.assign(document.createElement('li'), { textContent: label })));
    const parts = new Intl.DateTimeFormat('en-GB', { timeZone: button.dataset.zone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date()).split(':').map(Number);
    const now = parts[0] * 60 + parts[1];
    const left = (21 * 60 - now + 1440) % 1440 || 1440;
    city.querySelector('.so-where').textContent = `${button.dataset.city}, ${now >= 1260 ? 'yarın' : 'bugün'}`;
    city.querySelector('.so-left').textContent = `${[[Math.floor(left / 60), 'sa'], [left % 60, 'dk']].filter(([n]) => n).map((pair) => pair.join(' ')).join(' ')} kaldı`;
  };
  picks.forEach((button) => button.addEventListener('click', () => { press(picks, button); show(button); }));
  show(picks[0]);
}

// Kürek: 14 karede söker, boş saksı kalır.
for (const dig of all('[data-so-dig]')) {
  const button = dig.querySelector('.so-tool');
  const again = dig.querySelector('.so-next');
  const t = JSON.parse(dig.dataset.soDig);
  let gone = false;
  const draw = (frame, extra) => scene({ plant: gone ? null : 'sunflower', pot: 'bucket', cols: 60, frame, ...extra });
  const play = player(dig.querySelector('canvas'), draw);
  const set = (value) => {
    gone = value;
    dig.classList.toggle('is-dug', gone);
    dig.querySelector('.so-verdict').textContent = gone ? 'Biber söküldü' : 'Biber';
    dig.querySelector('.so-cause').textContent = gone ? '12 gün yaşadı.' : '12 gündür yaşıyor';
    button.disabled = gone;
    again.disabled = !gone;
    dig.querySelector('.so-say').textContent = gone ? t.dug : '';
  };
  button.addEventListener('click', () => { button.disabled = true; play.once(14, (frame) => scene({ plant: 'sunflower', pot: 'bucket', cols: 60, frame, digging: true }), () => {
    const here = document.activeElement === document.body || dig.contains(document.activeElement);
    set(true);
    if (here) again.focus({ preventScroll: true });
  }); });
  again.addEventListener('click', () => { set(false); play.show(); button.focus({ preventScroll: true }); });
}
})(typeof window === 'undefined' ? globalThis : window);
