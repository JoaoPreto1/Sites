import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { SALAS, PORTAS, obstaculo } from './mapa.js';

// Junta as peças que usam o mesmo material numa só malha
export class Obra {
  constructor() { this.lotes = new Map(); }
  por(zona, mat, geo) {
    const k = zona + mat.uuid; if (!this.lotes.has(k)) this.lotes.set(k, { zona, mat, geos: [] });
    this.lotes.get(k).geos.push(geo.index ? geo.toNonIndexed() : geo);
  }
  caixa(zona, mat, w, h, d, x, y, z, o = {}) {
    const g = o.redondo ? new RoundedBoxGeometry(w, h, d, 2, o.redondo) : new THREE.BoxGeometry(w, h, d), uv = g.attributes.uv, m = mat.userData.metros;
    if (!o.redondo) { const e = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]]; for (let i = 0; i < uv.count; i++) { const f = e[(i / 4) | 0]; uv.setXY(i, (uv.getX(i) * f[0]) / m + x * 0.13, (uv.getY(i) * f[1]) / m); } }
    if (o.rx) g.rotateX(o.rx); if (o.rz) g.rotateZ(o.rz); if (o.ry) g.rotateY(o.ry);
    g.translate(x, y, z); this.por(zona, mat, g);
  }
  forma(zona, mat, g, x, y, z, ry = 0) { if (ry) g.rotateY(ry); g.translate(x, y, z); this.por(zona, mat, g); }
  fechar(cena) {
    const grupos = {};
    for (const { zona, mat, geos } of this.lotes.values()) {
      const m = new THREE.Mesh(mergeGeometries(geos), mat); m.castShadow = zona !== 'chao'; m.receiveShadow = true;
      (grupos[zona] ??= new THREE.Group()).add(m);
    }
    for (const g of Object.values(grupos)) cena.add(g);
    return grupos;
  }
}

export const parede = (o, zona, mat, eixo, fixo, a0, a1, alto, fora, vaos = []) => {
  const E = 0.14, cortes = [a0, a1, ...vaos.flatMap((v) => [v.a0, v.a1])].sort((a, b) => a - b);
  const bloco = (p, q, y0, y1) => {
    if (q - p < 0.001 || y1 - y0 < 0.001) return;
    const c = (p + q) / 2, w = q - p, h = y1 - y0, f = fixo + fora * E / 2;
    if (eixo === 'x') o.caixa(zona, mat, w, h, E, c, y0 + h / 2, f); else o.caixa(zona, mat, E, h, w, f, y0 + h / 2, c);
  };
  for (let i = 0; i < cortes.length - 1; i++) {
    const p = cortes[i], q = cortes[i + 1], v = vaos.find((k) => k.a0 <= p + 0.001 && k.a1 >= q - 0.001);
    if (!v) bloco(p, q, 0, alto); else { bloco(p, q, 0, v.y0); bloco(p, q, v.y1, alto); }
  }
};

export const vaosDe = (k, lado) => PORTAS.flatMap((p) => {
  const s = SALAS[k], perto = (a, b) => Math.abs(a - b) < 0.45;
  if (p.eixo === 'z' && (lado === 'n' || lado === 's') && p.x0 >= s.x0 && p.x1 <= s.x1 && perto(lado === 'n' ? s.z0 : s.z1, (p.z0 + p.z1) / 2)) return [{ a0: p.x0, a1: p.x1, y0: 0, y1: p.alto }];
  if (p.eixo === 'x' && (lado === 'e' || lado === 'o') && p.z0 >= s.z0 && p.z1 <= s.z1 && perto(lado === 'o' ? s.x0 : s.x1, (p.x0 + p.x1) / 2)) return [{ a0: p.z0, a1: p.z1, y0: 0, y1: p.alto }];
  return [];
});

