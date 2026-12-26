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
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1;
    if (z > 0) {
      const ox = x, oy = y, olho = G(Math.abs(x), y, 0.34, 0.1, 0.18, 0.16), b = G(x, y, 0, -0.5 - boca * 0.12, 0.15 + boca * 0.1, 0.05 + boca * 0.3), nariz = G(x, y, 0, -0.13, 0.09, 0.24);
      const face = G(Math.abs(x), y, 0.5, -0.32, 0.17, 0.27), testa = G(Math.abs(x), y, 0.3, 0.32, 0.26, 0.08), asa = G(Math.abs(x), y, 0.1, -0.27, 0.07, 0.05), labio = G(x, y, 0, -0.66 - boca * 0.34, 0.2, 0.07);
      z += z * (-olho * 0.5 - b * (0.1 + boca * 0.85) + nariz * 0.25 - face * 0.24 + testa * 0.12 + asa * 0.07 + labio * 0.05);
      k = 1 - Math.min(0.985, olho * 1.5 + b * (0.5 + boca * 1.4) + face * 0.3);
      if (lagrimas) for (const q of [-0.36, -0.27, 0.3, 0.38]) if (oy < 0.08) k *= 1 - lagrimas * 0.9 * Math.exp(-(((ox - q - Math.sin(oy * 9 + q * 20) * 0.02) / 0.028) ** 2)) * suaveEntre(-0.5 - Math.abs(q), -0.2, oy);
      const serra = !oca && !buraco ? 1 : 1 + 0.32 * (fbm(ox * 5 + 3, oy * 5, 2) - 0.4) + 0.12 * Math.sign(Math.sin(Math.atan2(oy, ox) * 9));
      const falta = oca ? Math.hypot(ox / 0.62, (oy + 0.12) / 0.78) / serra : buraco ? Math.hypot(ox - 0.36, oy - 0.2) / (buraco * serra) : 9;
      if (falta < 1) { z = z * 0.15 - 0.25; k = 0.012; } else if (falta < 1.1) k = 1.25;
    }
    const q = y < 0 ? 1 + y * 0.42 : 1; x *= 0.72 * q; y *= y < 0 ? 1.2 + boca * 0.22 : 1; z *= 0.9;
    p.setXYZ(i, x, y, z); cor.push(k, k, k);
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
    cabelo: new THREE.MeshStandardMaterial({ color: '#11131a', roughness: 0.45 }), ferro: new THREE.MeshStandardMaterial({ color: '#3a2c1c', metalness: 0.8, roughness: 0.45 }), ponto,
  };
};

const pintar = (g, c) => { const n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set(c, i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; };
const junta = (lista) => mergeGeometries(lista.map((g) => { const n = g.index ? g.toNonIndexed() : g; return n.attributes.color ? n : pintar(n, [1, 1, 1]); }));
const tubo = (pts, n, r, s) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), n, r, s);
const esfera = (r, p) => new THREE.SphereGeometry(r, 14, 12).translate(p.x, p.y, p.z);

const dedosDe = (pele, mao, dir, dedos) => {
  const lado = Math.abs(dir.y) > 0.8 ? V(0, 0, 1) : V(1, 0, 0);
  for (let f = 0; f < 5; f++) { const s = f - 2, a = mao.clone().addScaledVector(lado, s * 0.013), n1 = a.clone().addScaledVector(dir, dedos * 0.45).addScaledVector(lado, s * 0.02).add(V(0, 0.028, 0)), b = n1.clone().addScaledVector(dir, dedos * (f % 4 ? 0.62 : 0.4)).addScaledVector(lado, s * 0.008).add(V(0, -0.055, 0)); pele.push(tubo([a, n1], 4, 0.0075, 6), esfera(0.0105, n1), new THREE.CylinderGeometry(0.0012, 0.0072, n1.distanceTo(b), 7).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), b.clone().sub(n1).normalize())).translate((n1.x + b.x) / 2, (n1.y + b.y) / 2, (n1.z + b.z) / 2)); }
};

