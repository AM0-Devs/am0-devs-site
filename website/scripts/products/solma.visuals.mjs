// Solma ürün sayfası görselleri. Çizer ve kurallar brand/products/solma.js'te (SolmaArt); burada aynı kod ilk kareyi PNG
// olarak üretir, JS yoksa sahneler durağan görünür. Uygulama ekranlarının metni Türkçedir (uygulama yalnız Türkçe), sayfanın
// düğmeleri ve açıklamaları sayfa dilindedir.
import { deflateSync, crc32 } from 'node:zlib';
import { readFileSync } from 'node:fs';

new Function(readFileSync(new URL('../../brand/products/solma.js', import.meta.url), 'utf8'))();
const { PLANTS, POTS, CANS, BACKS, FRAMES, COLORS, Pixels, scene, widget, border, icon, picture } = globalThis.SolmaArt;

const list = (items, render) => items.map(render).join('');
const json = (value) => JSON.stringify(value).replaceAll('&', '&amp;').replaceAll("'", '&#39;');

// Piksel resmi → PNG veri adresi.
function png({ w, h, data }) {
  const chunk = (type, body) => {
    const block = Buffer.concat([Buffer.from(type), body]);
    const out = Buffer.alloc(block.length + 8);
    out.writeUInt32BE(body.length, 0);
    block.copy(out, 4);
    out.writeUInt32BE(crc32(block), block.length + 4);
    return out;
  };
  const head = Buffer.alloc(13);
  head.writeUInt32BE(w, 0);
  head.writeUInt32BE(h, 4);
  head.set([8, 6, 0, 0, 0], 8);
  const lines = Buffer.concat(Array.from({ length: h }, (_, y) => Buffer.concat([Buffer.alloc(1), Buffer.from(data.buffer, y * w * 4, w * 4)])));
  return `data:image/png;base64,${Buffer.concat([Buffer.from('89504e470d0a1a0a', 'hex'), chunk('IHDR', head), chunk('IDAT', deflateSync(lines, { level: 9 })), chunk('IEND', Buffer.alloc(0))]).toString('base64')}`;
}
const img = (art, className = 'so-px') => `<img class="${className}" src="${png(art)}" width="${art.w}" height="${art.h}" alt="">`;
const canvas = (art, label = '', className = '', lang = '') => `<canvas${className ? ` class="${className}"` : ''} width="${art.w}" height="${art.h}" style="background-image:url(${png(art)})"${label ? ` role="img" aria-label="${label}"${lang && ` lang="${lang}"`}` : ' aria-hidden="true"'}></canvas>`;
// Kartlardaki hava rozetleri ve zeminleri (PixelArt.kt badge, badgeSky); moon: akşam.
const CLOUD = '...ccc..../.ccccccc../cccccccccc';
const DISC = '.ssss./ssssss/ssssss/ssssss/ssssss/.ssss.';
const BADGES = {
  moon: ['.mmm/mm../mm../.mmm', '#1d2b53'], sun: [DISC, '#a8e0f5'], hot: [DISC, '#e07b39'], cloud: [CLOUD, '#5f7389'],
  rain: [`${CLOUD}/........../.b..b..b../.b..b..b../...b..b.../...b..b...`, '#5f7389'],
  snow: [`${CLOUD}/........../.w..w..w../........../...w..w...`, '#5f7389'],
  storm: [`${CLOUD}/....ss..../...ss...../..ssss..../....ss..../...ss.....`, '#3a3f5c'],
};
const badge = (weather) => icon(BADGES[weather][0].split('/'), COLORS);
// Seçim kutularındaki küçük resimler (WidgetLook.kt icon).
function choice(kind, id) {
  if (kind === 'back') return new Pixels(16, 14).fill((x, y) => {
    if (id === 'sunset') return BACKS.sunset[1](x, y * 3);
    if (id === 'clear') return ((x >> 1) + (y >> 1)) % 2 ? '#c9cce0' : '#ffffff';
    if (id === 'sky') return y >= 11 ? '#6fbf73' : x > 9 && x < 14 && y > 1 && y < 6 ? '#ffd23f' : '#a8e0f5';
    return BACKS[id][1]?.(x, y) ?? '#fdf9ff';
  });
  if (kind === 'frame') return border(id, 16, 14, false) ?? new Pixels(16, 14).fill((x, y) => ((!x || x === 15 || !y || y === 13) && (x + y) % 4 < 2 ? '#8b8db5' : null));
  return picture({ plant: PLANTS, pot: POTS, can: CANS }[kind], id);
}
const badgeImg = (weather) => `<i class="so-badge" style="background:${BADGES[weather][1]}">${img(badge(weather))}</i>`;

