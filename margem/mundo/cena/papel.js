import { THREE, CALMO, aCada, cena, malha } from '../motor/base.js';
import { rng } from '../motor/ruido.js';

const papel = (cor = '#efe9dc') => new THREE.MeshStandardMaterial({ color: cor, roughness: 0.9, side: THREE.DoubleSide, flatShading: true });
function dobrar(pontos, faces) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(faces.flat().flatMap((i) => pontos[i]), 3));
  g.computeVertexNormals();
  return g;
}

// O avião em que se voa
export function fazerAviao() {
  const g = new THREE.Group();
  const v = [[0, 0, -1.1], [0.62, 0.12, 0.75], [0.1, 0.13, 0.75], [0, -0.24, 0.75], [-0.1, 0.13, 0.75], [-0.62, 0.12, 0.75]];
  malha(g, dobrar(v, [[0, 2, 1], [0, 3, 2], [0, 4, 3], [0, 5, 4]]), papel());
  return g;
}

// Barcos de papel: um por cada mensagem do livro de visitas
const casco = dobrar(
  [[0, 0.3, -0.72], [0, 0.3, 0.72], [0.27, 0.2, 0], [-0.27, 0.2, 0], [0, -0.04, -0.36], [0, -0.04, 0.36], [0, 0.62, 0], [0.09, 0.1, -0.34], [-0.09, 0.1, -0.34], [0.09, 0.1, 0.34], [-0.09, 0.1, 0.34]],
  [[0, 2, 4], [2, 5, 4], [2, 1, 5], [0, 4, 3], [3, 4, 5], [3, 5, 1], [6, 7, 9], [6, 10, 8], [6, 8, 7], [6, 9, 10]],
);
const CORES = ['#f1ebde', '#ecd9b8', '#dfe6dc', '#efcfb6', '#e8e4f0'];

export function frota(meio) {
  const barcos = [];
  const r = rng(31);
  const lancar = (m, novo) => {
    const i = barcos.length;
    const lado = i % 2 ? 1 : -1;
    const a = r() * 2.2 - 1.1;
    const d = 4.4 + (i % 6) * 1.5 + r();
    const o = malha(cena, casco, papel(CORES[i % CORES.length]), meio.x + lado * Math.cos(a) * d, 0, meio.z - 5 + Math.sin(a) * d);
    const b = { o, m, x: o.position.x, z: o.position.z, f: r() * 6, t: novo ? 0 : 1 };
    o.userData.barco = b;
    if (novo) { b.de = [meio.x, meio.z]; }
    barcos.push(b);
    return b;
  };
  aCada((dt, t) => {
    for (const b of barcos) {
      if (b.t < 1) b.t = CALMO ? 1 : Math.min(1, b.t + dt * 0.35);
      const k = b.t * b.t * (3 - 2 * b.t);
      const x = b.x + Math.sin(t * 0.11 + b.f) * 0.9; const z = b.z + Math.cos(t * 0.09 + b.f * 2) * 0.9;
      const s = b.de ? k : 1;
      b.o.position.set(b.de ? b.de[0] + (x - b.de[0]) * s : x, 0.03 + Math.sin(t * 1.3 + b.f) * 0.025 + (b.de ? Math.sin(s * Math.PI) * 1.1 : 0), b.de ? b.de[1] + (z - b.de[1]) * s : z);
      b.o.rotation.set(Math.sin(t * 1.1 + b.f) * 0.05, b.f + Math.sin(t * 0.17 + b.f) * 0.5, Math.sin(t * 0.9 + b.f) * 0.07);
    }
  });
  return { barcos, lancar };
}
