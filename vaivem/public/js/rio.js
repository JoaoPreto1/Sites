/** Curva suave pelos pontos do rio, ida e volta por lados diferentes, em metros. */
export function volta(meio, lado = 34, passo = 12) {
  const crua = [], l = meio.length;
  for (let i = 0; i < l - 1; i++) {
    const [a, b, c, d] = [meio[Math.max(0, i - 1)], meio[i], meio[i + 1], meio[Math.min(l - 1, i + 2)]], n = Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) / passo);
    for (let k = 0; k < n; k++) { const t = k / n; crua.push([0, 1].map((q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t ** 3))); }
  }
  crua.push(meio[l - 1]);
  const normal = (i) => { const a = crua[Math.max(0, i - 1)], b = crua[Math.min(crua.length - 1, i + 1)], h = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / h, (b[0] - a[0]) / h]; };
  const ida = crua.map((p, i) => { const n = normal(i); return [p[0] + n[0] * lado, p[1] + n[1] * lado]; }), torna = crua.map((p, i) => { const n = normal(i); return [p[0] - n[0] * lado, p[1] - n[1] * lado]; }).reverse();
  // Meia-volta redonda em cada ponta
  const roda = (a, b) => { const cx = (a[0] + b[0]) / 2, cz = (a[1] + b[1]) / 2, x = a[0] - cx, z = a[1] - cz, s = []; for (let k = 1; k < 10; k++) { const t = (k / 10) * Math.PI; s.push([cx + x * Math.cos(t) + z * Math.sin(t), cz + z * Math.cos(t) - x * Math.sin(t)]); } return s; };
  const p = [...ida, ...roda(ida.at(-1), torna[0]), ...torna, ...roda(torna.at(-1), ida[0]), ida[0]], s = [0];
  for (let i = 1; i < p.length; i++) s.push(s[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
  return { p, s };
}
