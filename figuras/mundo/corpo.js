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

// Duas formas da mesma malha: a do repouso e a da boca aberta
const comMorph = (a, b) => { for (const k of ['position', 'normal', 'color']) if (a.attributes[k] && b.attributes[k]) a.morphAttributes[k] = [b.attributes[k]]; return a; };
const pintar = (g, c) => { const n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set(c, i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; };
const junta = (lista) => mergeGeometries(lista.map((g) => { const n = g.index ? g.toNonIndexed() : g; return n.attributes.color ? n : pintar(n, [1, 1, 1]); }));
const tubo = (pts, n, r, s) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), n, r, s);
const esfera = (r, p) => new THREE.SphereGeometry(r, 14, 12).translate(p.x, p.y, p.z);

const dedosDe = (pele, mao, dir, dedos) => {
  const lado = Math.abs(dir.y) > 0.8 ? V(0, 0, 1) : V(1, 0, 0);
  for (let f = 0; f < 5; f++) { const s = f - 2, a = mao.clone().addScaledVector(lado, s * 0.013), n1 = a.clone().addScaledVector(dir, dedos * 0.45).addScaledVector(lado, s * 0.02).add(V(0, 0.028, 0)), b = n1.clone().addScaledVector(dir, dedos * (f % 4 ? 0.62 : 0.4)).addScaledVector(lado, s * 0.008).add(V(0, -0.055, 0)); pele.push(tubo([a, n1], 4, 0.0075, 6), esfera(0.0105, n1), new THREE.CylinderGeometry(0.0012, 0.0072, n1.distanceTo(b), 7).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), b.clone().sub(n1).normalize())).translate((n1.x + b.x) / 2, (n1.y + b.y) / 2, (n1.z + b.z) / 2)); }
};

// Duas filas de dentes à volta da boca, que acompanham a abertura
const dentes = (boca) => {
  semear(5); const l = [], w = 0.076 * (0.15 + 0.17 * boca), h = (0.05 + 0.3 * boca) * (1.2 + 0.22 * boca) * 0.128, fundo = Math.max(0.3, 1 - 0.36 * (0.1 + 0.85 * boca)), cy = (-0.5 - boca * 0.12) * (1.2 + 0.22 * boca) * 0.135;
  for (let fila = 0; fila < 2; fila++) for (let i = 0; i < 24; i++) { const a = ((i + fila * 0.5) / 24) * 6.283, e = 1 - fila * 0.2, comp = R(0.006, 0.0155) * (0.55 + boca * 0.45), R0 = 0.135 * (1.2 + 0.22 * boca), y = Math.max(-0.88 * R0, cy + Math.sin(a) * h * e), yy = Math.abs(y) / R0, lx = 0.8 * 0.0972 * (1 - 0.42 * yy) * Math.sqrt(1 - yy * yy), tx = Math.max(-lx, Math.min(lx, Math.cos(a) * w * e)); l.push(pintar(new THREE.ConeGeometry(0.0027, comp, 7).translate(0, comp * 0.35, 0).rotateZ(a + Math.PI / 2).rotateX(R(-0.3, 0.3)).translate(tx, y, 0.1215 * Math.sqrt(1 - yy * yy) * fundo - fila * 0.012), fila ? [0.4, 0.27, 0.16] : [0.78, 0.66, 0.44])); }
  const g = junta(l); g.computeVertexNormals(); return g;
};

