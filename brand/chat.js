// Site asistanı (sohbet botu). Bağımlılık: brand/verify.js (AM0Verify). Görünüm: styles/chat.css, metinler <body data-chat>
// (scripts/ui.mjs; kaynak site-content.mjs > chat). Arka uç: functions/ (POST /api/chat). Yalnız arka ucun bulunduğu
// alan adlarında çalışır (AM0Verify.api); GitHub Pages kopyalarında ve JS yokken sayfaya hiçbir şey eklenmez.
// Yazmadan önce "basılı tut" doğrulaması gerekir; sunucu oturum çerezi olmadan yanıt vermez (401 gelirse yeniden
// doğrulama). Bütün sınırlar sunucudadır; buradaki sayaç ve kısaltma yalnız kolaylıktır. Konuşma yalnız bu sayfanın
// belleğinde durur. Model çıktısı sayfaya textContent ile yazılır.
(() => {
  const verify = window.AM0Verify;
  if (!verify?.api || !document.body.dataset.chat) return;
  const t = JSON.parse(document.body.dataset.chat);
  const MAX_CHARS = 500;
  const MAX_MESSAGES = 6;
  const MAX_HISTORY_CHARS = 3000;
  const CLOSE = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';

  const el = (tag, props = {}, ...children) => {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...children);
    return node;
  };

  const opener = el('button', { className: 'chat-open', type: 'button', textContent: t.open });
  opener.setAttribute('aria-expanded', 'false');
  opener.setAttribute('aria-controls', 'chat-panel');

  const close = el('button', { className: 'icon-btn chat-close', type: 'button', innerHTML: CLOSE });
  close.setAttribute('aria-label', t.close);
  const log = el('div', { className: 'chat-log', tabIndex: 0 });
  log.setAttribute('role', 'log');
  log.setAttribute('aria-live', 'polite');
  log.setAttribute('aria-label', t.log);
  const gate = el('div', { className: 'chat-gate' });
  const input = el('textarea', { id: 'chat-input', className: 'chat-input', rows: 2, maxLength: MAX_CHARS, placeholder: t.placeholder, enterKeyHint: 'send' });
  const count = el('span', { className: 'chat-count', textContent: `0 / ${MAX_CHARS}` });
  const send = el('button', { className: 'btn btn-primary chat-send', type: 'submit', textContent: t.send });
  const form = el('form', { className: 'chat-form', hidden: true },
    el('label', { className: 'sr-only', htmlFor: 'chat-input', textContent: t.label }), input, el('div', { className: 'chat-actions' }, count, send));
  const panel = el('section', { id: 'chat-panel', className: 'chat-panel', hidden: true },
    el('header', { className: 'chat-head' }, el('h2', { id: 'chat-title', textContent: t.title }), close),
    el('p', { className: 'chat-intro', textContent: t.intro }),
    log, gate, form,
    el('p', { className: 'chat-privacy', textContent: t.privacy }));
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-labelledby', 'chat-title');
  document.body.append(opener, panel);

  const history = []; // { role, content }
  let busy = false;

  function show(kind, text) {
    const names = { user: t.you, bot: t.bot };
    const item = el('div', { className: `chat-msg is-${kind}` });
    if (names[kind]) item.append(el('span', { className: 'sr-only', textContent: `${names[kind]}: ` }));
    item.append(el('p', { textContent: text }));
    log.append(item);
    log.scrollTop = log.scrollHeight;
    return item;
  }

  function unlock({ fresh } = {}) {
    gate.replaceChildren();
    gate.hidden = true;
    form.hidden = false;
    if (fresh && !panel.hidden) input.focus({ preventScroll: true });
  }
  function lock() {
    form.hidden = true;
    gate.hidden = false;
    verify.mount(gate, { server: true, text: t.verify, onPass: unlock });
  }

  function open() {
    panel.hidden = false;
    opener.setAttribute('aria-expanded', 'true');
    if (verify.session()) unlock();
    else if (!gate.firstChild) lock();
    (form.hidden ? gate.querySelector('button') ?? close : input).focus({ preventScroll: true });
  }
  function shut() {
    panel.hidden = true;
    opener.setAttribute('aria-expanded', 'false');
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
    count.textContent = `0 / ${MAX_CHARS}`;
    const waiting = show('note', t.thinking);

    let error = 'other';
    try {
      const response = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: payload(), lang: t.lang }) });
      const data = await response.json().catch(() => ({}));
      if (response.ok && typeof data.reply === 'string') error = null;
      else if (response.status === 401) error = 'session';
      else if (response.status === 429) error = 'rate';
      else if (t.errors[data.error]) error = data.error;
      if (!error) {
        history.push({ role: 'assistant', content: data.reply });
        waiting.remove();
        show('bot', data.reply);
      }
    } catch { /* ağ hatası: genel ileti */ }

    if (error) {
      // Gönderilemeyen soru geçmişten çıkar ve giriş alanına geri konur.
      history.pop();
      mine.remove();
      waiting.remove();
      input.value = text;
      count.textContent = `${text.length} / ${MAX_CHARS}`;
      show('note', t.errors[error]);
      if (error === 'session') {
        verify.endSession();
        lock();
        gate.querySelector('button')?.focus({ preventScroll: true });
      }
    }
    busy = false;
    send.disabled = false;
    if (!form.hidden) input.focus({ preventScroll: true });
  }

  opener.addEventListener('click', () => (panel.hidden ? open() : shut()));
  close.addEventListener('click', shut);
  panel.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') { event.stopPropagation(); shut(); }
  });
  input.addEventListener('input', () => { count.textContent = `${input.value.length} / ${MAX_CHARS}`; });
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) { event.preventDefault(); form.requestSubmit(); }
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const text = input.value.trim().slice(0, MAX_CHARS);
    if (text && !busy) ask(text);
  });
})();