const WEATHER = ['sun', 'cloud', 'rain', 'snow', 'hot', 'storm'];
const APP_WEATHER = { sun: 'Güneşli', cloud: 'Bulutlu', rain: 'Yağmurlu', snow: 'Karlı', hot: 'Çok sıcak', storm: 'Fırtınalı' };
const FLOWERS = [['gerbera', 'Pamuk'], ['lavender', 'Bulut'], ['cactus', 'Diken'], ['sunflower', 'Biber'], ['rose', 'Nar'], ['tulip', 'Lokum']];

const T = {
  tr: {
    weather: APP_WEATHER, flower: 'Pembe piksel gerbera, saksıda', tap: 'Dokun, sula', change: 'Havayı değiştir',
    game: 'Hava oyunu', pick: 'Bugünün havası', nine: '21.00’e geç',
    say: {
      start: 'Uygulamada havayı sen seçmezsin, şehrin hava tahmini belirler.',
      pick: 'Hava: {weather}. Sula ya da bırak, sonra 21.00’e geç.',
      watered: 'Günlük tek sulama hakkını kullandın, geri alınmaz.',
      grew: 'Doğru karar. Sulaman gerekiyordu, seri {n} oldu.', rained: 'Doğru karar. Yağmur suladı, seri {n} oldu.',
      dried: 'Bu havada sulaman gerekiyordu. Seri bitti, rekor kaldı.', drowned: 'Yağmur zaten suluyordu. Seri bitti, rekor kaldı.',
      spared: 'Hata ilk gününde oldu, affedildi. Bu hak çiçek başına bir kez.', planted: 'Yeni çiçek ekildi. Serisi daha başlamadı, ilk hata affedilir.', day: 'Yeni gün başladı. {name} için yine tek karar.',
    },
    drag: { auto: 'Sürüklemeden sula', again: 'Baştan', time: '{n} / 1,2 sn', comma: ',', done: 'Sulandı. Kap yeni güne kadar widget’tan kaybolur.', can: 'Sulama kabı: çiçeğin üstüne sürükle ya da Enter’a bas', label: 'Ana ekran ve widget' },
    group: { label: 'Ortak çiçek', code: 'Davet kodu', who: 'Gerçekte kim suladı?', app: 'Uygulamanın gösterdiği', normal: 'Normal gün', hot: 'Çok sıcak', rain: 'Yağmurlu', say: 'Sulayan: {n} kişi. Gereken: {need}. {result}', need: ['hiç kimse', 'tam 1 kişi', 'tam 2 kişi'], result: { grew: 'Çiçek büyüdü.', dried: 'Çiçek kurudu.', drowned: 'Çiçek boğuldu.' } },
    look: { label: 'Görünüm seçici', parts: 'Seçilecek parça', preview: 'Widget önizlemesi' },
    city: { label: 'Şehir arama örneği', share: 'Paylaşılan resim: çiçek, adı ve kaç gündür yaşadığı' },
    dig: { label: 'Çiçeği sökme örneği', button: 'Çiçeği sök', dug: 'Çiçek söküldü. Rekor kaldı.' },
  },
  en: {
    weather: { sun: 'Sunny', cloud: 'Cloudy', rain: 'Rainy', snow: 'Snowy', hot: 'Very hot', storm: 'Stormy' }, flower: 'Pink pixel gerbera in a pot', tap: 'Tap to water', change: 'Change the weather',
    game: 'Weather game', pick: 'Today’s weather', nine: 'Jump to 21:00',
    say: {
      start: 'In the app you don’t pick the weather. The city’s forecast does.',
      pick: 'Weather: {weather}. Water (“Sula”) or leave it, then jump to 21:00.',
      watered: 'That was the one watering for today. It can’t be undone.',
      grew: 'It grew, because it got the water it needed. Streak: {n}. Next day: “Yeni güne geç”.', rained: 'It grew, because the rain watered it. Streak: {n}. Next day: “Yeni güne geç”.',
      dried: 'It dried out, because it needed water. The record stays. New flower: “Yeni çiçek ek”.', drowned: 'It drowned, because the rain was already watering it. The record stays. New flower: “Yeni çiçek ek”.',
      spared: 'The mistake came on its first day, so it was forgiven. That happens once per flower.', planted: 'A new flower is planted. Its streak hasn’t started, so the first mistake is forgiven.', day: 'A new day. One decision again for {name}.',
    },
    drag: { auto: 'Water without dragging', again: 'Start over', time: '{n} / 1.2 s', comma: '.', done: 'Watered (“Sulandı”). The can leaves the widget until the new day.', can: 'Watering can: drag it over the flower or press Enter', label: 'Home screen with the widget' },
    group: { label: 'Shared flower', code: 'Invite code', who: 'Who really watered?', app: 'What the app shows', normal: 'Normal day', hot: 'Very hot', rain: 'Rainy', say: 'People who watered: {n}. Needed: {need}. {result}', need: ['nobody', 'exactly 1 person', 'exactly 2 people'], result: { grew: 'The flower grew.', dried: 'The flower dried out.', drowned: 'The flower drowned.' } },
    look: { label: 'Look picker', parts: 'Part to change', preview: 'Widget preview' },
    city: { label: 'City search example', share: 'Shared picture: the flower, its name, and how many days it has lived' },
    dig: { label: 'Digging up a flower', button: 'Dig up the flower', dug: 'The flower is dug up (“söküldü”). The record stays.' },
  },
  de: {
    weather: { sun: 'Sonnig', cloud: 'Bewölkt', rain: 'Regen', snow: 'Schnee', hot: 'Sehr heiß', storm: 'Gewitter' }, flower: 'Rosa Pixel-Gerbera im Topf', tap: 'Tippen und gießen', change: 'Wetter ändern',
    game: 'Wetterspiel', pick: 'Das Wetter heute', nine: 'Zu 21 Uhr springen',
    say: {
      start: 'In der App wählst du das Wetter nicht. Das macht die Vorhersage der Stadt.',
      pick: 'Wetter: {weather}. Gieße („Sula“) oder lass es, dann spring zu 21 Uhr.',
      watered: 'Das war das eine Mal Gießen für heute. Es lässt sich nicht zurücknehmen.',
      grew: 'Sie ist gewachsen, denn sie bekam das nötige Wasser. Serie: {n}. Nächster Tag: „Yeni güne geç“.', rained: 'Sie ist gewachsen, denn der Regen hat gegossen. Serie: {n}. Nächster Tag: „Yeni güne geç“.',
      dried: 'Sie ist vertrocknet, denn sie brauchte Wasser. Der Rekord bleibt. Neue Blume: „Yeni çiçek ek“.', drowned: 'Sie ist ertrunken, denn der Regen hat schon gegossen. Der Rekord bleibt. Neue Blume: „Yeni çiçek ek“.',
      spared: 'Der Fehler geschah am ersten Tag und wurde verziehen. Das gibt es einmal pro Blume.', planted: 'Eine neue Blume ist gepflanzt. Ihre Serie hat noch nicht begonnen, der erste Fehler wird verziehen.', day: 'Ein neuer Tag. Wieder eine Entscheidung für {name}.',
    },
    drag: { auto: 'Ohne Ziehen gießen', again: 'Von vorn', time: '{n} / 1,2 s', comma: ',', done: 'Gegossen („Sulandı“). Die Kanne verschwindet bis zum neuen Tag aus dem Widget.', can: 'Gießkanne: über die Blume ziehen oder Enter drücken', label: 'Startbildschirm mit dem Widget' },
    group: { label: 'Gemeinsame Blume', code: 'Einladungscode', who: 'Wer hat wirklich gegossen?', app: 'Was die App zeigt', normal: 'Normaler Tag', hot: 'Sehr heiß', rain: 'Regen', say: 'Gegossen: {n} von 4. Nötig: {need}. {result}', need: ['niemand', 'genau 1 Person', 'genau 2 Personen'], result: { grew: 'Die Blume ist gewachsen.', dried: 'Die Blume ist vertrocknet.', drowned: 'Die Blume ist ertrunken.' } },
    look: { label: 'Aussehen wählen', parts: 'Teil zum Ändern', preview: 'Vorschau des Widgets' },
    city: { label: 'Beispiel für die Stadtsuche', share: 'Geteiltes Bild: die Blume, ihr Name und wie viele Tage sie lebt' },
    dig: { label: 'Eine Blume ausgraben', button: 'Blume ausgraben', dug: 'Die Blume ist ausgegraben („söküldü“). Der Rekord bleibt.' },
  },
};
const text = (ctx) => T[ctx.language];

