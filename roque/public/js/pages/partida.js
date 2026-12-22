import { aplicar, deUci, inicial } from '../shared/xadrez.js';
import { $, $$, dados } from '../ui.js';

const palco = $('[data-palco]');
const canvas = $('[data-tabuleiro]', palco);
const { lances, notas, cartaz } = dados();
const calmo = matchMedia('(prefers-reduced-motion: reduce)');

let n = lances.length;
let tabuleiro = null;
let aCarregar = null;

function estadoEm(k) {
  let e = inicial();
  const tomadas = [];
  for (const { uci } of lances.slice(0, k)) {
    const l = deUci(uci);
    const antes = e.casas.filter(Boolean).length;
    const alvo = e.casas[l.para] ?? (e.vez === 'w' ? 'bp' : 'wp');
    e = aplicar(e, l);
    if (e.casas.filter(Boolean).length < antes) tomadas.push(alvo);
  }
  return { posicao: e.casas, tomadas, lance: k ? deUci(lances[k - 1].uci) : null };
}

function nota(k) {
  if (notas[k]) return notas[k];
  if (!k) return 'As peças estão no sítio. Carrega em Seguinte para ver a partida lance a lance.';
  return `${k % 2 ? 'Jogam as brancas' : 'Respondem as pretas'}, lance ${Math.ceil(k / 2)}.`;
}

function ir(k, animar = false) {
  n = Math.max(0, Math.min(lances.length, k));
  const texto = n ? lances[n - 1].san : 'Joga';
  const grande = $('[data-lance]', palco);
  grande.textContent = texto;
  grande.style.setProperty('--n', texto.length);
  $('[data-nota]', palco).textContent = nota(n);
  for (const b of $$('[data-n]', palco)) {
    if (Number(b.dataset.n) === n) {
      b.setAttribute('aria-current', 'step');
      const lista = b.closest('ol');
      const linha = b.closest('li');
      lista.scrollTop = Math.max(0, linha.offsetTop - linha.offsetHeight * 2);
    } else b.removeAttribute('aria-current');
  }
  $('[data-ir="1"]', palco).toggleAttribute('disabled', n === lances.length);
  $('[data-ir="-1"]', palco).toggleAttribute('disabled', n === 0);
  tabuleiro?.mostrar(estadoEm(n), animar && !calmo.matches);
}

// O 3D só arranca quando a pessoa mexe na página: até lá está a imagem da mesma posição
function carregar() {
  aCarregar ??= import('../shared/tabuleiro3d.js')
    .then(({ criarTabuleiro }) => {
      tabuleiro = criarTabuleiro(canvas);
      tabuleiro.medir();
      tabuleiro.mostrar(estadoEm(n));
      palco.classList.add('palco--vivo');
      new ResizeObserver(() => tabuleiro.medir()).observe(canvas);
    })
    .catch(() => palco.classList.add('palco--sem3d'));
  return aCarregar;
}

palco.addEventListener('click', async (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  await carregar();
  if (b.dataset.n) ir(Number(b.dataset.n), true);
  else if (b.dataset.ir) ir(b.dataset.ir === '0' ? 0 : n + Number(b.dataset.ir), b.dataset.ir === '1');
});
palco.addEventListener('keydown', async (e) => {
  const passo = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (!passo) return;
  e.preventDefault();
  await carregar();
  ir(n + passo, passo === 1);
});

let x = null;
canvas.addEventListener('pointerdown', (e) => (x = e.clientX));
addEventListener('pointerup', () => (x = null));
addEventListener('pointercancel', () => (x = null));
addEventListener('pointermove', (e) => {
  if (x === null || !tabuleiro) return;
  tabuleiro.girar((x - e.clientX) * 0.005);
  x = e.clientX;
});

if (cartaz) for (const tipo of ['pointermove', 'pointerdown', 'keydown', 'scroll']) addEventListener(tipo, carregar, { once: true, passive: true });
else if (document.readyState === 'complete') carregar();
else addEventListener('load', carregar);
ir(n);
