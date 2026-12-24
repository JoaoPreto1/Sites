import { fbm, ss } from '../motor/ruido.js';

// Distância à margem: negativa dentro de água. A página inicial desenha a planta com a mesma conta.
export const raioLago = (a) => 74 + Math.sin(a * 3 + 1) * 9 + Math.sin(a * 5 + 0.4) * 5;
export const margem = (x, z) => Math.hypot(x, z * 1.25) - raioLago(Math.atan2(z * 1.25, x));
export function altura(x, z) {
  const d = margem(x, z);
  if (d < 0) return -2.4 * ss(-d, 0, 9) + 0.12 - 0.12 * ss(-d, 0, 1);
  return 0.12 + ss(d, 0, 14) * 1.6 + fbm(x * 0.02, z * 0.02, 4) * 5 * ss(d, 6, 60) + ss(d, 60, 520) * (14 + 80 * fbm(x * 0.0035 + 4, z * 0.0035 + 2, 4));
}

// Pavilhões, passadiços e ilhéus: [x, z, largura, fundo, altura do chão, rotação]
export const Y = 0.42;
export const CUBO = { x: 44, z: 13, giro: 0.1 };
export const REDONDA = { x: -45, z: 17 };
export const TERRACO = { x: 4, z: -26, fundo: 3.4, degrau: 0.36, larg: 15 };
export const CAIS = { x: 6.1, z: 48 };
export const PEDRAS = { x: 2, z: 28 };
export const ILHEUS = [[-9.5, 12.5, 8.5], [24, -3, 8]];
export const CAMINHOS = [[[18, 3], [39, 12.4]], [[-18, 3], [-37.4, 14.2]], [[0, -7.6], [4, -26]], [[4, 9.5], [2, 28]], [[2, 28], [8, 57.5]], [[49, 14], [71, 18.4]]];