const icons = {
  shovel: icon12('ecc694:4.5,0 5.5,0 6.5,0 4.5,1 6.5,1 4.5,2 5.5,2 6.5,2 5.5,3 5.5,4 5.5,5|b9c4d6:3.5,6 4.5,6 5.5,6 6.5,6 7.5,6 3.5,7 4.5,7 5.5,7 6.5,7 7.5,7 3.5,8 4.5,8 5.5,8 6.5,8 7.5,8 3.5,9 4.5,9 5.5,9 6.5,9 7.5,9 4.5,10 5.5,10 6.5,10 5.5,11'),
};
function icon12(spec) {
  return `<svg class="so-ic" viewBox="0 0 12 12" shape-rendering="crispEdges" aria-hidden="true">${list(spec.split('|'), (part) => { const [color, cells] = part.split(':'); return `<path fill="#${color}" d="${list(cells.split(' '), (cell) => `M${cell.replace(',', ' ')}h1v1h-1z`)}"/>`; })}</svg>`;
}

// Ortak parçalar: pencere (ahşap ya da seçilmiş çerçeve), pervaz ve levhalar (room.xml).
const pane = (art, label, extra = '', lang = '') => `<div class="so-window">${canvas(art, label, '', lang)}${extra}</div>`;
const sill = (streak, best, tool = '') => `<div class="so-sill"><b class="so-sign so-streak">${streak}</b>${tool}<b class="so-sign so-best">${best}</b></div>`;
const pick = (weather, label, on) => `<button type="button" class="so-pick" data-w="${weather}" aria-pressed="${on}">${badgeImg(weather)}<span>${label}</span></button>`;

