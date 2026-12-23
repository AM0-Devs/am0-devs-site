// Katabasis görselleri. Oyun içi metinler ve sayılar oyunun kodundan; ekran içi yazılar oyundaki gibi yalnız Türkçe (lang="tr"),
// en/de sayfada altlarına kısa karşılık (.kb-gloss) gelir. Etkileşim brand/products/katabasis.js, görünüm katabasis.css.
// Resimler: ikonlar.webp (8x5 simge), kadro.webp (7x2 düşman), oyun.webp (canlı sahnenin parçaları) oyunun kendi çizim kodundan basıldı.
const list = (items, fn) => items.map(fn).join('');
const json = (value) => JSON.stringify(value).replaceAll('&', '&amp;').replaceAll("'", '&#39;');
const img = (root, name, w, h, attrs = 'loading="lazy"') => `<img src="${root}brand/products/katabasis/${name}.webp" width="${w}" height="${h}" alt="" ${attrs}>`;

const icons = 'sword spear bow shield fists bolt wave blades fog ice torch beam whip forge heart chain ares hermes artemis titan nektar kronos gaia nar ambrosia obol ikiz helios ofke orak ayna zil storm inferno phalanx massacre aurora hunt'.split(' ');
const icon = (id, className = '') => { const n = icons.indexOf(id); return `<i class="kb-i${className && ` ${className}`}" style="--x:${n % 8};--y:${n >> 3}" aria-hidden="true"></i>`; };

const T = {
  tr: {
    embers: 'Katabasis’in ana menü sahnesi: taçlı ve kanatlı Ölüm, yeşil Styks nehrinin üstünde yükseliyor.',
    game: 'Oynanabilir küçük Katabasis sahnesi. Yön tuşları ya da WASD yürür, Boşluk atılır, Q tanrı çağrısı, Esc duraklatır.',
    note: '<b>Bu küçük bir deneme sahnesi, oyunun kendisi değil.</b> Aster’le iki dakika oynarsın, yalnız üç silah var. Burada çağrı çubuğu dolu başlar, oyunda %25 dolu.',
    keys: [['WASD', 'yürü'], ['Boşluk', 'atıl'], ['Q', 'çağrı']], touchKeys: 'Dokunmatik ekranda yürümek için sahnede parmağını sürükle. Küçük düğme atılır, büyük düğme tanrını çağırır.',
    gloss: 'Ekrandaki “leş”, öldürdüğün düşman demek.',
    pause: 'Duraklat ya da sürdür', dash: 'Atıl', call: 'Tanrı çağrısı', level: 'Seviye atladın, bir kart seç.', end: 'Koşu bitti: {t}, seviye {l}, {k} leş.',
    heroes: 'Kahraman seç', diffs: 'Zorluk seç', cast: (n) => `${n} çağrısını göster`,
    diff: (h, d, g) => `Düşman canı ×${h}, vuruşu ×${d}, obol ×${g}.`,
    evo: 'Tarif türü', weapon: 'Silah seç', scrub: 'Koşu saati', stops: 'Boss durakları', next: 'Sahneyi ilerlet', skip: 'Sahneyi atla', mirror: 'Kalıcı güçler',
  },
  en: {
    embers: 'The main menu scene of Katabasis: Death, crowned and winged, rises above the green river Styx.',
    game: 'Small playable Katabasis scene. Arrow keys or WASD walk, Space dashes, Q calls the god, Esc pauses.',
    note: '<b>This is a small sample scene, not the game itself.</b> Two minutes with Aster and three weapons. The call bar starts full here; in the game it starts at 25%.',
    keys: [['WASD', 'walk'], ['Space', 'dash'], ['Q', 'call']], touchKeys: 'On a touchscreen, drag on the scene to walk. The small button dashes, the big one calls the god.',
    gloss: 'On screen: <i lang="tr">Aşağı in</i> descend, <i lang="tr">Seviye</i> level, <i lang="tr">leş</i> kills, <i lang="tr">hasar</i> damage, <i lang="tr">alan</i> area.',
    pause: 'Pause or resume', dash: 'Dash', call: 'Divine call', level: 'Level up. Pick a card.', end: 'Run over: {t}, level {l}, {k} kills.',
    heroes: 'Choose a hero', diffs: 'Choose a difficulty', cast: (n) => `Show ${n}’s call`,
    diff: (h, d, g) => `Enemy health ×${h}, damage ×${d}, obols ×${g}.`,
    chest: 'Press “Sandık aç” to open the chest.', evo: 'Recipe type', weapon: 'Choose a weapon', scrub: 'Run clock', stops: 'Boss stops', next: 'Continue the scene', skip: 'Skip the scene', mirror: 'Permanent powers',
    places: '<b lang="tr">Tartaros</b>: the bottom of the pit. <b lang="tr">Asphodel</b>: the burning meadows. <b lang="tr">Elysion</b>: the garden of heroes. <b lang="tr">Styks Kıyısı</b>, the bank of the Styx: the last crossing. <i lang="tr">Ölüm geliyor</i> means Death is coming.',
  },
  de: {
    embers: 'Die Hauptmenü-Szene von Katabasis: Der Tod, gekrönt und geflügelt, erhebt sich über dem grünen Fluss Styx.',
    game: 'Kleine spielbare Katabasis-Szene. Pfeiltasten oder WASD laufen, Leertaste sprintet, Q ruft die Gottheit, Esc hält an.',
    note: '<b>Das ist eine kleine Probeszene, nicht das Spiel selbst.</b> Zwei Minuten mit Aster und drei Waffen. Der Ruf-Balken ist hier von Anfang an voll, im Spiel zu 25 %.',
    keys: [['WASD', 'laufen'], ['Leertaste', 'sprinten'], ['Q', 'rufen']], touchKeys: 'Auf dem Touchscreen ziehst du über die Szene, um zu laufen. Der kleine Knopf sprintet, der große ruft die Gottheit.',
    gloss: 'Auf dem Bildschirm: <i lang="tr">Aşağı in</i> hinabsteigen, <i lang="tr">Seviye</i> Stufe, <i lang="tr">leş</i> besiegte Gegner, <i lang="tr">hasar</i> Schaden, <i lang="tr">alan</i> Reichweite.',
    pause: 'Anhalten oder fortsetzen', dash: 'Sprint', call: 'Göttlicher Ruf', level: 'Stufenaufstieg. Wähle eine Karte.', end: 'Lauf beendet: {t}, Stufe {l}, {k} Gegner besiegt.',
    heroes: 'Held wählen', diffs: 'Schwierigkeit wählen', cast: (n) => `Ruf von ${n} zeigen`,
    diff: (h, d, g) => `Leben der Gegner ×${h}, Schaden ×${d}, Obolen ×${g}.`,
    chest: 'Drück auf „Sandık aç“, um die Truhe zu öffnen.', evo: 'Art des Rezepts', weapon: 'Waffe wählen', scrub: 'Uhr des Laufs', stops: 'Boss-Stationen', next: 'Szene fortsetzen', skip: 'Szene überspringen', mirror: 'Dauerhafte Kräfte',
    places: '<b lang="tr">Tartaros</b>: der Grund der Grube. <b lang="tr">Asphodel</b>: die brennenden Wiesen. <b lang="tr">Elysion</b>: der Garten der Helden. <b lang="tr">Styks Kıyısı</b>, das Ufer des Styx: der letzte Übergang. <i lang="tr">Ölüm geliyor</i> heißt: Der Tod kommt.',
  },
};

