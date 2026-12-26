import * as THREE from 'three';
import { fbm } from './util.js';
import { unir, osso, cadeia, bola, esculpir } from './esculpir.js';

// As mãos de Inês. A luz já vem pintada na pele, porque a chama está sempre no mesmo sítio em relação a elas.
const tom = (luz, unhas, forca, manga) => (p, n, ao) => {
  const d = [luz[0] - p[0], luz[1] - p[1], luz[2] - p[2]], l = Math.hypot(...d), nl = (n[0] * d[0] + n[1] * d[1] + n[2] * d[2]) / l, queda = forca / (0.35 + (l / 0.13) ** 2);
  const k = (Math.max(0, nl * 0.85 + 0.15) + 0.04) * queda * ao * ao, sangue = Math.max(0, 0.4 - Math.abs(nl)) * queda * 0.28 * ao, sujo = 0.72 + 0.5 * fbm(p[0] * 90, p[1] * 90 + p[2] * 70, 3);
  if (manga(p)) { const fio = 0.75 + 0.25 * Math.sin((p[0] + p[1] - p[2]) * 1500); return [k * 0.1 * fio + 0.004, k * 0.085 * fio + 0.005, k * 0.09 * fio + 0.008]; }
  let c = [0.78 * sujo, 0.47 * sujo, 0.31 * sujo]; for (const [u, r] of unhas) { const q = bola(p, u, r); if (q < 0) c = q > -r * 0.22 ? [0.22, 0.1, 0.06] : [0.86, 0.6, 0.46]; }
  return [c[0] * k + sangue * 0.75 + 0.006, c[1] * k + sangue * 0.16 + 0.005, c[2] * k + sangue * 0.06 + 0.007];
};

export const maoDaVela = () => {
  const dedos = [
    [[[0.168, 0.02, 0.0], [0.156, 0.026, -0.044], [0.118, 0.021, -0.052], [0.093, 0.015, -0.026]], [0.0115, 0.0098, 0.0088, 0.0076]],
    [[[0.172, -0.004, 0.004], [0.157, -0.008, -0.05], [0.112, -0.013, -0.06], [0.076, -0.011, -0.04]], [0.0118, 0.01, 0.009, 0.0078]],
    [[[0.174, -0.027, 0.01], [0.159, -0.032, -0.042], [0.117, -0.034, -0.053], [0.085, -0.03, -0.032]], [0.0112, 0.0096, 0.0086, 0.0075]],
    [[[0.174, -0.048, 0.018], [0.162, -0.054, -0.024], [0.129, -0.055, -0.036], [0.102, -0.05, -0.019]], [0.0098, 0.0084, 0.0076, 0.0068]],
  ];
  const polegar = [[0.196, -0.03, 0.074], [0.17, 0.022, 0.062], [0.132, 0.05, 0.036], [0.1, 0.052, 0.01]], pulso = [0.218, -0.055, 0.118], cot = [0.35, -0.21, 0.36];
  const f = (p) => {
    let d = 1e9; for (const [l] of dedos) d = unir(d, osso(p, pulso, l[0], 0.02, 0.0125), 0.014); d = unir(d, osso(p, pulso, polegar[1], 0.018, 0.0125), 0.016);
    for (const [l, r] of dedos) { d = unir(d, cadeia(p, l, r, 0.004), 0.0045); d = unir(d, bola(p, l[1], r[1] * 1.08), 0.004); }
    d = unir(d, cadeia(p, polegar, [0.016, 0.0125, 0.0108, 0.0092], 0.006), 0.009); d = unir(d, osso(p, pulso, cot, 0.021, 0.03), 0.018);
    // Punho da camisola, ligeiramente largo
    const m = Math.max(osso(p, [0.232, -0.072, 0.146], cot, 0.0335, 0.044), -(osso(p, [0.215, -0.05, 0.11], [0.232, -0.072, 0.146], 0.0275, 0.0275))) + Math.sin((p[0] - p[2]) * 420) * 0.0007; return Math.min(d, m);
  };
  const manga = (p) => osso(p, [0.232, -0.072, 0.146], cot, 0.031, 0.0415) < 0.004 && osso(p, pulso, cot, 0.021, 0.03) > 0.0045;
  return esculpir(f, [0.055, -0.27, -0.085], [0.42, 0.085, 0.4], 0.0036, tom([0.0, 0.2, 0.0], [[[0.0965, 0.0625, 0.008], 0.0075]], 1.75, manga));
};

// Mão livre, aberta, que se estica para apanhar coisas
export const maoLivre = () => {
  const dedos = [
    [[[0.03, 0.004, -0.09], [0.036, 0.008, -0.132], [0.036, -0.004, -0.158], [0.034, -0.018, -0.176]], [0.0112, 0.0095, 0.0085, 0.0074]],
    [[[0.009, 0.007, -0.096], [0.011, 0.013, -0.143], [0.011, 0.001, -0.172], [0.01, -0.014, -0.192]], [0.0116, 0.0098, 0.0087, 0.0075]],
    [[[-0.012, 0.005, -0.092], [-0.015, 0.009, -0.136], [-0.016, -0.004, -0.163], [-0.016, -0.02, -0.18]], [0.011, 0.0094, 0.0084, 0.0073]],
    [[[-0.031, -0.001, -0.082], [-0.039, 0.0, -0.114], [-0.042, -0.012, -0.134], [-0.043, -0.026, -0.147]], [0.0098, 0.0083, 0.0075, 0.0066]],
  ];
  const polegar = [[0.022, -0.008, -0.022], [0.053, -0.012, -0.058], [0.066, -0.022, -0.09], [0.066, -0.032, -0.114]], pulso = [0, 0, 0], cot = [-0.03, -0.045, 0.26];
  const f = (p) => {
    let d = 1e9; for (const [l] of dedos) d = unir(d, osso(p, pulso, l[0], 0.019, 0.0125), 0.014); for (const [l, r] of dedos) { d = unir(d, cadeia(p, l, r, 0.004), 0.0045); d = unir(d, bola(p, l[1], r[1] * 1.08), 0.004); }
    d = unir(d, cadeia(p, polegar, [0.0165, 0.0125, 0.0105, 0.009], 0.006), 0.012); d = unir(d, osso(p, pulso, cot, 0.0215, 0.03), 0.018);
    return Math.min(d, Math.max(osso(p, [-0.004, -0.006, 0.036], cot, 0.0335, 0.045), -osso(p, [0, 0, -0.02], [-0.004, -0.006, 0.036], 0.0275, 0.0275)) + Math.sin(p[2] * 480) * 0.0007);
  };
  const manga = (p) => p[2] > 0.0 && osso(p, pulso, cot, 0.0215, 0.03) > 0.0045;
  const unhas = dedos.map(([l]) => { const [a, b] = [l[2], l[3]]; return [[b[0], b[1] + 0.0085, b[2] - 0.003 + (a[2] - b[2]) * 0.05], 0.0066]; });
  return esculpir(f, [-0.09, -0.11, -0.21], [0.09, 0.045, 0.3], 0.0036, tom([0.22, 0.14, -0.06], unhas, 1.9, manga));
};

export const materialPele = () => new THREE.MeshBasicMaterial({ vertexColors: true });
