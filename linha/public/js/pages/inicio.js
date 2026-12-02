import { announce, initialData, supportsWebGL } from '../utils.js';

const { fabrics = [] } = initialData();
const fabricOf = (slug) => fabrics.find((f) => f.slug === slug);
const hero = document.querySelector('[data-heroi]');
const stage = document.querySelector('[data-palco]');
const buttons = [...document.querySelectorAll('[data-tecido]')];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let current = buttons.find((b) => b.getAttribute('aria-pressed') === 'true')?.dataset.tecido ?? fabrics[0]?.slug;

// Em ecrãs táteis a dica fala do dedo, não do rato
if (matchMedia('(hover: none)').matches) {
  const tip = document.querySelector('[data-dica]');
  if (tip) tip.textContent = tip.textContent.replace('Passa o rato pelo pano', 'Toca no pano');
}

// O 3D só arranca depois do primeiro gesto: a página abre logo com a imagem do pano
let starting = null;
function start() {
  if (starting) return starting;
  if (!stage || !supportsWebGL()) return (starting = Promise.resolve(null));
  starting = import('../shared/pano3d.js')
    .then(({ startCloth }) => startCloth(stage, fabricOf(current), { calm, input: hero }))
    .catch(() => null);
  return starting;
}

const GESTURES = ['pointermove', 'pointerdown', 'keydown', 'scroll', 'wheel', 'touchstart'];
const kick = () => {
  GESTURES.forEach((g) => removeEventListener(g, kick));
  start();
};
GESTURES.forEach((g) => addEventListener(g, kick, { passive: true }));

for (const b of buttons) {
  b.addEventListener('click', async () => {
    current = b.dataset.tecido;
    buttons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    const cloth = await start();
    cloth?.setFabric(fabricOf(current));
    announce(`O pano é agora ${fabricOf(current)?.name ?? ''}`);
  });
}