/* ---------- Ana menü sahnesi (açılış ve liste) ---------- */
// .kb-pan 16:9 resmi kaplayacak kadar büyür; kor ve göz ışığı resmin yüzdeleriyle yerleşir, kırpılınca kaymaz.
const scene = ({ root, language }, eager) => `<div class="kb-pan">
          <img src="${root}brand/products/katabasis/sahne.webp" width="1920" height="1080" alt="${T[language].embers}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}>
          <i class="kb-eye"></i><i class="kb-fire" style="--l:81.7%;--t:63.5%"></i><i class="kb-fire" style="--l:94.2%;--t:66%"></i><i class="kb-mist"></i>
          <canvas data-kb="kor" aria-hidden="true"></canvas>
        </div>`;
const hero = (ctx) => `<div class="kb kb-hero" data-px="katabasis" data-kb="menu">${scene(ctx, true)}</div>`;
const stage = (ctx) => `<div class="kb kb-stage" data-px="katabasis" data-kb="menu">${scene(ctx)}
        ${img(ctx.root, 'aster', 500, 591, 'loading="lazy" class="kb-front"')}</div>`;

/* ---------- Koşu: oynanabilir sahne ---------- */
// b: 1. seviye (hasar, bekleme, alan, adet, sıçrama); lv: her seviyenin kattığı; w: evrim eşi. Hepsi oyunun data.js dosyasından.
const ARMS = {
  sword: { n: 'Stygia Kılıcı', i: 0, c: '#ff3040', nt: 'ek savurma', b: { d: 17, c: 1, a: 1, n: 1, p: 0 }, lv: [{ d: 1.25 }, { a: 1.15 }, { n: 1 }, { d: 1.25 }, { c: .85 }, { a: 1.15, d: 1.15 }, { n: 1, d: 1.2 }], w: 'ares', t: 'En yakın düşmana üçlü kombo. Üçüncü darbe çok daha geniştir.' },
  bolt: { n: 'Zeus Yıldırımı', i: 5, c: '#ffe14a', nt: 'yıldırım', b: { d: 22, c: 1.7, a: 1, n: 1, p: 2 }, lv: [{ n: 1 }, { d: 1.25 }, { p: 2 }, { n: 1 }, { c: .85 }, { d: 1.3 }, { n: 1, p: 2 }], w: 'kronos', t: 'Rastgele düşmana düşer, yakındakilere sıçrar.' },
  wave: { n: 'Poseidon Dalgası', i: 6, c: '#3aa8ff', nt: 'dalga', b: { d: 20, c: 2.7, a: 1, n: 1, p: 0 }, lv: [{ a: 1.15 }, { d: 1.3 }, { c: .85 }, { n: 1 }, { a: 1.15 }, { d: 1.4 }, { c: .85, d: 1.2 }], w: 'gaia', t: 'Çevrene yayılan dalga düşmanları geri savurur.' },
};
const GIFTS = { ares: ['Ares’in Kanı', 16, '+%10 hasar', { might: .1 }], hermes: ['Hermes Sandaleti', 17, '+%8 hareket hızı, atılma daha çabuk dolar', { speed: .08, dash: .1 }], artemis: ['Artemis’in Gözü', 18, '+%7 kritik şansı', { crit: .07 }], titan: ['Titan Derisi', 19, 'Alınan her vuruş 2 azalır', { armor: 2 }], nektar: ['Nektar', 20, '+%15 azami can', { hp: .15 }], kronos: ['Kronos’un Kumu', 21, 'Silahlar %7 daha sık ateşler', { cd: -.07 }], gaia: ['Gaia’nın Kökü', 22, '+%9 alan', { area: .09 }] };
// oyun.webp parçaları: [x, y, en, boy, çapa x, çapa y, ölçek]
const PIC = {
  shade: [[1216, 468], [1342, 468], [0, 702], [126, 702]].map(([x, y]) => [x, y, 124, 137, 56, 114, 1.1]), bat: [0, 1, 2, 3].map((i) => [252 + i * 130, 702, 128, 93, 56, 74, 1.1]), skel: [0, 1, 2, 3].map((i) => [772 + i * 126, 702, 124, 159, 56, 132, 1.1]),
  column: [1276, 702, 95, 257, 50, 257, .95], column2: [1373, 702, 124, 143, 55, 138, .95], statue: [0, 961, 105, 209, 55, 209, .95], brazier: [107, 961, 76, 95, 40, 93, .95], chest: [185, 961, 96, 92, 48, 78, 1], skulls: [341, 961, 124, 76, 65, 72, .95], cage: [467, 961, 90, 170, 45, 162, 1],
  gem0: [559, 961, 30, 40, 15, 20, 1], gem1: [591, 961, 30, 40, 15, 20, 1], gem2: [659, 961, 30, 40, 15, 20, 1], coin: [623, 961, 34, 34, 17, 17, 1],
};
const arena = ({ root, language }) => {
  const t = T[language];
  return `<div class="kb kb-arena" data-px="katabasis" data-kb="oyun" data-t='${json({ level: t.level, end: t.end, root: `${root}brand/products/katabasis/`, ARMS, GIFTS, PIC })}'>
          <div class="kb-game">
            ${img(root, 'oyun-kare', 960, 750, 'loading="lazy" class="kb-poster"')}
            <canvas tabindex="-1" role="img" aria-label="${t.game}"></canvas>
            <div class="kb-hud" lang="tr" aria-hidden="true">
              <u class="kb-xp"><i></i></u><div class="kb-tl"><div class="kb-slots"><span class="kb-slot">${icon('sword')}<b>1</b></span></div><div class="kb-slots is-small"></div></div>
              <b class="kb-clock">00:00</b><div class="kb-tr"><b class="kb-lv">Seviye 1</b><span class="kb-kills">0 leş</span><span class="kb-gold">0 obol</span></div>
              <div class="kb-bl"><div class="kb-hp"><i></i><b>120 / 120</b></div><div class="kb-dash"><i></i></div><div class="kb-trait"><b>Kan Öfkesi</b><u><i></i></u><span></span></div></div>
            </div>
            <button type="button" class="kb-callbar" style="--c:#ff3a3a;--f:1" aria-label="${t.call}: Kan Tufanı" hidden><i></i><b lang="tr">Q · Kan Tufanı</b></button>
            <button type="button" class="kb-round kb-atil" aria-label="${t.dash}" hidden><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M16 11l13 13-13 13M29 11l13 13-13 13M5 18h7M3 24h9M5 30h7"/></svg></button>
            <button type="button" class="kb-round kb-cagir" aria-label="${t.call}" hidden></button>
            <i class="kb-joy" aria-hidden="true"><i></i></i>
            <button type="button" class="kb-pause" aria-label="${t.pause}" hidden>II</button>
            <div class="kb-cards" lang="tr" hidden></div>
            <div class="kb-over" lang="tr"><p class="kb-h">Kim inecek? <em>Aster.</em></p><p class="kb-res"></p><button type="button" class="kb-btn is-go" hidden>Aşağı in</button></div>
          </div>
          <p class="sr-only" aria-live="polite"></p>
          <p class="kb-keys">${list(t.keys, ([key, label]) => `<span><kbd>${key}</kbd> ${label}</span>`)}</p>
          <p class="kb-note">${t.note} <span class="kb-touch">${t.touchKeys}</span>${t.gloss ? ` <span class="kb-gl">${t.gloss}</span>` : ''}</p>
        </div>`;
};

