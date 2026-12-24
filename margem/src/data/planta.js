import { CAMINHOS, CUBO, ILHEUS, REDONDA, TERRACO, raioLago } from '../../mundo/cena/lago.js';

const n = (v) => v.toFixed(1);
// O contorno do lago sai da mesma conta que molda o terreno em 3D
const contorno = (folga = 0) => `M${Array.from({ length: 120 }, (_, i) => { const a = (i / 120) * 2 * Math.PI; const r = raioLago(a) + folga; return `${n(r * Math.cos(a))} ${n((r * Math.sin(a)) / 1.25)}`; }).join('L')}Z`;
// Onde fica o nome de cada sítio, ao lado do desenho para não o tapar
export const LUGARES = { galeria: [-12, -12.5], redonda: [-45, 30.5], cubo: [44, 24], terracos: [4, -48], cais: [18, 48], pedras: [15, 29], arvore: [-22, 17] };

export function planta() {
  const graus = (r) => n((-r * 180) / Math.PI);
  return `<svg viewBox="-92 -66 184 136" aria-hidden="true">
    <path class="p-fundo" d="${contorno(5)}"/><path class="p-agua" d="${contorno()}"/>${[-8, -17].map((f) => `<path class="p-onda" d="${contorno(f)}"/>`).join('')}
    <g class="p-passo">${CAMINHOS.map(([a, b]) => `<path d="M${a.join(' ')}L${b.join(' ')}"/>`).join('')}</g>
    <g class="p-ilha">${ILHEUS.map(([x, z]) => `<circle cx="${x}" cy="${z}" r="4.2"/>`).join('')}</g>
    <g class="p-casa"><rect x="-18" y="-7.5" width="36" height="17"/><circle cx="${REDONDA.x}" cy="${REDONDA.z}" r="8.6"/><rect x="-5.5" y="-5.5" width="11" height="11" transform="translate(${CUBO.x} ${CUBO.z}) rotate(${graus(CUBO.giro)})"/>${[0, 1, 2, 3, 4].map((i) => `<rect x="${TERRACO.x - 7.5}" y="${n(TERRACO.z - 3.4 * (i + 1))}" width="15" height="3.4"/>`).join('')}<rect x="3.3" y="45.2" width="5.6" height="5.6"/></g>
    <g class="p-parede"><path d="M-13.5 -2.6H11.5M12.8 -7.5v5M-16.2 -6.1v8.6"/><path d="M${n(-45 + 6.2 * Math.sin(3.37))} ${n(17 + 6.2 * Math.cos(3.37))}A6.2 6.2 0 0 0 ${n(-45 + 6.2 * Math.sin(6.77))} ${n(17 + 6.2 * Math.cos(6.77))}"/></g>
  </svg>`;
}
