// Esculpe os monstros, prende-os ao esqueleto e guarda-os comprimidos, prontos a carregar
import * as THREE from 'three';
import { gzipSync } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';
import { noiva, avesso, viuva } from './esculturas.js';

const CORES = { molhado: [0.46, 0.35, 0.19], cabelo: [0.006, 0.005, 0.005], pele: [0.5, 0.5, 0.5], pano: [0.02, 0.02, 0.02], loica: [0.8, 0.8, 0.8] };
const seg = (p, a, b) => { const v = b.map((q, i) => q - a[i]), w = p.map((q, i) => q - a[i]), l = v.reduce((s, q) => s + q * q, 0) || 1, h = Math.max(0, Math.min(1, v.reduce((s, q, i) => s + q * w[i], 0) / l)); return Math.hypot(...w.map((q, i) => q - v[i] * h)); };
const pasta = new URL('../public/jogo/monstros/', import.meta.url); mkdirSync(pasta, { recursive: true });

for (const [nome, fazer] of Object.entries({ noiva, 'noiva-leve': () => noiva(1.6), avesso, viuva })) {
  const t0 = Date.now(), G = fazer(), esq = G.userData.esqueleto, ids = Object.keys(esq), lotes = {}, olhos = [], luzes = []; G.updateMatrixWorld(true);
  G.traverse((o) => {
    let dono = o; while (dono && !dono.userData.osso) dono = dono.parent; const osso = dono?.userData.osso ?? 'raiz';
    if (o.userData.olho) { const q = new THREE.Quaternion(), p = new THREE.Vector3(), s = new THREE.Vector3(); o.matrixWorld.decompose(p, q, s); olhos.push({ ...o.userData.olho, r: o.userData.olho.r * s.x, p: p.toArray(), q: q.toArray(), osso }); }
    if (o.userData.luz) { const p = new THREE.Vector3().setFromMatrixPosition(o.matrixWorld); luzes.push({ p: p.toArray(), r: o.userData.luz, osso }); }
    if (!o.isMesh) return; const g = o.geometry.clone().applyMatrix4(o.matrixWorld), l = (lotes[o.userData.mat] ??= { pos: [], nor: [], cor: [], si: [], sw: [], idx: [] }), base = l.pos.length / 3, P = g.attributes.position, N = g.attributes.normal, C = g.attributes.color;
    for (let i = 0; i < P.count; i++) {
      const p = [P.getX(i), P.getY(i), P.getZ(i)]; l.pos.push(...p); l.nor.push(N.getX(i), N.getY(i), N.getZ(i)); l.cor.push(...(C ? [C.getX(i), C.getY(i), C.getZ(i)] : CORES[o.userData.mat]));
      if (typeof osso === 'string') { l.si.push(ids.indexOf(osso), 0, 0, 0); l.sw.push(255, 0, 0, 0); continue; }
      const w = {}; for (const [k, a, b, r] of osso) w[k] = Math.max(w[k] ?? 0, 1 / (Math.max(0, seg(p, a, b) - r) + 0.01) ** 4);
      const m = Object.entries(w).sort((a, b) => b[1] - a[1]).slice(0, 4), t = m.reduce((s, q) => s + q[1], 0), v = m.map((q) => Math.round((q[1] / t) * 255)); while (v.length < 4) v.push(0); v[0] += 255 - v.reduce((a, b) => a + b); l.si.push(...[0, 1, 2, 3].map((k) => (m[k] ? ids.indexOf(m[k][0]) : 0))); l.sw.push(...v);
    }
    const I = g.index ? g.index.array : Array.from({ length: P.count }, (_, i) => i); for (const i of I) l.idx.push(i + base);
  });
  const partes = [], cab = { ossos: ids.map((k) => [k, esq[k][0], esq[k][1]]), olhos, luzes, lotes: [] };
  for (const [mat, l] of Object.entries(lotes)) {
    const n = l.pos.length / 3, min = [0, 1, 2].map((k) => { let m = 1e9; for (let i = k; i < l.pos.length; i += 3) m = Math.min(m, l.pos[i]); return m; }), max = [0, 1, 2].map((k) => { let m = -1e9; for (let i = k; i < l.pos.length; i += 3) m = Math.max(m, l.pos[i]); return m; });
    // Eixo a eixo e por diferenças: assim comprime muito melhor
    const pos = new Uint16Array(n * 3), nor = new Int8Array(n * 3), cor = new Uint8Array(n * 3), idx = new Int32Array(l.idx.length); let ant = 0;
    for (let k = 0; k < 3; k++) { ant = 0; for (let i = 0; i < n; i++) { const v = Math.round(((l.pos[i * 3 + k] - min[k]) / (max[k] - min[k] || 1)) * 65535); pos[k * n + i] = v - ant; ant = v; nor[k * n + i] = Math.round(Math.max(-1, Math.min(1, l.nor[i * 3 + k])) * 127); cor[k * n + i] = Math.round(Math.sqrt(Math.max(0, Math.min(1, l.cor[i * 3 + k]))) * 255); } }
    ant = 0; for (let i = 0; i < idx.length; i++) { idx[i] = l.idx[i] - ant; ant = l.idx[i]; }
    cab.lotes.push({ mat, n, i: idx.length, min, max }); for (const a of [idx, pos, nor, cor, new Uint8Array(l.si), new Uint8Array(l.sw)]) { partes.push(Buffer.from(a.buffer)); const f = (4 - (a.byteLength % 4)) % 4; if (f) partes.push(Buffer.alloc(f)); }
  }
  let j = Buffer.from(JSON.stringify(cab)); j = Buffer.concat([j, Buffer.alloc((4 - (j.length % 4)) % 4, 32)]); const t = Buffer.alloc(4); t.writeUInt32LE(j.length);
  const z = gzipSync(Buffer.concat([t, j, ...partes]), { level: 9 }); writeFileSync(new URL(`${nome}.bin`, pasta), z);
  console.log(nome, `${Math.round((Date.now() - t0) / 1000)} s`, cab.lotes.map((l) => `${l.mat} ${Math.round(l.i / 3000)}k tri`).join(', '), `${Math.round(z.length / 1024)} kB`);
}