/* ---------- Kim inecek? ---------- */
const heroes = [
  { id: 'aster', name: 'Aster', col: '#ff3a3a', title: 'Adını unutan', stat: 'Dengeli', trait: '+20 can, aldığın her vuruş 1 azalır. Kalabalığın ortasında güçlenir.', god: 'ares', godName: 'Ares', say: 'Kes, sonra düşün.',
    kit: [['sword', 'Stygia Kılıcı', 'En yakın düşmana üçlü kombo. Üçüncü darbe çok daha geniştir.'], ['Kan Öfkesi', 'Her leş hasarını %1,5 artırır, 20 kata kadar birikir. Üç saniye kimseyi öldürmezse söner.'], ['Kesik', 'Atılırken içinden geçtiği düşmanları keser.'], ['Kan Tufanı', 'Ares kılıcını yere saplar, sen kan kasırgasına dönersin. Sonunda iki dev kesik.']],
    en: 'Balanced. +20 health, every hit you take does 1 less damage. Weapon: Stygian Sword, a three-hit combo whose last blow is much wider. Trait: each kill adds 1.5% damage, up to 20 times; it fades after three seconds without a kill. Dash: cuts everyone he passes through. Call: Ares drives his sword into the ground, you become a whirlwind of blood, and two giant slashes end it.',
    de: 'Ausgewogen. +20 Leben, jeder Treffer gegen dich ist um 1 schwächer. Waffe: Stygisches Schwert, eine Dreierkombo mit weitem letzten Schlag. Eigenschaft: Jeder besiegte Gegner bringt 1,5 % Schaden, bis zu 20-mal; nach drei Sekunden ohne Sieg erlischt sie. Sprint: schneidet alle, durch die er hindurchläuft. Ruf: Ares rammt sein Schwert in den Boden, du wirst zum Blutwirbel, am Ende folgen zwei riesige Schnitte.' },
  { id: 'ione', name: 'Ione', col: '#8fd0ff', title: 'Ayın avcısı', stat: 'Hızlı, kırılgan', trait: '+%12 kritik, +%12 hız. Canı 20 azdır.', god: 'artemis', godName: 'Artemis', say: 'Nefesini tut. Şimdi bırak.',
    kit: [['bow', 'Ay Yayı', 'En yakın hedefe hızlı, delici ok yelpazesi.'], ['Avcı Mesafesi', 'Uzaktaki düşmanlara %25 fazla hasar verir.'], ['Ay Adımı', 'Atılınca yayı hemen gerilir, sonraki atış üç ok fazla çıkar.'], ['Gümüş Sağanak', 'Artemis ayı indirir, gökten ok yağar. Sonunda dev bir ok her şeyi deler.']],
    en: 'Fast, fragile. +12% critical chance, +12% speed, 20 less health. Weapon: Moon Bow, a fan of quick, piercing arrows. Trait: 25% more damage to distant enemies. Dash: the bow draws at once, and the next shot fires three extra arrows. Call: Artemis brings down the moon and arrows rain from the sky; at the end, one giant arrow pierces everything.',
    de: 'Schnell, zerbrechlich. +12 % kritische Treffer, +12 % Tempo, 20 Leben weniger. Waffe: Mondbogen, ein Fächer schneller, durchschlagender Pfeile. Eigenschaft: 25 % mehr Schaden gegen entfernte Gegner. Sprint: Der Bogen spannt sich sofort, der nächste Schuss hat drei Pfeile mehr. Ruf: Artemis holt den Mond herab, Pfeile regnen vom Himmel, am Ende durchschlägt ein riesiger Pfeil alles.' },
  { id: 'damon', name: 'Damon', col: '#ffc84a', title: 'Düşen hoplit', stat: 'Dayanıklı, ağır', trait: '+40 can, aldığın her vuruş 3 azalır. %10 yavaştır.', god: 'athena', godName: 'Athena', say: 'Kalkan da bir silahtır.',
    kit: [['spear', 'Akheron Mızrağı', 'Düz bir hatta herkesi delen hızlı hamleler.'], ['Hoplit Duruşu', 'Kısa bir an durunca siper alır: %35 az hasar yer, %25 fazla vurur. Yaralanınca çevresini iter.'], ['Omuz Darbesi', 'Atılırken çarptığı düşmanları savurur ve sersemletir.'], ['Aigis Kubbesi', 'Dört saniye Aigis seni korur, yerden mızraklar fışkırır. Sonunda düşmanlar taş kesilip kırılır.']],
    en: 'Tough, heavy. +40 health, every hit you take does 3 less damage, 10% slower. Weapon: Acheron Spear, quick thrusts that pierce everyone in a line. Trait: stand still for a moment and he takes cover, with 35% less damage taken and 25% more dealt; when hurt, he pushes everyone back. Dash: throws and stuns whoever he hits. Call: the Aegis protects you for four seconds while spears burst from the ground; at the end, enemies turn to stone and shatter.',
    de: 'Zäh, schwer. +40 Leben, jeder Treffer gegen dich ist um 3 schwächer, 10 % langsamer. Waffe: Acheron-Speer, schnelle Stöße, die alle in einer Linie durchbohren. Eigenschaft: Bleibt er kurz stehen, geht er in Deckung, nimmt 35 % weniger Schaden und teilt 25 % mehr aus; wird er verletzt, stößt er alle zurück. Sprint: schleudert und betäubt, wen er trifft. Ruf: Vier Sekunden schützt dich die Aigis, Speere schießen aus dem Boden, am Ende erstarren die Gegner zu Stein und zerbrechen.' },
  { id: 'nyssa', name: 'Nyssa', col: '#ff6ae0', title: 'Üç yolun cadısı', stat: 'Çoğaltan', trait: 'Tüm silahlarda +1 adet. Hasarı %8 düşüktür.', god: 'hekate', godName: 'Hekate', say: 'Üç yolun üçü de yanıyor.',
    kit: [['torch', 'Hekate Meşalesi', 'Hedefini kovalayan ruh alevleri çarpınca patlar.'], ['Ruh Hasadı', 'Her onuncu leşten bir ruh alevi kalkıp yeni av arar.'], ['Gölge Yemi', 'Atıldığı yerde bir gölge bırakır, gölge az sonra patlar.'], ['Üç Ay Tutulması', 'Hekate üç ay doğurur, aylar sırayla düşer. Tüm düşmanlar yavaşlar.']],
    en: 'The multiplier. Every weapon sends out one more, 8% less damage. Weapon: Torch of Hecate, soul flames that chase their target and burst. Trait: every tenth kill releases a soul flame that hunts for new prey. Dash: leaves a shadow behind that explodes a moment later. Call: Hecate gives birth to three moons that fall one after another; all enemies slow down.',
    de: 'Vervielfacherin. Jede Waffe schickt eins mehr los, 8 % weniger Schaden. Waffe: Fackel der Hekate, Seelenflammen, die ihr Ziel verfolgen und zerplatzen. Eigenschaft: Aus jedem zehnten besiegten Gegner steigt eine Seelenflamme auf und sucht neue Beute. Sprint: hinterlässt einen Schatten, der kurz darauf explodiert. Ruf: Hekate gebiert drei Monde, die nacheinander fallen; alle Gegner werden langsamer.' },
];
const diffs = [['Gölge', 'Rahat bir iniş', '#6ae0b0', '0,75', '0,6', '0,7'], ['Kahraman', 'Olması gerektiği gibi', '#f2b24a', '1', '0,88', '1'], ['Titan', 'Kalabalık ve acımasız', '#ff5a3a', '1,35', '1,25', '1,7'], ['Tartaros', 'Kazananlara açılır', '#c25aff', '2', '1,85', '2,6']];

