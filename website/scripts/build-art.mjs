// Oyun ve motor çizimlerini üretir: node scripts/build-art.mjs
// Ekran görüntüsü olmayan projeler için özgün SVG. Çıktılar brand/art/ altında commit edilir.
import { mkdir, writeFile } from 'node:fs/promises';

const out = new URL('../brand/art/', import.meta.url);
await mkdir(out, { recursive: true });

let seed = 11;
const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const n = (value) => Number(value.toFixed(1));

// İzometrik yardımcılar
const iso = (unit, ox, oy) => (x, y, z = 0) => [n(ox + (x - y) * unit * 0.866), n(oy + (x + y) * unit * 0.5 - z * unit)];
const poly = (points, fill, extra = '') => `<path d="M${points.map((p) => p.join(' ')).join('L')}Z" fill="${fill}"${extra}/>`;
function box(p, x, y, w, d, h, [top, left, right], z = 0) {
  return poly([p(x, y, z + h), p(x + w, y, z + h), p(x + w, y + d, z + h), p(x, y + d, z + h)], top)
    + poly([p(x, y + d, z + h), p(x + w, y + d, z + h), p(x + w, y + d, z), p(x, y + d, z)], left)
    + poly([p(x + w, y, z + h), p(x + w, y + d, z + h), p(x + w, y + d, z), p(x + w, y, z)], right);
}