function pano(ctx, side) {
  const t = text(ctx);
  const art = scene({ plant: 'gerbera', pot: 'classic', standing: 'can', cols: 44, bare: true });
  return `<div class="so so-pano is-${side ? 'side' : 'center'}" data-px="solma">
          <div class="so-pano-in" data-so-pano="${side ? 'side' : 'center'}">${canvas(art, t.flower)}
            <button type="button" class="so-tap"><span>${t.tap}</span></button>
          </div>${side ? '' : `
          <button type="button" class="so-cycle" title="${t.change}">${list(WEATHER, (weather, i) => `<span data-w="${weather}"${i ? ' hidden' : ''}>${badgeImg(weather)}<b>${t.weather[weather]}</b></span>`)}</button>`}
        </div>`;
}

// Hava oyunu: Bahçe sayfasının kendisi, duvarın üstünde (garden.xml, result.xml).
function weatherGame(ctx) {
  const t = text(ctx);
  const card = (inner) => `<div class="so-cards">${inner}</div>`;
  return `<div class="so so-game" data-px="solma" data-so-game='${json({ say: t.say, flowers: FLOWERS })}' role="group" aria-label="${t.game}">
          <div class="so-picks" role="group" aria-label="${t.pick}">${list(WEATHER, (weather, i) => pick(weather, t.weather[weather], !i))}</div>
          <div class="so-room" lang="tr">
            ${pane(scene({ plant: 'gerbera', pot: 'classic', standing: 'can', cols: 73 }), t.flower, '<button type="button" class="so-can-touch" tabindex="-1" aria-hidden="true"></button>', ctx.language)}
            ${sill('12 gün', 'Rekor 18')}
            <div class="so-panel">
              <div class="so-garden">
                <p class="so-title so-name">Pamuk</p><p class="so-label so-note">Dün: Suladın, büyüdü.</p>
                ${card(`<div class="so-card so-box">${list(WEATHER, (weather, i) => `<span data-w="${weather}"${i ? ' hidden' : ''}>${badgeImg(weather)}<span><small>İstanbul, bugün</small>${APP_WEATHER[weather]}</span></span>`)}</div>
                <div class="so-card so-box"><span>${badgeImg('moon')}<span><small>Sonuç 21.00’de</small>3 sa 48 dk kaldı</span></span></div>`)}
                <button type="button" class="so-primary so-water">${img(choice('can', 'can'))}<span>Sula</span></button>
              </div>
              <div class="so-result">
                <p class="so-verdict">Pamuk büyüdü</p><p class="so-cause">Suladın. Bugün 13. günü.</p>
                <button type="button" class="so-primary so-next">Yeni güne geç</button>
              </div>
            </div>
          </div>
          <div class="so-after"><button type="button" class="btn btn-primary so-nine">${t.nine}</button><p class="so-say" aria-live="polite">${t.say.start}</p></div>
        </div>`;
}

