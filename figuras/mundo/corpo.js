import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { R, V, semear, tela, textura, fbm, sujar } from './util.js';
import { AZUL } from './azulejos.js';

const G = (x, y, a, b, sx, sy) => Math.exp(-(((x - a) / sx) ** 2 + ((y - b) / sy) ** 2));
const suaveEntre = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };

// boca: abertura; buraco: raio do pedaço de cara que falta; oca: a cara toda partida; lagrimas: tinta a escorrer
export const cabeca = ({ boca = 0, buraco = 0, oca = false, lagrimas = 0, malha = 120 } = {}) => {
  const g = new THREE.SphereGeometry(1, malha, malha), p = g.attributes.position, cor = [];
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1, verm = 0;
    if (z > 0) {
      const ox = x, oy = y, olho = G(Math.abs(x), y, 0.34, 0.1, 0.18, 0.16), b = G(x, y, 0, -0.5 - boca * 0.12, 0.15 + boca * 0.17, 0.05 + boca * 0.3), nariz = G(x, y, 0, -0.13, 0.09, 0.24);
      const face = G(Math.abs(x), y, 0.5, -0.32, 0.17, 0.27), testa = G(Math.abs(x), y, 0.3, 0.32, 0.26, 0.08), asa = G(Math.abs(x), y, 0.1, -0.27, 0.07, 0.05), labio = G(x, y, 0, -0.66 - boca * 0.34, 0.2, 0.07);
      z += z * (-olho * 0.5 - b * (0.1 + boca * 0.85) + nariz * 0.25 - face * 0.24 + testa * 0.12 + asa * 0.07 + labio * 0.05);
      k = 1 - Math.min(0.985, olho * 1.7 + suaveEntre(0.24, 0.42, b) * Math.min(1, 0.55 + boca) + face * 0.35); verm = Math.min(1, G(x, y, 0, -0.55 - boca * 0.12, 0.27 + boca * 0.1, 0.16 + boca * 0.34) * 1.1 + G(Math.abs(x), y, 0.34, 0.06, 0.26, 0.22) * 0.55);
      if (lagrimas) for (const q of [-0.36, -0.27, 0.3, 0.38]) if (oy < 0.08) k *= 1 - lagrimas * 0.9 * Math.exp(-(((ox - q - Math.sin(oy * 9 + q * 20) * 0.02) / 0.028) ** 2)) * suaveEntre(-0.5 - Math.abs(q), -0.2, oy);
      const serra = !oca && !buraco ? 1 : 1 + 0.32 * (fbm(ox * 5 + 3, oy * 5, 2) - 0.4) + 0.12 * Math.sign(Math.sin(Math.atan2(oy, ox) * 9));
      const falta = oca ? Math.hypot(ox / 0.62, (oy + 0.12) / 0.78) / serra : buraco ? Math.hypot(ox - 0.36, oy - 0.2) / (buraco * serra) : 9;
      if (falta < 1) { z = z * 0.15 - 0.25; k = 0.012; } else if (falta < 1.1) k = 1.25; else if (falta < 1.45) verm = Math.max(verm, (1.45 - falta) * 2.6);
    }
    const q = y < 0 ? 1 + y * 0.42 : 1; x *= 0.72 * q; y *= y < 0 ? 1.2 + boca * 0.22 : 1; z *= 0.9;
    p.setXYZ(i, x, y, z); cor.push(k, k * (1 - verm * 0.68), k * (1 - verm * 0.72));
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(cor, 3)); g.computeVertexNormals(); return g;
};

