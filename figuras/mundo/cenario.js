import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { R, V, semear } from './util.js';
import { SALAS, PORTAS, TRANCADAS, obstaculo, trancar } from './mapa.js';
import { cabeca } from './corpo.js';
import { Painel } from './azulejos.js';

export const LUA = V(-1, 0.56, 0.22).normalize();
// Molduras da sala dos espelhos: x, z, e se está virada a nascente
const MOLDURAS = [[12.6, -25.4, 0], [15.4, -24.6, 0], [17.4, -25.8, 1], [13.2, -27.6, 1], [15.4, -27.2, 0], [17.4, -28.4, 1], [12.4, -29.8, 0], [15, -29.6, 1], [16.8, -30.6, 0]];
export const ESPELHOS = MOLDURAS.flatMap(([x, z, v]) => [[x, z, v, 1], [x, z, v, -1]]);
export const LUGAR_PAINEL = {};
const VAOS_ESTE = [1, 5];
{
  let n = 1;
  for (let i = 0; i < 8; i++) for (const lado of [-1, 1]) {
    if (lado > 0 && VAOS_ESTE.includes(i)) continue;
    const especial = i === 7 ? (lado < 0 ? 'tapado' : 'vazio') : null;
    LUGAR_PAINEL[especial ?? n++] = { lado, x: lado * 2.58, z: -2 - 4 * i };
  }
}

export const feixe = (de, ate, r0, r1, cor, forca) => {
  const L = de.distanceTo(ate), g = new THREE.CylinderGeometry(r1, r0, L, 24, 1, true); g.translate(0, L / 2, 0);
  const m = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    uniforms: { c: { value: new THREE.Color(cor) }, o: { value: forca }, L: { value: L } },
    vertexShader: 'varying vec3 n,v;varying float h;uniform float L;void main(){h=position.y/L;vec4 q=modelViewMatrix*vec4(position,1.);v=-q.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*q;}',
    fragmentShader: 'varying vec3 n,v;varying float h;uniform vec3 c;uniform float o;void main(){float e=pow(abs(dot(normalize(n),normalize(v))),1.8);float a=e*pow(clamp(1.-h,0.,1.),1.1)*o*smoothstep(.3,1.6,length(v));gl_FragColor=vec4(c*a,a);}',
  });
  const o = new THREE.Mesh(g, m); o.position.copy(de); o.quaternion.setFromUnitVectors(V(0, 1, 0), ate.clone().sub(de).normalize()); return o;
};