// tipo: mariana (cara partida, rosa), constanca (gaiola na cabeça), leonor (leque e boca rasgada)
export const dama = (M, tipo, { maos, rosto = {}, boca = 0.1, curva = 0, dedos = 0.24 }) => {
  semear(71);
  const pano = [], pele = [], cabelo = [], ferro = [], pontos = [], centro = V(0, 1.74, 0.03);
  const perfil = [[0.52, 0], [0.5, 0.1], [0.43, 0.4], [0.33, 0.78], [0.17, 1.02], [0.115, 1.1], [0.14, 1.27], [0.185, 1.39], [0.11, 1.47], [0.045, 1.52], [0.038, 1.68]];
  const g = new THREE.LatheGeometry(new THREE.SplineCurve(perfil.map((a) => new THREE.Vector2(...a))).getPoints(64), 150, Math.PI), p = g.attributes.position, cor = [];
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(x, z), d = Math.max(0, 1 - y / 1.05), k = 1 + d * (0.1 * Math.sin(a * 11 + y * 2) + 0.06 * Math.sin(a * 23 + 3)); 
    p.setXYZ(i, x * k * (y > 1.15 && y < 1.46 ? 1.12 : 1), y < 0.06 ? y + 0.12 * Math.max(0, Math.sin(a * 17) + Math.sin(a * 7)) : y, z * k * 0.88);
    const s = suaveEntre(0, 0.55, y) * 0.75 + 0.25, tinta = y > 1.1 ? 1 - 0.8 * suaveEntre(0.35, 0.6, fbm(a * 3 + 9, y * 5, 3)) * suaveEntre(1.05, 1.45, y) : 1; cor.push(s * tinta, s * tinta, s * tinta * 1.04);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(cor, 3)); g.computeVertexNormals(); pano.push(g);

  const giro = new THREE.Quaternion().setFromEuler(new THREE.Euler(rosto.x ?? 0, rosto.y ?? 0, rosto.z ?? 0)), naCabeca = (e = 1) => new THREE.Matrix4().compose(centro, giro, V(e, e, e));
  pele.push(cabeca({ boca, lagrimas: 1, buraco: tipo === 'constanca' ? 0.42 : 0, oca: tipo === 'mariana' }).applyMatrix4(naCabeca(0.135)));
  if (tipo !== 'mariana') for (const q of tipo === 'constanca' ? [-1] : [-1, 1]) pontos.push(new THREE.SphereGeometry(0.0042, 8, 6).translate(q * 0.034, 0.013, 0.079).applyMatrix4(naCabeca()));
  if (boca > 0.35 && tipo !== 'mariana') for (let i = 0; i < 18; i++) { const a = (i / 18) * 6.283, w = 0.021 + boca * 0.006, h = 0.014 + boca * 0.028; pele.push(new THREE.ConeGeometry(0.0042, 0.02 + R(0.014), 6).rotateZ(a + Math.PI / 2 + Math.PI).translate(Math.cos(a) * w, -0.082 - boca * 0.02 + Math.sin(a) * h, 0.084).applyMatrix4(naCabeca())); }
  // Peruca desfeita, com madeixas caídas para a frente
  const peruca = new THREE.SphereGeometry(1, 60, 40), pp = peruca.attributes.position;
  for (let i = 0; i < pp.count; i++) { const x = pp.getX(i), y = pp.getY(i), z = pp.getZ(i), a = Math.atan2(x, z), k = 1 + 0.09 * Math.sin(a * 13 + y * 7) + 0.14 * (fbm(x * 3 + 5, y * 3 + z, 3) - 0.5); pp.setXYZ(i, x * k * 0.118 + y * 0.03, y * (tipo === 'constanca' ? 0.12 : 0.17), z * k * 0.118); }
  peruca.computeVertexNormals(); cabelo.push(peruca.rotateX(-0.25).translate(0, tipo === 'constanca' ? 0.085 : 0.125, -0.062));
  for (let i = 0; i < 90; i++) { const a = R(-1.9, 1.9) + (R() < 0.5 ? Math.PI : 0), frente = Math.cos(a) > 0.2, x = Math.sin(a) * 0.1, z = Math.cos(a) * 0.1, l = R(0.2, 0.55); if (frente && Math.abs(x) < 0.045 && R() < 0.75) continue; cabelo.push(tubo([V(x * 0.7, 0.13, z * 0.7), V(x * 1.12, 0.05, z * 1.18), V(x * 1.25 + R(-0.02, 0.02), -l * 0.45, z * 1.2), V(x * 1.4 + R(-0.05, 0.05), -l, z * 1.15 + R(-0.03, 0.03))], 9, 0.0028, 4)); }
  cabelo.forEach((c) => c.applyMatrix4(naCabeca()));
  if (tipo === 'constanca') {
    for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283, c = Math.cos(a), s = Math.sin(a); ferro.push(tubo([V(c * 0.2, -0.2, s * 0.2), V(c * 0.205, 0.05, s * 0.205), V(c * 0.15, 0.24, s * 0.15), V(0, 0.33, 0)], 14, 0.005, 5)); }
    for (const [y, r] of [[-0.2, 0.2], [-0.02, 0.205], [0.15, 0.186]]) ferro.push(new THREE.TorusGeometry(r, 0.0065, 6, 40).rotateX(Math.PI / 2).translate(0, y, 0)); ferro.push(new THREE.TorusGeometry(0.03, 0.006, 6, 16).translate(0, 0.36, 0));
    ferro.forEach((c) => c.applyMatrix4(naCabeca()));
  }
  maos.forEach((m, i) => {
    const q = i ? 1 : -1, ombro = V(q * 0.185, 1.4, 0), mao = V(...m), cot = ombro.clone().lerp(mao, 0.48).add(V(q * 0.13, 0.02, -0.07)), pulso = cot.clone().lerp(mao, 0.45);
    pano.push(tubo([ombro, cot, pulso], 22, 0.042, 12), esfera(0.052, ombro)); pele.push(tubo([pulso, mao], 6, 0.019, 9), esfera(0.03, mao), esfera(0.034, cot));
    dedosDe(pele, mao, mao.clone().sub(cot).normalize(), dedos);
  });
  const d = V(...maos[1]);
  if (tipo === 'leonor') { const leque = new THREE.RingGeometry(0.03, 0.27, 44, 1, 0.35, 2.45), lp = leque.attributes.position; for (let i = 0; i < lp.count; i++) { lp.setZ(i, (i % 2) * 0.014); if (i > 44 && R() < 0.16) lp.setXYZ(i, lp.getX(i) * 0.7, lp.getY(i) * 0.7, 0); } leque.computeVertexNormals(); pano.push(leque.translate(d.x, d.y + 0.02, d.z + 0.06)); }
  if (tipo === 'mariana') { pele.push(pintar(tubo([d.clone().add(V(0, -0.12, 0.04)), d.clone().add(V(0.01, 0.16, 0.06))], 6, 0.004, 5), [0.03, 0.05, 0.03])); for (let i = 0; i < 16; i++) { const a = i * 2.4, r = 0.006 + i * 0.0019; pele.push(pintar(new THREE.SphereGeometry(0.02, 9, 7).scale(1, 0.75, 0.45).rotateY(-a + 1.57).translate(d.x + 0.01 + Math.cos(a) * r, d.y + 0.18 - i * 0.0012, d.z + 0.06 + Math.sin(a) * r), [0.42, 0.012, 0.016])); } }

  const grupo = new THREE.Group();
  for (const [l, m] of [[pano, M.pano], [pele, M.pele], [cabelo, M.cabelo], [ferro, M.ferro], [pontos, M.ponto]]) {
    if (!l.length) continue; const geo = junta(l), q = geo.attributes.position;
    // Dobra o tronco para a frente a partir da cintura
    if (curva) { for (let i = 0; i < q.count; i++) { const y = q.getY(i), z = q.getZ(i), a = curva * suaveEntre(0.95, 1.3, y), c = Math.cos(a), s = Math.sin(a), h = y - 1.02; if (y > 0.95) q.setXYZ(i, q.getX(i), 1.02 + h * c - z * s, z * c + h * s); } geo.computeVertexNormals(); }
    const o = new THREE.Mesh(geo, m); o.castShadow = o.receiveShadow = m !== M.ponto; grupo.add(o);
  }
  grupo.scale.setScalar(1.07); return grupo;
};

