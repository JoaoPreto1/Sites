import * as THREE from 'three';
import { tela, R, semear } from './util.js';

// Os três monstros vêm já esculpidos num ficheiro. Aqui ganham materiais, olhos, véus e movimento.
const V = (a) => new THREE.Vector3(...a);
const MATERIAIS = {
  loica: { roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.08, side: THREE.DoubleSide }, pele: { roughness: 0.42, clearcoat: 0.45, clearcoatRoughness: 0.35 }, molhado: { roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.2 },
  pano: { roughness: 0.95, side: THREE.DoubleSide }, cabelo: { roughness: 0.36 },
};
const texOlho = (cor, pup) => { const t = new THREE.CanvasTexture(tela(256, 128, (g) => {
  g.fillStyle = '#cfc3ae'; g.fillRect(0, 0, 256, 128); g.strokeStyle = 'rgba(120,20,14,.55)';
  for (let i = 0; i < 40; i++) { g.lineWidth = R(0.4, 1.4); let x = 64 + R(-55, 55), y = 64 + R(-55, 55); g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 4; k++) g.lineTo((x += (64 - x) * 0.18 + R(-3.5, 3.5)), (y += (64 - y) * 0.18 + R(-3.5, 3.5))); g.stroke(); }
  g.fillStyle = cor; g.beginPath(); g.arc(64, 64, 15, 0, 7); g.fill(); g.strokeStyle = '#1c2426'; g.lineWidth = 2; g.stroke(); g.fillStyle = '#020202'; g.beginPath(); g.arc(64, 64, 15 * pup, 0, 7); g.fill();
})); t.colorSpace = THREE.SRGBColorSpace; return t; };

export const lerMonstro = async (nome) => {
  const r = await fetch(`/jogo/monstros/${nome}.bin`); if (!r.ok) throw new Error(`Falta o modelo ${nome}`);
  const b = await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(), nj = new DataView(b).getUint32(0, true), cab = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, nj))); let o = 4 + nj;
  const tirar = (T, n) => { const a = new T(b, o, n); o += a.byteLength; o += (4 - (o % 4)) % 4; return a; };
  cab.geos = cab.lotes.map(({ mat, n, i, min, max }) => {
    const di = tirar(Int32Array, i), dp = tirar(Uint16Array, n * 3), dn = tirar(Int8Array, n * 3), dc = tirar(Uint8Array, n * 3), si = tirar(Uint8Array, n * 4), sw = tirar(Uint8Array, n * 4), idx = new Uint32Array(i), pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), cor = new Float32Array(n * 3);
    let a = 0; for (let k = 0; k < i; k++) idx[k] = a += di[k];
    for (let e = 0; e < 3; e++) { a = 0; for (let k = 0; k < n; k++) { a = (a + dp[e * n + k]) & 65535; pos[k * 3 + e] = min[e] + (a / 65535) * (max[e] - min[e]); nor[k * 3 + e] = dn[e * n + k] / 127; cor[k * 3 + e] = (dc[e * n + k] / 255) ** 2; } }
    const g = new THREE.BufferGeometry(); g.setIndex(new THREE.BufferAttribute(idx, 1)); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.BufferAttribute(cor, 3)); g.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4, true)); return { g, mat };
  });
  return cab;
};
const prender = (g, i) => { const n = g.attributes.position.count, a = new Uint8Array(n * 4), w = new Uint8Array(n * 4); for (let k = 0; k < n; k++) { a[k * 4] = i; w[k * 4] = 255; } g.setAttribute('skinIndex', new THREE.BufferAttribute(a, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(w, 4, true)); return g; };

// Véus: a noiva tem-no rasgado e branco, a viúva preto e de renda
const VEUS = {
  noiva: () => {
    const g = new THREE.CylinderGeometry(0.1, 0.36, 1.35, 60, 30, true, Math.PI * 0.56, Math.PI * 0.88), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getX(i), p.getZ(i)), h = 1 - (p.getY(i) + 0.675) / 1.35, k = 1 + 0.09 * h * Math.sin(a * 17); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); } g.computeVertexNormals(); g.translate(-0.01, 1.22, -0.02);
    const a = tela(256, 512, (c) => { c.fillStyle = '#ddd'; c.fillRect(0, 0, 256, 512); c.fillStyle = '#000'; for (let i = 0; i < 46; i++) { c.beginPath(); c.ellipse(R(256), R(140, 512), R(2, 13), R(6, 48), R(-0.5, 0.5), 0, 7); c.fill(); } for (let x = 0; x < 256; x += 7) c.fillRect(x, 512 - R(150), 7, 150); });
    return [g, new THREE.MeshStandardMaterial({ color: '#9d9a8d', roughness: 1, side: THREE.DoubleSide, transparent: true, opacity: 0.62, alphaMap: new THREE.CanvasTexture(a), alphaTest: 0.12 }), 'tronco'];
  },
  viuva: () => {
    const g = new THREE.LatheGeometry(new THREE.SplineCurve([[0.001, 0.215], [0.08, 0.2], [0.125, 0.12], [0.15, 0], [0.185, -0.25], [0.25, -0.62], [0.31, -1]].map((q) => new THREE.Vector2(...q))).getPoints(36), 90, Math.PI * 0.2, Math.PI * 1.6), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getX(i), p.getZ(i)), h = Math.max(0, (0.2 - p.getY(i)) / 1.2), k = 1 + 0.13 * h * Math.sin(a * 13) + 0.05 * h * Math.sin(a * 31); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k * 0.95); } g.computeVertexNormals(); g.rotateX(0.08); g.translate(0, 2.3, 0.05);
    const a = tela(1024, 1024, (c) => { c.fillStyle = '#8a8a8a'; c.fillRect(0, 0, 1024, 1024); c.strokeStyle = '#fff'; c.lineWidth = 1.2; for (let i = -1024; i < 1024; i += 11) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i + 1024, 1024); c.moveTo(i + 1024, 0); c.lineTo(i, 1024); c.stroke(); } c.fillStyle = '#000'; for (let i = 0; i < 60; i++) { c.beginPath(); c.ellipse(R(1024), R(420, 1020), R(4, 26), R(12, 102), R(-0.5, 0.5), 0, 7); c.fill(); } for (let x = 0; x < 1024; x += 9) c.fillRect(x, 1024 - R() ** 2 * 330, 9, 330); });
    return [g, new THREE.MeshStandardMaterial({ color: '#0b0a0e', roughness: 0.9, side: THREE.DoubleSide, alphaMap: new THREE.CanvasTexture(a), alphaTest: 0.3, transparent: true, opacity: 0.96 }), 'cabelo'];
  },
};