function lastHope() {
  const p = iso(46, 800, 250);
  const items = [];
  const add = (depth, svg) => items.push([depth, svg]);
  const shades = [['#34464a', '#1c282c', '#131c20'], ['#3c4b4c', '#222e31', '#161f22'], ['#2c3d43', '#18242a', '#10191d']];

  // Sokak boyunca binalar (yol: y 0..4)
  for (const [side, rows] of [[-5.4, 3], [-10.6, 2], [5.4, 3]]) {
    for (let x = -13; x < 20; x += 5.2) {
      const w = 3.6 + random() * 0.9;
      const near = side > 0;
      const h = near ? 0.5 + random() * 0.8 : 2.6 + random() * 3.6;
      const c = shades[Math.floor(random() * shades.length)];
      let svg = box(p, x, side, w, 4.1, h, c);
      svg += box(p, x + 0.6, side + 0.7, 1, 1, 0.45, c, h);
      for (let floor = 0.7; floor < h - 0.5; floor += 0.95) {
        for (let wx = 0.45; wx < w - 0.6; wx += 0.85) {
          const lit = random() > 0.9;
          svg += poly([p(x + wx, side + 4.1, floor), p(x + wx + 0.45, side + 4.1, floor), p(x + wx + 0.45, side + 4.1, floor + 0.5), p(x + wx, side + 4.1, floor + 0.5)], lit ? '#e8a454' : '#0d1518', lit ? ' class="lit"' : '');
        }
      }
      add(x + side, svg);
    }
  }

  // Terk edilmiş araçlar
  for (const [x, y, c] of [[-4, 0.2, ['#5a4a42', '#33302d', '#252322']], [7.6, 3.1, ['#3f5157', '#26343a', '#1a252a']], [11, 0.4, ['#4c4f4b', '#2d302e', '#1f2221']]]) {
    add(x + y + 1.5, box(p, x, y, 1.7, 0.8, 0.36, c) + box(p, x + 0.4, y + 0.08, 0.8, 0.64, 0.28, ['#151f23', '#101a1d', '#0c1417'], 0.36));
  }

  // Zırhlı kara üssü
  const hull = ['#8d8a72', '#55543f', '#3d3d2f'];
  add(4.6, `<g class="convoy">${box(p, 0, 1.15, 3.1, 1.7, 0.4, ['#2b2c26', '#1b1c18', '#141512'])}${box(p, 0.1, 1.25, 2.9, 1.5, 0.5, hull, 0.4)}${box(p, 0.7, 1.45, 1.3, 1.1, 0.42, ['#a3a085', '#62604a', '#474736'], 0.9)}${box(p, 1.9, 1.9, 1.5, 0.16, 0.14, ['#6c6a55', '#414031', '#2e2e24'], 1.05)}${[1.45, 2.4].map((y) => poly([p(3, y, 0.62), p(3, y + 0.25, 0.62), p(3, y + 0.25, 0.78), p(3, y, 0.78)], '#ffe2ac')).join('')}</g>`);

  // Sürü
  const horde = [[7, 1.2], [7.5, 2.1], [8.2, 1.4], [8.4, 2.6], [9.1, 1.9], [9.6, 1.1], [9.8, 2.9], [10.5, 2.1], [6.6, 2.9]];
  horde.forEach(([x, y], index) => {
    const [cx, cy] = p(x, y);
    add(x + y, `<g class="walk w${index % 3}"><ellipse cx="${cx}" cy="${cy}" rx="11" ry="5" fill="#05090a" opacity=".6"/><path d="M${cx - 6} ${cy}l2-17q-7 1-9 7l-2-1q2-10 10-12q-1-9 5-9t5 8q8 1 9 11l-3 1q-1-6-5-7l3 19h-4l-3-11l-3 11z" fill="#0c1314"/><path d="M${cx + 1} ${cy - 22}l1 9" stroke="#e0702f" stroke-width="1.6"/></g>`);
  });

  // Uzak kaldırımda elektrik direkleri (Japonya kavşağı); teller sıralamadan sonra çizilir.
  const poleY = -0.6;
  const poleXs = [-12.5, -5, 2.5, 10, 17.5];
  const top = 3.3;
  poleXs.forEach((x) => {
    const [bx, by] = p(x, poleY);
    const [tx, ty] = p(x, poleY, top + 0.25);
    const arm = [p(x, poleY - 0.45, top), p(x, poleY + 0.45, top)];
    let lamp = '';
    if (x === 2.5) {
      const [ax, ay] = p(x, poleY, 2.7);
      const [hx, hy] = p(x, poleY + 0.55, 2.62);
      lamp = `<path d="M${ax} ${ay}L${hx} ${hy}" stroke="#0b1315" stroke-width="3" stroke-linecap="round"/><circle cx="${hx}" cy="${hy + 3}" r="3.2" fill="#cfe3df"/>`;
    }
    add(x + poleY, `<path d="M${bx} ${by}L${tx} ${ty}" stroke="#0b1315" stroke-width="5" stroke-linecap="round"/><path d="M${arm[0].join(' ')}L${arm[1].join(' ')}" stroke="#0b1315" stroke-width="3.5" stroke-linecap="round"/>${lamp}`);
  });
  let wires = '';
  for (let i = 0; i < poleXs.length - 1; i += 1) {
    for (const dy of [-0.38, 0.38]) {
      const [ax, ay] = p(poleXs[i], poleY + dy, top);
      const [bx, by] = p(poleXs[i + 1], poleY + dy, top);
      wires += `<path d="M${ax} ${ay}Q${n((ax + bx) / 2)} ${n((ay + by) / 2 + 34)} ${bx} ${by}" stroke="#0a1113" stroke-width="1.4" fill="none" opacity=".85"/>`;
    }
  }

  const road = poly([p(-22, 0), p(30, 0), p(30, 4), p(-22, 4)], '#1b2629')
    + poly([p(-22, -1.1), p(30, -1.1), p(30, 0), p(-22, 0)], '#2a383b') + poly([p(-22, 4), p(30, 4), p(30, 5.1), p(-22, 5.1)], '#2a383b');
  let dashes = '';
  for (let x = -20; x < 30; x += 1.8) if (x < -9.5 || x > -6.5) dashes += poly([p(x, 1.94), p(x + 0.9, 1.94), p(x + 0.9, 2.06), p(x, 2.06)], '#59676a');
  // Yaya geçidi: kavşağa yaklaşan araç onu geçmiş
  for (let y = 0.25; y < 3.8; y += 0.6) dashes += poly([p(-9.2, y), p(-7.4, y), p(-7.4, y + 0.32), p(-9.2, y + 0.32)], '#3c4a4c');
  const cone = `<g class="beam">${poly([p(3, 1.5), p(3, 2.6), p(11.5, 4), p(11.5, 0)], 'url(#beam)')}</g>`;
  const [gx, gy] = p(7.4, 2);
  const [lx, ly] = p(2.5, 0.2);
  const pools = `<ellipse class="beam" cx="${gx}" cy="${gy}" rx="190" ry="84" fill="url(#pool)"/><ellipse cx="${lx}" cy="${ly}" rx="150" ry="62" fill="url(#lamp)"/>`;
  const [rx, ry] = p(8.6, 1.9, 0.3);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="beam" gradientUnits="userSpaceOnUse" x1="${p(3, 2)[0]}" y1="${p(3, 2)[1]}" x2="${p(11.5, 2)[0]}" y2="${p(11.5, 2)[1]}"><stop stop-color="#ffd48a" stop-opacity=".62"/><stop offset="1" stop-color="#ffd48a" stop-opacity="0"/></linearGradient>
<radialGradient id="fog"><stop stop-color="#93aaa9" stop-opacity=".5"/><stop offset="1" stop-color="#93aaa9" stop-opacity="0"/></radialGradient>
<radialGradient id="pool"><stop stop-color="#ffd48a" stop-opacity=".2"/><stop offset="1" stop-color="#ffd48a" stop-opacity="0"/></radialGradient>
<radialGradient id="lamp"><stop stop-color="#bcd8d4" stop-opacity=".16"/><stop offset="1" stop-color="#bcd8d4" stop-opacity="0"/></radialGradient>
<radialGradient id="haze" cy="0"><stop stop-color="#3a4e50" stop-opacity=".7"/><stop offset="1" stop-color="#3a4e50" stop-opacity="0"/></radialGradient>
<radialGradient id="edge" r=".75"><stop offset=".55" stop-color="#091012" stop-opacity="0"/><stop offset="1" stop-color="#091012" stop-opacity=".75"/></radialGradient>
<linearGradient id="dusk" x2="0" y2="1"><stop stop-color="#0e1719" stop-opacity=".78"/><stop offset=".38" stop-color="#0e1719" stop-opacity="0"/><stop offset=".8" stop-color="#0e1719" stop-opacity="0"/><stop offset="1" stop-color="#0e1719" stop-opacity=".88"/></linearGradient>
</defs>
<style>
.fog{animation:drift 30s cubic-bezier(.45,0,.55,1) infinite alternate}.mid{animation-duration:38s;animation-direction:alternate-reverse}.near{animation-duration:24s;animation-delay:-8s}
@keyframes drift{from{transform:translateX(-80px)}to{transform:translateX(100px)}}
.walk{animation:walk 3s cubic-bezier(.45,0,.55,1) infinite alternate}.w1{animation-duration:3.6s;animation-delay:-1.2s}.w2{animation-duration:2.7s;animation-delay:-.7s}
@keyframes walk{50%{transform:translate(-4.5px,-3.6px)}to{transform:translate(-9px,-5px)}}
.convoy{animation:idle 1.1s ease-in-out infinite alternate}@keyframes idle{to{transform:translateY(-.8px)}}
.beam{animation:breathe 5s ease-in-out infinite alternate}@keyframes breathe{from{opacity:.86}to{opacity:1}}
.sight{animation:aim 11s cubic-bezier(.45,0,.55,1) infinite}@keyframes aim{0%,10%,100%{transform:none}36%,46%{transform:translate(46px,22px)}70%,78%{transform:translate(-30px,-24px)}}
.ring{transform-box:fill-box;transform-origin:center;animation:turn 22s linear infinite}@keyframes turn{to{transform:rotate(360deg)}}
.lit{animation:flick 8s steps(1) infinite}@keyframes flick{0%,91%,95%{opacity:1}92%,96%{opacity:.45}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
<rect width="1600" height="1000" fill="#172225"/>
<ellipse cx="800" cy="0" rx="1000" ry="420" fill="url(#haze)"/>
${road}${dashes}${pools}${cone}
${items.sort((a, b) => a[0] - b[0]).map(([, svg]) => svg).join('\n')}
${wires}
<ellipse class="fog" cx="760" cy="150" rx="920" ry="210" fill="url(#fog)"/>
<ellipse class="fog mid" cx="420" cy="420" rx="640" ry="170" fill="url(#fog)" opacity=".8"/>
<ellipse class="fog near" cx="1220" cy="820" rx="700" ry="160" fill="url(#fog)" opacity=".55"/>
<rect width="1600" height="1000" fill="url(#dusk)"/><rect width="1600" height="1000" fill="url(#edge)"/>
<g class="sight" fill="none" stroke="#f4ede2" stroke-width="2.5"><circle class="ring" cx="${rx}" cy="${ry}" r="64" stroke-dasharray="70 30.5" opacity=".9"/><path d="M${rx - 96} ${ry}h44M${rx + 52} ${ry}h44M${rx} ${ry - 96}v44M${rx} ${ry + 52}v44" stroke-linecap="round"/><circle cx="${rx}" cy="${ry}" r="3.5" fill="#e3402f" stroke="none"/></g>
</svg>
`;
}

function blokBulmaca() {
  // Renkler oyunun "Gece" temasından (scripts/game.gd)
  const tiles = ['#8db9a1', '#df8d69', '#8eafba', '#bba7bc', '#db9b87', '#e8be69'];
  const size = 62;
  const ox = 52;
  const oy = 52;
  const tile = (x, y, c, s = size) => `<rect x="${x + 2}" y="${y + 2}" width="${s - 4}" height="${s - 4}" rx="${s / 7}" fill="${tiles[c]}"/><path d="M${x + s * 0.2} ${y + s * 0.2}h${s * 0.6}" stroke="#fff" stroke-opacity=".38" stroke-width="${s / 14}" stroke-linecap="round"/>`;
  const at = (col, row, c) => tile(ox + col * size, oy + row * size, c);
  // Tek kural akışı (7 sn): tepsideki L parça sürüklenir, (3,5)+(3,6)+(4,6) hücrelerine oturur,
  // yalnız dolan 6. satır silinir; (3,5) yerinde kalır (blok bulmacada üstteki hücre düşmez).
  // Başka satır/sütun dolmaz. Döngü sonunda parça söner, satır geri gelir, parça tepsiye döner.
  const board = ['........', '.0......', '00...33.', '.....3..', '2.......', '22..4...', '', '1155.044'];
  let cells = '';
  for (let row = 0; row < 8; row += 1) for (let col = 0; col < 8; col += 1) cells += `<rect x="${ox + col * size + 2}" y="${oy + row * size + 2}" width="${size - 4}" height="${size - 4}" rx="9" fill="#213633"/>`;
  const fixed = board.map((line, row) => [...line].map((c, col) => (c === '.' ? '' : at(col, row, Number(c)))).join('')).join('');
  const full = [[0, 1], [1, 1], [2, 5], [5, 2], [6, 2], [7, 0]].map(([col, c]) => at(col, 6, c)).join('');
  // Parça tepsinin orta yuvasındaki L ile aynı şekil ve renk; tahtadaki konumundan küçültülerek tepsiye taşınır.
  const piece = `<g class="row prow">${at(3, 6, 2) + at(4, 6, 2)}</g>${at(3, 5, 2)}`;
  const tray = [[[0, 0], [1, 0], [2, 0], [1, 1]], null, [[0, 0], [1, 0], [0, 1], [1, 1]]]
    .map((shape, i) => (shape ? shape.map(([c, r]) => tile(78 + i * 178 + c * 36, 622 + r * 36, [3, 2, 0][i], 36)).join('') : '')).join('');
  const [px, py] = [ox + 3 * size, oy + 5 * size];
  // Ölçek orijini (0,0); (px,py) köşesi tepsideki yuvaya oturacak şekilde öteleme hesaplanır.
  const place = (s, x, y) => `translate(${n(x - s * px)}px,${n(y - s * py)}px) scale(${n(s * 100) / 100})`;
  const home = place(36 / size, 78 + 178, 622);
  const lift = place(0.66, 78 + 178 - 6, 622 - 16);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 760">
<style>
.piece{transform:${home};animation:drag 7s infinite}
@keyframes drag{0%,12%{transform:${home};opacity:1;animation-timing-function:cubic-bezier(.3,0,.2,1)}16%{transform:${lift};animation-timing-function:cubic-bezier(.4,0,.2,1)}31%{transform:translate(0,-6px) scale(1)}35%,86%{transform:translate(0,0) scale(1);opacity:1}90%{transform:translate(0,0) scale(1);opacity:0}90.1%{transform:${home};opacity:0}100%{transform:${home};opacity:1}}
.row{transform-box:fill-box;transform-origin:center;animation:clear 7s infinite}
@keyframes clear{0%,37%{opacity:1;transform:scaleY(1)}40%{opacity:1;transform:scaleY(1.04);animation-timing-function:ease-in}48%,90%{opacity:0;transform:scaleY(.1)}90.1%{opacity:0;transform:scaleY(1)}96%,100%{opacity:1;transform:scaleY(1)}}
.prow{animation-name:pclear}
@keyframes pclear{0%,37%{opacity:1;transform:scaleY(1)}40%{opacity:1;transform:scaleY(1.04);animation-timing-function:ease-in}48%,90%{opacity:0;transform:scaleY(.1)}90.1%,100%{opacity:1;transform:scaleY(1)}}
.flash{opacity:0;animation:flash 7s ease-out infinite}@keyframes flash{0%,36%{opacity:0}40%{opacity:.8}50%,100%{opacity:0}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
<rect width="600" height="760" rx="40" fill="#263d3b"/><rect x="38" y="38" width="524" height="524" rx="20" fill="#142524"/>
${cells}${fixed}<g class="row">${full}</g>
${tray}<g class="piece">${piece}</g>
<rect class="flash" x="${ox}" y="${oy + 6 * size}" width="${8 * size}" height="${size}" rx="9" fill="#effff1"/>
</svg>
`;
}

function engine() {
  const p = iso(40, 450, 150);
  const plane = (z, fill, stroke, extra = '', cls = '', width = 2) => `<g class="${cls}">${poly([p(0, 0, z), p(8, 0, z), p(8, 8, z), p(0, 8, z)], fill, ` stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round"`)}${extra}</g>`;
  const label = (z, text, fill) => { const [x, y] = p(0, 8, z); return `<text transform="matrix(.866 .5 0 1 ${x + 14} ${y - 2})" font-family="Archivo,system-ui,sans-serif" font-size="24" font-weight="700" fill="${fill}">${text}</text>`; };
  let grid = '';
  for (let i = 1; i < 8; i += 1) grid += `<path d="M${p(i, 0).join(' ')}L${p(i, 8).join(' ')}M${p(0, i).join(' ')}L${p(8, i).join(' ')}" stroke="#5a2723" stroke-width="1.2"/>`;
  const sprites = [[1, 1, 2, '#e3402f'], [4, 2, 1.4, '#f4ede9'], [2, 5, 1.4, '#f4ede9'], [5.2, 4.8, 2, '#b72c25']]
    .map(([x, y, s, c]) => poly([p(x, y, 4), p(x + s, y, 4), p(x + s, y + s, 4), p(x, y + s, 4)], c)).join('');
  const blocks = [[1, 1, 2, 1.2, '#e3402f'], [4, 2, 1.4, 2, '#f4ede9'], [2, 5, 1.4, 0.8, '#f4ede9'], [5.2, 4.8, 2, 1.5, '#b72c25']]
    .map(([x, y, s, h, c]) => { const dark = { '#e3402f': ['#b72c25', '#8c211c'], '#f4ede9': ['#cbbfba', '#a3958f'], '#b72c25': ['#8c211c', '#661713'] }[c]; return box(p, x, y, s, s, h, [c, ...dark], 8); }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="60 -260 780 800">
<style>.a,.b{animation:lift 6s cubic-bezier(.45,0,.55,1) infinite alternate}.a{--y:-11px}.b{--y:-22px;animation-delay:-.5s}@keyframes lift{to{transform:translateY(var(--y))}}@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style>
${plane(0, '#251210', '#7c302a', grid + label(0, 'core · platform', '#d9a9a3'), '', 1.5)}
${plane(4, 'rgba(60,24,21,.86)', '#a5382f', sprites + label(4, 'render', '#f0c5bf'), 'a', 1.75)}
${plane(8, 'rgba(84,30,26,.72)', '#e3402f', blocks + label(8, 'scene · physics', '#ffe1dc'), 'b')}
</svg>
`;
}

await writeFile(new URL('last-hope.svg', out), lastHope());
await writeFile(new URL('blok-bulmaca.svg', out), blokBulmaca());
await writeFile(new URL('am0-engine.svg', out), engine());
