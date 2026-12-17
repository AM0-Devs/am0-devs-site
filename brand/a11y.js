// Erişilebilirlik menüsü (scripts/ui.mjs: a11yMenu, görünüm styles/layout.css). Her seçim <html>'e a11y-<ad> sınıfı ekler;
// çoğu yalnız CSS ile çalışır. Seçimler localStorage'da 'am0-a11y' olarak durur ve <head>'deki satır betiği ilk boyamadan
// önce uygular. Burada yalnız JS isteyenler var: sesli okuma, okuma kılavuzu ve maskesi.
(() => {
  const root = document.documentElement;
  const panel = document.getElementById('a11y-panel');
  const opener = document.querySelector('.a11y-open');
  if (!panel || !opener) return;
  const tiles = [...panel.querySelectorAll('[data-a11y]')];
  // Aynı anda yalnız biri açık olabilen gruplar.
  const exclusive = [['gray', 'lowsat', 'highsat'], ['guide', 'mask']];
  const KEY = 'am0-a11y';
  const speech = 'speechSynthesis' in window ? speechSynthesis : null;
  if (!speech) panel.querySelector('[data-a11y="read"]')?.remove();

  let active = new Set();
  try { active = new Set(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch { /* bozuk kayıt: boş başla */ }

  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify([...active])); } catch { /* gizli pencere: yalnız bu sayfa */ }
  };
  const apply = () => {
    for (const tile of panel.querySelectorAll('[data-a11y]')) {
      const key = tile.dataset.a11y;
      const on = active.has(key);
      tile.setAttribute('aria-pressed', on);
      root.classList.toggle(`a11y-${key}`, on);
    }
    opener.classList.toggle('is-on', active.size > 0);
    overlay();
    if (!active.has('read')) speech?.cancel();
  };

  // Okuma kılavuzu (imlecin altında yatay çizgi) ve maskesi (imlecin çevresi dışında karartma).
  let layer = null;
  const overlay = () => {
    const kind = active.has('guide') ? 'guide' : active.has('mask') ? 'mask' : '';
    if (!kind) { layer?.remove(); layer = null; return; }
    if (!layer) {
      layer = document.createElement('div');
      layer.setAttribute('aria-hidden', 'true');
      layer.style.setProperty('--y', `${innerHeight / 2}px`);
      document.body.append(layer);
    }
    layer.className = `a11y-${kind}-layer`;
  };
  addEventListener('pointermove', (event) => { layer?.style.setProperty('--y', `${event.clientY}px`); }, { passive: true });

  // Sesli okuma: açıkken dokunulan ya da klavyeyle odaklanılan metin okunur. Dil sayfanın (ya da öğenin) dili.
  const readable = 'h1, h2, h3, h4, p, li, dt, dd, figcaption, blockquote, label, td, th, a, button, summary';
  const say = (element) => {
    if (!speech || !active.has('read') || !element || panel.contains(element)) return;
    const text = (element.getAttribute('aria-label') || element.innerText || '').replace(/\s+/g, ' ').trim();
    if (!text) return;
    speech.cancel();
    const utterance = new SpeechSynthesisUtterance(text.slice(0, 600));
    utterance.lang = element.closest('[lang]')?.lang || root.lang;
    speech.speak(utterance);
  };
  document.addEventListener('click', (event) => say(event.target.closest?.(readable)), true);
  document.addEventListener('focusin', (event) => { if (event.target.matches?.(':focus-visible')) say(event.target.closest(readable)); });

  for (const tile of tiles) {
    tile.addEventListener('click', () => {
      const key = tile.dataset.a11y;
      if (active.has(key)) active.delete(key);
      else {
        for (const group of exclusive) if (group.includes(key)) group.forEach((item) => active.delete(item));
        active.add(key);
      }
      save();
      apply();
    });
  }
  panel.querySelector('.a11y-reset').addEventListener('click', () => {
    active.clear();
    save();
    apply();
  });

  // Panel: modal <dialog>; Esc, kapat düğmesi ya da dışına tıklama kapatır, odak açan düğmeye döner.
  opener.hidden = false;
  opener.addEventListener('click', () => {
    panel.showModal();
    opener.setAttribute('aria-expanded', 'true');
  });
  panel.querySelector('.a11y-close').addEventListener('click', () => panel.close());
  panel.addEventListener('click', (event) => {
    if (event.target !== panel) return;
    const box = panel.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) panel.close();
  });
  panel.addEventListener('close', () => {
    opener.setAttribute('aria-expanded', 'false');
    opener.focus();
  });
  opener.setAttribute('aria-expanded', 'false');
  apply();
})();
