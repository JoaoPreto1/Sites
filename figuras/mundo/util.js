import * as THREE from 'three';

let semente = 7;
export const semear = (n) => { semente = n; };
export const R = (a = 1, b) => {
  semente = (semente * 16807) % 2147483647;
  const r = (semente - 1) / 2147483646;
  return b === undefined ? r * a : a + r * (b - a);
};
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const limitar = (v, a, b) => Math.min(b, Math.max(a, v));
export const suave = (atual, alvo, k, dt) => atual + (alvo - atual) * (1 - Math.exp(-k * dt));
export const anguloCurto = (a) => Math.atan2(Math.sin(a), Math.cos(a));

const h2 = (x, y) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); };
const ruido = (x, y) => {
  const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j;
  const u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g);
  return (h2(i, j) * (1 - u) + h2(i + 1, j) * u) * (1 - v) + (h2(i, j + 1) * (1 - u) + h2(i + 1, j + 1) * u) * v;
};
export const fbm = (x, y, o = 5) => {
  let a = 0.5, r = 0;
  for (let i = 0; i < o; i++) { r += a * ruido(x, y); x = x * 2.03 + 7; y = y * 2.03 + 3; a *= 0.5; }
  return r;
};

export const tela = (w, h, f) => {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  f(c.getContext('2d', { willReadFrequently: true }), w, h);
  return c;
};
export const textura = (c) => {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
};
export const sujar = (g, w, h, escala, forca) => {
  const d = g.getImageData(0, 0, w, h), p = d.data;
  // As manchas são largas: basta calculá-las de 3 em 3 pontos. O grão é que é ponto a ponto
  const P = 3, lw = Math.ceil(w / P), manchas = new Float32Array(lw * Math.ceil(h / P));
  for (let i = 0; i < manchas.length; i++) manchas[i] = 1 - forca + forca * 2 * fbm(((i % lw) * P) / escala, (Math.floor(i / lw) * P) / escala, 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const n = manchas[((y / P) | 0) * lw + ((x / P) | 0)] + (Math.random() - 0.5) * 0.08, i = (y * w + x) * 4;
    p[i] *= n; p[i + 1] *= n; p[i + 2] *= n;
  }
  g.putImageData(d, 0, 0);
};