const selection = ({ root, language }) => {
  const t = T[language];
  const num = (text) => language === 'en' ? text.replace(',', '.') : text;
  return `<div class="kb kb-select" data-px="katabasis" data-kb="secim">
        <div class="kb-screen" lang="tr">
          <p class="kb-h">Kim inecek?</p>
          <div class="kb-heroes" role="group" aria-label="${t.heroes}">${list(heroes, (h, index) => `
            <button type="button" class="kb-hr" data-v="${h.id}" aria-pressed="${!index}" style="--c:${h.col}">${img(root, h.id, 500, 591)}${icon(h.kit[0][0], 'kb-wi')}<span><b>${h.name}</b><em>${h.title}</em></span></button>`)}
          </div>
          <div aria-live="polite">${list(heroes, (h, index) => `
          <div class="kb-kit" data-for="${h.id}" style="--c:${h.col}"${index ? ' hidden' : ''}>
            <p class="kb-tr-line"><b>${h.stat}.</b> ${h.trait}</p>
            <div>${icon(h.kit[0][0])}<em>Silahı</em><b>${h.kit[0][1]}</b><p>${h.kit[0][2]}</p></div>
            <div><em>Özelliği</em><b>${h.kit[1][0]}</b><p>${h.kit[1][1]}</p></div>
            <div><em>Atılması</em><b>${h.kit[2][0]}</b><p>${h.kit[2][1]}</p></div>
            <div><em>Çağrısı</em><b>${h.kit[3][0]}</b><p>${h.kit[3][1]}</p>
              <button type="button" class="kb-callbar" style="--f:1" data-god='${json({ src: `${root}brand/products/katabasis/cagri-${h.god}.webp`, god: h.godName, call: h.kit[3][0], say: h.say, col: h.col })}' aria-label="${t.cast(h.name)}"><i></i><b>Q · ${h.kit[3][0]}</b></button></div>
          </div>`)}
          </div>
          <div class="kb-diffs" role="group" aria-label="${t.diffs}">${list(diffs, ([name, text, col, hp, dmg, gold], index) => `
            <button type="button" aria-pressed="${index === 1}" style="--c:${col}" data-d="${t.diff(num(hp), num(dmg), num(gold))}"><b>${name}</b><span>${text}</span></button>`)}
          </div>
          <div class="kb-cut" aria-hidden="true"></div>
        </div>
        <div class="kb-gloss">${language === 'tr' ? '' : list(heroes, (h, index) => `<p data-for="${h.id}"${index ? ' hidden' : ''}><b>${h.name}.</b> ${h[language]}</p>`)}
          <p aria-live="polite"><b lang="tr" class="kb-dn">Kahraman.</b> <span class="kb-dd">${t.diff(1, num('0,88'), 1)}</span></p></div>
      </div>`;
};

