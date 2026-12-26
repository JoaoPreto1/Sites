import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { R, V, semear, tela, textura } from './util.js';
import { AZUL } from './azulejos.js';

const G = (x, y, a, b, sx, sy) => Math.exp(-(((x - a) / sx) ** 2 + ((y - b) / sy) ** 2));

const cabeca = (boca, escuro = 1) => {
  const g = new THREE.SphereGeometry(1, 84, 84), p = g.attributes.position, cor = [];
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1;
    if (z > 0) {
      const olho = G(Math.abs(x), y, 0.34, 0.1, 0.17, 0.13), b = G(x, y, 0, -0.52, 0.2, 0.05 + boca * 0.28), nariz = G(x, y, 0, -0.13, 0.09, 0.24), face = G(Math.abs(x), y, 0.5, -0.32, 0.17, 0.25);
      const testa = G(Math.abs(x), y, 0.3, 0.32, 0.26, 0.08), asa = G(Math.abs(x), y, 0.1, -0.27, 0.07, 0.05), labio = G(x, y, 0, -0.66 - boca * 0.2, 0.2, 0.07);
      z += z * (-olho * 0.36 - b * (0.12 + boca * 0.6) + nariz * 0.25 - face * 0.12 + testa * 0.07 + asa * 0.07 + labio * 0.05);
      k = 1 - Math.min(0.97, olho * 1.15 * escuro + b * (0.5 + boca) + face * 0.15);
    }
    const q = y < 0 ? 1 + y * 0.38 : 1; x *= 0.74 * q; y *= y < 0 ? 1.14 : 1; z *= 0.9 * (y < 0 ? 1 + (y / 1.14) * 0.12 : 1);
    p.setXYZ(i, x, y, z); cor.push(k, k, k);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(cor, 3)); g.computeVertexNormals(); return g;
};

export const materiaisLoica = () => {
  semear(63);
  const vestido = tela(1024, 1024, (g) => {
    g.fillStyle = '#e9ecec'; g.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 560; i++) { g.strokeStyle = AZUL[R(5) | 0]; g.globalAlpha = R(0.2, 0.65); g.lineWidth = R(2, 13); const x = R(1024), y = R(1024); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + R(-30, 30), y + 90, x + R(-16, 16), y + R(80, 260)); g.stroke(); }
    g.globalAlpha = 0.85;
    for (let i = 0; i < 40; i++) { const x = (i % 8) * 128 + 64, y = ((i / 8) | 0) * 205 + R(60); g.strokeStyle = AZUL[0]; g.lineWidth = 5; g.beginPath(); for (let a = 0; a < 8; a += 0.2) g.lineTo(x + Math.cos(a) * (42 - a * 5), y + Math.sin(a) * (42 - a * 5)); g.stroke(); }
    g.globalAlpha = 1; g.strokeStyle = '#4a4d58'; g.lineWidth = 3; g.beginPath(); for (let i = 0; i <= 1024; i += 64) { g.moveTo(i, 0); g.lineTo(i, 1024); g.moveTo(0, i); g.lineTo(1024, i); } g.stroke();
  });
  const rosto = tela(512, 512, (g) => {
    g.fillStyle = '#f1f2ee'; g.fillRect(0, 0, 512, 512); g.strokeStyle = '#33406a';
    for (let i = 0; i < 26; i++) { g.lineWidth = R(0.6, 2); let x = R(512), y = R(512); g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 6; k++) g.lineTo((x += R(-34, 34)), (y += R(-34, 34))); g.stroke(); }
  });
  const tv = textura(vestido); tv.repeat.set(2, 1);
  return {
    pano: new THREE.MeshStandardMaterial({ map: tv, roughness: 0.22, side: THREE.DoubleSide }),
    pele: new THREE.MeshStandardMaterial({ map: textura(rosto), roughness: 0.2, vertexColors: true }),
    cabelo: new THREE.MeshStandardMaterial({ color: '#5f7fc4', roughness: 0.3 }),
  };
};

const junta = (lista) => {
  const pronta = lista.map((g) => {
    const n = g.index ? g.toNonIndexed() : g;
    if (!n.attributes.color) n.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(n.attributes.position.count * 3).fill(1), 3));
    return n;
  });
  return mergeGeometries(pronta);
};

