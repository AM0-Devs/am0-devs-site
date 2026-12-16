// Telefon çerçevesindeki uygulama ekranları (scripts/screens.mjs, build-site.mjs: phones).
// Telefonlar imlece doğru eğilir; ekran içinde sekme, filtre, seçim ve alttan açılan pencere çalışır. Bağımlılık yok.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Sekmeler: tıklama, Sol/Sağ ok, Home/End; seçili sekme tek Tab durağıdır.
  for (const list of document.querySelectorAll('.screen [role="tablist"]')) {
    const tabs = [...list.querySelectorAll('[role="tab"]')];
    const select = (tab, focus) => {
      for (const item of tabs) {
        const on = item === tab;
        item.setAttribute('aria-selected', on);
        item.tabIndex = on ? 0 : -1;
        document.getElementById(item.getAttribute('aria-controls')).hidden = !on;
      }
      if (focus) tab.focus();
    };
    list.addEventListener('click', (event) => {
      const tab = event.target.closest('[role="tab"]');
      if (tab) select(tab);
    });
    list.addEventListener('keydown', (event) => {
      const index = tabs.indexOf(document.activeElement);
      const next = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: tabs.length - 1 }[event.key];
      if (index < 0 || next === undefined) return;
      event.preventDefault();
      select(tabs[(next + tabs.length) % tabs.length], true);
    });
  }

  // Filtre düğmeleri: data-filters listedeki [data-tags] öğelerini süzer; "all" hepsini gösterir.
  for (const group of document.querySelectorAll('.screen [data-filters]')) {
    const items = document.querySelectorAll(`#${group.dataset.filters} [data-tags]`);
    group.addEventListener('click', (event) => {
      const button = event.target.closest('[data-filter]');
      if (!button) return;
      for (const item of group.querySelectorAll('[data-filter]')) item.setAttribute('aria-pressed', item === button);
      const tag = button.dataset.filter;
      for (const item of items) item.hidden = tag !== 'all' && !item.dataset.tags.split(' ').includes(tag);
    });
  }

  // Tek seçimli düğme grupları (saat, tarih). Seçimler [data-template] metnini doldurur, [data-requires] düğmesini açar.
  for (const screen of document.querySelectorAll('.screen')) {
    const groups = screen.querySelectorAll('[data-choice]');
    if (!groups.length) continue;
    const chosen = {};
    const update = () => {
      for (const output of screen.querySelectorAll('[data-template]')) {
        const template = output.dataset.template;
        const ready = template.match(/\{\w+\}/g).every((key) => chosen[key.slice(1, -1)]);
        output.textContent = ready ? template.replace(/\{(\w+)\}/g, (_, key) => chosen[key]) : output.dataset.empty;
      }
      for (const button of screen.querySelectorAll('[data-requires]')) {
        button.disabled = !button.dataset.requires.split(' ').every((key) => chosen[key]);
      }
    };
    screen._chosen = chosen;
    screen._update = update;
    for (const group of groups) {
      const name = group.dataset.choice;
      const pressed = group.querySelector('[aria-pressed="true"]');
      if (pressed) chosen[name] = pressed.dataset.value;
      group.addEventListener('click', (event) => {
        const button = event.target.closest('button:not(:disabled)');
        if (!button) return;
        for (const item of group.querySelectorAll('button')) item.setAttribute('aria-pressed', item === button);
        chosen[name] = button.dataset.value;
        update();
      });
    }
    update();
  }

  // OkulNet yoklama: her satırda Geldi/Yok; "Hepsi geldi" hepsini işaretler. Yok yazılanların adları bildirim satırına gider.
  for (const sheet of document.querySelectorAll('.screen [data-attendance]')) {
    const screen = sheet.closest('.screen');
    const notify = screen.querySelector('[data-notify]');
    const rows = [...sheet.querySelectorAll('li')];
    const refresh = () => {
      const absent = rows.filter((row) => row.querySelector('[data-mark="0"]').getAttribute('aria-pressed') === 'true')
        .map((row) => row.querySelector('.on-name').textContent);
      notify.textContent = absent.length ? `${sheet.dataset.notifyLabel}: ${absent.join(', ')}` : '';
      notify.hidden = !absent.length;
    };
    const mark = (row, present) => {
      for (const button of row.querySelectorAll('[data-mark]')) button.setAttribute('aria-pressed', (button.dataset.mark === '1') === present);
    };
    sheet.addEventListener('click', (event) => {
      const button = event.target.closest('button');
      if (!button) return;
      if (button.hasAttribute('data-all')) rows.forEach((row) => mark(row, true));
      else mark(button.closest('li'), button.dataset.mark === '1');
      refresh();
    });
  }

  // ResVasyon usta randevusu: hizmet ve usta seçimine göre açık saatler (data-slots tablosu derlemede hesaplanır).
  for (const body of document.querySelectorAll('.screen [data-slots]')) {
    const screen = body.closest('.screen');
    const table = JSON.parse(body.dataset.slots);
    const picked = { service: 0, staff: 0 };
    const slots = [...body.querySelectorAll('.rv-slots button')];
    body.addEventListener('click', (event) => {
      const button = event.target.closest('[data-slot-key] button');
      if (!button) return;
      const group = button.parentElement;
      for (const item of group.querySelectorAll('button')) item.setAttribute('aria-pressed', item === button);
      picked[group.dataset.slotKey] = button.dataset.index;
      const open = table[`${picked.service}-${picked.staff}`];
      for (const slot of slots) {
        slot.disabled = !open.includes(slot.dataset.value);
        if (slot.disabled && slot.getAttribute('aria-pressed') === 'true') {
          slot.setAttribute('aria-pressed', 'false');
          delete screen._chosen.time;
        }
      }
      screen._update?.();
    });
  }

  // Alttan açılan pencere: açan düğme aria-expanded taşır; Esc veya [data-close] kapatır, odak açan düğmeye döner.
  for (const opener of document.querySelectorAll('.screen [aria-controls][aria-expanded]')) {
    const sheet = document.getElementById(opener.getAttribute('aria-controls'));
    const toggle = (open) => {
      opener.setAttribute('aria-expanded', open);
      sheet.hidden = !open;
      (open ? sheet.querySelector('button:not(:disabled)') : opener).focus();
    };
    opener.addEventListener('click', () => toggle(sheet.hidden));
    sheet.addEventListener('click', (event) => {
      const button = event.target.closest('[data-close]');
      if (button && !button.disabled) toggle(false);
    });
    sheet.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      event.stopPropagation();
      toggle(false);
    });
  }

  // Uygulamanın kısa bildirimi (SnackBar). role="status" öğesi hep sayfadadır, yalnız metni değişir.
  for (const button of document.querySelectorAll('.screen [data-toast]')) {
    const toast = document.getElementById(button.dataset.toast);
    let timer;
    button.addEventListener('click', () => {
      toast.textContent = toast.dataset.text;
      toast.classList.add('shown');
      clearTimeout(timer);
      timer = setTimeout(() => {
        toast.classList.remove('shown');
        toast.textContent = '';
      }, 2600);
    });
  }

  // Dokunulan telefon öne gelir (fare ve klavyede :hover/:focus-within aynı işi yapar).
  for (const phone of document.querySelectorAll('.phone')) {
    phone.addEventListener('pointerdown', () => {
      for (const sibling of phone.parentElement.children) sibling.classList.toggle('front', sibling === phone);
    });
  }

  // İmleç eğimi: --px/--py (-1..1) kare başına en çok bir kez yazılır.
  if (reduce || !matchMedia('(hover: hover)').matches) return;
  for (const stage of document.querySelectorAll('.phones')) {
    let frame = 0;
    let x = 0;
    let y = 0;
    const write = () => {
      frame = 0;
      stage.style.setProperty('--px', x.toFixed(3));
      stage.style.setProperty('--py', y.toFixed(3));
    };
    stage.addEventListener('pointermove', (event) => {
      const box = stage.getBoundingClientRect();
      x = ((event.clientX - box.left) / box.width) * 2 - 1;
      y = ((event.clientY - box.top) / box.height) * 2 - 1;
      frame ||= requestAnimationFrame(write);
    });
    stage.addEventListener('pointerleave', () => {
      x = 0;
      y = 0;
      frame ||= requestAnimationFrame(write);
    });
  }
})();