// Alguém debaixo de um lençol, com as mãos de fora. O pano está sujo onde deviam estar os olhos e a boca
export const coberto = (mat, matMao, { alcance = 0, boca = 0.5, inclina = 0, curva = 0.2 }) => {
  semear(19 + Math.round(boca * 10)); const PE = 2.02;
  const g = new THREE.LatheGeometry(new THREE.SplineCurve([[0.4, 0], [0.31, 0.45], [0.24, 0.95], [0.225, 1.3], [0.2, 1.5], [0.085, 1.62], [0.082, 1.72], [0.108, 1.84], [0.1, 1.94], [0.068, 2.0], [0.001, PE]].map((a) => new THREE.Vector2(...a))).getPoints(150), 190, Math.PI), p = g.attributes.position, cor = [];
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1; const a = Math.atan2(x, z), d = Math.max(0, 1 - y / 1.62), prega = Math.sin(a * 9 + fbm(a * 2 + 9, y, 2) * 5) * 0.5 + Math.sin(a * 21 + y * 2) * 0.25, f = 1 + (0.05 + d * 0.2) * prega; x *= f * (y > 1.25 && y < 1.6 ? 1.12 : 1); z *= f * 0.8; k -= 0.28 * Math.max(0, -prega);
    if (z > 0) {
      const olho = G(Math.abs(x), y, 0.038, 1.865, 0.021, 0.026), b = G(x, y, 0, 1.745 - boca * 0.02, 0.022 + boca * 0.004, 0.016 + boca * 0.034), nariz = G(x, y, 0, 1.815, 0.012, 0.03), face = G(Math.abs(x), y, 0.055, 1.77, 0.02, 0.045);
      z += nariz * 0.022 - olho * 0.05 - b * 0.075 - face * 0.022; k -= Math.min(0.96, olho * 0.9 + b * 1.15 + face * 0.25);
      // Manchas a escorrer
      for (const [q, ate] of [[-0.036, 1.42], [0.041, 1.2], [0.004, 1.0]]) if (y < (q === 0.004 ? 1.73 : 1.85) && y > ate) k *= 1 - 0.75 * Math.exp(-(((x - q - Math.sin(y * 15 + q * 90) * 0.006) / (0.007 + (1.85 - y) * 0.022)) ** 2)) * suaveEntre(ate, ate + 0.35, y);
    }
    k *= (0.25 + 0.75 * suaveEntre(0, 0.75, y)) * (0.72 + 0.4 * fbm(a * 4 + 3, y * 4, 3));
    const t = inclina * suaveEntre(1.5, 1.72, y); let nx = x * Math.cos(t) - (y - 1.6) * Math.sin(t) * (y > 1.5 ? 1 : 0), ny = y < 0.05 ? y + 0.09 * Math.max(0, Math.sin(a * 9) + Math.sin(a * 4)) : y - Math.abs(x * Math.sin(t)); 
    const c = curva * suaveEntre(1, 1.5, y), h = ny - 1.1; if (y > 1) { const z0 = z; z = z0 * Math.cos(c) + h * Math.sin(c); ny = 1.1 + h * Math.cos(c) - z0 * Math.sin(c); }
    p.setXYZ(i, nx, ny, z); cor.push(k, k * 0.97, k * 0.9);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(cor, 3)); g.computeVertexNormals();
  const m = new THREE.Mesh(g, mat), pele = [], manga = []; const o = new THREE.Group();
  for (const q of [-1, 1]) {
    const ombro = V(q * 0.17, 1.4, 0.1), mao = alcance ? V(q * 0.17, 1.3 + q * 0.06, 0.24 + alcance * 0.42) : V(q * 0.3, 0.72, 0.16), cot = ombro.clone().lerp(mao, 0.5).add(V(q * 0.07, -0.05, -0.02)); 
    const t = tubo([ombro, cot, mao.clone().lerp(cot, 0.25)], 20, 0.05, 14), tp = t.attributes.position; for (let i = 0; i < tp.count; i++) { const u = Math.floor(i / 15) / 20; tp.setY(i, tp.getY(i) - (tp.getY(i) < 1.4 ? 0 : 0) - (i % 15 > 6 ? u * (alcance ? 0.13 : 0.02) : 0)); } t.computeVertexNormals(); manga.push(pintar(t, [0.6, 0.58, 0.54]));
    pele.push(tubo([cot, mao], 6, 0.018, 8)); dedosDe(pele, mao, mao.clone().sub(cot).normalize(), 0.27);
  }
  for (const [geo, material] of [[junta(pele), matMao], [junta(manga), mat]]) { const n = new THREE.Mesh(geo, material); n.castShadow = n.receiveShadow = true; o.add(n); }
  m.castShadow = m.receiveShadow = true; o.add(m); return o;
};
