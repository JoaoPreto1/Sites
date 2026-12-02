import { paintFabric } from '../shared/tecido.js';
import { initialData } from '../utils.js';

// A amostra passa a ser desenhada em canvas e ganha uma lupa que mostra a trama três vezes maior
const { fabric } = initialData();
const box = document.querySelector('[data-lupa]');
const glass = document.querySelector('[data-vidro]');

if (box && glass && fabric) {
  const canvas = paintFabric(document.createElement('canvas'), fabric, 1024);
  const url = canvas.toDataURL('image/jpeg', 0.86);
  const surface = box.querySelector('.pano');
  surface.style.backgroundImage = `url(${url})`;
  surface.style.backgroundSize = '512px 512px';
  glass.style.backgroundImage = `url(${url})`;
  const ZOOM = 3;
  const TILE = 512;
  let pos = { x: 0.5, y: 0.5 };

  function show(x, y) {
    const r = box.getBoundingClientRect();
    pos = { x: Math.min(1, Math.max(0, x)), y: Math.min(1, Math.max(0, y)) };
    const px = pos.x * r.width;
    const py = pos.y * r.height;
    const size = glass.offsetWidth || 220;
    glass.hidden = false;
    glass.style.left = `${px}px`;
    glass.style.top = `${py}px`;
    // O fundo repete a 512 px; na lupa é 3 vezes maior e centrado no ponteiro
    glass.style.backgroundRepeat = 'repeat';
    glass.style.backgroundSize = `${TILE * ZOOM}px ${TILE * ZOOM}px`;
    glass.style.backgroundPosition = `${-(px * ZOOM - size / 2)}px ${-(py * ZOOM - size / 2)}px`;
  }
  const fromEvent = (e) => {
    const r = box.getBoundingClientRect();
    show((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
  };
  box.addEventListener('pointermove', fromEvent);
  box.addEventListener('pointerdown', fromEvent);
  box.addEventListener('pointerleave', () => (glass.hidden = true));
  box.addEventListener('focus', () => show(pos.x, pos.y));
  box.addEventListener('blur', () => (glass.hidden = true));
  box.addEventListener('keydown', (e) => {
    const step = { ArrowLeft: [-0.05, 0], ArrowRight: [0.05, 0], ArrowUp: [0, -0.05], ArrowDown: [0, 0.05] }[e.key];
    if (!step) return;
    e.preventDefault();
    show(pos.x + step[0], pos.y + step[1]);
  });
}
