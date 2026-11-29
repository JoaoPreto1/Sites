// A Lua em 3D só arranca depois de a página estar carregada (ou ao primeiro toque),
// para não atrasar o que se vê primeiro: até lá fica a imagem da fase de hoje.
const figure = document.querySelector('[data-lua]');
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;

async function start() {
  if (!figure || figure.dataset.on) return;
  figure.dataset.on = '1';
  const test = document.createElement('canvas');
  if (!(test.getContext('webgl2') || test.getContext('webgl'))) return;

  const [THREE, { createMoon }] = await Promise.all([import('/vendor/three.min.js'), import('/js/ceu/lua3d.js')]);
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  figure.append(canvas);
  const moon = createMoon(THREE, { canvas, angle: Number(figure.dataset.angle) || Math.PI });
  const base = { x: moon.moon.rotation.x, y: moon.moon.rotation.y };
  let rotY = 0;
  let vel = calmo ? 0 : 0.0016;
  let drag = null;
  let visible = true;

  canvas.addEventListener('pointerdown', (e) => {
    drag = { x: e.clientX, y: rotY };
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const next = drag.y + (e.clientX - drag.x) * 0.006;
    vel = next - rotY;
    rotY = next;
  });
  const stop = () => {
    drag = null;
    if (calmo) vel = 0;
  };
  canvas.addEventListener('pointerup', stop);
  canvas.addEventListener('pointercancel', stop);
  addEventListener('resize', () => moon.size());
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(figure);

  const frame = () => {
    if (visible && !document.hidden) {
      if (!drag) {
        rotY += vel;
        vel += ((calmo ? 0 : 0.0016) - vel) * 0.03;
      }
      moon.moon.rotation.set(base.x, base.y + rotY, 0);
      moon.render();
    }
    requestAnimationFrame(frame);
  };
  moon.render();
  requestAnimationFrame(() => canvas.classList.add('on'));
  requestAnimationFrame(frame);
}

if (figure) {
  const later = () => setTimeout(start, 2500);
  if (document.readyState === 'complete') later();
  else addEventListener('load', later, { once: true });
  for (const ev of ['pointerdown', 'keydown', 'scroll']) addEventListener(ev, start, { once: true, passive: true });
}
