// [data-depth] öğeleri (açılıştaki logo, AM0 Engine katmanları) imleci izler: öğeye --px/--py (-1..1) yazılır, derinliği CSS verir.
// Dokunmatik cihazda izin istemeden gelen eğim verisi kullanılır; imleç veya eğim yoksa açılışta birkaç saniye yavaş bir salınım oynar,
// sonra öğe ortaya döner ve döngü durur (yeni imleç veya eğim verisi döngüyü yeniden başlatır).
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const targets = [...document.querySelectorAll('[data-depth]')].map((element) => ({ element, x: 0, y: 0, visible: false }));

if (targets.length && !reduce.matches) {
  const clamp = (value) => Math.max(-1, Math.min(1, value));
  let pointer = null;
  let tilt = null;
  let lastInput = -Infinity;
  let frame = 0;
  let previous = 0;
  const swayUntil = performance.now() + 8000;

  const tick = (time) => {
    const step = 1 - Math.exp(-(time - (previous || time)) / 140);
    previous = time;
    const idle = time - lastInput > 3500;
    const sway = time < swayUntil;
    let settled = idle && !sway;
    for (const target of targets) {
      if (!target.visible) continue;
      let goalX = sway ? Math.sin(time / 2600) * 0.45 : 0;
      let goalY = sway ? Math.sin(time / 3700) * 0.25 : 0;
      if (!idle && tilt) [goalX, goalY] = tilt;
      else if (!idle && pointer) {
        const box = target.element.getBoundingClientRect();
        goalX = clamp((pointer[0] - (box.left + box.width / 2)) / (innerWidth / 2));
        goalY = clamp((pointer[1] - (box.top + box.height / 2)) / (innerHeight / 2));
      }
      target.x += (goalX - target.x) * step;
      target.y += (goalY - target.y) * step;
      target.element.style.setProperty('--px', target.x.toFixed(4));
      target.element.style.setProperty('--py', target.y.toFixed(4));
      if (Math.abs(target.x) > 0.001 || Math.abs(target.y) > 0.001) settled = false;
    }
    frame = !settled && targets.some((target) => target.visible) && !document.hidden ? requestAnimationFrame(tick) : 0;
  };
  const start = () => {
    if (!frame && !document.hidden && targets.some((target) => target.visible)) {
      previous = 0;
      frame = requestAnimationFrame(tick);
    }
  };

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) targets.find((target) => target.element === entry.target).visible = entry.isIntersecting;
    start();
  });
  for (const target of targets) observer.observe(target.element);
  document.addEventListener('visibilitychange', start);

  addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
    pointer = [event.clientX, event.clientY];
    lastInput = performance.now();
    start();
  }, { passive: true });

  // iOS eğim için izin ister; izin penceresi açmamak için orada salınımda kalınır.
  // Eğim, telefonun tutulduğu duruşa göre ölçülür: dinlenme açısı (rest) okumayı yavaşça izler, sapma ±25°'de tam
  // derinliğe ulaşır ve -1..1'e sıkıştırılır. Böylece telefon dik ya da yatık tutulsa da katmanlar ortada durur.
  // Ekran yatay dönünce eksenler ekrana göre çevrilir (sol-sağ eğim hep x).
  if (matchMedia('(pointer: coarse)').matches && 'DeviceOrientationEvent' in window && typeof DeviceOrientationEvent.requestPermission !== 'function') {
    let rest = null;
    const angle = () => (screen.orientation ? screen.orientation.angle : Number(window.orientation) || 0);
    addEventListener('deviceorientation', (event) => {
      if (event.gamma == null || event.beta == null) return;
      const a = ((angle() % 360) + 360) % 360;
      const [x, y] = a === 90 ? [event.beta, -event.gamma] : a === 270 ? [-event.beta, event.gamma] : a === 180 ? [-event.gamma, -event.beta] : [event.gamma, event.beta];
      if (!rest || Math.abs(x - rest[0]) > 90 || Math.abs(y - rest[1]) > 90) rest = [x, y];
      rest[0] += (x - rest[0]) * 0.012;
      rest[1] += (y - rest[1]) * 0.012;
      tilt = [clamp((x - rest[0]) / 25), clamp((y - rest[1]) / 25)];
      lastInput = performance.now();
      start();
    }, { passive: true });
    screen.orientation?.addEventListener('change', () => { rest = null; });
  }

  reduce.addEventListener('change', () => {
    if (!reduce.matches) return;
    for (const target of targets) {
      target.visible = false;
      target.element.style.removeProperty('--px');
      target.element.style.removeProperty('--py');
    }
    observer.disconnect();
  });
}