export class Monstro {
  constructor(cena, nome, cab, reflete = false) {
    if (!cab.pecas) semear(77); this.nome = nome; this.corpo = new THREE.Group(); this.o = {}; this.base = {}; const ossos = [], lugar = {};
    for (const [k, pai, p] of cab.ossos) { const b = new THREE.Bone(); b.name = k; lugar[k] = p; b.position.set(...(pai ? p.map((v, i) => v - lugar[pai][i]) : p)); (pai ? this.o[pai] : this.corpo).add(b); this.o[k] = b; this.base[k] = b.position.clone(); ossos.push(b); }
    this.corpo.updateMatrixWorld(true); this.esqueleto = new THREE.Skeleton(ossos); const ids = cab.ossos.map((q) => q[0]);
    // Vários monstros do mesmo ficheiro partilham malhas e materiais
    this.malhas = (cab.pecas ??= this.vestir(nome, cab, ids)).map(([g, m]) => { const s = new THREE.SkinnedMesh(g, m); s.castShadow = s.receiveShadow = true; s.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 1.1, 0), 1.75); this.corpo.add(s); s.bind(this.esqueleto, new THREE.Matrix4()); return s; });
    cena.add(this.corpo);
    // No chão polido vê-se de pernas para o ar: as mesmas malhas e o mesmo esqueleto, espelhados
    if (reflete) { this.reflexo = new THREE.Group(); this.reflexo.scale.y = -1; for (const s of this.malhas) { const c = new THREE.SkinnedMesh(s.geometry, s.material); c.bindMode = THREE.DetachedBindMode; c.bind(this.esqueleto, new THREE.Matrix4()); c.frustumCulled = false; this.reflexo.add(c); } this.reflexo.visible = false; cena.add(this.reflexo); }
    this.t = 0; this.fase = 0; this.abre = 0; this.corpo.visible = false;
  }
  vestir(nome, cab, ids) {
    const pecas = cab.geos.map(({ g, mat }) => [g, new THREE.MeshPhysicalMaterial({ vertexColors: true, ...MATERIAIS[mat], ...(mat === 'loica' ? cab.loica : null) })]);
    for (const e of cab.olhos) { const t = texOlho(e.cor, e.pup); pecas.push([prender(new THREE.SphereGeometry(e.r, 24, 18).applyQuaternion(new THREE.Quaternion(...e.q)).translate(...e.p), ids.indexOf(e.osso)), new THREE.MeshPhysicalMaterial({ map: t, roughness: 0.12, clearcoat: 1, emissive: '#2c241d', emissiveMap: t })]); }
    for (const e of cab.luzes) pecas.push([prender(new THREE.SphereGeometry(e.r * 1.3, 10, 8).translate(...e.p), ids.indexOf(e.osso)), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.9, 1.5) })]);
    if (VEUS[nome]) { const [g, m, k] = VEUS[nome](); pecas.push([prender(g, ids.indexOf(k)), m]); }
    return pecas;
  }
  rodar(osso, x = 0, y = 0, z = 0) { this.o[osso]?.rotation.set(x, y, z); }
  // Roda um osso até apontar para um ponto do próprio corpo (coordenadas do modelo)
  alturaCara() { this.corpo.updateMatrixWorld(true); return this.o.cabeca.getWorldPosition(new THREE.Vector3()).y - this.corpo.position.y + ({ noiva: 0.1, viuva: 0.05, avesso: -0.1 }[this.nome] ?? 0); }
  olharPara(x, z) { this.corpo.rotation.y = Math.atan2(x - this.x, z - this.z); }
  refletir(ver) { if (this.reflexo) this.reflexo.visible = ver && this.corpo.visible; }
}