class Obra {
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

const parede = (o, zona, mat, eixo, fixo, a0, a1, alto, fora, vaos = []) => {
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

const esperar = () => new Promise((r) => setTimeout(r));

export const construir = async (cena, M, qualidade, progresso) => {
  semear(41);
  const o = new Obra(), C = o.caixa.bind(o);
  const vaosDe = (k, lado) => PORTAS.flatMap((p) => {
    const s = SALAS[k], perto = (a, b) => Math.abs(a - b) < 0.45;
    if (p.eixo === 'z' && (lado === 'n' || lado === 's') && p.x0 >= s.x0 && p.x1 <= s.x1 && perto(lado === 'n' ? s.z0 : s.z1, (p.z0 + p.z1) / 2)) return [{ a0: p.x0, a1: p.x1, y0: 0, y1: p.alto }];
    if (p.eixo === 'x' && (lado === 'e' || lado === 'o') && p.z0 >= s.z0 && p.z1 <= s.z1 && perto(lado === 'o' ? s.x0 : s.x1, (p.x0 + p.x1) / 2)) return [{ a0: p.z0, a1: p.z1, y0: 0, y1: p.alto }];
    return [];
  });
  for (const k in SALAS) {
    const s = SALAS[k], zona = k === 'galeria' ? 'galeria' : 'casa', mat = k === 'corredor' ? M.padrao : k === 'quarto' || k === 'jantar' || k === 'arquivo' ? M.parede : M.gesso;
    const janelas = k === 'galeria' ? Array.from({ length: 8 }, (_, i) => ({ a0: -2 - 4 * i - 0.7, a1: -2 - 4 * i + 0.7, y0: 2.65, y1: 4.75 })) : [];
    parede(o, zona, mat, 'x', s.z0, s.x0 - 0.14, s.x1 + 0.14, s.alto, -1, vaosDe(k, 'n'));
    parede(o, zona, mat, 'x', s.z1, s.x0 - 0.14, s.x1 + 0.14, s.alto, 1, vaosDe(k, 's'));
    parede(o, zona, mat, 'z', s.x0, s.z0, s.z1, s.alto, -1, [...vaosDe(k, 'o'), ...janelas]);
    parede(o, zona, mat, 'z', s.x1, s.z0, s.z1, s.alto, 1, vaosDe(k, 'e'));
    const w = s.x1 - s.x0, d = s.z1 - s.z0, cx = (s.x0 + s.x1) / 2, cz = (s.z0 + s.z1) / 2;
    if (k === 'estufa') { for (let x = s.x0; x <= s.x1 + 0.1; x += 1.2) C(zona, M.ferro, 0.05, 0.1, d + 0.2, x, s.alto + 0.05, cz); for (let z = s.z0; z <= s.z1 + 0.1; z += 1) C(zona, M.ferro, w + 0.2, 0.08, 0.04, cx, s.alto + 0.05, z); C('chao', M.pedra, w, 0.1, d, cx, -0.05, cz); continue; }
    C(zona, k === 'corredor' ? M.gesso : M.madeira, w + 0.3, 0.14, d + 0.3, cx, s.alto + 0.07, cz);
    if (k !== 'galeria') { C('chao', k === 'corredor' ? M.pedra : M.soalho, w, 0.1, d, cx, -0.05, cz); }
    if (k !== 'corredor') for (let z = s.z0 + 1.3; z < s.z1; z += 2) C(zona, M.madeira, w, 0.18, 0.2, cx, s.alto - 0.09, z);
    if (k !== 'galeria' && k !== 'corredor') for (const [ww, dd, x, z] of [[w, 0.04, cx, s.z0 + 0.02], [0.04, d, s.x1 - 0.02, cz]]) C('casa', M.madeira, ww, 0.16, dd, x, 0.08, z);
  }
  for (const p of PORTAS) {
    const w = p.x1 - p.x0, d = p.z1 - p.z0, cx = (p.x0 + p.x1) / 2, cz = (p.z0 + p.z1) / 2;
    C('chao', M.pedra, w + (p.eixo === 'x' ? 0.02 : 0), 0.1, d + (p.eixo === 'z' ? 0.02 : 0), cx, -0.047, cz);
    if (p.eixo === 'z') { for (const q of [-1, 1]) C('casa', M.pedra, 0.16, p.alto + 0.16, d + 0.1, cx + q * (w / 2 + 0.07), p.alto / 2 + 0.08, cz); C('casa', M.pedra, w + 0.3, 0.2, d + 0.12, cx, p.alto + 0.1, cz); }
    else { for (const q of [-1, 1]) C('casa', M.pedra, w + 0.1, p.alto + 0.16, 0.16, cx, p.alto / 2 + 0.08, cz + q * (d / 2 + 0.07)); C('casa', M.pedra, w + 0.12, 0.2, d + 0.3, cx, p.alto + 0.1, cz); }
  }

  // Galeria: rodapés, pilastras, caixilhos e quadros
  for (let i = 0; i < 8; i++) {
    const z = -2 - 4 * i;
    for (const q of [-1, 1]) {
      if (i) C('galeria', M.pedra, 0.12, 5.2, 0.3, q * 2.56, 2.6, z + 2);
      if (q > 0 && VAOS_ESTE.includes(i)) continue;
      C('galeria', M.pedra, 0.08, 0.28, 3.7, q * 2.57, 0.14, z); C('galeria', M.pedra, 0.1, 0.1, 3.7, q * 2.56, 2.24, z);
    }
    for (const k of [-0.35, 0, 0.35]) C('galeria', M.madeira, 0.05, 2.1, 0.045, -2.68, 3.7, z + k);
    for (let k = 1; k < 4; k++) C('galeria', M.madeira, 0.05, 0.045, 1.4, -2.68, 2.65 + k * 0.52, z);
    C('galeria', M.ouro, 0.07, 1.7, 1.3, 2.57, 3.6, z); C('galeria', M.tela, 0.08, 1.46, 1.06, 2.56, 3.6, z);
  }
  // Porta do fundo (caves) e porta da rua
  for (const [z, q, zona] of [[-32, 1, 'galeria'], [7, -1, 'casa']]) {
    C(zona, M.pedra, 2.3, 3.0, 0.1, 0, 1.5, z + q * 0.03);
    for (const l of [-1, 1]) { C(zona, M.movel, 0.86, 2.6, 0.1, l * 0.45, 1.3, z + q * 0.09); for (const y of [0.7, 1.85]) C(zona, M.madeira, 0.58, 0.8, 0.04, l * 0.45, y, z + q * 0.15); }
    o.forma(zona, M.ouro, new THREE.SphereGeometry(0.05, 14, 10), 0.12, 1.15, z + q * 0.2);
  }
  // Pano sobre o último painel
  const pano = new THREE.PlaneGeometry(3.7, 2.5, 90, 12), pp = pano.attributes.position;
  for (let i = 0; i < pp.count; i++) pp.setZ(i, 0.06 + 0.035 * Math.sin(pp.getX(i) * 9) + 0.02 * Math.sin(pp.getX(i) * 23));
  pano.computeVertexNormals();
  const panoMesh = new THREE.Mesh(pano, M.pano); panoMesh.position.set(-2.58, 1.25, LUGAR_PAINEL.tapado.z); panoMesh.rotation.y = Math.PI / 2; panoMesh.receiveShadow = true; cena.add(panoMesh);

  // Atelier
  const mesa = (x, z, w, d, h, mat = M.movel) => { C('casa', mat, w, 0.06, d, x, h - 0.03, z); for (const a of [-1, 1]) for (const b of [-1, 1]) C('casa', mat, 0.08, h - 0.06, 0.08, x + a * (w / 2 - 0.08), (h - 0.06) / 2, z + b * (d / 2 - 0.08)); C('casa', mat, w - 0.16, 0.1, d - 0.16, x, h - 0.12, z); obstaculo(x - w / 2, x + w / 2, z - d / 2, z + d / 2, false); };
  mesa(-1.9, 3.4, 1.8, 0.95, 0.86); mesa(3.35, 4.2, 0.95, 2.4, 0.86);
  for (let i = 0; i < 16; i++) C('casa', R() < 0.3 ? M.barro : M.padrao, 0.145, 0.016, 0.145, 3.35 + R(-0.3, 0.3), 0.87 + (i % 3) * 0.017, 4.2 + R(-1, 1), { ry: R(3) });
  const cilindro = (mat, r0, r1, h, x, y, z) => o.forma('casa', mat, new THREE.CylinderGeometry(r1, r0, h, 20), x, y + h / 2, z);
  for (let i = 0; i < 7; i++) { cilindro(i % 2 ? M.barro : M.gesso, 0.05, 0.065, 0.13, -3.75, 1.36, 1.4 + i * 0.36); cilindro(M.barro, 0.07, 0.05, 0.2, -3.75, 1.86, 1.5 + i * 0.42); }
  for (const y of [1.33, 1.83]) C('casa', M.movel, 0.34, 0.04, 3, -3.82, y, 2.6);
  C('casa', M.movel, 0.7, 1.95, 1.5, 3.62, 0.98, 1.6); obstaculo(3.2, 4, 0.8, 2.4);
  C('casa', M.movel, 1.0, 0.5, 2.0, -3.4, 0.25, 5.6); C('casa', M.pano, 0.98, 0.16, 1.96, -3.4, 0.56, 5.6, { redondo: 0.07 }); obstaculo(-4, -2.85, 4.5, 6.7, false);
  // Biblioteca
  const estante = (x, z, w, d) => {
    const v = d > w; C('casa', M.movel, w, 0.1, d, x, 0.05, z); C('casa', M.movel, w, 0.08, d, x, 2.96, z);
    for (let i = 0; i < 3; i++) C('casa', M.livros, v ? w * 0.8 : w - 0.08, 0.9, v ? d - 0.08 : d * 0.8, x, 0.55 + i * 0.96, z);
    for (let i = 1; i < 3; i++) C('casa', M.movel, w, 0.05, d, x, 0.06 + i * 0.96, z);
    for (const q of [-1, 1]) C('casa', M.movel, v ? w : 0.06, 3, v ? 0.06 : d, x + (v ? 0 : q * w / 2), 1.5, z + (v ? q * d / 2 : 0));
    obstaculo(x - w / 2, x + w / 2, z - d / 2, z + d / 2);
  };
  estante(10.38, -3.75, 0.42, 2.7); estante(10.38, -8.35, 0.42, 2.4); estante(5.2, -2.22, 3.4, 0.42); estante(8.6, -2.22, 2.6, 0.42); estante(4.9, -9.58, 3, 0.42);
  estante(8.05, -5.7, 0.5, 2.6);
  mesa(5.7, -6.1, 2.1, 1.05, 0.8);
  C('casa', M.movel, 0.5, 0.06, 0.5, 5.6, 0.46, -7.1); C('casa', M.movel, 0.5, 0.65, 0.06, 5.6, 0.8, -7.34); obstaculo(5.35, 5.85, -7.38, -6.85, false);
  // Corredor de serviço
  for (const [x, z, a] of [[8.72, -12, 0.5], [8.68, -12.55, 0.42], [7.3, -15.4, 0.55]]) { C('casa', M.madeira, a, a, a, x, a / 2, z, { ry: R(0.3) }); obstaculo(x - a / 2, x + a / 2, z - a / 2, z + a / 2, false); }
  for (let i = 0; i < 6; i++) { C('casa', M.ferro, 0.05, 0.05, 0.08, 7.05, 1.8, -11.4 - i * 0.5); if (i % 2) C('casa', M.pano, 0.05, 0.9, 0.3, 7.06, 1.35, -11.4 - i * 0.5, { redondo: 0.02 }); }
  // Sala de música: cravo, cadeiras e o que está debaixo do lençol
  const s = new THREE.Shape([[0, 0], [2.3, 0], [2.2, 0.45], [1.2, 0.62], [0.7, 0.95], [0, 1]].map((a) => new THREE.Vector2(...a)));
  const cravo = new THREE.ExtrudeGeometry(s, { depth: 0.24, bevelEnabled: false }); cravo.rotateX(-Math.PI / 2); o.forma('casa', M.movel, cravo, 6, 0.68, -24.6);
  for (const [x, z] of [[6.12, -24.72], [6.12, -25.45], [8.1, -24.75]]) C('casa', M.movel, 0.08, 0.7, 0.08, x, 0.35, z);
  C('casa', M.cera, 0.18, 0.03, 0.84, 5.9, 0.82, -25.1); for (let i = 0; i < 17; i++) C('casa', M.preto, 0.1, 0.03, 0.022, 5.94, 0.845, -24.72 - i * 0.046);
  obstaculo(5.75, 8.35, -25.65, -24.55, false); C('casa', M.movel, 0.4, 0.5, 0.75, 5.2, 0.25, -25.1); obstaculo(5, 5.4, -25.5, -24.7, false);
  const coberto = (x, z, h, r) => {
    const g = new THREE.LatheGeometry(new THREE.SplineCurve([[r * 1.35, 0], [r * 1.12, h * 0.3], [r, h * 0.62], [r * 0.9, h * 0.76], [r * 0.36, h * 0.86], [r * 0.34, h * 0.95], [0.001, h]].map((a) => new THREE.Vector2(...a))).getPoints(40), 64), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getX(i), p.getZ(i)), k = 1 + Math.max(0, 1 - p.getY(i) / h) * (0.1 * Math.sin(a * 7) + 0.05 * Math.sin(a * 15 + 1)); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k * 0.86); }
    g.computeVertexNormals(); o.forma('casa', M.pano, g, x, 0, z, R(3)); obstaculo(x - r, x + r, z - r, z + r);
  };
  coberto(4, -27.2, 1.1, 0.5); coberto(18.2, -11.2, 1.2, 0.55);
  C('casa', M.ouro, 1.5, 2.3, 0.08, 6.4, 1.6, -27.95); C('casa', M.preto, 1.3, 2.1, 0.1, 6.4, 1.6, -27.94);
  for (const [x, z, r] of [[4.2, -19.2, 0.3], [5.2, -19, -0.2], [6.2, -19.3, 0.5]]) { C('casa', M.movel, 0.46, 0.06, 0.46, x, 0.46, z, { ry: r }); C('casa', M.movel, 0.46, 0.6, 0.05, x, 0.78, z + 0.2); for (const a of [-1, 1]) for (const b of [-1, 1]) C('casa', M.movel, 0.05, 0.44, 0.05, x + a * 0.18, 0.22, z + b * 0.18); obstaculo(x - 0.25, x + 0.25, z - 0.25, z + 0.27, false); }

  // Sala de jantar: mesa para treze
  mesa(15, -6.6, 1.35, 5.4, 0.78);
  const cadeira = (x, z, ry) => { const d = (a, b) => [x + a * Math.cos(ry) + b * Math.sin(ry), z - a * Math.sin(ry) + b * Math.cos(ry)]; C('casa', M.movel, 0.44, 0.05, 0.44, x, 0.46, z, { ry }); const [cx, cz] = d(0, 0.2); C('casa', M.movel, 0.44, 0.72, 0.05, cx, 0.84, cz, { ry }); for (const a of [-1, 1]) for (const b of [-1, 1]) { const [px, pz] = d(a * 0.18, b * 0.18); C('casa', M.movel, 0.045, 0.45, 0.045, px, 0.22, pz); } obstaculo(x - 0.22, x + 0.22, z - 0.22, z + 0.22, false); };
  for (let i = 0; i < 6; i++) for (const q of [-1, 1]) { const z = -4.45 - i * 0.86; if (!(i === 3 && q > 0)) cadeira(15 + q * (0.95 + R(0.12)), z, (q * Math.PI) / 2 + R(-0.15, 0.15)); cilindro(M.loica, 0.07, 0.13, 0.02, 15 + q * 0.42, 0.78, z); if (R() < 0.6) cilindro(M.vidro, 0.03, 0.035, 0.13, 15 + q * 0.2, 0.78, z + 0.13); }
  cadeira(15, -9.75, Math.PI); C('casa', M.vermelho, 0.42, 0.004, 5, 15, 0.783, -6.6);
  for (const y of [2.5, 2.75]) o.forma('casa', M.ferro, new THREE.TorusGeometry(y > 2.6 ? 0.3 : 0.6, 0.02, 8, 30).rotateX(1.57), 15, y, -6.6); C('casa', M.ferro, 0.02, 1.5, 0.02, 15, 3.25, -6.6);
  for (let i = 0; i < 8; i++) cilindro(M.cera, 0.016, 0.014, 0.12, 15 + Math.cos(i * 0.785) * 0.6, 2.5, -6.6 + Math.sin(i * 0.785) * 0.6);
  // Relógio de caixa alta e lareira
  C('casa', M.movel, 0.42, 1.5, 0.55, 18.74, 0.75, -4); C('casa', M.movel, 0.46, 0.75, 0.62, 18.74, 1.86, -4); C('casa', M.vidro, 0.02, 1, 0.3, 18.52, 0.85, -4); o.forma('casa', M.loica, new THREE.CylinderGeometry(0.23, 0.23, 0.02, 32).rotateZ(1.57), 18.5, 1.88, -4); C('casa', M.preto, 0.01, 0.17, 0.02, 18.485, 1.95, -4, { rx: 0.4 }); C('casa', M.preto, 0.01, 0.12, 0.025, 18.485, 1.86, -4.05, { rx: 1.2 }); obstaculo(18.45, 19, -4.35, -3.65);
  C('casa', M.pedra, 0.4, 1.35, 0.3, 18.8, 0.67, -7.2); C('casa', M.pedra, 0.4, 1.35, 0.3, 18.8, 0.67, -9); C('casa', M.pedra, 0.5, 0.25, 2.3, 18.75, 1.45, -8.1); C('casa', M.preto, 0.1, 1.3, 1.5, 18.94, 0.65, -8.1); obstaculo(18.5, 19, -9.2, -7, false);
  C('casa', M.movel, 1.9, 0.95, 0.5, 12.4, 0.48, -11.7); obstaculo(11.45, 13.35, -11.95, -11.45, false); for (let i = 0; i < 5; i++) cilindro(M.loica, 0.05, 0.075, 0.13, 11.8 + i * 0.3, 0.955, -11.75);
  // Quarto das crianças: camas de ferro, casa de bonecas e uma prateleira que olha
  for (const x of [12.2, 17.8]) { C('casa', M.pano, 0.85, 0.2, 1.8, x, 0.5, -20.7, { redondo: 0.07 }); for (const z of [-19.75, -21.65]) { for (const a of [-0.45, -0.22, 0, 0.22, 0.45]) C('casa', M.ferro, 0.025, 1.05, 0.025, x + a, 0.52, z); C('casa', M.ferro, 0.95, 0.035, 0.035, x, 1.05, z); } C('casa', M.ferro, 0.9, 0.05, 1.9, x, 0.36, -20.7); obstaculo(x - 0.5, x + 0.5, -21.75, -19.65, false); }
  C('casa', M.movel, 0.4, 0.05, 4.2, 18.78, 1.3, -16); C('casa', M.movel, 0.4, 0.05, 4.2, 18.78, 0.7, -16); obstaculo(18.55, 19, -18.1, -13.9, false);
  for (let i = 0; i < 11; i++) { const z = -14.2 - i * 0.37, y = i % 2 ? 1.33 : 0.73, h = R(0.2, 0.3); o.forma('casa', i % 3 ? M.pano : M.vermelho, new THREE.ConeGeometry(h * 0.42, h, 16), 18.76, y + h / 2, z); const c = cabeca({ malha: 44, boca: i % 4 ? 0 : 0.4, buraco: i === 6 ? 0.6 : 0 }); c.deleteAttribute('color'); c.scale(0.075, 0.075, 0.075); c.rotateZ(R(-0.4, 0.4)); o.forma('casa', M.loica, c, 18.74, y + h + 0.05, z, -Math.PI / 2 + R(-0.2, 0.2)); }
  C('casa', M.movel, 1.1, 0.7, 0.6, 11.9, 0.35, -16); C('casa', M.gesso, 0.95, 0.8, 0.45, 11.9, 1.1, -16); for (const q of [-1, 1]) C('casa', M.vermelho, 0.62, 0.04, 0.55, 11.9 + q * 0.25, 1.66, -16, { rz: -q * 0.62 }); for (let i = 0; i < 6; i++) C('casa', M.preto, 0.14, 0.18, 0.02, 11.6 + (i % 3) * 0.3, 0.92 + ((i / 3) | 0) * 0.34, -15.77); obstaculo(11.35, 12.45, -16.3, -15.7);
  mesa(15.8, -16.6, 1, 0.7, 0.55); for (const [x, z] of [[15.2, -15.8], [16.5, -15.9]]) { C('casa', M.movel, 0.32, 0.05, 0.32, x, 0.32, z); C('casa', M.movel, 0.28, 0.3, 0.28, x, 0.15, z); obstaculo(x - 0.16, x + 0.16, z - 0.16, z + 0.16, false); }
  // Sala dos espelhos: um labirinto de molduras altas
  for (const [x, z, v] of MOLDURAS) {
    const w = 1.7; C('casa', M.movel, v ? 0.1 : w, 2.5, v ? w : 0.1, x, 1.25, z); C('casa', M.vidro, v ? 0.12 : w - 0.2, 2.2, v ? w - 0.2 : 0.12, x, 1.27, z); obstaculo(x - (v ? 0.08 : w / 2), x + (v ? 0.08 : w / 2), z - (v ? w / 2 : 0.08), z + (v ? w / 2 : 0.08));
  }

  // Estufa: um tanque seco à luz da Lua, trepadeiras mortas e uma estátua sem cabeça
  for (const q of [-1, 1]) { C('casa', M.pedra, 2.2, 0.62, 0.22, 24.2, 0.31, -7 + q * 0.99); C('casa', M.pedra, 0.22, 0.62, 2.2, 24.2 + q * 0.99, 0.31, -7); } C('casa', M.preto, 1.8, 0.02, 1.8, 24.2, 0.3, -7); cilindro(M.pedra, 0.16, 0.12, 1.25, 24.2, 0.3, -7); cilindro(M.pedra, 0.12, 0.42, 0.14, 24.2, 1.5, -7); obstaculo(23.1, 25.3, -8.1, -5.9, false);
  for (const x of [23.75, 24.2, 24.65]) { C('casa', M.ferro, 0.04, 0.22, 0.04, x, 0.73, -5.98); o.forma('casa', M.ferro, new THREE.TorusGeometry(0.075, 0.012, 8, 20).rotateX(Math.PI / 2), x, 0.85, -5.98); }
  C('casa', M.pedra, 3.4, 0.5, 0.7, 27.2, 0.25, -11.62); C('casa', M.barro, 3.2, 0.04, 0.52, 27.2, 0.51, -11.62); obstaculo(25.5, 28.9, -11.97, -11.27, false);
  C('casa', M.pedra, 0.7, 0.5, 5, 28.62, 0.25, -7.2); C('casa', M.barro, 0.52, 0.04, 4.8, 28.62, 0.51, -7.2); obstaculo(28.27, 28.97, -9.7, -4.7, false);
  mesa(21.4, -2.5, 2.4, 0.75, 0.85); for (let i = 0; i < 6; i++) cilindro(M.barro, 0.05, 0.075, 0.14, 20.5 + i * 0.32, 0.86, -2.45 + R(-0.12, 0.12));
  cilindro(M.pedra, 0.42, 0.38, 0.3, 20.2, 0, -11.2); { const g = new THREE.LatheGeometry(new THREE.SplineCurve([[0.36, 0], [0.27, 0.5], [0.14, 0.95], [0.2, 1.3], [0.07, 1.45], [0.06, 1.52], [0.001, 1.5]].map((q) => new THREE.Vector2(...q))).getPoints(40), 60), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const an = Math.atan2(p.getX(i), p.getZ(i)), k = 1 + 0.08 * Math.max(0, 1 - p.getY(i)) * Math.sin(an * 13); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k * 0.8); } g.computeVertexNormals(); o.forma('casa', M.pedra, g, 20.2, 0.3, -11.2); } obstaculo(19.78, 20.62, -11.62, -10.78);
  const vaso = (x, z, e = 1) => { o.forma('casa', M.barro, new THREE.LatheGeometry(new THREE.SplineCurve([[0.001, 0], [0.17, 0], [0.24, 0.22], [0.25, 0.42], [0.17, 0.6], [0.23, 0.68], [0.2, 0.68], [0.14, 0.6]].map((q) => new THREE.Vector2(q[0] * e, q[1] * e))).getPoints(36), 28), x, 0, z); obstaculo(x - 0.24 * e, x + 0.24 * e, z - 0.24 * e, z + 0.24 * e, false); };
  vaso(28.4, -2.8, 1.15); vaso(20, -4, 1); vaso(26.6, -2.5, 0.8); vaso(2.32, -12); vaso(-2.32, -24);
  const trepadeira = (x, y, z, l, desvio) => { const c = new THREE.CatmullRomCurve3([V(x, y, z), V(x + desvio * 0.3, y - l * 0.3, z + R(-0.15, 0.15)), V(x - desvio * 0.2, y - l * 0.65, z + R(-0.2, 0.2)), V(x + desvio * 0.4, y - l, z)]); o.por('casa', M.ramo, new THREE.TubeGeometry(c, 18, 0.013, 5)); for (let i = 0; i < l * 7; i++) { const p = c.getPoint(R(0.08, 1)); o.por('casa', M.ramo, new THREE.SphereGeometry(0.06, 6, 5).scale(1, 0.12, 0.55).rotateZ(R(-1.2, 1.2)).rotateY(R(6)).translate(p.x + R(-0.05, 0.05), p.y, p.z + R(-0.05, 0.05))); } };
  for (let i = 0; i < 24; i++) trepadeira(R(19.9, 28.6), 4.6, R(-11.6, -2.4), R(0.7, 2.1), R(-0.7, 0.7));
  for (let i = 0; i < 13; i++) { const parede_ = i < 6; const x = parede_ ? 25.8 + i * 0.55 : 28.65, z = parede_ ? -11.65 : -9.3 + (i - 6) * 0.72; trepadeira(x, 0.5 + R(0.7, 1.5), z, R(0.5, 1), R(-0.5, 0.5)); }
  // Rouparia: filas de lençóis estendidos. Alguns têm gente atrás
  const estendido = (x, z, w, i) => { const g = new THREE.PlaneGeometry(w, 1.95, 36, 14), p = g.attributes.position; for (let k = 0; k < p.count; k++) { const b = 1 - (p.getY(k) + 0.975) / 1.95; p.setZ(k, Math.sin(p.getX(k) * 7 + i * 2) * 0.05 * (0.3 + b) + Math.sin(p.getX(k) * 17 + i) * 0.015); } g.computeVertexNormals(); o.forma('casa', M.pano, g, x, 1.14, z); obstaculo(x - w / 2, x + w / 2, z - 0.05, z + 0.05); };
  [[20.7, -14.7], [23.3, -14.7], [25.9, -14.7], [28.2, -14.7], [22, -17], [24.6, -17], [27.2, -17], [20.7, -19.4], [23.3, -19.4], [25.9, -19.4]].forEach(([x, z], i) => estendido(x, z, i === 3 ? 1.3 : 1.6, i));
  for (const z of [-14.7, -17, -19.4]) C('casa', M.ferro, 9.6, 0.012, 0.012, 24.2, 2.13, z);
  C('casa', M.movel, 0.6, 2.1, 1.5, 28.68, 1.05, -20.8); C('casa', M.madeira, 0.03, 1.8, 0.65, 28.37, 1.1, -20.45); C('casa', M.madeira, 0.03, 1.8, 0.65, 28.37, 1.1, -21.15); obstaculo(28.38, 29, -21.55, -20.05);
  o.forma('casa', M.soalho, new THREE.CylinderGeometry(0.42, 0.32, 0.55, 22, 1, true), 20, 0.28, -21.35); C('casa', M.pano, 0.6, 0.25, 0.6, 20, 0.45, -21.35, { redondo: 0.1 }); obstaculo(19.6, 20.4, -21.75, -20.95, false);
  mesa(20, -15.8, 0.55, 1.5, 0.82); C('casa', M.pano, 0.5, 0.04, 1.4, 20, 0.83, -15.8); C('casa', M.ferro, 0.13, 0.1, 0.24, 20, 0.9, -15.5); C('casa', M.ferro, 0.03, 0.03, 0.2, 20, 1, -15.5);
  C('casa', M.movel, 1.3, 0.55, 0.65, 28.2, 0.28, -12.9); C('casa', M.madeira, 1.36, 0.08, 0.7, 28.2, 0.59, -12.9); for (const q of [-0.45, 0.45]) C('casa', M.ferro, 0.05, 0.57, 0.67, 28.2 + q, 0.29, -12.9); obstaculo(27.5, 28.9, -13.25, -12.5, false);
  // Arquivo: corredores estreitos entre estantes de papéis
  for (const x of [21.9, 24.25, 26.6]) estante(x, -28.4, 0.5, 4.6);
  estante(19.62, -30.2, 0.42, 3); for (let i = 0; i < 4; i++) { C('casa', M.ferro, 0.45, 1.4, 0.6, 28.75, 0.7, -27.6 - i * 0.64); for (let k = 0; k < 4; k++) { C('casa', M.preto, 0.015, 0.29, 0.5, 28.52, 0.2 + k * 0.34, -27.6 - i * 0.64); C('casa', M.ouro, 0.03, 0.03, 0.12, 28.505, 0.24 + k * 0.34, -27.6 - i * 0.64); } } obstaculo(28.5, 29, -29.85, -27.28, false);
  mesa(28.1, -24.3, 0.85, 1.7, 0.8); C('casa', M.movel, 0.45, 0.06, 0.45, 27.1, 0.46, -24.3); C('casa', M.movel, 0.05, 0.65, 0.45, 26.9, 0.8, -24.3); obstaculo(26.86, 27.34, -24.54, -24.06, false);
  C('casa', M.madeira, 1.1, 0.5, 0.6, 20.2, 0.25, -22.9); C('casa', M.movel, 1.14, 0.1, 0.64, 20.2, 0.55, -22.9); obstaculo(19.6, 20.8, -23.25, -22.5, false);
  for (let i = 0; i < 34; i++) C('chao', M.papel, 0.21, 0.004, 0.29, R(20, 28.3), 0.004 + i * 0.0004, R(-31.5, -23), { ry: R(6) });
  // Cómoda dos espelhos e tábua solta
  C('casa', M.movel, 0.5, 0.95, 1.1, 11.28, 0.48, -26.6); for (let k = 0; k < 3; k++) for (const q of [-0.25, 0.25]) C('casa', M.ouro, 0.03, 0.03, 0.1, 11.55, 0.22 + k * 0.28, -26.6 + q); obstaculo(11, 11.55, -27.17, -26.03, false);
  C('casa', M.movel, 0.75, 0.02, 0.16, 11.5, 0.012, -31.4, { ry: 0.12 });

  // Castiçais fixos
  const castical = (x, y, z, n = 3) => { for (let i = 0; i < n; i++) { const a = (i - (n - 1) / 2) * 0.13, h = 0.16 + (i % 2) * 0.05; cilindro(M.ouro, 0.03, 0.02, 0.1, x + a, y + 0.02, z); cilindro(M.cera, 0.018, 0.016, h, x + a, y + 0.12, z); } C('casa', M.ouro, n * 0.13, 0.025, 0.08, x, y + 0.012, z); };
  castical(-2.4, 0.86, 3.25); castical(6.35, 0.8, -6.3);

  const grupos = o.fechar(cena);
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 32), M.xadrez); const uv = chao.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 2, uv.getY(i) * (32 / 2.6));
  chao.rotation.x = -Math.PI / 2; chao.position.set(0, 0, -16); chao.receiveShadow = true; cena.add(chao);

  // Portas trancadas, soltas do resto para se poderem abrir
  const portas = {};
  for (const t of TRANCADAS) {
    const g = new THREE.Group(), z = t.eixo === 'z'; const f = new THREE.Mesh(new THREE.BoxGeometry(z ? 1.4 : 0.09, 2.4, z ? 0.09 : 1.4), M.movel); f.castShadow = f.receiveShadow = true; g.add(f);
    for (const y of [-0.55, 0.55]) { const a = new THREE.Mesh(new THREE.BoxGeometry(z ? 1.05 : 0.13, 0.8, z ? 0.13 : 1.05), M.madeira); a.position.y = y; a.receiveShadow = true; g.add(a); }
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.05, 14, 10).scale(1, 1, 1), M.ouro); for (const q of [-1, 1]) { const n = m.clone(); n.position.set(z ? 0.55 : q * 0.09, -0.1, z ? q * 0.09 : 0.55); g.add(n); }
    g.position.set(t.x, 1.2, t.z); cena.add(g); trancar(t); portas[t.id] = g;
  }

  const paineis = {}, lista = Object.keys(LUGAR_PAINEL);
  for (const [i, n] of lista.entries()) {
    const l = LUGAR_PAINEL[n], p = new Painel(+n || 0, qualidade === 'baixa' ? 768 : 1280);
    p.textura = new THREE.CanvasTexture(p.canvas); p.textura.colorSpace = THREE.SRGBColorSpace; p.textura.anisotropy = 8;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(3.68, 1.84), new THREE.MeshStandardMaterial({ map: p.textura, bumpMap: p.textura, bumpScale: 0.5, roughness: 0.27 }));
    m.position.set(l.x, 1.24, l.z); m.rotation.y = (-l.lado * Math.PI) / 2; m.receiveShadow = true; cena.add(m); paineis[n] = { painel: p, mesh: m, ...l };
    progresso((i + 1) / lista.length); await esperar();
  }

  // Reflexo no mármore: a galeria repetida por baixo de um chão quase opaco
  if (qualidade !== 'baixa') {
    M.xadrez.transparent = true; M.xadrez.opacity = 0.8;
    const espelho = new THREE.Group(); espelho.scale.y = -1; espelho.add(grupos.galeria.clone(), ...Object.values(paineis).map((p) => p.mesh.clone()));
    espelho.traverse((m) => { m.castShadow = false; }); cena.add(espelho); cena.userData.espelho = espelho;
  }
  for (let i = 0; i < 8; i++) { const z = -2 - 4 * i, de = V(-2.62, 3.7, z); cena.add(feixe(de, de.clone().addScaledVector(LUA, -5.9), 0.62, 0.8, '#7f9fee', 0.15)); }
  return { paineis, panoMesh, grupos, portas };
};