// Ana ekrandan sulama: geçiş zemini uygulamanın kendi önizlemesinden (home.xml).
function dragWater(ctx) {
  const t = text(ctx).drag;
  return `<div class="so so-drag" data-px="solma" data-so-drag='${json(t)}' role="group" aria-label="${t.label}">
          <div class="so-phone"><div class="so-home" lang="tr">
            <p class="so-status" aria-hidden="true"><b>17.12</b><i></i></p>
            <div class="so-place">${canvas(scene({ plant: 'gerbera', pot: 'classic', cols: 43, bare: true }), text(ctx).flower, '', ctx.language)}
              ${'<i class="so-drop" hidden></i>'.repeat(9)}
              <button type="button" class="so-hand" lang="${ctx.language}" aria-label="${t.can}">${canvas(choice('can', 'can'))}</button>
            </div>
            <p class="so-pill">Kabı çiçeğe sürükle</p>
            <div class="so-apps" aria-hidden="true"><span><img src="${ctx.root}brand/products/solma/icon.png" width="96" height="96" alt="" loading="lazy"><b>Solma</b></span><i></i><i></i><i></i></div>
            <div class="so-dock" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
          </div></div>
          <div class="so-under"><p class="so-meter" aria-hidden="true"><i></i><span>${t.time.replace('{n}', `0${t.comma}0`)}</span></p>
            <button type="button" class="btn btn-secondary so-auto">${t.auto}</button></div>
          <p class="so-say" aria-live="polite"></p>
        </div>`;
}

