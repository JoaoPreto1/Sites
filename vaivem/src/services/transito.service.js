// Trânsito medido pelos autocarros: quanto demoraram entre duas leituras, face ao que o horário conta para esse troço e essa hora.
import { pedaco, RAD } from '../utils/geo.js';

const JANELA = 15 * 60_000, TROCO = 50, FOLGA = 20;
let celas = new Map(), desde = null;

/** Guarda o que um autocarro demorou entre as distâncias s1 e s2 de um traçado. */
export function medir({ id, traco, s1, s2, seg, previsto, quando }) {
  desde ??= quando;
  if (seg < 15 || seg > 200 || previsto <= 0 || s2 - s1 < 5) return;
  // Desconta uma paragem demorada ou um semáforo: só isso não é trânsito
  const util = Math.max(seg - FOLGA, 1), kmh = ((s2 - s1) / util) * 3.6, racio = util / previsto;
  for (let k = Math.floor(s1 / TROCO); k * TROCO < s2; k++) {
    const a = k * TROCO, b = Math.min(traco.total, a + TROCO);
    if (b - a < 5) continue;
    const pontos = pedaco(traco, a, b), [p, q] = [pontos[0], pontos.at(-1)], meio = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    // A mesma rua no mesmo sentido, venha de que linha vier
    const lado = Math.round((Math.atan2((q[0] - p[0]) * 0.75, q[1] - p[1]) / RAD + 360) / 45) % 8, chave = `${Math.round(meio[0] * 1700)},${Math.round(meio[1] * 2250)},${lado}`;
    const c = celas.get(chave) ?? celas.set(chave, { pontos, lidas: [] }).get(chave);
    c.lidas = c.lidas.filter((x) => x.id !== id);
    c.lidas.push({ id, kmh, racio, quando });
  }
}

export function transitoAgora(agora = Date.now()) {
  const zonas = [];
  let medidos = 0;
  for (const [k, c] of celas) {
    c.lidas = c.lidas.filter((x) => agora - x.quando < JANELA);
    if (!c.lidas.length) { celas.delete(k); continue; }
    medidos++;
    const n = c.lidas.length, media = (f) => c.lidas.reduce((s, x) => s + x[f], 0) / n, kmh = media('kmh'), racio = media('racio');
    // Quase parado só quando mais do que um autocarro o confirma
    const nivel = n > 1 && racio > 2 && kmh < 8 ? 2 : racio > 1.6 && kmh < 13 ? 1 : 0;
    if (nivel) zonas.push({ nivel, autocarros: n, kmh: Math.round(kmh), pontos: c.pontos.map((p) => p.map((v) => +v.toFixed(6))) });
  }
  return { zonas, km: +((medidos * TROCO) / 1000).toFixed(1), pronto: medidos > 0, desde };
}
/** Para os testes. */
export const limpar = () => { celas = new Map(); desde = null; };
