// Fase da Lua calculada pelo ciclo médio (29,53 dias) a partir de uma lua nova conhecida.
// É uma aproximação: as datas das fases podem desviar-se umas horas das efemérides oficiais.
import { addDays } from './dates.js';

export const SYNODIC = 29.530588853;
const KNOWN_NEW_MOON = Date.UTC(2000, 0, 6, 18, 14);
const DAY = 86400000;

const NAMES = [
  [1.0, 'Lua nova'],
  [6.38, 'Lua crescente'],
  [8.38, 'Quarto crescente'],
  [13.77, 'Crescente gibosa'],
  [15.77, 'Lua cheia'],
  [21.15, 'Minguante gibosa'],
  [23.15, 'Quarto minguante'],
  [28.53, 'Lua minguante'],
  [Infinity, 'Lua nova'],
];

// Idade da Lua (dias desde a última lua nova) às 21h de Lisboa do dia pedido, a hora a que se olha para o céu
export function moonAge(iso) {
  const t = Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10), 21, 0);
  return ((((t - KNOWN_NEW_MOON) / DAY) % SYNODIC) + SYNODIC) % SYNODIC;
}

export function moonOn(iso) {
  const age = moonAge(iso);
  const angle = (age / SYNODIC) * Math.PI * 2;
  const illumination = (1 - Math.cos(angle)) / 2;
  return {
    date: iso,
    age: Math.round(age * 10) / 10,
    angle,
    illumination: Math.round(illumination * 100),
    waxing: age < SYNODIC / 2,
    name: NAMES.find(([limit]) => age < limit)[1],
  };
}

// Próximo dia (a partir de hoje, inclusive) em que a idade passa pelo valor pedido
function nextAt(iso, targetAge) {
  for (let i = 0; i < 31; i++) {
    const d = addDays(iso, i);
    const a = moonAge(d);
    const b = moonAge(addDays(d, 1));
    const crosses = targetAge === 0 ? b < a : a <= targetAge && b > targetAge;
    if (!crosses) continue;
    const before = targetAge === 0 ? SYNODIC - a : targetAge - a;
    const after = targetAge === 0 ? b : b - targetAge;
    return before <= after ? d : addDays(d, 1);
  }
  return null;
}

export const nextFullMoon = (iso) => nextAt(iso, SYNODIC / 2);
export const nextNewMoon = (iso) => nextAt(iso, 0);

// Desenho da fase em SVG: o disco escuro e a parte iluminada por cima, com o terminador em elipse
export function moonSvg(iso, size = 64, { cls = 'lua-svg', label } = {}) {
  const m = moonOn(iso);
  const r = size / 2 - 1;
  const c = size / 2;
  const k = Math.cos(m.angle);
  const rx = Math.abs(k) * r;
  const right = m.waxing;
  const lit = m.illumination > 50;
  const outer = `M${c},${c - r} A${r},${r} 0 0 ${right ? 1 : 0} ${c},${c + r}`;
  const term = `A${rx.toFixed(2)},${r} 0 0 ${right === lit ? 1 : 0} ${c},${c - r}`;
  const name = label ?? `${m.name}, ${m.illumination}% iluminada`;
  return `<svg class="${cls}" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="${name}"><circle cx="${c}" cy="${c}" r="${r}" class="lua-svg__e"/>${m.illumination > 0 ? `<path d="${outer} ${term}Z" class="lua-svg__l"/>` : ''}</svg>`;
}
