import { THREE, Q, caixa, cena, malha, material, textura, triplanar, TOQUE } from '../motor/base.js';
import { fbm } from '../motor/ruido.js';
import { CABANA } from './vale.js';

export function luzQuente(x, y, z, forca, alcance, { cor = '#ff9a45', sombra = false } = {}) {
  const l = new THREE.PointLight(cor, forca, alcance, 1.8);
  l.position.set(x, y, z);
  if (sombra && !TOQUE) {
    l.castShadow = true;
    l.shadow.mapSize.setScalar(Q.sombra >= 4096 ? 1024 : 512);
    l.shadow.bias = -0.003;
    l.shadow.normalBias = 0.04;
    l.shadow.autoUpdate = false;
    l.shadow.needsUpdate = true;
  }
  cena.add(l);
  return l;
}

export async function fazerCabana(neve) {
  const g = new THREE.Group();
  g.position.set(CABANA.x, 1.05, CABANA.z);
  g.rotation.y = CABANA.giro;
  cena.add(g);
  const troncos = triplanar(await material('weathered_planks'), 1.3);
  troncos.color.setRGB(1.15, 0.85, 0.62);
  const pedra = new THREE.MeshStandardMaterial({ map: await textura('/mundo/t/rock_face_d.webp', { cor: true }), roughness: 0.95 });
  const vidro = new THREE.MeshStandardMaterial({ color: '#ffd79a', emissive: '#ffa347', emissiveIntensity: 3.4 });
  const W = 6.4; const D = 5;
  const tz = new THREE.CylinderGeometry(0.17, 0.17, W + 0.7, 12);
  const tx = new THREE.CylinderGeometry(0.17, 0.17, D + 0.7, 12);
  for (let i = 0; i < 9; i++) {
    const y = 0.18 + i * 0.3;
    for (const s of [-1, 1]) {
      malha(g, tz, troncos, 0, y, (s * D) / 2, 0, 0, Math.PI / 2);
      malha(g, tx, troncos, (s * W) / 2, y + 0.15, 0, 0, Math.PI / 2);
    }
  }
  caixa(g, 0, 1.4, 0, W - 0.2, 2.7, D - 0.2, troncos);
  // empena e telhado, com a neve por cima
  const e = new THREE.Shape();
  e.moveTo(-D / 2 - 0.1, 0); e.lineTo(0, 2.3); e.lineTo(D / 2 + 0.1, 0);
  const eg = new THREE.ExtrudeGeometry(e, { depth: W - 0.1, bevelEnabled: false });
  eg.rotateY(Math.PI / 2);
  malha(g, eg, troncos, -W / 2 + 0.05, 2.85, 0);
  const an = Math.atan2(2.3, D / 2);
  const L = 3.95;
  for (const s of [-1, 1]) {
    caixa(g, 0, 3.95, s * 1.42, W + 1.3, 0.13, L, troncos, 0, s * an);
    const q = new THREE.BoxGeometry(W + 1.45, 0.36, L + 0.12, 40, 3, 24);
    const a = q.attributes.position;
    for (let i = 0; i < a.count; i++) {
      const n = fbm(a.getX(i) * 0.9 + 3, a.getZ(i) * 0.9 + s * 4, 3) - 0.47;
      if (a.getY(i) > 0) a.setY(i, a.getY(i) + n * 0.24);
      a.setX(i, a.getX(i) * (1 + n * 0.02));
      a.setZ(i, a.getZ(i) * (1 + n * 0.03));
    }
    q.computeVertexNormals();
    malha(g, q, neve, 0, 4.23, s * 1.5, 0, s * an);
  }
  for (const x of [-1.75, 1.75]) {
    caixa(g, x, 1.6, D / 2 + 0.13, 1.15, 1.05, 0.14, troncos);
    caixa(g, x, 1.6, D / 2 + 0.19, 0.95, 0.86, 0.06, vidro);
    caixa(g, x, 1.6, D / 2 + 0.24, 0.06, 0.9, 0.05, troncos);
    caixa(g, x, 1.6, D / 2 + 0.24, 1, 0.06, 0.05, troncos);
    caixa(g, x, 1.06, D / 2 + 0.3, 1.25, 0.1, 0.3, neve);
  }
  caixa(g, 0, 1.12, D / 2 + 0.16, 1.05, 2.1, 0.14, troncos);
  malha(g, new THREE.SphereGeometry(0.045, 12, 8), new THREE.MeshStandardMaterial({ color: '#b98a4a', metalness: 0.9, roughness: 0.3 }), 0.38, 1.1, D / 2 + 0.27);
  caixa(g, W / 2 + 0.14, 1.6, 0, 0.1, 0.9, 1.1, vidro);
  caixa(g, 1.8, 5.1, -0.9, 0.8, 1.9, 0.8, pedra);
  caixa(g, 1.8, 6.12, -0.9, 0.95, 0.2, 0.95, neve);
  caixa(g, 0, 0.12, D / 2 + 1, W * 0.8, 0.16, 1.6, troncos);
  g.updateMatrixWorld(true);
  const p = (x, y, z) => new THREE.Vector3(x, y, z).applyMatrix4(g.matrixWorld);
  const a = p(0, 1.9, D / 2 + 1.5);
  const luzes = [luzQuente(a.x, a.y, a.z, 46, 24, { sombra: true })];
  if (!TOQUE) { const b = p(W / 2 + 1.2, 1.6, 0); luzes.push(luzQuente(b.x, b.y, b.z, 20, 14)); }
  const forcas = luzes.map((l) => l.intensity);
  return {
    grupo: g, chamine: p(1.8, 6.4, -0.9), porta: p(0, 1.6, D / 2 + 4.6), aLocal: (x, z) => g.worldToLocal(new THREE.Vector3(x, 1.05, z)), W, D, troncos,
    acesa: true,
    acender(v) { this.acesa = v; luzes.forEach((l, i) => { l.intensity = v ? forcas[i] : 0; }); vidro.emissiveIntensity = v ? 3.4 : 0.02; vidro.color.set(v ? '#ffd79a' : '#1b2a36'); },
  };
}