// maos: onde acabam as mãos [esquerda, direita]
export const dama = (M, { maos, rosto = {}, boca = 0.05 }) => {
  semear(71);
  const pano = [], pele = [], cabelo = [];
  const perfil = [[0.5, 0], [0.49, 0.1], [0.44, 0.4], [0.36, 0.75], [0.2, 1], [0.135, 1.08], [0.17, 1.25], [0.2, 1.36], [0.13, 1.44], [0.055, 1.48], [0.05, 1.56]];
  const g = new THREE.LatheGeometry(new THREE.SplineCurve(perfil.map((a) => new THREE.Vector2(...a))).getPoints(56), 120, Math.PI), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(x, z), d = Math.max(0, 1 - y / 1.05), k = 1 + d * (0.09 * Math.sin(a * 11 + y * 2) + 0.05 * Math.sin(a * 23 + 3)); p.setXYZ(i, x * k * (y > 1.15 && y < 1.43 ? 1.12 : 1), y, z * k * 0.9); }
  g.computeVertexNormals(); pano.push(g);
  const cabecaM = new THREE.Matrix4().compose(V(0, 1.63, 0.02), new THREE.Quaternion().setFromEuler(new THREE.Euler(rosto.x ?? 0, rosto.y ?? 0, rosto.z ?? 0)), V(0.125, 0.125, 0.125));
  pele.push(cabeca(boca).applyMatrix4(cabecaM));
  const esfera = (r, x, y, z) => new THREE.SphereGeometry(r, 14, 12).translate(x, y, z);
  const tubo = (pts, n, r, s) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), n, r, s);
  maos.forEach((m, i) => {
    const q = i ? 1 : -1, ombro = V(q * 0.2, 1.36, 0), mao = V(...m), cot = ombro.clone().lerp(mao, 0.5).add(V(q * 0.08, -0.07, -0.05));
    pano.push(tubo([ombro, cot, mao], 26, 0.05, 12), esfera(0.058, ombro.x, ombro.y, ombro.z)); pele.push(esfera(0.036, mao.x, mao.y, mao.z));
    const dir = mao.clone().sub(cot).normalize(), lado = Math.abs(dir.y) > 0.8 ? V(0, 0, 1) : V(1, 0, 0);
    for (let f = 0; f < 5; f++) { const a = mao.clone().addScaledVector(lado, (f - 2) * 0.014), b = a.clone().addScaledVector(dir, f % 4 ? 0.17 : 0.1).addScaledVector(lado, (f - 2) * 0.013); pele.push(tubo([a, a.clone().lerp(b, 0.5).add(V(0, 0.008, 0.012)), b], 6, 0.0085, 7)); }
  });
  const peruca = new THREE.SphereGeometry(1, 70, 50), pp = peruca.attributes.position;
  for (let i = 0; i < pp.count; i++) { const x = pp.getX(i), y = pp.getY(i), z = pp.getZ(i), a = Math.atan2(x, z), k = 1 + 0.05 * Math.sin(a * 17 + y * 5) + 0.02 * Math.sin(a * 41); pp.setXYZ(i, x * k * (0.118 + 0.012 * y), y * 0.19, z * k * 0.115); }
  peruca.computeVertexNormals(); cabelo.push(peruca.rotateX(-0.2).translate(0, 0.145, -0.072));
  for (const q of [-1, 1]) for (let r = 0; r < 3; r++) cabelo.push(new THREE.TorusGeometry(0.021, 0.013, 9, 20).scale(1, 1, 2.2).rotateY(Math.PI / 2).translate(q * 0.106, 0.025 - r * 0.05, -0.035));
  const giro = new THREE.Matrix4().compose(V(0, 1.63, 0.02), new THREE.Quaternion().setFromEuler(new THREE.Euler(rosto.x ?? 0, rosto.y ?? 0, rosto.z ?? 0)), V(1, 1, 1));
  cabelo.forEach((c) => c.applyMatrix4(giro));
  // O leque, na mão direita
  const leque = new THREE.RingGeometry(0.03, 0.25, 40, 1, 0.35, 2.45), lp = leque.attributes.position;
  for (let i = 0; i < lp.count; i++) lp.setZ(i, (i % 2) * 0.012); leque.computeVertexNormals(); leque.translate(maos[1][0], maos[1][1] + 0.03, maos[1][2] + 0.05); pano.push(leque);

  const grupo = new THREE.Group();
  for (const [l, m] of [[pano, M.pano], [pele, M.pele], [cabelo, M.cabelo]]) { const o = new THREE.Mesh(junta(l), m); o.castShadow = o.receiveShadow = true; grupo.add(o); }
  grupo.scale.setScalar(0.97); return grupo;
};