/* ---------- Evrim ---------- */
// [silah, ad, renk, evrim eşi, eş adı, evrim adı, açıklama, yalnız kimde, en, de]
const recipes = [
  ['sword', 'Stygia Kılıcı', '#ff3040', 'ares', 'Ares’in Kanı', 'Kan Hasadı', 'Tam tur savurur, kızıl dalgalar fırlatır ve vurdukça can çalar.', 'aster', 'Stygian Sword + Blood of Ares = Blood Harvest. Full-circle swings that throw crimson waves and steal health.', 'Stygisches Schwert + Blut des Ares = Bluternte. Schwünge im vollen Kreis, die rote Wellen werfen und Leben stehlen.'],
  ['spear', 'Akheron Mızrağı', '#2fe6c4', 'hermes', 'Hermes Sandaleti', 'Fırtına Yıldızı', 'Sekiz yöne birden saplanır, uçlarından mızraklar fırlar.', 'damon', 'Acheron Spear + Sandal of Hermes = Storm Star. Thrusts in eight directions at once and launches spears from the tips.', 'Acheron-Speer + Sandale des Hermes = Sturmstern. Stößt in acht Richtungen zugleich, aus den Spitzen fliegen Speere.'],
  ['bow', 'Ay Yayı', '#8fb4ff', 'artemis', 'Artemis’in Gözü', 'Gümüş Yağmur', 'Oklar hedefini kovalar ve gökten ok sağanağı iner.', 'ione', 'Moon Bow + Eye of Artemis = Silver Rain. Arrows chase their target and a volley falls from the sky.', 'Mondbogen + Auge der Artemis = Silberschauer. Pfeile verfolgen ihr Ziel, und vom Himmel fällt eine Salve.'],
  ['shield', 'Titan Kalkanı', '#ffc040', 'titan', 'Titan Derisi', 'Gorgon Aigisi', 'Her sekişte şok dalgası yayar ve düşmanları taşa çevirir.', '', 'Titan Shield + Titan Hide = Gorgon Aegis. Every bounce sends a shock wave and turns enemies to stone.', 'Titanenschild + Titanenhaut = Gorgonen-Aigis. Jeder Abpraller löst eine Schockwelle aus und versteinert Gegner.'],
  ['fists', 'Titan Yumrukları', '#ff8a2a', 'nektar', 'Nektar', 'Titanomakhia', 'Her dördüncü yumruk yeri yaran devasa bir depremdir.', '', 'Titan Fists + Nectar = Titanomachy. Every fourth punch is a huge earthquake that splits the ground.', 'Titanenfäuste + Nektar = Titanomachie. Jeder vierte Schlag ist ein gewaltiges Beben, das den Boden aufreißt.'],
  ['bolt', 'Zeus Yıldırımı', '#ffe14a', 'kronos', 'Kronos’un Kumu', 'Olimpos’un Gazabı', 'Dinmeyen fırtına: yıldırımlar düştüğü yeri patlatır.', '', 'Bolt of Zeus + Sand of Kronos = Wrath of Olympus. An endless storm: lightning blasts the spot it strikes.', 'Blitz des Zeus + Sand des Kronos = Zorn des Olymp. Ein Sturm ohne Ende: Blitze sprengen die Stelle, an der sie einschlagen.'],
  ['wave', 'Poseidon Dalgası', '#3aa8ff', 'gaia', 'Gaia’nın Kökü', 'Kraken’in Çağrısı', 'Girdaplar düşmanları içine çeker, ardından dev dalga vurur.', '', 'Wave of Poseidon + Root of Gaia = Call of the Kraken. Whirlpools pull enemies in, then a giant wave hits.', 'Welle des Poseidon + Wurzel der Gaia = Ruf des Kraken. Strudel ziehen Gegner hinein, dann trifft eine Riesenwelle.'],
  ['blades', 'Ares Halkası', '#ff4a5a', 'nar', 'Persephone’nin Narı', 'Sonsuz Savaş', 'Çift halka bıçak hiç durmadan döner.', '', 'Ring of Ares + Persephone’s Pomegranate = Endless War. A double ring of blades that never stops spinning.', 'Ring des Ares + Granatapfel der Persephone = Endloser Krieg. Ein doppelter Klingenring, der nie stillsteht.'],
  ['fog', 'Dionysos Sisi', '#c04aff', 'ambrosia', 'Ambrosia', 'Bakkhanalia', 'Göller kaynar, sonunda hepsi birden patlar.', '', 'Mist of Dionysus + Ambrosia = Bacchanalia. The pools boil and finally burst all at once.', 'Nebel des Dionysos + Ambrosia = Bacchanalien. Die Lachen kochen und platzen am Ende alle zugleich.'],
  ['ice', 'Demeter Kırağısı', '#8fe8ff', 'obol', 'Kharon’un Obolü', 'Ebedî Kış', 'Çevrende tipi kopar, sarkıtlar düşmanı dondurur.', '', 'Frost of Demeter + Charon’s Obol = Eternal Winter. A blizzard breaks out around you and icicles freeze enemies.', 'Reif der Demeter + Obolus des Charon = Ewiger Winter. Um dich bricht ein Schneesturm los, Eiszapfen frieren Gegner ein.'],
  ['torch', 'Hekate Meşalesi', '#ff5ad8', 'ikiz', 'İkiz Ruh', 'Üç Yüzlü Alev', 'Her alev patladığında ikiye bölünüp yeniden avlanır.', 'nyssa', 'Torch of Hecate + Twin Soul = Three-Faced Flame. Each flame splits in two when it bursts and hunts again.', 'Fackel der Hekate + Zwillingsseele = Dreigesichtige Flamme. Jede Flamme teilt sich beim Zerplatzen und jagt weiter.'],
  ['beam', 'Apollon Işını', '#ffa82a', 'helios', 'Helios’un Tacı', 'Güneş Arabası', 'Dört ışın sonsuza dek döner.', '', 'Ray of Apollo + Crown of Helios = Sun Chariot. Four rays that turn forever.', 'Strahl des Apollon + Krone des Helios = Sonnenwagen. Vier Strahlen, die sich ewig drehen.'],
  ['whip', 'Erinys Kırbacı', '#ff4a6a', 'ofke', 'Dinmeyen Öfke', 'Üç Kız Kardeş', 'Üç kırbaç birden döner; vurulanlar için için yanar.', '', 'Whip of the Erinyes + Unceasing Rage = Three Sisters. Three whips spin at once; whoever they hit smolders.', 'Peitsche der Erinnyen + Unstillbarer Zorn = Drei Schwestern. Drei Peitschen kreisen zugleich, Getroffene schwelen.'],
  ['forge', 'Hephaistos Ocağı', '#ff8a2a', 'orak', 'Titan Orağı', 'Talos’un Kalbi', 'Toplar çift namlulu olur ve çevresine alev halkaları salar.', '', 'Forge of Hephaestus + Titan Sickle = Heart of Talos. The cannons get two barrels and send out rings of fire.', 'Esse des Hephaistos + Titanensichel = Herz des Talos. Die Geschütze bekommen zwei Läufe und senden Flammenringe aus.'],
  ['heart', 'Aphrodite’nin Fısıltısı', '#ff5a96', 'ayna', 'Aphrodite’nin Aynası', 'Ölümcül Aşk', 'Kalbi kırık ölenler patlar ve çevresindekilere de bulaştırır.', '', 'Whisper of Aphrodite + Mirror of Aphrodite = Fatal Love. Those who die heartbroken explode and infect the ones around them.', 'Flüstern der Aphrodite + Spiegel der Aphrodite = Tödliche Liebe. Wer mit gebrochenem Herzen stirbt, explodiert und steckt andere an.'],
  ['chain', 'Kharon’un Zinciri', '#3ad8b0', 'zil', 'Rahibenin Çanı', 'Son Geçiş', 'Altı yöne zincir atar, toplananları tek patlamada ezer.', '', 'Charon’s Chain + Bell of the Priestess = Last Crossing. Throws chains in six directions and crushes the catch in one blast.', 'Kette des Charon + Glocke der Priesterin = Letzte Überfahrt. Wirft Ketten in sechs Richtungen und zermalmt alle auf einen Schlag.'],
];
const evoOf = (id) => recipes.find((r) => r[0] === id)[5];
const duos = [
  ['storm', 'Fırtına Denizi', '#5ac8ff', 'bolt', 'wave', 'Dalgalar girdaplarla vurur, her dalgayla gökten yıldırım yağar.', '', 'Wrath of Olympus + Call of the Kraken = Sea of Storms. Waves strike with whirlpools, and each one brings lightning.', 'Zorn des Olymp + Ruf des Kraken = Sturmsee. Wellen schlagen mit Strudeln zu, und jede bringt Blitze vom Himmel.'],
  ['aurora', 'Kuzey Işıkları', '#6affd8', 'ice', 'beam', 'Donduran ışınlar döner, üstüne buz yağar.', '', 'Eternal Winter + Sun Chariot = Northern Lights. Freezing rays turn while ice falls from above.', 'Ewiger Winter + Sonnenwagen = Nordlicht. Frostige Strahlen kreisen, dazu regnet Eis.'],
  ['massacre', 'Kıyım', '#ff2a3a', 'sword', 'blades', 'Kan savuran tam turlar ve hiç durmayan bıçak halkaları.', 'aster', 'Blood Harvest + Endless War = Slaughter. Full swings that spray blood, with rings of blades that never stop.', 'Bluternte + Endloser Krieg = Gemetzel. Volle Schwünge voller Blut und Klingenringe, die nie stillstehen.'],
  ['hunt', 'Eros’un Avı', '#ff8ac8', 'bow', 'heart', 'Güdümlü ok sağanağı ve kalp kıran bumeranglar.', 'ione', 'Silver Rain + Fatal Love = Hunt of Eros. A volley of homing arrows and heartbreaking boomerangs.', 'Silberschauer + Tödliche Liebe = Jagd des Eros. Eine Salve suchender Pfeile und Bumerangs, die Herzen brechen.'],
  ['phalanx', 'Phalanks', '#ffd04a', 'shield', 'spear', 'Sekiz yönlü mızrak duvarı ve durmadan seken kalkanlar.', 'damon', 'Gorgon Aegis + Storm Star = Phalanx. A wall of spears in eight directions and shields that never stop bouncing.', 'Gorgonen-Aigis + Sturmstern = Phalanx. Ein Speerwall in acht Richtungen und Schilde, die ohne Ende abprallen.'],
  ['inferno', 'Mor Cehennem', '#ff3ab0', 'fog', 'torch', 'Kaynayan göller ve bölünen ruh alevleri birlikte saldırır.', 'nyssa', 'Bacchanalia + Three-Faced Flame = Purple Hell. Boiling pools and splitting soul flames attack together.', 'Bacchanalien + Dreigesichtige Flamme = Violette Hölle. Kochende Lachen und sich teilende Seelenflammen greifen gemeinsam an.'],
];
const owner = (id) => { const h = heroes.find((item) => item.id === id); return h ? `<span style="color:${h.col}">Yalnız ${h.name}</span>` : ''; };

