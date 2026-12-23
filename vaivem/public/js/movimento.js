// Quanta gente, quantos carros e quantos barcos se veem a cada hora. As curvas são uma estimativa: não há contagens públicas em direto.
const UTIL = {
  carros: [0.07, 0.05, 0.04, 0.04, 0.05, 0.12, 0.35, 0.75, 1, 0.9, 0.7, 0.7, 0.76, 0.76, 0.7, 0.76, 0.88, 1, 1, 0.82, 0.55, 0.38, 0.27, 0.15],
  gente: [0.1, 0.05, 0.03, 0.02, 0.02, 0.05, 0.14, 0.34, 0.52, 0.6, 0.7, 0.8, 0.95, 0.95, 0.8, 0.8, 0.9, 1, 1, 0.85, 0.65, 0.48, 0.34, 0.2],
};
const FIM = {
  carros: [0.2, 0.15, 0.12, 0.1, 0.08, 0.08, 0.12, 0.2, 0.32, 0.48, 0.62, 0.7, 0.7, 0.66, 0.68, 0.72, 0.76, 0.78, 0.74, 0.62, 0.5, 0.42, 0.36, 0.28],
  gente: [0.35, 0.26, 0.18, 0.1, 0.05, 0.04, 0.06, 0.12, 0.25, 0.45, 0.7, 0.9, 1, 1, 0.95, 1, 1, 1, 1, 0.9, 0.76, 0.62, 0.55, 0.48],
};
const curva = (l, minuto) => { const h = (minuto / 60) % 24, i = Math.floor(h), f = h - i; return l[i] * (1 - f) + l[(i + 1) % 24] * f; };
const molhado = (chuva) => [1, 0.7, 0.5, 0.3][chuva] ?? 1;

/** De 0 a 1. dia: 0 é domingo. noitada: a zona dos bares, cheia nas noites de sexta e sábado. */
export function gente({ dia, minuto, chuva = 0, noitada = false }) {
  const fim = dia === 0 || dia === 6, base = curva((fim ? FIM : UTIL).gente, minuto);
  // Depois da meia-noite, a noite ainda é a da véspera
  const bares = noitada && ((minuto >= 1320 && (dia === 5 || dia === 6)) || (minuto < 240 && fim)) ? 0.9 : 0;
  return Math.max(base, bares) * molhado(chuva);
}
export const carros = ({ dia, minuto }) => curva((dia === 0 || dia === 6 ? FIM : UTIL).carros, minuto);

/** Quantos barcos andam no Douro: os cruzeiros saem de dia, menos no inverno, e param com mau tempo. */
export function barcos({ mes, minuto, chuva = 0, nevoeiro = 0, trovoada = false, vento = 0 }) {
  const inverno = mes >= 11 || mes <= 3;
  if (minuto < 600 || minuto >= (inverno ? 1020 : 1140)) return 0;
  if (chuva >= 3 || nevoeiro >= 2 || trovoada || vento > 50) return 0;
  return inverno || chuva ? 2 : 5;
}
