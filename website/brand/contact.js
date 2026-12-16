// İletişim sayfası: adresi kopyalama ve e-posta taslağı formu (scripts/pages/contact.mjs). Bağımlılık yok.
// Sunucu yok: form doğrulanır, sonra doldurulmuş bir mailto: adresi açılır. ?konu=destek|test|diger&urun=<slug>
// ile gelinirse seçimler hazır olur (ürün sayfalarındaki "Test katılımı iste" düğmesi).
(() => {
  const copyText = async (text) => {
    if (!navigator.clipboard?.writeText) return false;
    try { await navigator.clipboard.writeText(text); return true; } catch { return false; }
  };

  // Adresi kopyala
  const copyButton = document.querySelector('.ct-copy');
  if (copyButton && navigator.clipboard?.writeText) {
    const status = document.querySelector('.ct-copy-status');
    copyButton.hidden = false;
    copyButton.addEventListener('click', async () => {
      const ok = await copyText(document.querySelector('.ct-address').textContent.trim());
      status.textContent = ok ? copyButton.dataset.copied : copyButton.dataset.failed;
    });
  }

  const form = document.querySelector('.ct-form');
  if (!form) return;
  const data = JSON.parse(form.dataset.mail);
  form.noValidate = true;

  const topics = [...form.querySelectorAll('.ct-topic input')];
  const apps = [...form.querySelectorAll('.ct-apps input')];
  const appSet = form.querySelector('.ct-apps');
  const field = (id) => form.querySelector(`#ct-${id}`);
  const name = field('name');
  const email = field('email');
  const device = field('device');
  const message = field('message');
  const after = form.querySelector('.ct-after');
  const draft = form.querySelector('.ct-draft');
  const submit = form.querySelector('[type="submit"]');
  const topic = () => topics.find((input) => input.checked)?.value ?? 'destek';
  const app = () => apps.find((input) => input.checked)?.value ?? '';

  // Adresten gelen seçim. Ürün verilip konu verilmezse konu test katılımıdır.
  const params = new URLSearchParams(location.search);
  const wantedApp = params.get('urun');
  const wantedTopic = params.get('konu') ?? (wantedApp ? 'test' : null);
  for (const input of topics) if (input.value === wantedTopic) input.checked = true;
  for (const input of apps) if (input.value === wantedApp) input.checked = true;

  // Doğrulama: [alan, hata anahtarı] listesi döner. Odak sırası formdaki sırayla aynı.
  const check = () => {
    const errors = [];
    const test = topic() === 'test';
    if (!name.value.trim()) errors.push(['name', 'name']);
    if (test) {
      if (!app()) errors.push(['app', 'app']);
      const value = email.value.trim();
      if (!value) errors.push(['email', 'email']);
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) errors.push(['email', 'emailFormat']);
    } else if (message.value.trim().length < 2) errors.push(['message', 'message']);
    return errors;
  };
  const targets = { name, app: appSet, email, message };
  const show = (errors) => {
    for (const [key, target] of Object.entries(targets)) {
      const found = errors.find(([id]) => id === key);
      const line = form.querySelector(`#ct-${key}-error`);
      line.hidden = !found;
      line.querySelector('span').textContent = found ? data.errors[found[1]] : '';
      if (found) target.setAttribute('aria-invalid', 'true');
      else target.removeAttribute('aria-invalid');
    }
  };

  // E-posta metni. Satır sonu CRLF; konu ve gövde ayrı ayrı kodlanır.
  const compose = () => {
    const kind = topic();
    const lines = [`${data.lines.name}: ${name.value.trim()}`];
    let subject = `${data.subjects[kind]} · ${name.value.trim()}`;
    if (kind === 'test') {
      subject = `${data.subjects.test}: ${data.apps[app()]}`;
      lines.push(`${data.lines.app}: ${data.apps[app()]}`, `${data.lines.playEmail}: ${email.value.trim()}`);
      if (device.value.trim()) lines.push(`${data.lines.device}: ${device.value.trim()}`);
    }
    const text = message.value.trim().replace(/\r?\n/g, '\r\n');
    const body = [...lines, ...(text ? ['', text] : [])].join('\r\n');
    return { subject, body, href: `mailto:${data.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}` };
  };

  let tried = false;
  form.addEventListener('input', () => { if (tried) show(check()); });
  form.addEventListener('change', () => { if (tried) show(check()); after.hidden = true; });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (submit.getAttribute('aria-disabled') === 'true') return;
    tried = true;
    const errors = check();
    show(errors);
    if (errors.length) {
      const [key] = errors[0];
      (key === 'app' ? apps[0] : targets[key]).focus();
      return;
    }
    const mail = compose();
    draft.href = mail.href;
    form.dataset.text = `${data.email}\n${mail.subject}\n\n${mail.body.replaceAll('\r\n', '\n')}`;
    after.hidden = false;
    // Çift tıklamayla iki taslak açılmasın.
    submit.setAttribute('aria-disabled', 'true');
    setTimeout(() => submit.removeAttribute('aria-disabled'), 1500);
    location.href = mail.href;
  });

  const copyDraft = form.querySelector('.ct-copy-text');
  if (!navigator.clipboard?.writeText) copyDraft.hidden = true;
  copyDraft.addEventListener('click', async () => {
    if (await copyText(form.dataset.text ?? '')) after.querySelector('.ct-copy-status').textContent = data.copied;
  });
})();
