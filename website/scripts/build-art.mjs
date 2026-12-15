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

  const road = poly([p(-22, 0), p(30, 0), p(30, 4), p(-22, 4)], '#1b2629')
    + poly([p(-22, -1.1), p(30, -1.1), p(30, 0), p(-22, 0)], '#2a383b') + poly([p(-22, 4), p(30, 4), p(30, 5.1), p(-22, 5.1)], '#2a383b');
  let dashes = '';
  for (let x = -20; x < 30; x += 1.8) dashes += poly([p(x, 1.94), p(x + 0.9, 1.94), p(x + 0.9, 2.06), p(x, 2.06)], '#59676a');
  const cone = poly([p(3, 1.5), p(3, 2.6), p(11.5, 4), p(11.5, 0)], 'url(#beam)');
  const [rx, ry] = p(8.6, 1.9, 0.3);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="beam" gradientUnits="userSpaceOnUse" x1="${p(3, 2)[0]}" y1="${p(3, 2)[1]}" x2="${p(11.5, 2)[0]}" y2="${p(11.5, 2)[1]}"><stop stop-color="#ffd48a" stop-opacity=".62"/><stop offset="1" stop-color="#ffd48a" stop-opacity="0"/></linearGradient>
<radialGradient id="fog"><stop stop-color="#93aaa9" stop-opacity=".5"/><stop offset="1" stop-color="#93aaa9" stop-opacity="0"/></radialGradient>
<linearGradient id="dusk" x2="0" y2="1"><stop stop-color="#0e1719" stop-opacity=".82"/><stop offset=".4" stop-color="#0e1719" stop-opacity="0"/><stop offset=".8" stop-color="#0e1719" stop-opacity="0"/><stop offset="1" stop-color="#0e1719" stop-opacity=".9"/></linearGradient>
</defs>
<style>
.fog{animation:drift 24s ease-in-out infinite alternate}.fog+.fog{animation-duration:33s;animation-direction:alternate-reverse}
@keyframes drift{from{transform:translateX(-90px)}to{transform:translateX(110px)}}
.walk{animation:walk 2.6s ease-in-out infinite alternate}.w1{animation-duration:3.3s}.w2{animation-duration:2.1s}
@keyframes walk{to{transform:translate(-9px,-5px)}}
.convoy{animation:idle .5s ease-in-out infinite alternate}@keyframes idle{to{transform:translateY(-1px)}}
.sight{animation:aim 9s ease-in-out infinite}@keyframes aim{0%,100%{transform:none}35%{transform:translate(46px,22px)}65%{transform:translate(-30px,-24px)}}
.lit{animation:flick 7s steps(1) infinite}@keyframes flick{0%,91%,95%{opacity:1}92%,96%{opacity:.35}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
<rect width="1600" height="1000" fill="#172225"/>
${road}${dashes}${cone}
${items.sort((a, b) => a[0] - b[0]).map(([, svg]) => svg).join('\n')}
<ellipse class="fog" cx="420" cy="250" rx="640" ry="190" fill="url(#fog)"/><ellipse class="fog" cx="1260" cy="690" rx="620" ry="170" fill="url(#fog)"/>
<rect width="1600" height="1000" fill="url(#dusk)"/>
<g class="sight" fill="none" stroke="#f4ede2" stroke-width="2.5"><circle cx="${rx}" cy="${ry}" r="64" stroke-dasharray="70 30.5" opacity=".9"/><path d="M${rx - 96} ${ry}h44M${rx + 52} ${ry}h44M${rx} ${ry - 96}v44M${rx} ${ry + 52}v44"/><circle cx="${rx}" cy="${ry}" r="3.5" fill="#e3402f" stroke="none"/></g>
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
  // Altıncı satırda iki boşluk var; düşen parça satırı tamamlar.
  const board = ['........', '.0......', '00...33.', '.....3..', '2.......', '22..4...', '', '1155.044'];
  let cells = '';
  for (let row = 0; row < 8; row += 1) for (let col = 0; col < 8; col += 1) cells += `<rect x="${ox + col * size + 2}" y="${oy + row * size + 2}" width="${size - 4}" height="${size - 4}" rx="9" fill="#213633"/>`;
  const fixed = board.map((line, row) => [...line].map((c, col) => (c === '.' ? '' : at(col, row, Number(c)))).join('')).join('');
  const full = [[0, 1], [1, 1], [2, 5], [5, 2], [6, 2], [7, 0]].map(([col, c]) => at(col, 6, c)).join('');
  const piece = at(3, 6, 5) + at(4, 6, 5) + at(3, 5, 5);
  const tray = [[[0, 0], [1, 0], [2, 0], [1, 1]], [[0, 0], [0, 1], [1, 1]], [[0, 0], [1, 0], [0, 1], [1, 1]]]
    .map((shape, i) => shape.map(([c, r]) => tile(78 + i * 178 + c * 36, 622 + r * 36, [3, 2, 0][i], 36)).join('')).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 760">
<style>
.piece{animation:drop 6s cubic-bezier(.2,.8,.2,1) infinite}.row,.piece{transform-box:fill-box;transform-origin:center}
@keyframes drop{0%{transform:translate(70px,-250px);opacity:0}8%{opacity:1}30%,62%{transform:none;opacity:1}70%,100%{transform:none;opacity:0}}
.row{animation:clear 6s ease-in infinite}@keyframes clear{0%,52%{opacity:1;transform:none}57%{opacity:1;transform:scaleY(1.12)}68%,93%{opacity:0;transform:scaleY(.1)}100%{opacity:1;transform:none}}
.flash{opacity:0;animation:flash 6s ease-out infinite}@keyframes flash{0%,49%{opacity:0}53%{opacity:.9}66%,100%{opacity:0}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
<rect width="600" height="760" rx="40" fill="#263d3b"/><rect x="38" y="38" width="524" height="524" rx="20" fill="#142524"/>
${cells}${fixed}<g class="row">${full}</g><g class="piece">${piece}</g>
<rect class="flash" x="${ox}" y="${oy + 6 * size}" width="${8 * size}" height="${size}" rx="9" fill="#effff1"/>
${tray}
</svg>
`;
}

function engine() {
  const p = iso(40, 450, 150);
  const plane = (z, fill, stroke, extra = '', cls = '') => `<g class="${cls}">${poly([p(0, 0, z), p(8, 0, z), p(8, 8, z), p(0, 8, z)], fill, ` stroke="${stroke}" stroke-width="2"`)}${extra}</g>`;
  const label = (z, text, fill) => { const [x, y] = p(0, 8, z); return `<text transform="matrix(.866 .5 0 1 ${x + 14} ${y - 2})" font-family="Archivo,system-ui,sans-serif" font-size="24" font-weight="700" fill="${fill}">${text}</text>`; };
  let grid = '';
  for (let i = 1; i < 8; i += 1) grid += `<path d="M${p(i, 0).join(' ')}L${p(i, 8).join(' ')}M${p(0, i).join(' ')}L${p(8, i).join(' ')}" stroke="#5a2723" stroke-width="1.5"/>`;
  const sprites = [[1, 1, 2, '#e3402f'], [4, 2, 1.4, '#f4ede9'], [2, 5, 1.4, '#f4ede9'], [5.2, 4.8, 2, '#b72c25']]
    .map(([x, y, s, c]) => poly([p(x, y, 4), p(x + s, y, 4), p(x + s, y + s, 4), p(x, y + s, 4)], c)).join('');
  const blocks = [[1, 1, 2, 1.2, '#e3402f'], [4, 2, 1.4, 2, '#f4ede9'], [2, 5, 1.4, 0.8, '#f4ede9'], [5.2, 4.8, 2, 1.5, '#b72c25']]
    .map(([x, y, s, h, c]) => { const dark = { '#e3402f': ['#b72c25', '#8c211c'], '#f4ede9': ['#cbbfba', '#a3958f'], '#b72c25': ['#8c211c', '#661713'] }[c]; return box(p, x, y, s, s, h, [c, ...dark], 8); }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="60 -260 780 800">
<style>.a,.b{animation:lift 5s ease-in-out infinite alternate}.b{animation-duration:5s;--y:-22px}.a{--y:-11px}@keyframes lift{to{transform:translateY(var(--y))}}@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style>
${plane(0, '#251210', '#7c302a', grid + label(0, 'core · platform', '#d9a9a3'))}
${plane(4, 'rgba(60,24,21,.86)', '#a5382f', sprites + label(4, 'render', '#f0c5bf'), 'a')}
${plane(8, 'rgba(84,30,26,.72)', '#e3402f', blocks + label(8, 'scene · physics', '#ffe1dc'), 'b')}
</svg>
`;
}

await writeFile(new URL('last-hope.svg', out), lastHope());
await writeFile(new URL('blok-bulmaca.svg', out), blokBulmaca());
await writeFile(new URL('am0-engine.svg', out), engine());
