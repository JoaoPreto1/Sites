export const RAD = Math.PI / 180;
export const KX = Math.cos(41.155 * RAD) * 111320;
export const KY = 111195;
export const metros = (a, b) => Math.hypot((a[0] - b[0]) * KX, (a[1] - b[1]) * KY);

/** Põe um ponto em cima de um traçado: a que distância do início e a que distância dele. */
export function projetar(traco, p, { rumo = null, perto = null } = {}) {
  let melhor = null;
  for (let i = 1; i < traco.pontos.length; i++) {
    const a = traco.pontos[i - 1], b = traco.pontos[i];
    const ax = (a[0] - p[0]) * KX, ay = (a[1] - p[1]) * KY, dx = (b[0] - a[0]) * KX, dy = (b[1] - a[1]) * KY;
    const t = Math.max(0, Math.min(1, -(ax * dx + ay * dy) / (dx * dx + dy * dy || 1)));
    const d = Math.hypot(ax + t * dx, ay + t * dy);
    if (melhor && d > melhor.custo) continue;
    const s = traco.s[i - 1] + t * (traco.s[i] - traco.s[i - 1]);
    let custo = d;
    // Ruas de ida e volta: o rumo diz em qual dos lados do traçado vai
    if (rumo !== null) { const v = Math.abs(((Math.atan2(dx, dy) / RAD - rumo + 540) % 360) - 180); if (v > 100) custo += 45; }
    if (perto !== null && s < perto - 120) custo += 35;
    if (!melhor || custo < melhor.custo) melhor = { s, d, custo };
  }
  return melhor;
}
/** O pedaço de um traçado entre duas distâncias. */
export function pedaco(traco, s1, s2) {
  const em = (s) => { let i = 1; while (i < traco.s.length - 1 && traco.s[i] < s) i++; const t = Math.max(0, Math.min(1, (s - traco.s[i - 1]) / (traco.s[i] - traco.s[i - 1] || 1))), a = traco.pontos[i - 1], b = traco.pontos[i]; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; };
  return [em(s1), ...traco.pontos.filter((_, i) => traco.s[i] > s1 && traco.s[i] < s2), em(s2)];
}
