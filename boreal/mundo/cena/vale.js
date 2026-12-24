import { fbm, lerp, ruido, ss } from '../motor/ruido.js';

// A forma do vale, em contas. Serve para o desenhar, para andar nele e para o mapa.
export const LAGO = { x: 14, z: -46, y: 0.02 };
export const CABANA = { x: -9, z: 6, giro: 0.5 };
export const FOGO = { x: 2.6, z: 9.5 };

const cristas = (x, y, o = 5) => {
  let s = 0; let a = 0.5;
  for (let i = 0; i < o; i++) { const n = 1 - Math.abs(2 * ruido(x, y) - 1); s += a * n * n; x = x * 2.07 + 5.3; y = y * 2.07 + 1.7; a *= 0.5; }
  return s;
};
export const lago = (x, z) => Math.hypot((x - LAGO.x) * 0.8, (z - LAGO.z) * 1.25) - (36 + (fbm(x * 0.04, z * 0.04, 3) - 0.47) * 22);
export const trilho = (z) => -1.5 + Math.sin(z * 0.13) * 1.9;

export function altura(x, z) {
  const l = lago(x, z);
  const r = Math.hypot(x, z + 30);
  let h = 0.6 + (fbm(x * 0.03 + 2, z * 0.03, 4) - 0.45) * 5 * ss(r, 10, 60) + (fbm(x * 0.14, z * 0.14, 3) - 0.47) * 0.7;
  h = lerp(-0.6, h, ss(l, 0, 9));
  if (r > 130) h += ss(r, 130, 900) * (330 * cristas(x * 0.0016 + 1.3, z * 0.0016 + 4.2) + 40);
  const c = Math.hypot(x - CABANA.x, z - CABANA.z);
  h = lerp(1.1, h, ss(c, 5.5, 11));
  if (z > 1 && z < 42) h -= 0.07 * Math.max(0, 1 - ((x - trilho(z)) / 0.9) ** 2) * ss(z, 1, 4) * (1 - ss(z, 38, 42));
  return h;
}

// O rasto da raposa, da clareira até à floresta
export const rasto = Array.from({ length: 74 }, (_, i) => {
  const k = i / 73;
  return [9 + k * 27 + Math.sin(k * 5) * 1.5, 13 - k * 12 + Math.sin(k * 7 + 1) * 2.2];
});