const forge = ({ language }) => {
  const t = T[language];
  const at = { en: 8, de: 9 }[language];
  const data = [
    ...recipes.map(([id, name, col, gift, giftName, evo, text, who, ...gloss]) => ({ id, a: id, b: gift, na: name, nb: giftName, was: `${name} evrimleşti`, evo, text, col, who: owner(who), gloss: gloss[at - 8] })),
    ...duos.map(([id, evo, col, a, b, text, who, ...gloss]) => ({ id, a, b, duo: 1, na: evoOf(a), nb: evoOf(b), was: `${evoOf(a)} + ${evoOf(b)}`, evo, text, col, who: owner(who), gloss: gloss[at - 8] })),
  ];
  const first = data[5];
  const pick = (from, to, hidden) => `<div class="kb-picks" role="group" aria-label="${t.weapon}"${hidden ? ' hidden' : ''}>${list(data.slice(from, to), (r, index) => `<button type="button" data-n="${from + index}" aria-pressed="${from + index === (hidden ? -1 : 5)}" aria-label="${r.duo ? r.evo : r.na}"${from + index === 5 ? ' class="is-found"' : ''}>${icon(r.id)}</button>`)}</div>`;
  return `<div class="kb kb-evo" data-px="katabasis" data-kb="evrim" data-w="${t.chest ?? ''}" data-r='${json(data.map((r) => ({ ...r, ia: icons.indexOf(r.a), ib: icons.indexOf(r.b), i: icons.indexOf(r.id) })))}'>
        <div class="kb-screen" lang="tr">
          <div class="kb-tabs" role="group" aria-label="${t.evo}"><button type="button" aria-pressed="true">Evrim kodeksi</button><button type="button" aria-pressed="false">İkili evrimler</button><span class="kb-count"><b>1</b> / 22</span></div>
          <div class="kb-altar is-open" style="--c:${first.col}">
            <div class="kb-side"><span class="kb-slot is-max">${icon(first.a)}<b>8</b></span><small>${first.na}</small></div>
            <span class="kb-op">+</span>
            <div class="kb-side"><span class="kb-slot">${icon(first.b)}</span><small>${first.nb}</small></div>
            <div class="kb-foc"><u></u><s></s>${icon(first.id)}</div>
            <div class="kb-ttl" aria-live="polite"><em>${first.was}</em><p class="kb-h">${first.evo}</p><p>${first.text}</p><p class="kb-own"></p></div>
            <button type="button" class="kb-btn is-go" hidden>Sandık aç</button>
          </div>
          ${pick(0, 16)}${pick(16, 22, true)}
        </div>
        ${first.gloss ? `<p class="kb-gloss" aria-live="polite">${first.gloss}</p>` : ''}
      </div>`;
};

