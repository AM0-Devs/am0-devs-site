// Ürün detay sayfalarındaki görseller (pages/product.mjs). Her biri HTML üretir; etkileşim brand/product.js,
// brand/tilt.js ([data-tilt-gauge], [data-tm-*]) ve brand/sprout.js ([data-sprout-*]) dosyalarında. Görünüm styles/visuals.css.
// Tüm sayılar ve kurallar ürünlerin kaynak kodundan (ayrıntı scripts/project-stories.mjs başında). JS yoksa her görsel
// anlamlı bir durağan hâlde görünür.
import { readFileSync } from 'node:fs';
import { appCopy, productCopy } from './product-copy.mjs';
import { appScreens } from './screens.mjs';
import { productVisuals } from './products/visuals.mjs';
import { engineStack, list, tiltDemo } from './ui.mjs';
export { productVisuals };

new Function(readFileSync(new URL('../brand/sprout.js', import.meta.url), 'utf8'))();
const { plantSvg, stageOf, ACCENT, TYPES } = globalThis.SproutPlant;

const attrJson = (value) => JSON.stringify(value).replaceAll('&', '&amp;').replaceAll("'", '&#39;');
const svgIcon = (d, className = 'vi') => `<svg class="${className}" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const icons = {
  exit: 'M10.09 15.59 11.5 17l5-5-5-5-1.41 1.41L12.67 11H3v2h9.67l-2.58 2.59zM19 3H5a2 2 0 0 0-2 2v4h2V5h14v14H5v-4H3v4a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z',
  help: 'M11 18h2v-2h-2v2zm1-16C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-2.21 0-4 1.79-4 4h2c0-1.1.9-2 2-2s2 .9 2 2c0 2-3 1.75-3 5h2c0-2.25 3-2.5 3-5 0-2.21-1.79-4-4-4z',
  volume: 'M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02z',
  history: 'M13 3a9 9 0 0 0-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42A8.954 8.954 0 0 0 13 21a9 9 0 0 0 0-18zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z',
  globe: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm6.93 6h-2.95a15.65 15.65 0 0 0-1.38-3.56A8.03 8.03 0 0 1 18.93 8zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2s.06 1.34.14 2H4.26zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56A7.99 7.99 0 0 1 5.08 16zm2.95-8H5.08a7.99 7.99 0 0 1 4.33-3.56A15.65 15.65 0 0 0 8.03 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2s.07-1.35.16-2h4.68c.09.65.16 1.32.16 2s-.07 1.34-.16 2zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95a8.03 8.03 0 0 1-4.33 3.56zM16.36 14c.08-.66.14-1.32.14-2s-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z',
  trophy: 'M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94A5.01 5.01 0 0 0 11 15.9V19H7v2h10v-2h-4v-3.1a5.01 5.01 0 0 0 3.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2zM5 8V7h2v3.82C5.84 10.4 5 9.3 5 8zm14 0c0 1.3-.84 2.4-2 2.82V7h2v1z',
  people: 'M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z',
  chevron: 'M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z',
  medal: 'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 2.2 1.1 2.2 2.4.3-1.75 1.7.42 2.4L12 14.65 9.83 15.8l.42-2.4-1.75-1.7 2.4-.3L12 9.2zM7.5 2h9l-2 4.6A7 7 0 0 0 12 6c-.88 0-1.72.16-2.5.46L7.5 2z',
  pause: 'M6 19h4V5H6v14zm8-14v14h4V5h-4z',
  plus: 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z',
  minus: 'M19 13H5v-2h14v2z',
  bell: 'M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z',
  offline: 'M23.64 7c-.45-.34-4.93-4-11.64-4-1.5 0-2.89.19-4.15.48L18.18 13.8 23.64 7zm-6.6 8.22L3.27 1.44 2 2.72l2.05 2.06C1.91 5.76.59 6.82.36 7l11.63 14.49.01.01.01-.01 3.9-4.86 3.32 3.32 1.27-1.27-3.46-3.46z',
  backup: 'M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 0 0 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM14 13v4h-4v-4H7l5-5 5 5h-3z',
  drop: 'M12 2c-5.33 4.55-8 8.48-8 11.8 0 4.98 3.8 8.2 8 8.2s8-3.22 8-8.2c0-3.32-2.67-7.25-8-11.8zm0 18c-3.35 0-6-2.57-6-6.2 0-2.34 1.95-5.44 6-9.14 4.05 3.7 6 6.79 6 9.14 0 3.63-2.65 6.2-6 6.2z',
  flame: 'M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67z',
  wifi: 'M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9zm8 8 3 3 3-3a4.24 4.24 0 0 0-6 0zm-4-4 2 2a7.07 7.07 0 0 1 10 0l2-2C15.14 9.14 8.87 9.14 5 13z',
  check: 'M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z',
};

// Telefon çerçevesinde adıyla seçilmiş uygulama ekranları (ui.mjs phones() ile aynı yapı; brand/screens.js çalışır).
export function phoneSet(slug, language, keys, className = '') {
  const screens = appScreens(slug, language);
  return `<div class="phones${className ? ` ${className}` : ''}">${keys.map((key) => screens.find((screen) => screen.key === key)).map(({ caption, lang, className: screen, html }) => `
      <figure class="phone"><div class="phone-frame"><div class="${screen}" lang="${lang}">
    ${html}
      </div></div><figcaption>${caption}</figcaption></figure>`).join('')}
    </div>`;
}

// Telefon çerçevesi olmadan, büyütülmüş tek ekran: ekranın üst kısmı geniş bir kartta (ekran ölçüleri --dp ile kart
// genişliğine göre büyür). Etkileşim aynı (brand/screens.js).
export function screenZoom(slug, language, key) {
  const { caption, lang, className, html } = appScreens(slug, language).find((screen) => screen.key === key);
  return `<figure class="zoomed"><div class="zoomed-card"><div class="${className}" lang="${lang}">
    ${html}
      </div></div><figcaption>${caption}</figcaption></figure>`;
}

// ---------- TiltMatch ----------
// Yedi bölmeli rakam (uygulamada DSEG7 yazı tipi). Her rakam yedi <i>; hangi bölmenin yanacağını CSS data-d ile seçer.
const segDigit = (d) => `<span class="sg" data-d="${d}">${'abcdefg'.split('').map((s) => `<i class="${s}"></i>`).join('')}</span>`;
export const segClock = (text, attrs = '') => `<span class="seg"${attrs} aria-label="${text}" role="img">${[...text].map((ch) => ch === ':' ? '<span class="sg-colon"></span>' : segDigit(ch)).join('')}</span>`;
const lphone = (inner, className = '') => `<div class="lphone${className ? ` ${className}` : ''}"><div class="lphone-screen">${inner}</div></div>`;

function tiltGauge(ctx) {
  const t = ctx.pc.gauge;
  const players = ctx.copy.home.tilt.players;
  const R = 150;
  const point = (v, r = R) => { const a = (v * 5 * Math.PI) / 180; return [r * Math.sin(a), -r * Math.cos(a)].map((x) => x.toFixed(1)).join(' '); };
  const arc = (a, b, className) => `<path class="${className}" d="M${point(a)}A${R} ${R} 0 0 1 ${point(b)}"/>`;
  const tick = (v, label) => `<g class="tg-tick"><path d="M${point(v, R - 16)}L${point(v, R + 12)}"/><text x="${point(v, R + 32).split(' ')[0]}" y="${point(v, R + 32).split(' ')[1]}">${label}</text></g>`;
  const fmt = (n) => String(n).replace('.', ctx.language === 'en' ? '.' : ',');
  return `<div class="tg" data-tilt-gauge data-text='${attrJson({ states: t.states, players })}' role="group" aria-label="${t.label}">
        <svg class="tg-svg" viewBox="-215 -205 430 226" aria-hidden="true">
          ${arc(-18, -8, 'tg-zone tg-l')}${arc(-8, -3.5, 'tg-zone tg-hy')}${arc(-3.5, 3.5, 'tg-zone tg-n')}${arc(3.5, 8, 'tg-zone tg-hy')}${arc(8, 18, 'tg-zone tg-r')}
          ${tick(-18, '18°')}${tick(-8, '8°')}${tick(-3.5, fmt(3.5) + '°')}${tick(0, '0°')}${tick(3.5, fmt(3.5) + '°')}${tick(8, '8°')}${tick(18, '18°')}
          <g class="tg-needle" style="--a:-10"><path d="M0 0L0 -${R - 4}"/><circle r="9"/></g>
          <text class="tg-deg" x="0" y="-62">−10°</text>
        </svg>
        <div class="tg-front" aria-hidden="true"><div class="tg-phone" style="--a:-10"><i class="tg-glass"></i><i class="tg-ear"></i></div><span class="tg-cap">${t.front}</span></div>
        <div class="tg-turn" aria-live="polite"><span class="tg-p is-on" data-p="0">${players[0]}</span><span class="tg-state" data-state>${t.states.switched.replace('{player}', players[0])}</span><span class="tg-p" data-p="1">${players[1]}</span></div>
        <label class="tg-slider"><span>${t.left}</span><input type="range" min="-18" max="18" step="0.5" value="-10" aria-label="${t.slider}"><span>${t.right}</span></label>
      </div>`;
}

function tiltBackgammon(ctx) {
  const a = ctx.app.tilt;
  const half = (side, on) => `<div class="tm-half tm-${side}${on ? ' is-on' : ''}">${segClock('10:00', ' data-clock')}<small>${a.moves}: 0</small></div>`;
  return `<figure class="tm-figure">
        ${lphone(`<div class="tm tm-bg" data-tm-delay lang="${ctx.ui}">${half('l', false)}${half('r', true)}
          <div class="tm-center"><span class="tm-logo"><img src="${ctx.root}brand/tiltmatch.png" width="64" height="64" alt="">${svgIcon(icons.pause)}</span><span class="tm-ring" style="--d:1"><b>9</b></span></div>
          <span class="tm-score"><b>0</b> – <b>0</b> <small>/ 5</small></span></div>`)}
        <figcaption class="tm-dice"><span class="die" data-n="2"><i></i><i></i></span><span class="die" data-n="6"><i></i><i></i><i></i><i></i><i></i><i></i></span><span><b>${ctx.pc.dice}</b><small>${ctx.pc.diceNote}</small></span></figcaption>
      </figure>`;
}

function tiltPresets(ctx) {
  const a = ctx.app.tilt;
  const badges = ['1', '2', '3', 'm', 'm', 'm'];
  return lphone(`<div class="tm tm-presets" lang="${ctx.ui}">
          <div class="tm-icons" aria-hidden="true">${['exit', 'help', 'volume'].map((name) => `<span class="tm-i tm-i-${name}">${svgIcon(icons[name])}</span>`).join('')}<span class="tm-i tm-i-logo"><img src="${ctx.root}brand/tiltmatch.png" width="40" height="40" alt=""></span>${['history', 'globe', 'trophy'].map((name) => `<span class="tm-i tm-i-${name}">${svgIcon(icons[name])}</span>`).join('')}</div>
          <span class="tm-ghost tm-ghost-l" aria-hidden="true">${segDigit('0')}</span><span class="tm-ghost tm-ghost-r" aria-hidden="true">${segDigit('0')}</span>
          <div class="tm-sheet"><span class="tm-grip" aria-hidden="true"></span><p class="tm-title">${a.presets}</p>
            <span class="tm-tablemode">${svgIcon(icons.people)}<b>${a.table}</b>${svgIcon(icons.chevron)}</span>
            <div class="tm-grid" role="group" aria-label="${a.presets}">${a.presetNames.map((name, index) => `<button type="button" class="tm-preset tm-p${index}" aria-pressed="${index === 1}">${badges[index] === 'm' ? svgIcon(icons.medal) : `<i>${badges[index]}</i>`}${name}</button>`).join('')}</div>
          </div></div>`, 'lphone-tall');
}

function tiltTable(ctx) {
  const a = ctx.app.tilt;
  const seats = [[0, '00:43', 2], [1, '00:43', 0], [2, '00:40', 1], [3, '00:45', 3]];
  return lphone(`<div class="tm tm-table" data-tm-table lang="${ctx.ui}">${seats.map(([index, time, score]) => `
          <div class="tm-seat${index < 2 ? ' is-flipped' : ''}${index === 2 ? ' is-on' : ''}" data-seat="${index}"><span class="tm-seat-in">
            <small class="tm-name">${a.seats[index]}</small>${segClock(time, ' data-clock')}<span class="tm-pts" aria-hidden="true">${svgIcon(icons.minus)}<b>${score}</b>${svgIcon(icons.plus)}</span><i class="tm-bar"></i></span></div>`).join('')}
          <span class="tm-pause" aria-hidden="true">${svgIcon(icons.pause)}</span><span class="tm-exit" aria-hidden="true">${svgIcon(icons.exit)}</span>${a.hand ? `<span class="tm-hand">${a.hand}</span>` : ''}
        </div>`, 'lphone-wide');
}

function tiltExtras(ctx) {
  const [history, winRate] = [ctx.pc.extras.history, ctx.pc.extras.winRate];
  return [
    `<div class="xv xv-count" aria-hidden="true">${svgIcon(icons.volume)}<span><b>3</b><b>2</b><b>1</b></span></div>`,
    `<div class="xv xv-history" aria-hidden="true">${history.map(([a, b, score]) => `<p><span>${a}</span><b>${score}</b><span>${b}</span></p>`).join('')}<p class="xv-rate"><small>${winRate} · Aylin</small><i style="--v:.62"></i></p></div>`,
    `<div class="xv xv-lang" aria-hidden="true"><p>${ctx.pc.extras.languages}</p></div>`,
  ];
}

// ---------- Sprout ----------
function sproutGrow(ctx) {
  const t = ctx.pc.sprout;
  const score = 18;
  return `<div class="sp-grow" data-sprout-grow data-streak="4" data-text='${attrJson({ water: t.water, again: t.again, stages: t.stages })}'>
        <div class="sp-pot" data-type="flower" data-score="${score}">${plantSvg(score, 'flower')}</div>
        <div class="sp-grow-info">
          <h3>${t.habit}</h3>
          <p class="sp-grow-meta"><span data-stage>${t.stages[stageOf(score)]}</span><span>${svgIcon(icons.flame)}<b data-streak-out>4</b> ${t.streak}</span><span><b data-score-out>${score}</b> ${t.points}</span><em data-gain aria-hidden="true"></em></p>
          <div class="sp-meter" role="meter" aria-label="${t.score}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${score}" style="--v:${score / 100}"><span class="sp-meter-fill"></span>${[20, 45, 70, 90].map((at) => `<i style="--at:${at / 100}"></i>`).join('')}</div>
          <button type="button" class="sp-water">${svgIcon(icons.drop)}<span>${t.water}</span></button>
        </div>
      </div>`;
}

function sproutStages(ctx) {
  const t = ctx.pc.sprout;
  const ranges = ['0–20', '21–45', '46–70', '71–90', '91–100'];
  const scores = [12, 36, 60, 82, 100];
  return `<div class="sp-stages" data-sprout-stages style="--accent-plant:${ACCENT.flower}">
        <div class="sp-species" role="group" aria-label="${t.species.join(', ')}">${TYPES.map((type, index) => `<button type="button" data-type="${type}" aria-pressed="${index === 0}" style="--c:${ACCENT[type]}"><i></i>${t.species[index]}</button>`).join('')}</div>
        <ol class="sp-stage-row">${scores.map((score, index) => `<li style="--i:${index}"><div class="sp-pot" data-type="flower" data-score="${score}">${plantSvg(score, 'flower')}</div><b>${t.stages[index]}</b><small>${ranges[index]} ${t.points}</small></li>`).join('')}</ol>
      </div>`;
}

function sproutWilt(ctx) {
  const t = ctx.pc.sprout;
  return `<div class="sp-wilt" data-sprout-wilt data-text='${attrJson({ wilting: t.wilting, recovered: t.recovered })}'>
        <div class="sp-pot" data-type="sunflower" data-score="80">${plantSvg(80, 'sunflower')}</div>
        <div class="sp-wilt-info">
          <p class="sp-status" aria-live="polite">${t.species[1]} · ${t.stages[3]}</p>
          <ol class="sp-days" aria-label="${t.missed}">${t.week.map((day, index) => `<li class="${index >= 4 ? 'is-missed' : ''}"><i></i>${day}</li>`).join('')}</ol>
          <button type="button" class="sp-water" aria-pressed="true">${svgIcon(icons.drop)}<span>${t.water}</span></button>
        </div>
      </div>`;
}

function sproutExtras(ctx) {
  const [reminder, offline, backup] = ctx.pc.sprout.extras;
  return [
    `<div class="xv xv-chip" aria-hidden="true">${svgIcon(icons.bell)}<span>${reminder}</span></div>`,
    `<div class="xv xv-chip" aria-hidden="true">${svgIcon(icons.offline)}<span>${offline}</span></div>`,
    `<div class="xv xv-chip" aria-hidden="true">${svgIcon(icons.backup)}<span>${backup}</span></div>`,
  ];
}

// ---------- Blok Bulmaca ----------
// Macera 3. bölüm (blok_oyunu scripts/adventure.gd): hedef 3 çizgi, tepside #/#, ## ve ###.
const blokLevel = { goal: 3, rows: { 3: '###.####', 4: '###.####', 6: '#####..#' }, pieces: ['#/#', '##', '###'] };
const blokThemes = ['gece', 'orman', 'safak'];
const piece = (shape, color) => {
  const rows = shape.split('/');
  return `<span class="bb-piece" style="--w:${Math.max(...rows.map((r) => r.length))};--h:${rows.length}">${rows.map((row) => [...row].map((c) => `<i${c === '#' ? ` data-c="${color}"` : ''}></i>`).join('')).join('')}</span>`;
};

function blokBoard(ctx) {
  const t = ctx.pc.blok;
  const cells = [];
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    const filled = blokLevel.rows[r]?.[c] === '#';
    cells.push(`<i${filled ? ` data-c="${(r * 3 + c * 5) % 6}"` : ''}></i>`);
  }
  return `<div class="bb-wrap">
        <div class="bb" data-bb data-theme="gece" data-level='${attrJson(blokLevel)}' data-text='${attrJson({ done: t.done, stuck: t.stuck, combo: t.combo, cell: t.cell })}'>
          <div class="bb-head"><b>${t.level}</b><span>${t.goal}: <b data-lines>0</b>/${blokLevel.goal} ${t.lines}</span></div>
          <div class="bb-board" role="application" tabindex="0" aria-label="${t.board}">${cells.join('')}</div>
          <div class="bb-tray" role="group" aria-label="${t.tray}">${blokLevel.pieces.map((shape, index) => `<button type="button" data-piece="${index}" data-shape="${shape}" aria-pressed="false" aria-label="${t.piece} ${index + 1}">${piece(shape, [2, 4, 1][index])}</button>`).join('')}</div>
          <p class="bb-msg" aria-live="polite"></p>
          <button type="button" class="bb-again" hidden>${t.again}</button>
        </div>
        <div class="bb-themes" role="group" aria-label="${t.themeLabel}">${blokThemes.map((theme, index) => `<button type="button" data-bb-theme="${theme}" aria-pressed="${index === 0}"><i class="bb-swatch bb-t-${theme}"></i>${t.themes[index]}</button>`).join('')}</div>
      </div>`;
}

function blokModes(ctx) {
  const t = ctx.pc.blok;
  return `<div class="bb-phone bb-t-gece" data-bb-modes>
        <p class="bb-logo">Block Splash</p>
        <div class="bb-menu" role="group" aria-label="${ctx.story.sections.modes.kicker}">${t.modes.map(([name], index) => `<button type="button" aria-pressed="${index === 1}" data-detail="${index}">${name}</button>`).join('')}</div>
        <p class="bb-detail" aria-live="polite">${t.modes[1][1]}</p>
        <template>${t.modes.map(([, detail]) => `<span>${detail}</span>`).join('')}</template>
      </div>`;
}

function blokVersus(ctx) {
  const v = ctx.pc.blok.vs;
  const code = 'K7Q2M9XA';
  return `<div class="bb-vs" aria-hidden="true">
        <div class="bb-phone bb-t-gece bb-small"><p class="bb-tag">${v.host}</p><p class="bb-code">${code}</p><p class="bb-time"><small>${v.time}</small>2:00</p><span class="bb-ready is-on">${svgIcon(icons.check)}${v.ready}</span><small class="bb-who">${v.you}</small></div>
        <span class="bb-link">${svgIcon(icons.wifi)}</span>
        <div class="bb-phone bb-t-gece bb-small"><p class="bb-tag">${v.join}</p><p class="bb-code bb-typing">${code}</p><p class="bb-time"><small>${v.time}</small>2:00</p><span class="bb-ready">${svgIcon(icons.check)}${v.ready}</span><small class="bb-who">${v.friend}</small></div>
      </div>`;
}

function blokThemesVisual(ctx) {
  const t = ctx.pc.blok;
  const pattern = ['..##....', '.##.....', '......#.', '#....##.', '##.#..##', '########'];
  return `<div class="bb-minis">${blokThemes.map((theme, index) => `<button type="button" class="bb-mini bb-t-${theme}" data-bb-theme="${theme}" aria-pressed="${index === 0}"><span class="bb-mini-board" aria-hidden="true">${pattern.map((row, r) => [...row].map((c, col) => `<i${c === '#' ? ` data-c="${(r + col * 2) % 6}"` : ''}></i>`).join('')).join('')}</span><b>${t.themes[index]}</b></button>`).join('')}</div>`;
}

// ---------- Last Hope ----------
function hopeRoute(ctx) {
  const t = ctx.pc.hope;
  // Rota: başlangıç → kavşak (sağa dönüş) → kargo terminali. Dalgalar 0, 6,5 ve 17,5. saniyede açılır; terminal 37,5 sn.
  const blocks = [];
  for (let x = 0; x < 8; x++) for (let y = 0; y < 5; y++) {
    const bx = 30 + x * 96;
    const by = 24 + y * 80;
    if ((y === 2) || (x === 1 && y > 2)) continue;
    blocks.push(`<rect x="${bx}" y="${by}" width="${78 - (x * 7 + y * 3) % 12}" height="${62 - (x * 5 + y) % 10}" rx="6" style="--d:${(x + y) % 4}"/>`);
  }
  const waves = [[0, 15, 0, [190, 220]], [6.5, 25, 8, [380, 212]], [17.5, 35, 12, [600, 206]]];
  const swarm = (count, fast, [cx, cy]) => Array.from({ length: count }, (_, i) => {
    const a = i * 2.4;
    const r = 8 + (i % 4) * 7;
    return `<circle class="${i < fast ? 'is-fast' : ''}" cx="${(cx + Math.cos(a) * r).toFixed(1)}" cy="${(cy + Math.sin(a) * r * 0.7).toFixed(1)}" r="${i < fast ? 4.5 : 3.6}"/>`;
  }).join('');
  const fmt = (n) => String(n).replace('.', ctx.language === 'en' ? '.' : ',');
  return `<figure class="lh-route" data-hope-route>
        <svg viewBox="0 0 800 430" role="img" aria-label="${t.start} → ${t.junction} → ${t.terminal}">
          <g class="lh-blocks">${blocks.join('')}</g>
          <path class="lh-road" d="M126 430V218H800"/>
          <path class="lh-path" d="M126 410V214Q126 206 134 206H640Q700 206 720 150"/>
          <g class="lh-terminal"><rect x="688" y="60" width="96" height="84" rx="8"/><text x="736" y="48">${t.terminal}</text></g>
          <text class="lh-label" x="148" y="246">${t.junction}</text>
          ${waves.map(([time, count, fast, pos], index) => `<g class="lh-wave" data-at="${time}" style="--w:${index}">${swarm(count, fast, pos)}<text x="${pos[0]}" y="${pos[1] - 34}">${t.wave} ${index + 1} · ${count}</text></g>`).join('')}
          <g class="lh-convoy" transform="translate(126 300)"><rect x="-9" y="-14" width="18" height="28" rx="4"/><circle r="40" class="lh-light"/></g>
        </svg>
        <div class="lh-timeline" aria-hidden="true"><span class="lh-bar"><i></i></span>${[[0, '0'], [6.5, fmt(6.5)], [17.5, fmt(17.5)], [37.5, fmt(37.5)]].map(([at, label]) => `<small style="--at:${at / 37.5}">${label} s</small>`).join('')}</div>
        <figcaption class="lh-legend"><span><i class="is-base"></i>${t.base}</span><span><i></i>${t.creatures}</span><span><i class="is-fast"></i>20 ${t.fast}</span></figcaption>
      </figure>`;
}

// Yaratıkların belirebileceği yerler, çizimin oranıyla (0..1). İlk dördü dolu başlar; vurulan boş bir yerde yeniden belirir.
const hopeSpots = [[0.6, 0.37], [0.44, 0.52], [0.66, 0.6], [0.36, 0.36], [0.53, 0.65], [0.35, 0.6], [0.5, 0.35]];

function hopeOptic(ctx) {
  const t = ctx.pc.hope;
  return `<figure class="lh-optic" data-hope-optic data-spots='${attrJson(hopeSpots)}'>
        <div class="lh-view" role="application" tabindex="0" aria-label="${t.view}">
          <div class="lh-world" style="--s:1.5;--cx:.52;--cy:.45" aria-hidden="true"><img src="${ctx.root}brand/art/last-hope.svg" width="1600" height="1000" alt="" loading="lazy" draggable="false">${hopeSpots.slice(0, 4).map(([x, y]) => `<i class="lh-foe" style="--x:${x};--y:${y}"></i>`).join('')}<span class="lh-blast"></span></div>
          <span class="lh-cross" aria-hidden="true"></span><span class="lh-tracer" aria-hidden="true"></span>
        </div>
        <button type="button" class="lh-optic-btn" aria-pressed="false">${t.optic}</button>
        <div class="lh-weapons">
          <button type="button" class="lh-weapon" data-weapon="cannon" data-max="20"><span>${t.cannon}</span><b data-ammo>20</b><i class="lh-fill"></i></button>
          <button type="button" class="lh-weapon" data-weapon="area" data-max="3"><span>${t.area}</span><b data-ammo>3</b><i class="lh-fill"></i></button>
          <p class="lh-score" aria-live="polite"><span>${t.down}</span><b data-score>0</b></p>
        </div>
        <figcaption>${t.concept}</figcaption>
      </figure>`;
}

function hopeCards(ctx) {
  const t = ctx.pc.hope;
  return `<div class="lh-cards" data-hope-cards data-cards='${attrJson(t.cards)}' data-chosen="${t.chosen}" data-choose="${t.choose}">
        <p class="lh-cards-head">${t.level}</p>
        <div class="lh-hand">${[0, 1, 2].map((index) => `<button type="button" class="lh-card" aria-pressed="false" style="--i:${index}"><b>${t.cards[index][0]}</b><small>${t.cards[index][1]}</small><span>${t.choose}</span></button>`).join('')}</div>
        <button type="button" class="lh-reroll" data-left="2">${t.reroll} <b>2</b> ${t.rerolls}</button>
        <div class="lh-hangar"><p><b>${t.hangar}</b><span>1 ${t.part}</span></p><ol aria-label="${t.turret}">${[0, 1, 2, 3].map((index) => `<li class="${index === 0 ? 'is-on' : ''}"><i></i></li>`).join('')}</ol><small>${t.turret}</small></div>
      </div>`;
}

function hopeStory(ctx) {
  const t = ctx.pc.hope;
  return `<div class="lh-story">
        <ol class="lh-chapters">${t.chapters.map(([place, title, state], index) => `<li class="${index === 0 ? 'is-on' : ''}"><small>${String(index + 1).padStart(2, '0')}</small><b>${place}</b><span>${title}</span><em>${state}</em></li>`).join('')}</ol>
        <blockquote class="lh-quote"><p>${t.quote}</p></blockquote>
      </div>`;
}

// ---------- AM0 Engine ----------
function engineModules(ctx) {
  const m = ctx.pc.engine.modules;
  const done = ['core', 'platform', 'render', 'scene', 'physics', 'audio', 'assets', 'ui', 'save', 'editor', 'gameplay', 'anim'];
  const next = ['tools'];
  // Kaydırma (--i) satır sayısından bağımsız 0..2 aralığında kalır; uzun listede kartlar kenardan taşmaz.
  return `<div class="em">
        <ol class="em-done">${done.map((name, index) => `<li style="--i:${Math.round((index * 2) / (done.length - 1))}"><b>${name}</b><span>${m[name]}</span></li>`).join('')}</ol>
        <p class="em-label"><i class="is-done"></i>${ctx.copy.home.engine.done}<i></i>${ctx.copy.home.engine.next}</p>
        <ul class="em-next">${next.map((name) => `<li><b>${name}</b><span>${m[name]}</span></li>`).join('')}</ul>
      </div>`;
}

function engineLoop(ctx) {
  const l = ctx.pc.engine.loop;
  const rates = [30, 60, 144];
  const ticks = (n, className) => `<span class="el-row ${className}" style="--n:${n}">${Array.from({ length: n }, () => '<i></i>').join('')}</span>`;
  return `<div class="el" data-engine-loop data-rate="144">
        <div class="el-rates" role="group" aria-label="${l.rate}">${rates.map((rate) => `<button type="button" data-rate="${rate}" aria-pressed="${rate === 144}">${rate} Hz</button>`).join('')}</div>
        <div class="el-track">
          <p><b>${l.screen}</b><small data-rate-label>${l.perSecond.replace('{n}', 144)}</small></p>
          <div class="el-frames">${rates.map((rate) => ticks(rate, `el-r${rate}`)).join('')}</div>
          <p><b>${l.logic}</b><small>${l.steps}</small></p>
          ${ticks(60, 'el-logic')}
          <span class="el-head" aria-hidden="true"></span>
          <p class="el-second"><small>0</small><small>${l.second}</small></p>
        </div>
        <template>${l.perSecond}</template>
      </div>`;
}

const starPath = (() => {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? 6 : 15;
    const a = (i * Math.PI) / 5 - Math.PI / 2;
    pts.push(`${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`);
  }
  return `M${pts.join('L')}Z`;
})();
// Yıldız Avı'nın bir anı (450 x 800 mantıksal tuval): oyuncu çubuğu, düşen yıldızlar ve bloklar.
const yildizScene = () => `<svg class="ey-scene" viewBox="0 0 450 800" aria-hidden="true"><rect width="450" height="800" fill="rgb(18,22,38)"/>
  ${[[90, 160], [310, 90], [200, 420], [360, 560]].map(([x, y]) => `<path transform="translate(${x} ${y})" d="${starPath}" fill="rgb(255,210,60)"/>`).join('')}
  ${[[60, 300], [250, 230], [140, 610]].map(([x, y]) => `<rect x="${x}" y="${y}" width="34" height="34" fill="rgb(225,70,80)"/>`).join('')}
  <rect x="185" y="730" width="80" height="18" fill="rgb(90,200,255)"/>
  <text x="16" y="38" class="ey-hud">SKOR 7</text><text x="354" y="38" class="ey-hud">CAN 3</text></svg>`;

function engineResolution(ctx) {
  const d = ctx.pc.engine.devices;
  return `<div class="er" data-engine-res data-device="phone">
        <div class="er-devices" role="group" aria-label="${ctx.story.sections.resolution.kicker}">${d.map(([key, label], index) => `<button type="button" data-device="${key}" aria-pressed="${index === 0}">${label}</button>`).join('')}</div>
        <div class="er-stage"><div class="er-screen"><div class="er-game">${yildizScene()}<span class="er-size">450 × 800</span></div></div></div>
      </div>`;
}

function engineGame(ctx) {
  const g = ctx.pc.engine.game;
  return `<div class="eg" data-engine-game>
        <div class="eg-frame"><canvas width="450" height="800" role="img" aria-label="${g.label}"></canvas>${yildizScene()}
          <button type="button" class="eg-start">${g.start}</button></div>
      </div>`;
}

export const visuals = {
  tiltGauge, tiltBackgammon, tiltPresets, tiltTable, tiltExtras,
  sproutGrow, sproutStages, sproutWilt, sproutExtras,
  blokBoard, blokModes, blokVersus, blokThemes: blokThemesVisual,
  hopeRoute, hopeOptic, hopeCards, hopeStory,
  engineModules, engineLoop, engineResolution, engineGame,
};

// Açılış görseli.
export function heroVisual(project, ctx) {
  if (productVisuals[project.slug]) return productVisuals[project.slug].hero(ctx);
  switch (project.layout.hero) {
    case 'tilt': return tiltDemo(ctx.copy);
    case 'phones': return phoneSet(project.slug, ctx.language, project.slug === 'okulnet' ? ['home', 'attendance'] : ['list', 'mine'], 'phones-pair');
    case 'sprout': return phoneSet('sprout', ctx.language, ['garden', 'stats'], 'phones-pair');
    case 'engine': return engineStack(ctx.copy);
    case 'art': return `<img class="p-art-img" src="${ctx.root}brand/art/${project.slug}.svg" width="600" height="760" alt="">`;
    default: return '';
  }
}

export const contextFor = (project, copy, root, language) => ({
  project, copy, root, language,
  ui: language === 'tr' ? 'tr' : 'en',
  pc: productCopy[language],
  app: appCopy[language === 'tr' ? 'tr' : 'en'],
  story: project.story[language],
});