// Ortak çiçek: üstte gerçek, altta uygulamanın sonuç sayfası.
function sharedFlower(ctx) {
  const t = text(ctx).group;
  const say = t.say.replace('{n}', 1).replace('{need}', t.need[1]).replace('{result}', t.result.grew);
  return `<div class="so so-group" data-px="solma" data-so-group='${json({ say: t.say, need: t.need, result: t.result })}' role="group" aria-label="${t.label}">
          <div class="so-truth">
            <header><p class="so-cap">${t.who}</p><p class="so-code">${t.code} <b lang="tr">K7M4QX</b></p></header>
            <div class="so-members">${list(['Deniz', 'Ece', 'Mert', 'Zeynep'], (name, i) => `<button type="button" class="so-member" aria-pressed="${i === 1}"><span>${name}</span>${img(choice('can', ['can', 'elephant', 'bottle', 'teapot'][i]))}</button>`)}</div>
            <div class="so-picks is-three">${pick('sun', t.normal, true)}${pick('hot', t.hot, false)}${pick('rain', t.rain, false)}</div>
          </div>
          <div class="so-shown"><p class="so-cap">${t.app}</p>
            <div class="so-room" lang="tr">
              ${pane(scene({ plant: 'tulip', pot: 'cat', standing: 'elephant', cols: 60, night: true }), '', canvas(border('ivy', 92, 56, false), '', 'so-border'))}
              ${sill('13 gün', 'Rekor 18')}
              <div class="so-panel"><p class="so-verdict">Lokum büyüdü</p><p class="so-cause">Sulandı. Bugün 13. günü.</p></div>
            </div>
          </div>
          <p class="so-say" aria-live="polite">${say}</p>
        </div>`;
}

// Görünüm atölyesi: pencerede widget, yanında uygulamadaki seçim kutuları.
const start = { plant: 'sunflower', pot: 'cat', can: 'elephant', back: 'sunset', frame: 'none', sharp: false, name: true, day: true, show: true };
function lookPicker(ctx) {
  const t = text(ctx).look;
  const model = widget(start);
  const parts = [['plant', 'Çiçek', PLANTS], ['pot', 'Saksı', POTS], ['can', 'Kap', CANS], ['back', 'Arka plan', BACKS], ['frame', 'Çerçeve', FRAMES]];
  const cells = (key, set) => `<div class="so-cells">${list(Object.entries(set), ([id, [label]]) => `<button type="button" class="so-cell" data-pick="${key}:${id}" aria-pressed="${start[key] === id}">${img(choice(key, id))}<span>${label}</span></button>`)}</div>`;
  const corners = `<div class="so-corners" role="group" aria-label="Köşeler"><span>Köşeler</span><button type="button" class="so-cell" data-pick="sharp:0" aria-pressed="true">Yumuşak</button><button type="button" class="so-cell" data-pick="sharp:1" aria-pressed="false">Köşeli</button></div>`;
  const check = (name, label) => `<label class="so-check"><input type="checkbox" name="${name}" checked><span>${label}</span></label>`;
  const content = `<div class="so-checks">${check('name', 'Çiçeğin adı')}${check('day', 'Kaçıncı günde olduğu')}${check('show', 'Sulama kabı')}<p class="so-label">Sulayınca yeni güne kadar kaybolur. Kapatırsan widget’a dokunup uygulamada sularsın.</p></div>`;
  const all = [...parts.map(([key, label, set]) => [key, label, (key === 'frame' ? corners : '') + cells(key, set)]), ['content', 'İçerik', content]];
  return `<div class="so so-look" data-px="solma" data-so-look='${json(start)}' role="group" aria-label="${t.label}">
          <div class="so-look-view"><div class="so-window is-home" role="img" aria-label="${t.preview}">
            <div class="so-w" data-soft="all" style="--edge:${model.edge}"><div class="so-w-in">
              <div class="so-w-box">${canvas(model.draw(0), '', 'so-w-scene')}${canvas(choice('can', start.can), '', 'so-w-can')}</div>
              <div class="so-w-bar" lang="tr"><b class="so-w-name">Biber</b><b class="so-w-day">12. gün</b></div>
            </div>${canvas(border('gold', 53, 44, false), '', 'so-border').replace('<canvas', '<canvas hidden')}</div>
          </div><div class="so-sill"></div></div>
          <div class="so-look-pick" lang="tr">
            <div class="so-tabs" role="tablist" aria-label="${t.parts}">${list(all, ([key, label], i) => `<button type="button" role="tab" class="so-cell" id="so-t-${key}" aria-controls="so-p-${key}" aria-selected="${!i}"${i ? ' tabindex="-1"' : ''}>${label}</button>`)}</div>
            ${list(all, ([key, , html], i) => `<div role="tabpanel" id="so-p-${key}" aria-labelledby="so-t-${key}"${i ? ' hidden' : ''}>${html}</div>`)}
          </div>
        </div>`;
}