// tipo: mariana (cara partida, rosa), constanca (gaiola na cabeça), leonor (leque e boca rasgada)
export const dama = (M, tipo, { maos, rosto = {}, boca = 0.1, curva = 0, dedos = 0.24 }) => {
  semear(71);
  const pano = [], pele = [], cabelo = [], madeixas = [], ferro = [], pontos = [], extra = [], centro = V(0, 1.81, 0.03);
  const perfil = [[0.52, 0], [0.5, 0.1], [0.43, 0.4], [0.33, 0.78], [0.17, 1.02], [0.115, 1.1], [0.14, 1.27], [0.185, 1.39], [0.11, 1.47], [0.042, 1.53], [0.03, 1.63], [0.034, 1.75]];
  const g = new THREE.LatheGeometry(new THREE.SplineCurve(perfil.map((a) => new THREE.Vector2(...a))).getPoints(64), 150, Math.PI), p = g.attributes.position, cor = [];
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(x, z), d = Math.max(0, 1 - y / 1.05), k = 1 + d * (0.1 * Math.sin(a * 11 + y * 2) + 0.06 * Math.sin(a * 23 + 3)); 
    p.setXYZ(i, x * k * (y > 1.15 && y < 1.46 ? 1.12 : 1), y < 0.06 ? y + 0.12 * Math.max(0, Math.sin(a * 17) + Math.sin(a * 7)) : y, z * k * 0.88);
    const s = suaveEntre(0, 0.55, y) * 0.75 + 0.25, tinta = y > 1.1 ? 1 - 0.8 * suaveEntre(0.35, 0.6, fbm(a * 3 + 9, y * 5, 3)) * suaveEntre(1.05, 1.45, y) : 1; cor.push(s * tinta, s * tinta, s * tinta * 1.04);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(cor, 3)); g.computeVertexNormals(); pano.push(g);

  const forma = { lagrimas: 1, buraco: tipo === 'constanca' ? 0.5 : 0, oca: tipo === 'mariana' }, grande = Math.max(1.15, boca + 0.25);
  const cara = comMorph(cabeca({ boca, ...forma }).scale(0.135, 0.135, 0.135), cabeca({ boca: grande, ...forma }).scale(0.135, 0.135, 0.135));
  if (tipo !== 'mariana') for (const q of tipo === 'constanca' ? [-1] : [-1, 1]) pontos.push(new THREE.SphereGeometry(0.0036, 8, 6).translate(q * 0.034, 0.013, 0.074));
  // De dentro da cara oca de Mariana saem dedos. À gaiola de Constança agarram-se mãos mais pequenas
  if (tipo === 'mariana') for (let i = 0; i < 9; i++) { const a = (i / 9) * 6.283 + R(0.4), r = 0.045 + R(0.02), de = V(Math.cos(a) * r * 0.4, -0.015 + Math.sin(a) * r * 0.5, -0.02), meio = V(Math.cos(a) * r, -0.015 + Math.sin(a) * r * 1.15, 0.075), fim = V(Math.cos(a) * (r + 0.036), -0.02 + Math.sin(a) * (r + 0.05), 0.085 + R(0.03)); extra.push(tubo([de, meio, fim], 9, 0.0062, 6), esfera(0.0075, meio), new THREE.ConeGeometry(0.0055, 0.02, 6).rotateX(1.9).translate(fim.x, fim.y, fim.z + 0.006)); }
  if (tipo === 'constanca') for (const [a, y] of [[0.75, -0.12], [-0.6, -0.05], [2.2, 0.02], [-2.4, -0.1], [0.15, -0.2]]) { const m = V(Math.sin(a) * 0.19, y, Math.cos(a) * 0.19); extra.push(tubo([V(Math.sin(a) * 0.06, y - 0.12, Math.cos(a) * 0.05), V(Math.sin(a) * 0.13, y - 0.09, Math.cos(a) * 0.13), m], 9, 0.009, 7)); dedosDe(extra, m, V(Math.sin(a) * 0.25, 0.95, Math.cos(a) * 0.25).normalize(), 0.075); }
  // Peruca desfeita, com madeixas caídas para a frente
  const peruca = new THREE.SphereGeometry(1, 60, 40), pp = peruca.attributes.position;
  for (let i = 0; i < pp.count; i++) { const x = pp.getX(i), y = pp.getY(i), z = pp.getZ(i), a = Math.atan2(x, z), k = 1 + 0.09 * Math.sin(a * 13 + y * 7) + 0.14 * (fbm(x * 3 + 5, y * 3 + z, 3) - 0.5); pp.setXYZ(i, x * k * 0.118 + y * 0.03, y * (tipo === 'constanca' ? 0.12 : 0.17), z * k * 0.118); }
  peruca.computeVertexNormals(); cabelo.push(peruca.rotateX(-0.25).translate(0, tipo === 'constanca' ? 0.085 : 0.125, -0.062));
  for (let i = 0; i < 130; i++) { const a = R(-1.9, 1.9) + (R() < 0.5 ? Math.PI : 0), frente = Math.cos(a) > 0.2, x = Math.sin(a) * 0.1, z = Math.cos(a) * 0.1, l = R(0.25, 0.8); if (frente && Math.abs(x) < 0.05 && R() < 0.9) continue; madeixas.push(tubo([V(x * 0.7, 0.13, z * 0.7), V(x * 1.12, 0.05, z * 1.18), V(x * 1.25 + R(-0.02, 0.02), -l * 0.45, z * 1.2), V(x * 1.4 + R(-0.05, 0.05), -l, z * 1.15 + R(-0.03, 0.03))], 9, 0.0028, 4)); }
  if (tipo === 'constanca') {
    for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283, c = Math.cos(a), s = Math.sin(a); ferro.push(tubo([V(c * 0.2, -0.2, s * 0.2), V(c * 0.205, 0.05, s * 0.205), V(c * 0.15, 0.24, s * 0.15), V(0, 0.33, 0)], 14, 0.005, 5)); }
    for (const [y, r] of [[-0.2, 0.2], [-0.02, 0.205], [0.15, 0.186]]) ferro.push(new THREE.TorusGeometry(r, 0.0065, 6, 40).rotateX(Math.PI / 2).translate(0, y, 0)); ferro.push(new THREE.TorusGeometry(0.03, 0.006, 6, 16).translate(0, 0.36, 0));
  }
  maos.forEach((m, i) => {
    const q = i ? 1 : -1, ombro = V(q * 0.185, 1.4, 0), mao = V(...m), cot = ombro.clone().lerp(mao, 0.48).add(V(q * 0.13, 0.02, -0.07)), pulso = cot.clone().lerp(mao, 0.45);
    pano.push(tubo([ombro, cot, pulso], 22, 0.042, 12), esfera(0.052, ombro)); pele.push(tubo([pulso, mao], 6, 0.019, 9), esfera(0.03, mao), esfera(0.034, cot));
    dedosDe(pele, mao, mao.clone().sub(cot).normalize(), dedos);
  });
  const d = V(...maos[1]);
  if (tipo === 'leonor') { const leque = new THREE.RingGeometry(0.03, 0.27, 44, 1, 0.35, 2.45), lp = leque.attributes.position; for (let i = 0; i < lp.count; i++) { lp.setZ(i, (i % 2) * 0.014); if (i > 44 && R() < 0.16) lp.setXYZ(i, lp.getX(i) * 0.7, lp.getY(i) * 0.7, 0); } leque.computeVertexNormals(); pano.push(leque.translate(d.x, d.y + 0.02, d.z + 0.06)); }
  if (tipo === 'mariana') { pele.push(pintar(tubo([d.clone().add(V(0, -0.12, 0.04)), d.clone().add(V(0.01, 0.16, 0.06))], 6, 0.004, 5), [0.03, 0.05, 0.03])); for (let i = 0; i < 16; i++) { const a = i * 2.4, r = 0.006 + i * 0.0019; pele.push(pintar(new THREE.SphereGeometry(0.02, 9, 7).scale(1, 0.75, 0.45).rotateY(-a + 1.57).translate(d.x + 0.01 + Math.cos(a) * r, d.y + 0.18 - i * 0.0012, d.z + 0.06 + Math.sin(a) * r), [0.42, 0.012, 0.016])); } }

  const grupo = new THREE.Group(), malha = (geo, m, onde) => { const o = new THREE.Mesh(geo, m); o.castShadow = o.receiveShadow = m !== M.ponto; onde.add(o); return o; };
  for (const [l, m] of [[pano, M.pano], [pele, M.pele]]) {
    const geo = junta(l), q = geo.attributes.position;
    // Dobra o tronco para a frente a partir da cintura
    if (curva) { for (let i = 0; i < q.count; i++) { const y = q.getY(i), z = q.getZ(i), a = curva * suaveEntre(0.95, 1.3, y), c = Math.cos(a), s = Math.sin(a), h = y - 1.02; if (y > 0.95) q.setXYZ(i, q.getX(i), 1.02 + h * c - z * s, z * c + h * s); } geo.computeVertexNormals(); }
    malha(geo, m, grupo);
  }
  // A cabeça é uma peça à parte: roda e abre a boca sozinha
  const cab = new THREE.Group(), h = centro.y - 1.02; cab.name = 'cabeca'; cab.position.set(0, 1.02 + h * Math.cos(curva) - centro.z * Math.sin(curva), centro.z * Math.cos(curva) + h * Math.sin(curva)); cab.rotation.set((rosto.x ?? 0) + curva * 0.4, rosto.y ?? 0, rosto.z ?? 0); cab.userData.z = cab.rotation.z; cab.userData.x = cab.rotation.x;
  malha(cara, M.pele, cab); malha(junta(cabelo), M.cabelo, cab); malha(junta(madeixas), M.cabelo, cab).name = 'madeixas'; if (tipo !== 'mariana') malha(comMorph(dentes(boca), dentes(grande)), M.dente, cab); if (ferro.length) malha(junta(ferro), M.ferro, cab); if (pontos.length) malha(junta(pontos), M.ponto, cab); if (extra.length) malha(junta(extra), M.pele, cab).name = 'extra';
  grupo.add(cab); grupo.scale.setScalar(1.12); return grupo;
};

