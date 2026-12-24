// Site asistanı (sohbet botu). Bağımlılık: brand/verify.js (AM0Verify). Görünüm: styles/chat.css, metinler <body data-chat>
// (scripts/ui.mjs; kaynak site-content.mjs > chat). Arka uç: functions/ (POST /api/chat). Yalnız arka ucun bulunduğu
// alan adlarında çalışır (AM0Verify.api); GitHub Pages kopyalarında ve JS yokken sayfaya hiçbir şey eklenmez.
// Yazmadan önce "basılı tut" doğrulaması gerekir; sunucu oturum (çerez ya da gövdedeki belirteç) olmadan yanıt vermez (401 gelirse yeniden
// doğrulama). Bütün sınırlar sunucudadır; buradaki sayaç ve kısaltma yalnız kolaylıktır. Konuşma yalnız bu sayfanın
// belleğinde durur. Model çıktısı sayfaya textContent ile yazılır.
// Yüz: AM0 maskotu (kedi kulaklı kapüşon, kulaklık). data-mood: idle | think | happy | sad. Hareketler yalnız
// transform/opacity; göz kırpma görünürken ara ara, hareket azaltılmışsa hiç oynamaz.
(() => {
  const verify = window.AM0Verify;
  if (!verify?.api || !document.body.dataset.chat) return;
  const t = JSON.parse(document.body.dataset.chat);
  const MAX_WORDS = 25;
  const MAX_CHARS = 200;
  const MAX_MESSAGES = 6;
  const MAX_HISTORY_CHARS = 2000;
  const MAX_SHOWN = 40; // Ekranda tutulan en çok ileti; eskiler silinir, panel şişmez.
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const narrow = matchMedia('(max-width: 34rem)');
  const CLOSE = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  const SEND = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/></svg>';
  const FACE = `<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
    <g class="m-head">
      <path class="m-hood" d="M9 30 7 5l15 9.5Q32 10 42 14.5L57 5l-2 25q3 7 2 13c-1 11-11 18-25 18S8 54 7 43q-1-6 2-13z"/>
      <path class="m-ear" d="M11.5 12.5 12.5 24l7.5-7.5zM52.5 12.5 51.5 24 44 16.5z"/>
      <ellipse class="m-face" cx="32" cy="38" rx="17.5" ry="15.5"/>
      <ellipse class="m-shine" cx="27" cy="29" rx="7" ry="3.2"/>
      <g class="m-eyes"><ellipse cx="25" cy="37" rx="3.2" ry="4"/><ellipse cx="39" cy="37" rx="3.2" ry="4"/><circle class="m-glint" cx="26.2" cy="35.4" r="1.2"/><circle class="m-glint" cx="40.2" cy="35.4" r="1.2"/></g>
      <path class="m-joy" d="M21.5 38.5q3.5-4.5 7 0M35.5 38.5q3.5-4.5 7 0"/>
      <ellipse class="m-cheek" cx="20" cy="43.5" rx="2.6" ry="1.5"/><ellipse class="m-cheek" cx="44" cy="43.5" rx="2.6" ry="1.5"/>
      <path class="m-mouth m-smile" d="M28.5 45q3.5 3 7 0"/>
      <ellipse class="m-mouth m-o" cx="32" cy="46.2" rx="1.9" ry="2.2"/>
      <path class="m-mouth m-frown" d="M28.5 47.5q3.5-3 7 0"/>
      <path class="m-band" d="M11 34q0-20 21-20t21 20"/>
      <rect class="m-cup" x="5" y="31" width="9" height="15" rx="4.5"/><rect class="m-cup" x="50" y="31" width="9" height="15" rx="4.5"/>
      <rect class="m-pad" x="7" y="33.5" width="5" height="10" rx="2.5"/><rect class="m-pad" x="52" y="33.5" width="5" height="10" rx="2.5"/>
      <path class="m-mic" d="M10 45q2 6 10 6.5"/><circle class="m-mic-tip" cx="21" cy="51.5" r="2.4"/>
    </g>
  </svg>`;

  const el = (tag, props = {}, ...children) => {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...children);
    return node;
  };
  const face = (className) => el('span', { className: `chat-face ${className}`, innerHTML: FACE });

  const opener = el('button', { className: 'chat-open', type: 'button' }, face('is-fab'), el('span', { className: 'chat-open-text', textContent: t.open }));
  opener.setAttribute('aria-expanded', 'false');
  opener.setAttribute('aria-controls', 'chat-panel');

  const close = el('button', { className: 'icon-btn chat-close', type: 'button', innerHTML: CLOSE });
  close.setAttribute('aria-label', t.close);
  const status = el('p', { className: 'chat-status', textContent: t.status.ready });
  const headFace = face('is-head');

  const chips = el('div', { className: 'chat-chips' }, ...t.suggest.map((text) => el('button', { className: 'chat-chip', type: 'button', textContent: text })));
  const welcome = el('div', { className: 'chat-welcome' },
    face('is-hero'),
    el('p', { className: 'chat-greet', textContent: t.greet }),
    chips,
    el('p', { className: 'chat-intro', textContent: t.intro }));
  const log = el('div', { className: 'chat-log', tabIndex: 0 }, welcome);
  log.setAttribute('role', 'log');
  log.setAttribute('aria-live', 'polite');
  log.setAttribute('aria-label', t.log);

  const gate = el('div', { className: 'chat-gate' });
  const input = el('textarea', { id: 'chat-input', className: 'chat-input', rows: 1, maxLength: MAX_CHARS, placeholder: t.placeholder, enterKeyHint: 'send' });
  const count = el('span', { className: 'chat-count', hidden: true });
  const send = el('button', { className: 'chat-send', type: 'submit', innerHTML: SEND });
  send.setAttribute('aria-label', t.send);
  const form = el('form', { className: 'chat-form', hidden: true },
    el('label', { className: 'sr-only', htmlFor: 'chat-input', textContent: t.label }), input, send, count);
  const panel = el('section', { id: 'chat-panel', className: 'chat-panel', hidden: true },
    el('header', { className: 'chat-head' }, headFace, el('div', { className: 'chat-who' }, el('h2', { id: 'chat-title', textContent: t.title }), status), close),
    log,
    el('div', { className: 'chat-foot' }, gate, form, el('p', { className: 'chat-privacy', textContent: t.privacy })));
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-labelledby', 'chat-title');
  panel.dataset.mood = 'idle';
  document.body.append(opener, panel);

  const wordCount = (text) => text.trim().split(/\s+/).filter(Boolean).length;
  const tooLong = () => wordCount(input.value) > MAX_WORDS;

  const history = []; // { role, content }
  let busy = false;
  let moodTimer = 0;

  // Yüz ifadesi: başlıktaki ve açma düğmesindeki maskot birlikte değişir. happy ve sad kısa süre sonra idle'a döner.
  function mood(next, ms = 0) {
    clearTimeout(moodTimer);
    panel.dataset.mood = next;
    opener.dataset.mood = next;
    status.textContent = next === 'think' ? t.status.typing : t.status.ready;
    if (ms) moodTimer = setTimeout(() => mood('idle'), ms);
  }

  // Göz kırpma: görünen yüzlerde 3–7 sn arayla bir kez. Sekme gizliyken ya da hareket azaltılmışsa durur.
  if (!reduce) {
    const blink = () => {
      if (!document.hidden) {
        const target = panel.hidden ? opener : panel;
        target.classList.remove('is-blink');
        void target.offsetWidth;
        target.classList.add('is-blink');
      }
      setTimeout(blink, 3000 + Math.random() * 4000);
    };
    setTimeout(blink, 2500);
    opener.addEventListener('animationend', () => opener.classList.remove('is-blink'));
    panel.addEventListener('animationend', (event) => { if (event.animationName === 'chat-blink') panel.classList.remove('is-blink'); });
  }

  function scrollTo(item) {
    // Bot yanıtı uzunsa başından okunur; diğerlerinde en alta inilir.
    const top = item?.classList.contains('is-bot') ? item.offsetTop - 12 : log.scrollHeight;
    log.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
  }

  // Yanıtın altındaki düğmeler. Konuşma sayfadan ayrılınca silindiği için yeni sekmede açılır.
  function buttons(links) {
    const safe = (Array.isArray(links) ? links : []).filter((link) => typeof link?.label === 'string' && /^(\/(?!\/)|https:\/\/)/.test(link.href));
    return safe.length ? [el('div', { className: 'chat-links' }, ...safe.map(({ label, href }) =>
      el('a', { className: 'chat-link', href, target: '_blank', rel: 'noopener', textContent: label }, el('span', { className: 'sr-only', textContent: ` (${t.newTab})` }))))] : [];
  }

  function show(kind, text, links) {
    const names = { user: t.you, bot: t.bot };
    welcome.hidden = true;
    const last = log.lastElementChild;
    const item = el('div', { className: `chat-msg is-${kind}` });
    if (kind === 'bot' && !last?.classList.contains('is-bot')) item.append(face('is-mini'));
    if (kind === 'bot' && last?.classList.contains('is-bot')) item.classList.add('is-cont');
    if (names[kind]) item.append(el('span', { className: 'sr-only', textContent: `${names[kind]}: ` }));
    item.append(el('div', { className: 'chat-body' }, el('p', { textContent: text }), ...buttons(links)));
    log.append(item);
    const shown = log.querySelectorAll('.chat-msg');
    for (let i = 0; i < shown.length - MAX_SHOWN; i += 1) shown[i].remove();
    scrollTo(item);
    return item;
  }

  function typing() {
    const item = el('div', { className: 'chat-msg is-bot is-typing' }, face('is-mini'),
      el('p', {}, el('span', { className: 'sr-only', textContent: t.thinking }), el('i'), el('i'), el('i')));
    log.append(item);
    scrollTo();
    return item;
  }

  function grow() {
    input.style.height = 'auto';
    const full = input.scrollHeight + input.offsetHeight - input.clientHeight;
    input.style.height = `${Math.min(full, 132)}px`;
    input.style.overflowY = full > 132 ? 'auto' : 'hidden';
    const used = wordCount(input.value);
    count.textContent = t.words.replace('{n}', used).replace('{max}', MAX_WORDS);
    count.hidden = used < MAX_WORDS - 7 && input.value.length < MAX_CHARS;
    count.classList.toggle('is-over', tooLong());
    send.disabled = busy || tooLong();
  }

  function unlock({ fresh } = {}) {
    gate.replaceChildren();
    gate.hidden = true;
    form.hidden = false;
    chips.hidden = false;
    if (fresh && !panel.hidden) input.focus({ preventScroll: true });
  }
  function lock() {
    form.hidden = true;
    chips.hidden = true;
    gate.hidden = false;
    verify.mount(gate, { server: true, text: t.verify, onPass: unlock });
  }

  // Dar ekranda panel alt sayfadır: ekran klavyesi açılınca görünen alanın (visualViewport) üstüne oturur,
  // altında boşluk kalmaz.
  const viewport = window.visualViewport;
  function fit() {
    if (panel.hidden || !viewport || !narrow.matches) { panel.style.removeProperty('--vvh'); panel.style.removeProperty('--kb'); return; }
    panel.style.setProperty('--vvh', `${viewport.height}px`);
    panel.style.setProperty('--kb', `${Math.max(0, innerHeight - viewport.height - viewport.offsetTop)}px`);
  }
  viewport?.addEventListener('resize', fit);
  viewport?.addEventListener('scroll', fit);

  function open() {
    panel.hidden = false;
    opener.setAttribute('aria-expanded', 'true');
    fit();
    if (verify.session()) unlock();
    else if (!gate.firstChild) lock();
    (form.hidden ? gate.querySelector('button') ?? close : input).focus({ preventScroll: true });
  }
  function shut() {
    panel.hidden = true;
    opener.setAttribute('aria-expanded', 'false');
    fit();
    opener.focus({ preventScroll: true });
  }

  // Sunucunun kabul ettiği kadarını gönder: son iletiler, toplam uzunluk sınırı içinde.
  function payload() {
    let messages = history.slice(-MAX_MESSAGES);
    if (messages[0].role === 'assistant') messages = messages.slice(1);
    while (messages.length > 1 && messages.reduce((sum, message) => sum + message.content.length, 0) > MAX_HISTORY_CHARS) messages = messages.slice(2);
    return messages;
  }

  async function ask(text) {
    busy = true;
    send.disabled = true;
    history.push({ role: 'user', content: text });
    const mine = show('user', text);
    input.value = '';
    grow();
    const waiting = typing();
    mood('think');

    let error = 'other';
    try {
      const response = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: payload(), lang: t.lang, session: verify.token() || undefined }) });
      const data = await response.json().catch(() => ({}));
      if (response.ok && typeof data.reply === 'string') error = null;
      else if (response.status === 401) error = 'session';
      else if (response.status === 429) error = 'rate';
      else if (t.errors[data.error]) error = data.error;
      if (!error) {
        if (data.cookie === false) verify.forget();
        history.push({ role: 'assistant', content: data.reply });
        waiting.remove();
        show('bot', data.reply, data.links);
        mood('happy', 1600);
      }
    } catch { /* ağ hatası: genel ileti */ }

    if (error) {
      // Gönderilemeyen soru geçmişten çıkar ve giriş alanına geri konur.
      history.pop();
      mine.remove();
      waiting.remove();
      input.value = text;
      grow();
      show('note', t.errors[error]);
      mood('sad', 2600);
      if (error === 'session') {
        verify.endSession();
        lock();
        gate.querySelector('button')?.focus({ preventScroll: true });
      }
    }
    busy = false;
    send.disabled = tooLong();
    if (!form.hidden) input.focus({ preventScroll: true });
  }

  opener.addEventListener('click', () => (panel.hidden ? open() : shut()));
  close.addEventListener('click', shut);
  panel.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') { event.stopPropagation(); shut(); }
  });
  chips.addEventListener('click', (event) => {
    const chip = event.target.closest('.chat-chip');
    if (chip && !busy && !form.hidden) ask(chip.textContent);
  });
  input.addEventListener('input', grow);
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) { event.preventDefault(); form.requestSubmit(); }
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const text = input.value.trim().slice(0, MAX_CHARS);
    if (text && !busy && !tooLong()) ask(text);
  });
})();