// Paredes, chão, teto e ombreiras. estilo(k) diz os materiais de cada sala; null deixa-a a céu aberto
export const erguer = (o, M, estilo) => {
  const C = o.caixa.bind(o);
  for (const k in SALAS) {
    const s = SALAS[k], e = estilo(k); if (!e) continue; const w = s.x1 - s.x0, d = s.z1 - s.z0, cx = (s.x0 + s.x1) / 2, cz = (s.z0 + s.z1) / 2;
    parede(o, 'casa', e.parede, 'x', s.z0, s.x0 - 0.14, s.x1 + 0.14, s.alto, -1, vaosDe(k, 'n')); parede(o, 'casa', e.parede, 'x', s.z1, s.x0 - 0.14, s.x1 + 0.14, s.alto, 1, vaosDe(k, 's'));
    parede(o, 'casa', e.parede, 'z', s.x0, s.z0, s.z1, s.alto, -1, vaosDe(k, 'o')); parede(o, 'casa', e.parede, 'z', s.x1, s.z0, s.z1, s.alto, 1, vaosDe(k, 'e'));
    C('casa', e.teto, w + 0.3, 0.14, d + 0.3, cx, s.alto + 0.07, cz); C('chao', e.chao, w, 0.1, d, cx, -0.05, cz);
    // Arcos de pedra a segurar o teto
    if (e.arcos) for (let z = s.z0 + 1.6; z < s.z1 - 0.8; z += 3.1) {
      const alt = Math.min(1.3, w * 0.3, s.alto - 2.2), f = new THREE.Shape(); f.moveTo(-w / 2, 0); f.lineTo(w / 2, 0); f.lineTo(w / 2, -alt - 0.25); f.lineTo(w / 2 - 0.22, -alt - 0.25); f.absellipse(0, -alt - 0.25, w / 2 - 0.22, alt, 0, Math.PI, false); f.lineTo(-w / 2, -alt - 0.25); f.closePath();
      const g = new THREE.ExtrudeGeometry(f, { depth: 0.34, bevelEnabled: false, curveSegments: 26 }), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 1.6, uv.getY(i) / 1.6); g.translate(0, 0, -0.17); o.forma('casa', e.arcos, g, cx, s.alto, z);
    }
  }
  for (const p of PORTAS) {
    const w = p.x1 - p.x0, d = p.z1 - p.z0, cx = (p.x0 + p.x1) / 2, cz = (p.z0 + p.z1) / 2, z = p.eixo === 'z'; C('chao', M.pedra, w + (z ? 0 : 0.02), 0.1, d + (z ? 0.02 : 0), cx, -0.047, cz);
    for (const q of [-1, 1]) z ? C('casa', M.pedra, 0.2, p.alto + 0.16, d + 0.16, cx + q * (w / 2 + 0.09), p.alto / 2 + 0.08, cz) : C('casa', M.pedra, w + 0.16, p.alto + 0.16, 0.2, cx, p.alto / 2 + 0.08, cz + q * (d / 2 + 0.09));
    z ? C('casa', M.pedra, w + 0.38, 0.24, d + 0.18, cx, p.alto + 0.12, cz) : C('casa', M.pedra, w + 0.18, 0.24, d + 0.38, cx, p.alto + 0.12, cz);
  }
};

export const mesa = (o, mat, x, z, w, d, h) => { o.caixa('casa', mat, w, 0.07, d, x, h - 0.035, z); for (const a of [-1, 1]) for (const b of [-1, 1]) o.caixa('casa', mat, 0.1, h - 0.07, 0.1, x + a * (w / 2 - 0.09), (h - 0.07) / 2, z + b * (d / 2 - 0.09)); o.caixa('casa', mat, w - 0.16, 0.12, d - 0.16, x, h - 0.13, z); obstaculo(x - w / 2, x + w / 2, z - d / 2, z + d / 2, false); };
export const cilindro = (o, mat, r0, r1, h, x, y, z, n = 18) => o.forma('casa', mat, new THREE.CylinderGeometry(r1, r0, h, n), x, y + h / 2, z);
