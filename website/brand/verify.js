// "Basılı tut" insan doğrulaması. Bağımlılık yok; görünüm styles/verify.css. İletişim formu kullanır (brand/contact.js),
// sohbet de aynı modülü kullanacak.
//   AM0Verify.passed()                      bu sekmede doğrulandı mı (sessionStorage: 'am0-verified')
//   AM0Verify.require()                     doğrulanınca çözülen Promise (düğmeyi kendisi kurmaz)
//   AM0Verify.mount(container, { onPass, text, server })   düğmeyi kapsayıcıya kurar; doğrulanınca onPass({ fresh })
//                                           çağrılır. text verilmezse kapsayıcının data-verify özniteliğinden (JSON) okunur.
//   AM0Verify.api                           bu alan adında arka uç (/api) var mı
//   AM0Verify.session() / endSession()      sunucu oturumu açık mı (sessionStorage: 'am0-session', son kullanma anı) / kapat
//   AM0Verify.token()                       oturum belirteci; yalnız bu sayfanın belleğinde durur, sohbet isteğin gövdesinde
//                                           yollar (çerezi geri yollamayan tarayıcılar için). Sayfa değişince çerez yeterlidir.
//   AM0Verify.forget()                      oturumu öteki sayfalar için unut: çerez çalışmıyor, orada yeniden doğrulanmalı
//   document üzerinde 'am0:verified' olayı  doğrulama tamamlanınca bir kez; 'am0:session' sunucu oturumu açılınca.
// Sunucu denetimi (functions/src/app.js): basış başlarken (sohbette panel açılınca) /api/verify/start imzalı bir challenge verir, düğme dolunca
// /api/verify/finish bunu HttpOnly oturum çerezine çevirir; sunucu aradaki süreyi kendi saatiyle ölçer. Arka uç yalnız
// Firebase alan adlarında vardır. İki kip:
//   server: false (iletişim formu)  form sunucu beklemeden açılır; oturum arka planda açılmaya çalışılır.
//   server: true  (sohbet)          onPass yalnız sunucu oturumu açılınca çağrılır; açılamazsa düğme yeniden kurulur.
// Geçiş yolları: düğmeyi HOLD ms basılı tutmak (fare, dokunma, kalem ya da Boşluk/Enter) veya, basılı tutamayanlar için,
// "dokunma" kipinde TAPS kez basmak. İkisi de yalnız tarayıcının ürettiği (isTrusted) olayları sayar; element.click()
// ve dispatchEvent ile geçilmez. İstemci tarafı yalnız bir engeldir: sayfada kod çalıştırabilen bir bot atlatabilir;
// sohbeti koruyan asıl denetim sunucudaki oturum, hız sınırı ve bütçedir.
(() => {
  const KEY = 'am0-verified';
  const HOLD = 3000; // basılı tutma süresi
  const DRAIN = 350; // erken bırakınca çubuğun boşalma süresi
  const TAPS = 3;
  const TAP_MIN = 150; // bundan sık basışlar (tuş tekrarı, çift olay) sayılmaz
  const TAP_MAX = 4000; // bu kadar ara verilirse sayaç sıfırlanır
  const CONFIRM = 700; // "Doğrulandı" durumunun ekranda kalma süresi
  const SESSION = 'am0-session';
  const API = ['am0devs.com', 'am0-devs-site.web.app', 'am0-devs-site.firebaseapp.com', 'localhost', '127.0.0.1'].includes(location.hostname);
  const SERVER_MIN = 2900; // sunucu challenge'ı 2,8 sn dolmadan kabul etmez
  const CHALLENGE_LIFE = 90000; // sunucuda 2 dk geçerli; eskiyse yenisi istenir
  const CHECK = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

  let memory = false; // sessionStorage kapalıysa
  let count = 0;
  const passed = () => {
    if (memory) return true;
    try { return sessionStorage.getItem(KEY) === '1'; } catch { return false; }
  };
  const pass = () => {
    memory = true;
    try { sessionStorage.setItem(KEY, '1'); } catch { /* yalnız bu sayfa için geçerli kalır */ }
    document.dispatchEvent(new CustomEvent('am0:verified'));
  };
  const require = () => passed() ? Promise.resolve()
    : new Promise((resolve) => document.addEventListener('am0:verified', () => resolve(), { once: true }));

  let token = '';
  let sessionEnd = 0; // sessionStorage kapalıysa
  const session = () => {
    try { sessionEnd = Number(sessionStorage.getItem(SESSION)) || sessionEnd; } catch { /* bellekteki değer kullanılır */ }
    return sessionEnd > Date.now() + 5000;
  };
  const forget = () => {
    try { sessionStorage.removeItem(SESSION); } catch { /* yalnız bellekte duruyordu */ }
  };
  const endSession = () => {
    sessionEnd = 0;
    token = '';
    forget();
  };
  const post = (path, body) => fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  // Challenge basış başlarken istenir; yanıtın geldiği an saklanır (sunucunun saati bundan önce başlamıştır).
  let challenge = null;
  const prepare = () => {
    if (!API || (challenge && performance.now() - challenge.asked < CHALLENGE_LIFE)) return;
    const request = post('/api/verify/start', {})
      .then((response) => response.ok ? response.json() : null)
      .then((data) => data && { token: data.challenge, at: performance.now() })
      .catch(() => null);
    const asked = { asked: performance.now(), request };
    challenge = asked;
    request.then((issued) => { if (!issued && challenge === asked) challenge = null; }); // alınamadıysa sonraki basış yeniden ister
  };
  // Challenge'ı oturuma çevirir; olmazsa false. Sunucunun süresi dolmadan gönderilmez.
  async function openSession(mode, heldMs) {
    if (!challenge) return false;
    const { request } = challenge;
    challenge = null;
    try {
      const issued = await request;
      if (!issued) return false;
      const wait = issued.at + SERVER_MIN - performance.now();
      if (wait > 0) await new Promise((resolve) => setTimeout(resolve, wait));
      const response = await post('/api/verify/finish', { challenge: issued.token, mode, heldMs });
      if (!response.ok) return false;
      ({ expires: sessionEnd, session: token = '' } = await response.json());
      try { sessionStorage.setItem(SESSION, String(sessionEnd)); } catch { /* yalnız bu sayfa için geçerli kalır */ }
      document.dispatchEvent(new CustomEvent('am0:session'));
      return true;
    } catch {
      return false;
    }
  }

  function mount(container, { onPass, text = JSON.parse(container.dataset.verify), server = false, notice = '' } = {}) {
    if (server ? session() : passed()) { onPass?.({ fresh: false }); return; }
    if (server) prepare(); // uyuyan işlev uyanırken ziyaretçi düğmeyi okur; ilk doğrulama birkaç saniye kısalır
    // Sayfadaki başka bir düğmeyle doğrulanırsa (iletişim formu ile sohbet aynı sayfada) bu da açılır.
    const link = new AbortController();
    document.addEventListener(server ? 'am0:session' : 'am0:verified', () => onPass?.({ fresh: true }), { once: true, signal: link.signal });

    const id = `vf-${++count}`;
    container.innerHTML = `<div class="vf" role="group" aria-labelledby="${id}-title">
      <p class="vf-title" id="${id}-title">${text.title}</p>
      <p class="vf-text" id="${id}-text">${text.text}</p>
      <button class="vf-hold" type="button" aria-describedby="${id}-text"><span class="vf-label">${text.hold}</span><span class="vf-fill" aria-hidden="true"><span class="vf-label">${text.hold}</span></span></button>
      <span class="sr-only" role="progressbar" aria-label="${text.progress}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"></span>
      <p class="vf-status" role="status"></p>
      <button class="vf-alt" type="button">${text.altOn}</button>
    </div>`;
    const root = container.firstElementChild;
    const button = root.querySelector('.vf-hold');
    const bar = root.querySelector('[role="progressbar"]');
    const hint = root.querySelector('.vf-text');
    const status = root.querySelector('.vf-status');
    const alt = root.querySelector('.vf-alt');
    const controller = new AbortController();
    const on = (target, type, handler) => target.addEventListener(type, handler, { signal: controller.signal });
    const say = (message) => { status.textContent = message; };
    const label = (html) => { for (const node of root.querySelectorAll('.vf-label')) node.innerHTML = html; };

    let value = 0; // çubuk, 0..1
    let held = null; // 'pointer' ya da basılı tuşun kodu
    let pointerId = null;
    let downAt = 0;
    let last = 0;
    let frame = 0;
    let done = false;
    let tapMode = false;
    let taps = 0;
    let lastTap = 0;
    let tapTimer = 0;
    say(notice);

    const paint = () => {
      root.style.setProperty('--vf', value.toFixed(3));
      bar.setAttribute('aria-valuenow', String(Math.round(value * 10) * 10));
    };
    const complete = () => {
      done = true;
      held = null;
      value = 1;
      paint();
      controller.abort();
      clearTimeout(tapTimer);
      root.classList.remove('is-holding');
      root.classList.add('is-done');
      label(`${CHECK}${text.done}`);
      button.setAttribute('aria-disabled', 'true');
      alt.hidden = true;
      const opened = openSession(tapMode ? 'tap' : 'hold', Math.round(performance.now() - downAt));
      if (!server) {
        say(text.done);
        setTimeout(pass, CONFIRM);
        return;
      }
      // Sohbet: sunucu oturumu açılmadan geçilmez. Açılırsa 'am0:session' dinleyicisi onPass'i çağırır.
      label(text.checking);
      say(text.checking);
      opened.then((ok) => {
        if (ok) {
          label(`${CHECK}${text.done}`);
          say(text.done);
          pass();
        } else {
          link.abort();
          mount(container, { onPass, text, server, notice: text.failed });
          container.querySelector('.vf-hold').focus({ preventScroll: true });
        }
      });
    };
    // Basılıyken çubuk geçen süreyle dolar, bırakılınca hızla boşalır.
    const tick = (now) => {
      frame = 0;
      const elapsed = now - last;
      last = now;
      value = held ? Math.min(1, Math.max(0, now - downAt) / HOLD) : Math.max(0, value - elapsed / DRAIN);
      paint();
      if (held && value >= 1) { complete(); return; }
      if (held || value > 0) frame = requestAnimationFrame(tick);
    };
    const run = () => {
      last = performance.now();
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const start = (source) => {
      if (done || held || tapMode) return;
      prepare();
      held = source;
      downAt = performance.now();
      root.classList.add('is-holding');
      say(text.holding);
      run();
    };
    const stop = () => {
      if (!held) return;
      held = null;
      root.classList.remove('is-holding');
      say(text.early);
      run();
    };
    const inside = (event) => {
      const box = button.getBoundingClientRect();
      return event.clientX >= box.left - 8 && event.clientX <= box.right + 8 && event.clientY >= box.top - 8 && event.clientY <= box.bottom + 8;
    };

    on(button, 'pointerdown', (event) => {
      if (!event.isTrusted || !event.isPrimary || event.button !== 0) return;
      pointerId = event.pointerId;
      start('pointer');
    });
    // Dokunmada pointerleave gelmez; parmağın düğmeden çıktığı konumdan anlaşılır.
    on(button, 'pointermove', (event) => { if (held === 'pointer' && event.pointerId === pointerId && !inside(event)) stop(); });
    for (const type of ['pointerup', 'pointercancel', 'pointerleave']) {
      on(button, type, (event) => { if (held === 'pointer' && event.pointerId === pointerId) stop(); });
    }
    on(button, 'keydown', (event) => {
      if (tapMode || (event.key !== ' ' && event.key !== 'Enter')) return;
      event.preventDefault();
      if (event.isTrusted && !event.repeat) start(event.code);
    });
    on(button, 'keyup', (event) => { if (held === event.code) stop(); });
    on(button, 'blur', stop);
    on(window, 'blur', stop);
    on(document, 'visibilitychange', () => { if (document.hidden) stop(); });
    on(button, 'contextmenu', (event) => event.preventDefault());

    // Dokunma kipi: TAPS kez basış. Ekran okuyucunun etkinleştirmesi de tarayıcı üretimi bir click'tir, sayılır.
    on(button, 'click', (event) => {
      if (!tapMode || done || !event.isTrusted) return;
      const now = performance.now();
      if (taps && now - lastTap < TAP_MIN) return;
      prepare();
      if (!taps) downAt = now;
      lastTap = now;
      taps += 1;
      value = taps / TAPS;
      paint();
      if (taps >= TAPS) { complete(); return; }
      say(text.tapCount.replace('{n}', taps));
      clearTimeout(tapTimer);
      tapTimer = setTimeout(() => { taps = 0; value = 0; paint(); say(''); }, TAP_MAX);
    });
    on(alt, 'click', () => {
      stop();
      cancelAnimationFrame(frame);
      frame = 0;
      clearTimeout(tapTimer);
      tapMode = !tapMode;
      taps = 0;
      value = 0;
      paint();
      root.classList.toggle('is-tap', tapMode);
      label(tapMode ? text.tap : text.hold);
      hint.textContent = tapMode ? text.tapText : text.text;
      alt.textContent = tapMode ? text.altOff : text.altOn;
      say('');
    });
  }

  window.AM0Verify = { api: API, passed, require, session, token: () => token, forget, endSession, mount };
})();
