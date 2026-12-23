import { BufferAttribute, BufferGeometry } from '/vendor/three.min.js';

// A Ponte Luiz I em barras: arco, dois tabuleiros, treliça e pilares. Vai de x = -1,7 a 1,7.
export function ponte() {
  const pos = [], nor = [];
  const barra = (a, b, w = 0.012, w2 = w) => {
    let t = [b[0] - a[0], b[1] - a[1], b[2] - a[2]]; const l = Math.hypot(...t); t = t.map((v) => v / l);
    const u = Math.abs(t[2]) < 0.9 ? [t[1], -t[0], 0] : [1, 0, 0], m = Math.hypot(...u), U = u.map((v) => v / m);
    const W = [t[1] * U[2] - t[2] * U[1], t[2] * U[0] - t[0] * U[2], t[0] * U[1] - t[1] * U[0]];
    const c = (p, s, r) => p.map((v, k) => v + (U[k] * s * w) / 2 + (W[k] * r * w2) / 2);
    const lados = [[1, -1, 1, 1, U], [-1, 1, -1, -1, U.map((v) => -v)], [1, 1, -1, 1, W], [-1, -1, 1, -1, W.map((v) => -v)]];
    for (const [s0, r0, s1, r1, n] of lados) for (const q of [c(a, s0, r0), c(b, s0, r0), c(a, s1, r1), c(b, s0, r0), c(b, s1, r1), c(a, s1, r1)]) { pos.push(...q); nor.push(...n); }
  };
  const N = 26, cima = (x) => 0.74 * (1 - x * x), baixo = (x) => 0.62 - 0.755 * x * x;
  for (const z of [-0.09, 0.09]) {
    for (let i = 0; i < N; i++) {
      const x = (i / N) * 2 - 1, y = ((i + 1) / N) * 2 - 1;
      barra([x, cima(x), z], [y, cima(y), z], 0.022); barra([x, baixo(x), z], [y, baixo(y), z], 0.022);
      barra([x, cima(x), z], [x, baixo(x), z], 0.01);
      barra(i % 2 ? [x, cima(x), z] : [x, baixo(x), z], i % 2 ? [y, baixo(y), z] : [y, cima(y), z], 0.01);
    }
    for (const y of [0.76, 0.83]) barra([-1.7, y, z], [1.7, y, z], 0.018);
    for (let i = 0; i < 68; i++) { const x = -1.7 + i * 0.05; barra([x, i % 2 ? 0.76 : 0.83, z], [x + 0.05, i % 2 ? 0.83 : 0.76, z], 0.007); }
    barra([-1.05, 0.12, z], [1.05, 0.12, z], 0.022);
    for (const x of [-0.72, -0.45, 0.45, 0.72]) barra([x, 0.76, z], [x, cima(x), z], 0.02);
    for (const x of [-1.05, -1.35, 1.05, 1.35]) barra([x, 0.76, z], [x, -0.12, z * 1.3], 0.03);
    for (const x of [-0.6, -0.3, 0, 0.3, 0.6]) barra([x, 0.12, z], [x, baixo(x), z], 0.008);
  }
  for (let i = 0; i <= N; i++) { const x = (i / N) * 2 - 1; barra([x, cima(x), -0.09], [x, cima(x), 0.09], 0.01); }
  barra([-1.7, 0.845, 0], [1.7, 0.845, 0], 0.02, 0.24);
  barra([-1.05, 0.135, 0], [1.05, 0.135, 0], 0.018, 0.22);
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
  g.setAttribute('normal', new BufferAttribute(new Float32Array(nor), 3));
  return g;
}