// Üç küçük parça: şehir araması (City.kt), paylaşılan resim (Share.kt), kürek (MainActivity.kt dig).
const CITIES = [
  ['izm', 'İzmir', 'Europe/Istanbul', ['İzmir, Türkiye', 'İzmit, Kocaeli, Türkiye', 'Izmayil, Odesa, Ukrayna']],
  ['東京', 'Tokyo', 'Asia/Tokyo', ['Tokyo, Japonya']],
  ['viyana', 'Vienna', 'Europe/Vienna', ['Vienna, Avusturya']],
];
function extras(ctx) {
  const t = text(ctx);
  const share = scene({ plant: 'rose', pot: 'rocket', cols: 40, back: BACKS.dots[1] });
  return [
    `<div class="so so-tile so-city" data-px="solma" data-so-city role="group" aria-label="${t.city.label}"><div class="so-queries">${list(CITIES, ([query, city, zone, results], i) => `<button type="button" class="so-query" aria-pressed="${!i}" data-city="${city}" data-zone="${zone}" data-results='${json(results)}'>${query}</button>`)}</div>
          <div lang="tr"><p class="so-label">Şehir</p><p class="so-field"><span class="so-typed">izm</span><i></i></p><ul class="so-found">${list(CITIES[0][3], (label) => `<li>${label}</li>`)}</ul>
          <div class="so-card so-box" aria-live="polite"><span>${badgeImg('moon')}<span><small><b class="so-where">İzmir, bugün</b> · Sonuç 21.00’de</small><span class="so-left">3 sa 48 dk kaldı</span></span></span></div></div></div>`,
    `<div class="so so-tile so-share" data-px="solma"><figure role="img" aria-label="${t.city.share}"><div>${img(share)}${img(border('white', 44, 44, false), 'so-px so-border')}</div><figcaption lang="tr"><b>Nar</b><span>12 gündür yaşıyor</span><em>Solma</em></figcaption></figure></div>`,
    `<div class="so so-tile so-dig" data-px="solma" data-so-dig='${json(t.dig)}' role="group" aria-label="${t.dig.label}"><div lang="tr">
            ${pane(scene({ plant: 'sunflower', pot: 'bucket', cols: 60 }), '')}
            ${sill('12 gün', 'Rekor 18', `<button type="button" class="so-tool" aria-label="Kürek: ${t.dig.button}">${icons.shovel}<span>Kürek</span></button>`)}
            <div class="so-panel"><p class="so-verdict">Biber</p><p class="so-cause">12 gündür yaşıyor</p><button type="button" class="so-primary so-next" disabled>Yeni çiçek ek</button></div>
          </div><p class="so-say sr-only" aria-live="polite"></p></div>`,
  ];
}

export default {
  hero: (ctx) => pano(ctx, true),
  stage: (ctx) => pano(ctx, false),
  visuals: { weatherGame, dragWater, sharedFlower, lookPicker, extras },
};
