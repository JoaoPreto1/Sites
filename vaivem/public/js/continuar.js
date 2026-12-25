// Quando um autocarro muda de percurso, continua de onde está se o percurso novo passar ali. Assim não salta pela cidade.
const PERTO = 25, JANELA = 440;

/** Onde fica no percurso novo (metros desde o início) quem está em [x, z], ou null se esse percurso não passar ali. `s` é onde a leitura o põe. */
export function continuar({ p, s: metros }, [x, z], s) {
  let melhor = PERTO, onde = null;
  for (let i = 1; i < p.length; i++) {
    if (metros[i] < s - JANELA) continue;
    if (metros[i - 1] > s + JANELA) break;
    const [ax, az] = p[i - 1], dx = p[i][0] - ax, dz = p[i][1] - az, k = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1)));
    const d = Math.hypot(ax + dx * k - x, az + dz * k - z), m = metros[i - 1] + (metros[i] - metros[i - 1]) * k;
    if (d < melhor && Math.abs(m - s) <= JANELA) { melhor = d; onde = m; }
  }
  return onde;
}
