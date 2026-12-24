// Cadeiras de outros ofícios, usadas só para fazer as imagens da página inicial
import * as T from '/vendor/three.min.js';
import { BASE, caixa, malha, mat, metal, torno } from '/js/cena/modelos.js';

export function dentista() {
  const g = new T.Group();
  const m = mat('#3f8f86', 0.5);
  const b = mat('#f3f5f0', 0.4);
  g.add(caixa(1.1, 0.16, 1.5, 0.07, b, 0, 0.09, 0), caixa(0.46, 0.5, 0.6, 0.12, b, 0, 0.4, 0));
  g.add(caixa(0.92, 0.2, 1.05, 0.09, m, 0, 0.72, 0.1));
  const e = caixa(0.86, 0.2, 1.35, 0.09, m, 0, 1.0, -0.98);
  e.rotation.x = 0.45;
  const p = caixa(0.8, 0.18, 1.15, 0.08, m, 0, 0.6, 1.1);
  p.rotation.x = 0.24;
  const c = caixa(0.5, 0.17, 0.4, 0.08, m, 0, 1.42, -1.72);
  c.rotation.x = 0.45;
  g.add(e, p, c);
  g.add(caixa(0.1, 2.5, 0.1, 0.04, b, 0.95, 1.4, -0.9));
  const br = caixa(1.05, 0.08, 0.08, 0.03, b, 0.47, 2.62, -0.9);
  const l = malha(new T.CylinderGeometry(0.3, 0.2, 0.16, 40), b, 0, 2.48, -0.9);
  g.add(br, l, malha(new T.CylinderGeometry(0.17, 0.17, 0.02, 32), mat('#fff3c4', 0.3, { emissive: '#ffe9a0', emissiveIntensity: 1.2 }), 0, 2.39, -0.9));
  g.add(caixa(0.7, 0.06, 0.45, 0.03, metal, 0.95, 1.12, 0.35), caixa(0.07, 0.07, 1.2, 0.03, b, 0.95, 1.07, -0.3));
  for (let i = 0; i < 4; i++) g.add(caixa(0.03, 0.04, 0.3, 0.012, metal, 0.74 + i * 0.13, 1.17, 0.35));
  return g;
}

export function salao() {
  const g = new T.Group();
  const m = mat('#f2b632', 0.5);
  const b = mat('#f3f5f0', 0.35);
  g.add(torno(BASE, metal), caixa(1.05, 0.28, 1, 0.13, m, 0, 0.78, 0));
  const e = caixa(1.05, 0.72, 0.24, 0.11, m, 0, 1.2, -0.42);
  e.rotation.x = -0.1;
  g.add(e);
  for (const l of [-1, 1]) g.add(caixa(0.2, 0.42, 0.9, 0.09, m, l * 0.56, 1.02, 0));
  g.add(caixa(0.09, 2.7, 0.09, 0.04, metal, 0.72, 1.38, -0.85), torno([[0, 0], [0.36, 0], [0.36, 0.05], [0, 0.07]], metal).translateX(0.72).translateZ(-0.85));
  const h = malha(new T.SphereGeometry(0.46, 48, 24, 0, 7, 0, 1.85), mat('#f3f5f0', 0.35, { side: T.DoubleSide }), 0, 2.35, -0.22);
  h.rotation.x = 0.2;
  const braco = caixa(0.78, 0.08, 0.08, 0.03, metal, 0.38, 2.68, -0.72);
  g.add(h, braco, malha(new T.SphereGeometry(0.1, 20, 16), b, 0, 2.8, -0.3));
  return g;
}

export function marquesa() {
  const g = new T.Group();
  const m = mat('#b9705c', 0.6);
  const b = mat('#e2c39a', 0.55);
  g.add(caixa(1.05, 0.24, 2.5, 0.1, m, 0, 1.02, 0), caixa(0.98, 0.1, 2.3, 0.04, b, 0, 0.86, 0));
  for (const x of [-1, 1]) for (const z of [-1, 1]) g.add(caixa(0.1, 0.84, 0.1, 0.03, b, x * 0.4, 0.42, z * 1));
  g.add(caixa(0.8, 0.06, 1.9, 0.03, b, 0, 0.3, 0));
  g.add(caixa(1.12, 0.07, 1.1, 0.035, mat('#f4f5f0', 0.9), 0, 1.17, 0.6), caixa(0.6, 0.17, 0.42, 0.08, mat('#f4f5f0', 0.9), 0, 1.22, -0.92));
  for (let i = 0; i < 3; i++) {
    const t = malha(new T.CylinderGeometry(0.11, 0.11, 0.6, 24), mat(['#7fb8aa', '#f2c14e', '#f4f5f0'][i], 0.9), 0, 0.43, -0.4 + i * 0.26);
    t.rotation.z = Math.PI / 2;
    g.add(t);
  }
  return g;
}