/* ---------- On iki dakikalık iniş ---------- */
// Düşman: [ad, katıldığı dakika, yalnız çıktığı bölge, en, de]
const roster = [['Gölge', 0, '', 'Shade', 'Schatten'], ['Yarasa', .6, '', 'Bat', 'Fledermaus'], ['Kemik Hoplit', 1.4, '', 'Bone Hoplite', 'Knochen&shy;hoplit'], ['Cehennem Tazısı', 2.8, '', 'Hellhound', 'Höllenhund'], ['Alev Kafa', 4, '', 'Flame Skull', 'Flammen&shy;schädel'], ['Lanet Cadısı', 5, '', 'Curse Witch', 'Fluchhexe'], ['Gorgon Başı', 6.5, '', 'Gorgon Head', 'Gorgonen&shy;haupt'], ['Demir Boğa', 7.5, '', 'Iron Bull', 'Eisenstier'], ['Çukur Örümceği', 1, 0, 'Pit Spider', 'Grubenspinne'], ['Kor Semenderi', 0, 1, 'Ember Salamander', 'Glut&shy;salamander'], ['Elysion Şampiyonu', 0, 2, 'Champion of Elysium', 'Champion von Elysion'], ['Siren', 0, 2, 'Siren', 'Sirene'], ['Styks Kayıkçısı', 0, 3, 'Ferryman of the Styx', 'Fährmann des Styx']];
const bosses = { alekto: ['Alekto', 'Dinmeyen Öfke', '#ff3a5a'], arakhne: ['Arakhne', 'Lanetli Dokumacı', '#ff4a7a'], minotor: ['Asterion', 'Labirentin Boğası', '#ff7a2a'], talos: ['Talos', 'Tunçtan Yürek', '#ff8a2a'], kerberos: ['Kerberos', 'Kapının Üç Nefesi', '#ff5a2a'], medusa: ['Medusa', 'Taş Bakışlı', '#8aff5a'], thanatos: ['Thanatos', 'Ölümün Kendisi', '#b04aff'] };
const stops = [['alekto', 'arakhne'], ['minotor', 'talos'], ['kerberos', 'medusa'], ['thanatos']];
const regions = [['Tartaros', 'Çukurun dibi'], ['Asphodel', 'Yanan çayırlar'], ['Elysion', 'Kahramanların bahçesi'], ['Styks Kıyısı', 'Son geçit']];

const descent = ({ root, language }) => {
  const t = T[language];
  const now = 6; // betik yoksa ikinci durak görünür
  const order = [0, 8, 1, 2, 3, 9, 4, 5, 6, 10, 11, 7, 12];
  const foreign = { en: 3, de: 4 }[language];
  return `<div class="kb kb-descent" data-px="katabasis" data-kb="inis" data-region="1" data-r='${json(regions)}'>
        <div class="kb-screen" lang="tr">
          <div class="kb-land" aria-hidden="true"><i></i><svg viewBox="0 0 1200 260" preserveAspectRatio="none"><path d="M-40 120C160 40 300 190 520 150S880 30 1240 110" /><path d="M-40 120C160 40 300 190 520 150S880 30 1240 110" /><path d="M-40 114C160 34 300 184 520 144S880 24 1240 104" /></svg></div>
          <div class="kb-where"><b class="kb-clock">0${now}:00</b><span class="kb-nb"></span><p class="kb-h">Asphodel</p><small>Yanan çayırlar</small></div>
          <div class="kb-bosses">${list(stops, (ids, index) => `<div data-s="${index}" class="${index === 1 ? 'is-lit' : ''}"${index === 1 ? '' : ' hidden'}>${list(ids, (id) => `<figure style="--c:${bosses[id][2]}">${img(root, id, 330, 390)}<figcaption><b>${bosses[id][0]}</b><span>${bosses[id][1]}</span><u><i></i></u></figcaption></figure>`)}</div>`)}</div>
          <ul class="kb-foes">${list(order, (n) => { const [name, from, zone] = roster[n]; return `<li data-a="${from}"${zone === '' ? '' : ` data-z="${zone}"`}${now >= from && (zone === '' || zone === 1) ? '' : ' class="is-off"'}><i style="--x:${n % 7};--y:${n / 7 | 0}"></i><b>${name}</b>${foreign ? `<small lang="${language}">${roster[n][foreign]}</small>` : ''}</li>`; })}</ul>
        </div>
        <div class="kb-track"><input type="range" min="0" max="720" step="5" value="${now * 60}" aria-label="${t.scrub}" aria-valuetext="0${now}:00, Asphodel">
          <div role="group" aria-label="${t.stops}">${list(stops, (ids, index) => `<button type="button" data-t="${(index + 1) * 180}" style="--p:${(index + 1) * 25}%"${index === 1 ? ' aria-current="true"' : ''}><b>${String((index + 1) * 3).padStart(2, '0')}:00</b><span lang="tr">${ids.map((id) => bosses[id][0]).join(' / ')}</span></button>`)}</div></div>
        ${t.places ? `<p class="kb-gloss">${t.places}</p>` : ''}
      </div>`;
};

