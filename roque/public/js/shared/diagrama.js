// Desenho 2D de uma posição, usado no servidor (mesas, partidas) e no browser (tabuleiro de jogar)
import { indice } from './xadrez.js';

const PE = 'M2 9h6v-1.1H7.2';
export const FORMAS = {
  p: `${PE}L6 5.2h.8v-.7H5.9a1.5 1.5 0 1 0-1.8 0H3.2v.7H4L2.8 7.9H2z`,
  r: `${PE}L6.7 4H7.4V1.6H6.4v.8H5.5V1.6h-1v.8h-.9V1.6h-1V4h.7L2.8 7.9H2z`,
  b: `${PE}L6 5.4h.7v-.7H6.2C7.2 3.6 6.4 2.3 5.4 1.6a.55.55 0 1 0-.8 0C3.6 2.3 2.8 3.6 3.8 4.7H3.3v.7H4L2.8 7.9H2z`,
  n: `${PE}C7.9 4.6 7 2.3 4.6 1.9L4.3 1l-.8 1.2L1.8 4.4l.6 1 1.9-.6C4.2 6 2.9 6.4 2.8 7.9H2z`,
  q: `${PE}L8.6 3 6.9 4.6 6.4 1.7 5 4.2 3.6 1.7 3.1 4.6 1.4 3l1.4 4.9H2z`,
  k: `${PE}C9.2 5.6 8.3 3 5.45 3.9V2.8h.9V2h-.9V1.1h-.9V2h-.9v.8h.9v1.1C1.7 3 .8 5.6 2.8 7.9H2z`,
};

// As formas ficam uma vez na página e cada diagrama só as usa
export const simbolos = () => `<svg class="simbolos" aria-hidden="true" width="0" height="0">${Object.entries(FORMAS).map(([t, d]) => `<symbol id="p-${t}" viewBox="0 0 10 10"><path d="${d}"/></symbol>`).join('')}</svg>`;

const ESCURAS = Array.from({ length: 64 }, (_, i) => i).filter((i) => (Math.floor(i / 8) + i) % 2 === 0);
const xy = (i) => [(i % 8) * 10, (7 - Math.floor(i / 8)) * 10];
const CASAS = ESCURAS.map((i) => { const [x, y] = xy(i); return `M${x} ${y}h10v10h-10z`; }).join('');

export function diagrama(casas, { ultimo, titulo, classe = '' } = {}) {
  const marca = ultimo ? [indice(ultimo), indice(ultimo.slice(2))].map((i) => { const [x, y] = xy(i); return `<path class="d-ult" d="M${x} ${y}h10v10h-10z"/>`; }).join('') : '';
  const pecas = casas.map((p, i) => { if (!p) return ''; const [x, y] = xy(i); return `<use href="#p-${p[1]}" class="d-${p[0]}" x="${x + 0.2}" y="${y + 0.2}" width="9.6" height="9.6"/>`; }).join('');
  return `<svg class="diagrama ${classe}" viewBox="0 0 80 80" role="img" aria-label="${titulo ?? 'Posição no tabuleiro'}"><path class="d-c" d="M0 0h80v80H0z"/><path class="d-e" d="${CASAS}"/>${marca}${pecas}</svg>`;
}
