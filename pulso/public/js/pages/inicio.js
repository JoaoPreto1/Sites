import { calmo, supportsWebGL } from '../utils.js';

// O 3D só arranca depois do primeiro gesto: a página abre logo com o telemóvel desenhado em CSS
const canvas = document.getElementById('aparelhos');
const palco = canvas?.closest('.hero__3d');
let aArrancar = null;

function arrancar() {
  if (aArrancar || !canvas || !supportsWebGL() || getComputedStyle(palco).display === 'none') return;
  aArrancar = import('../shared/aparelhos3d.js')
    .then(({ iniciarAparelhos }) => iniciarAparelhos(canvas, { calmo: calmo() }))
    .then(() => palco.classList.add('com-3d'))
    .catch(() => null);
}

const GESTOS = ['pointermove', 'pointerdown', 'keydown', 'scroll', 'wheel', 'touchstart'];
const gesto = () => {
  GESTOS.forEach((g) => removeEventListener(g, gesto));
  arrancar();
};
GESTOS.forEach((g) => addEventListener(g, gesto, { passive: true }));
