// Um só relógio para tudo o que se mexe sozinho (água, pessoas, carros, barcos). Antes cada um pedia o seu redesenho
// fora de tempo, e o telemóvel nunca descansava.
let relogio = 0, limite = 0, minimo = 0;
/** Intervalo mais curto entre dois redesenhos pedidos por animações. */
export const poupar = (ms) => { minimo = ms; };
export function acordar(mapa, ms) {
  const espera = Math.max(ms, minimo), quando = performance.now() + espera;
  if (relogio && limite <= quando) return;
  clearTimeout(relogio);
  limite = quando;
  relogio = setTimeout(() => { relogio = 0; if (!document.hidden) mapa.triggerRepaint(); }, espera);
}