// A Noiva: parada enquanto a vês. Cada vez que voltas a olhar, está noutra pose e com a cara mais aberta.
export class Noiva extends Monstro {
  constructor(cena, cab, reflete, dados) {
    super(cena, 'noiva', cab, reflete);
    Object.assign(this, { copia: false, jeito: 0, tipo: 'noiva', painel: 2, zona: null, casa: [17, -10.6], x: 17, z: -10.6, veloz: 1, ativa: false, mexe: false, vista: false, graca: 1, desde: 0, espera: 0, olhada: 0, fora: 0, susto: 0, cara: 1.74, ...dados }); this.pose(0); this.expressao(0);
  }
  pose(n) {
    this.atual = n; const P = [
      { tronco: [0, 0, 0], bracoE: [0, 0, 0], anteE: [0, 0, 0], bracoD: [0.5, 0, 0], anteD: [0.5, 0, 0], cab: [0.1, 0, 0.12] },
      { tronco: [0.13, 0.12, 0.05], bracoE: [-0.75, 0, -0.1], anteE: [-0.35, 0, 0.1], bracoD: [0.25, 0, 0.1], anteD: [0.2, 0, 0], cab: [-0.05, 0.1, -0.35] },
      { tronco: [0.24, 0, 0], bracoE: [-1.25, 0.1, 0.12], anteE: [-0.5, 0, 0.1], bracoD: [-0.55, 0, -0.1], anteD: [-0.4, 0, 0], cab: [-0.22, 0, 0.3] },
    ][n]; for (const k of ['tronco', 'bracoE', 'anteE', 'bracoD', 'anteD']) this.rodar(k, ...P[k]); this.cab = [P.cab[0], P.cab[1] + this.jeito * 0.3, P.cab[2] + this.jeito * 0.35]; this.expressao(this.abre, this.tomba ?? 0, this.ergue ?? 0);
  }
  expressao(abre, tomba = 0, ergue = 0) {
    this.abre = abre; this.tomba = tomba; this.ergue = ergue; const k = 0.03 + abre * 0.42, c = this.cab ?? [0, 0, 0]; this.rodar('cabeca', c[0] + ergue, c[1], c[2] + tomba);
    for (const [q, s] of [['metadeE', -1], ['metadeD', 1]]) { this.rodar(q, 0, s * k, -s * k * 0.55); this.o[q].position.copy(this.base[q]).add(V([s * (0.003 + abre * 0.034), 0, 0])); }
  }
  por(x, z) { this.x = x; this.z = z; this.desde = 0; this.olhada = 0; this.corpo.position.set(x, 0, z); }
  acordar(x = this.casa[0], z = this.casa[1], espera = 1.5) { this.ativa = true; this.espera = espera; this.por(x, z); this.pose(0); this.corpo.visible = true; }
  adormecer() { this.ativa = false; this.mexe = false; this.corpo.visible = false; }
}