/* ---------- Ayrıca ---------- */
const talk = [['hekate', 'Hekate', 'Uyandın demek. Lethe’nin kıyısında adını yıkamışlar, geriye yalnız bu kadarın kalmış.'], ['aster', 'Aster', 'Adım… Aster. Bundan eminim. Gerisi sis.'], ['hekate', 'Hekate', 'O sis Thanatos’un işi. Ölüm artık kimseyi ne içeri alıyor ne dışarı salıyor. Aşağı in ve ona sebebini sor.']];
const talkGloss = {
  en: ['So you’re awake. They washed away your name on the banks of the Lethe; this is all that’s left of you.', 'My name… Aster. I’m sure of that. The rest is fog.', 'That fog is Thanatos’s doing. Death no longer lets anyone in or out. Go down and ask him why.'],
  de: ['Du bist also wach. Am Ufer der Lethe hat man deinen Namen fortgewaschen, nur das hier ist von dir geblieben.', 'Mein Name… Aster. Da bin ich sicher. Der Rest ist Nebel.', 'Dieser Nebel ist das Werk des Thanatos. Der Tod lässt niemanden mehr hinein oder hinaus. Steig hinab und frag ihn, warum.'],
};
const powers = [['ares', 'Gölge Gücü', '+%5 hasar', 5, 60, 2, '+5% damage', '+5 % Schaden'], ['nar', 'Ölüme Meydan Okuma', 'Ölünce yarım canla bir kez daha dirilirsin', 2, 300, 1, 'Rise once more with half health', 'Einmal mit halbem Leben auferstehen'], ['hermes', 'Rüzgâr Adımı', '+1 atılma hakkı', 2, 180, 0, '+1 dash', '+1 Sprint'], ['ikiz', 'Kader İpliği', 'Her koşuda +2 kart yenileme', 3, 90, 1, '+2 card rerolls per run', '+2 neue Kartenwürfe pro Lauf']];

const extras = ({ root, language }) => {
  const t = T[language];
  const gloss = talkGloss[language];
  const g = { en: 6, de: 7 }[language];
  return [
    `<div class="kb kb-mini kb-talk" data-px="katabasis" data-kb="hikaye" data-l='${json(talk.map((line, index) => [...line, gloss?.[index]]))}'>
        <div class="kb-face">${img(root, 'aster', 500, 591)}${img(root, 'hekate', 330, 390, 'loading="lazy" class="is-on"')}</div>
        <div class="kb-box" lang="tr"><b>Hekate</b><p aria-live="polite">${talk[0][2]}</p>${gloss ? `<small class="kb-sub" lang="${language}">${gloss[0]}</small>` : ''}<div><button type="button" class="kb-btn is-go" aria-label="Devam: ${t.next}">Devam</button><button type="button" class="kb-btn" aria-label="Atla: ${t.skip}">Atla</button></div></div>
      </div>`,
    `<div class="kb kb-mini kb-mirror" data-px="katabasis" data-kb="ayna" role="group" aria-label="${t.mirror}">
        <p class="kb-h" lang="tr">Gece Aynası</p><p class="kb-purse" lang="tr">Kesende <b>∞ obol</b> var.</p>
        ${list(powers, (p) => `<button type="button" data-l="${p[5]}" data-m="${p[3]}" data-c="${p[4]}">${icon(p[0])}<span><b lang="tr">${p[1]}</b><small${g ? '' : ' lang="tr"'}>${g ? p[g] : p[2]}</small><em lang="tr"><u>${'<i></i>'.repeat(p[3]).replace(/<i>/g, (tag, at) => at / 7 < p[5] ? '<i class="is-on">' : tag)}</u><span class="sr-only">${p[5]} / ${p[3]}</span><span>${p[5] < p[3] ? `${p[4] * (p[5] + 1)} obol` : 'Tamam'}</span></em></span></button>`)}
      </div>`,
    `<div class="kb kb-mini kb-ways" data-px="katabasis" aria-hidden="true">
        <div class="kb-phone">${img(root, 'oyun-kare', 960, 750)}<u></u><i class="kb-joy is-on"><i></i></i><i class="kb-round kb-cagir"></i></div>
        <div class="kb-caps"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd><kbd>${t.keys[1][0]}</kbd><kbd>Q</kbd></div>
        <svg class="kb-pad" viewBox="0 0 120 80"><path d="M32 12h56c18 0 28 24 28 44 0 16-14 20-24 8l-6-8H34l-6 8C18 76 4 72 4 56c0-20 10-44 28-44Z"/><circle cx="36" cy="34" r="10"/><circle cx="36" cy="34" r="4"/><circle cx="86" cy="42" r="5" class="is-a"/><circle cx="96" cy="32" r="5"/><circle cx="76" cy="32" r="5" class="is-x"/><circle cx="86" cy="22" r="5" class="is-x"/></svg>
      </div>`,
  ];
};

export default { hero, stage, visuals: { arena, heroes: selection, forge, descent, extras } };
