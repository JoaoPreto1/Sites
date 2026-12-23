// Onde está o sol, pelas fórmulas do Astronomical Almanac (erro de centésimos de grau, chega bem para a luz).
const R = Math.PI / 180;
export const PORTO = [-8.611, 41.149];

export function sol(quando, lng, lat) {
  const n = quando / 86400000 - 10957.5, L = 280.46 + 0.9856474 * n, g = (357.528 + 0.9856003 * n) * R;
  const l = (L + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * R, e = (23.439 - 0.0000004 * n) * R;
  const ar = Math.atan2(Math.cos(e) * Math.sin(l), Math.cos(l)), dec = Math.asin(Math.sin(e) * Math.sin(l));
  const h = (280.46062 + 360.98564737 * n + lng) * R - ar, f = lat * R;
  const alt = Math.asin(Math.sin(f) * Math.sin(dec) + Math.cos(f) * Math.cos(dec) * Math.cos(h));
  const az = Math.atan2(-Math.sin(h), Math.tan(dec) * Math.cos(f) - Math.sin(f) * Math.cos(h));
  return { alt: alt / R, az: (az / R + 360) % 360 };
}
export const altura = (quando, lng, lat) => sol(quando, lng, lat).alt;

/** Nascer e pôr do sol do dia que começa em `meiaNoite`. */
export function nascerEPor(meiaNoite, lng, lat) {
  const r = {};
  let antes = altura(meiaNoite, lng, lat);
  for (let m = 2; m <= 1440; m += 2) {
    const t = meiaNoite + m * 60000, a = altura(t, lng, lat);
    if (antes < -0.833 && a >= -0.833) r.nasce = t - 60000;
    if (antes >= -0.833 && a < -0.833) r.poe = t - 60000;
    antes = a;
  }
  return r;
}
