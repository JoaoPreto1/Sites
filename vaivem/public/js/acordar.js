// Um só relógio para tudo o que se mexe sozinho (água, pessoas, carros, barcos). Antes cada um pedia o seu redesenho
// fora de tempo, e o telemóvel nunca descansava.
let relogio = 0, limite = 0, ritmo = () => 0;
/** Quem decide o intervalo mais curto entre dois redesenhos pedidos por animações. */
export const ritmar = (f) => { ritmo = f; };
/** De longe, um autocarro demora a andar um ponto do ecrã: até lá não há nada de novo para desenhar. */
export const intervalo = (metrosPorPonto, leve = false) => Math.max(leve ? 200 : 100, Math.min(1000, (metrosPorPonto / 8) * 1000));
/** @param teto até onde se pode esperar sem se notar (a chuva não pode andar aos saltos) */
export function acordar(mapa, ms, teto = Infinity) {
  const espera = Math.max(ms, Math.min(teto, ritmo())), quando = performance.now() + espera;
  if (relogio && limite <= quando) return;
  clearTimeout(relogio);
  limite = quando;
  relogio = setTimeout(() => { relogio = 0; if (!document.hidden) mapa.triggerRepaint(); }, espera);
}