export const materiaisLoica = () => {
  semear(63);
  const vestido = tela(1024, 1024, (g) => {
    g.fillStyle = '#c9cbc4'; g.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 520; i++) { g.strokeStyle = AZUL[R(4) | 0]; g.globalAlpha = R(0.2, 0.6); g.lineWidth = R(2, 13); const x = R(1024), y = R(1024); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + R(-30, 30), y + 90, x + R(-16, 16), y + R(80, 260)); g.stroke(); }
    // Rachas negras e tinta escorrida
    g.globalAlpha = 0.9; g.strokeStyle = '#07080d';
    for (let i = 0; i < 34; i++) { let x = R(1024), y = R(1024), a = R(6.3); for (let k = 0; k < 12; k++) { g.lineWidth = Math.max(0.8, 5 - k * 0.4); g.beginPath(); g.moveTo(x, y); a += R(-0.7, 0.7); g.lineTo((x += Math.cos(a) * 26), (y += Math.sin(a) * 26)); g.stroke(); } }
    for (let i = 0; i < 40; i++) { const x = R(1024), y = R(700), h = R(80, 320), d = g.createLinearGradient(0, y, 0, y + h); d.addColorStop(0, 'rgba(4,6,16,.8)'); d.addColorStop(1, 'rgba(4,6,16,0)'); g.fillStyle = d; g.fillRect(x, y, R(3, 11), h); }
    for (let i = 0; i < 46; i++) { const x = R(1024), y = R(1024), h = R(120, 420), d = g.createLinearGradient(0, y, 0, y + h); d.addColorStop(0, 'rgba(58,6,6,.75)'); d.addColorStop(1, 'rgba(40,4,4,0)'); g.fillStyle = d; g.fillRect(x, y, R(4, 22), h); }
    g.globalAlpha = 1; g.strokeStyle = '#2f323c'; g.lineWidth = 3; g.beginPath(); for (let i = 0; i <= 1024; i += 128) { g.moveTo(i, 0); g.lineTo(i, 1024); g.moveTo(0, i); g.lineTo(1024, i); } g.stroke();
    sujar(g, 1024, 1024, 150, 0.75);
  });
  const rosto = tela(1024, 1024, (g) => {
    g.fillStyle = '#dcdcd4'; g.fillRect(0, 0, 1024, 1024); g.strokeStyle = '#0a0b10';
    for (let i = 0; i < 46; i++) { let x = R(1024), y = R(1024), a = R(6.3); for (let k = 0; k < 9; k++) { g.lineWidth = R(0.6, 3); g.beginPath(); g.moveTo(x, y); a += R(-0.8, 0.8); g.lineTo((x += Math.cos(a) * 30), (y += Math.sin(a) * 30)); g.stroke(); } }
    sujar(g, 1024, 1024, 120, 0.45);
  });
  const ponto = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 2.1, 1.8), fog: false });
  return {
    pano: new THREE.MeshStandardMaterial({ map: textura(vestido), roughness: 0.3, side: THREE.DoubleSide, vertexColors: true }),
    pele: new THREE.MeshStandardMaterial({ map: textura(rosto), roughness: 0.24, vertexColors: true, side: THREE.DoubleSide }),
    cabelo: new THREE.MeshStandardMaterial({ color: '#11131a', roughness: 0.45 }), dente: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.3 }), ferro: new THREE.MeshStandardMaterial({ color: '#3a2c1c', metalness: 0.8, roughness: 0.45 }), ponto,
  };
};

const pintar = (g, c) => { const n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set(c, i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; };
const junta = (lista) => mergeGeometries(lista.map((g) => { const n = g.index ? g.toNonIndexed() : g; return n.attributes.color ? n : pintar(n, [1, 1, 1]); }));
const tubo = (pts, n, r, s) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), n, r, s);
const esfera = (r, p) => new THREE.SphereGeometry(r, 14, 12).translate(p.x, p.y, p.z);

// As mãos que te tapam os lados do ecrã quando és apanhado. Ficam presas à câmara
export const garras = (M) => {
  semear(29); const g = new THREE.Group();
  for (const q of [-1, 1]) {
    const pele = [], mao = V(q * 0.27, -0.07, -0.34), cot = V(q * 0.5, -0.42, -0.12); pele.push(tubo([cot, V(q * 0.43, -0.24, -0.24), mao], 14, 0.021, 10), esfera(0.031, mao));
    for (let f = 0; f < 5; f++) { const a = -0.35 + f * 0.33, c = Math.cos(a), s = Math.sin(a), n0 = mao.clone().add(V(0, f * 0.012 - 0.02, 0)), n1 = n0.clone().add(V(-q * 0.035 * c, 0.12 * s + 0.045, -0.02)), n2 = n1.clone().add(V(-q * 0.085 * c, 0.035 * s, 0.02)), n3 = n2.clone().add(V(-q * 0.075, -0.012, 0.05)); pele.push(tubo([n0, n1, n2], 12, 0.0085, 7), esfera(0.0125, n1), esfera(0.0105, n2), new THREE.CylinderGeometry(0.0008, 0.0078, n2.distanceTo(n3), 7).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), n3.clone().sub(n2).normalize())).translate((n2.x + n3.x) / 2, (n2.y + n3.y) / 2, (n2.z + n3.z) / 2)); }
    const m = new THREE.Mesh(junta(pele), M.pele); m.userData.q = q; g.add(m);
  }
  return g;
};