// O Avesso: nunca pára quieto. As patas andam aos pares cruzados e a cabeça procura o som.
export class Avesso extends Monstro {
  constructor(cena, cab) { super(cena, 'avesso', cab); this.x = this.z = 0; this.anda = 0; }
  // v: metros por segundo. alerta: 0 a 1
  animar(dt, v, alerta) {
    this.t += dt; this.anda += (Math.min(1, v / 1.2) - this.anda) * Math.min(1, dt * 7); this.fase += dt * (2.2 + v * 4.6) * (v > 0.05 ? 1 : 0); const a = this.anda, T = this.t;
    [['bracoE', 'anteE', 'maoE', 0, 1], ['pernaD', null, null, 0, 0], ['bracoD', 'anteD', 'maoD', Math.PI, 1], ['coxaE', 'pernaE', 'peE', Math.PI + 0.5, -1], ['coxaD', 'pernaD', 'peD', 0.5, -1]].forEach(([c, m, p, f, s]) => {
      if (!m) return; const w = this.fase + f, passo = Math.sin(w) * 0.34 * a, sobe = Math.max(0, Math.cos(w)) * a, q = c.endsWith('E') ? -1 : 1; this.rodar(c, -passo * 0.9, 0, q * sobe * 0.32); this.rodar(m, passo * 0.35 - sobe * 0.22 * s, 0, -q * sobe * 0.2); this.rodar(p, passo * 0.5, 0, -q * sobe * 0.1);
    });
    this.o.tronco.position.y = this.base.tronco.y + Math.sin(this.fase * 2) * 0.025 * a + Math.sin(T * 1.7) * 0.008 - alerta * 0.05; this.rodar('tronco', Math.sin(this.fase * 2) * 0.03 * a, Math.sin(this.fase) * 0.07 * a, Math.sin(this.fase) * 0.05 * a);
    // Parado, a cabeça vai aos solavancos de um lado para o outro, à escuta
    const degrau = Math.floor(T * 1.6), alvo = (Math.sin(degrau * 12.9898) * 43758.5453 % 1) * (1 - a * 0.7); this.vira = (this.vira ?? 0) + (alvo - (this.vira ?? 0)) * Math.min(1, dt * 16); this.rodar('pescoco', Math.sin(T * 1.3) * 0.08 - alerta * 0.25, this.vira * 0.9, this.vira * 0.4); this.rodar('cabeca', alerta * 0.2 + Math.sin(T * 23) * 0.03 * alerta, this.vira * 0.5, this.vira * 0.5);
  }
}

// A Viúva: desliza. Os braços sobem quando vê a tua luz e a cabeça inclina-se para ti.
export class Viuva extends Monstro {
  constructor(cena, cab) {
    super(cena, 'viuva', cab); this.x = this.z = 0; this.alcance = 0; this.u = { value: 0 };
    // A bainha do vestido ondula como se estivesse dentro de água
    for (const s of this.malhas) if (s.material.roughness > 0.8) { s.material.onBeforeCompile = (sh) => { sh.uniforms.uT = this.u; sh.vertexShader = `uniform float uT;\n${sh.vertexShader}`.replace('#include <begin_vertex>', '#include <begin_vertex>\n float hv=clamp((1.5-position.y)/1.5,0.,1.);transformed.x+=sin(uT*1.6+position.y*4.+position.z*5.)*.05*hv*hv;transformed.z+=cos(uT*1.3+position.y*3.+position.x*5.)*.06*hv*hv-.1*hv*hv;'); }; }
  }
  animar(dt, v, alerta) {
    this.t += dt; this.u.value = this.t; const T = this.t; this.alcance += (alerta - this.alcance) * Math.min(1, dt * 2.6); const k = this.alcance, r = Math.sin(T * 0.9) * 0.05;
    this.o.raiz.position.y = 0.03 + Math.sin(T * 1.4) * 0.025; this.rodar('tronco', 0.04 + k * 0.2 + Math.min(0.12, v * 0.05), 0, r * 0.5);
    this.rodar('bracoE', -k * 1.1 + r, 0, k * 0.05); this.rodar('anteE', -k * 0.35, 0, 0); this.rodar('maoE', -k * 0.5 + Math.sin(T * 2.3) * 0.1, 0, 0); this.rodar('bracoD', 0.75 - k * 0.85 - r, 0, 0); this.rodar('anteD', 0.45 - k * 0.5, 0, 0); this.rodar('maoD', Math.sin(T * 2.1 + 1) * 0.12, 0, 0);
    const tomba = -0.2 + Math.sin(T * 0.7) * 0.16; this.rodar('cabeca', -k * 0.12, Math.sin(T * 0.5) * 0.25 * (1 - k), tomba + (k > 0.8 ? Math.sin(T * 31) * 0.02 : 0)); this.rodar('cabelo', 0, 0, tomba * 0.25);
  }
}