// Alguém debaixo de um lençol, com as mãos de fora. O pano está sujo onde deviam estar os olhos e a boca
export const coberto = (mat, matMao, { alcance = 0, boca = 0.5, inclina = 0, curva = 0.2 }) => {
  semear(19 + Math.round(boca * 10)); const PE = 2.02;
  const molde = (boca) => { const g = new THREE.LatheGeometry(new THREE.SplineCurve([[0.4, 0], [0.31, 0.45], [0.24, 0.95], [0.225, 1.3], [0.2, 1.5], [0.085, 1.62], [0.082, 1.72], [0.108, 1.84], [0.1, 1.94], [0.068, 2.0], [0.001, PE]].map((a) => new THREE.Vector2(...a))).getPoints(150), 190, Math.PI), p = g.attributes.position, cor = [];
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1; const a = Math.atan2(x, z), d = Math.max(0, 1 - y / 1.62), prega = Math.sin(a * 9 + fbm(a * 2 + 9, y, 2) * 5) * 0.5 + Math.sin(a * 21 + y * 2) * 0.25, f = 1 + (0.05 + d * 0.2) * prega; x *= f * (y > 1.25 && y < 1.6 ? 1.12 : 1); z *= f * 0.8; k -= 0.28 * Math.max(0, -prega);
    if (z > 0) {
      const olho = G(Math.abs(x), y, 0.038, 1.865, 0.021, 0.026), b = G(x, y, 0, 1.745 - boca * 0.02, 0.022 + boca * 0.004, 0.016 + boca * 0.034), nariz = G(x, y, 0, 1.815, 0.012, 0.03), face = G(Math.abs(x), y, 0.055, 1.77, 0.02, 0.045);
      z += nariz * 0.022 - olho * 0.05 - b * 0.075 - face * 0.022; k -= Math.min(0.975, suaveEntre(0.2, 0.7, olho) + suaveEntre(0.25, 0.6, b) + face * 0.25);
      // Manchas a escorrer
      for (const [q, ate] of [[-0.036, 1.42], [0.041, 1.2], [0.004, 1.0]]) if (y < (q === 0.004 ? 1.73 : 1.85) && y > ate) k *= 1 - 0.75 * Math.exp(-(((x - q - Math.sin(y * 15 + q * 90) * 0.006) / (0.007 + (1.85 - y) * 0.022)) ** 2)) * suaveEntre(ate, ate + 0.35, y);
    }
    k *= (0.25 + 0.75 * suaveEntre(0, 0.75, y)) * (0.72 + 0.4 * fbm(a * 4 + 3, y * 4, 3));
    const t = inclina * suaveEntre(1.5, 1.72, y); let nx = x * Math.cos(t) - (y - 1.6) * Math.sin(t) * (y > 1.5 ? 1 : 0), ny = y < 0.05 ? y + 0.09 * Math.max(0, Math.sin(a * 9) + Math.sin(a * 4)) : y - Math.abs(x * Math.sin(t)); 
    const c = curva * suaveEntre(1, 1.5, y), h = ny - 1.1; if (y > 1) { const z0 = z; z = z0 * Math.cos(c) + h * Math.sin(c); ny = 1.1 + h * Math.cos(c) - z0 * Math.sin(c); }
    k = Math.max(0.015, k); p.setXYZ(i, nx, ny, z); const sg = z > 0 ? Math.min(0.8, G(x, y, 0, 1.68 - boca * 0.03, 0.06, 0.12) + G(x, y, 0.01, 1.45, 0.05, 0.2) * 0.6) : 0; cor.push(k, k * (0.97 - sg * 0.55), k * (0.9 - sg * 0.6));
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(cor, 3)); g.computeVertexNormals(); return g; };
  const m = new THREE.Mesh(comMorph(molde(boca), molde(boca + 2)), mat), pele = [], manga = []; const o = new THREE.Group();
  for (const q of [-1, 1]) {
    const ombro = V(q * 0.17, 1.4, 0.1), mao = alcance ? V(q * 0.17, 1.3 + q * 0.06, 0.24 + alcance * 0.42) : V(q * 0.3, 0.72, 0.16), cot = ombro.clone().lerp(mao, 0.5).add(V(q * 0.07, -0.05, -0.02)); 
    const t = tubo([ombro, cot, mao.clone().lerp(cot, 0.25)], 20, 0.05, 14), tp = t.attributes.position; for (let i = 0; i < tp.count; i++) { const u = Math.floor(i / 15) / 20; tp.setY(i, tp.getY(i) - (tp.getY(i) < 1.4 ? 0 : 0) - (i % 15 > 6 ? u * (alcance ? 0.13 : 0.02) : 0)); } t.computeVertexNormals(); manga.push(pintar(t, [0.6, 0.58, 0.54]));
    pele.push(tubo([cot, mao], 6, 0.018, 8)); dedosDe(pele, mao, mao.clone().sub(cot).normalize(), 0.27);
  }
  for (const [geo, material] of [[junta(pele), matMao], [junta(manga), mat]]) { const n = new THREE.Mesh(geo, material); n.castShadow = n.receiveShadow = true; o.add(n); }
  m.castShadow = m.receiveShadow = true; o.add(m); return o;
};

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
