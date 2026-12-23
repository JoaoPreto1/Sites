// Gera o cérebro: superfície com dobras, zonas, vasos e fios. Corre com `npm run modelo`.
// Tudo sai de fórmulas; não há modelos 3D descarregados.
import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';

const SAIDA = fileURLToPath(new URL('../public/dados/', import.meta.url));
const ESCALA = 28000; // coordenadas guardadas em inteiros de 16 bits
const NIVEL_PADRAO = 6; // malha onde as dobras se formam
const NIVEL_FINO = 8; // malha onde se calcula o relevo

// ---------- números ao acaso, sempre iguais
let semente = 7;
const acaso = () => (semente = (semente * 1664525 + 1013904223) >>> 0) / 4294967296;
const tabela = new Uint8Array(512);
{
  const p = [...Array(256).keys()];
  for (let i = 255; i > 0; i--) { const j = (acaso() * (i + 1)) | 0; [p[i], p[j]] = [p[j], p[i]]; }
  for (let i = 0; i < 512; i++) tabela[i] = p[i & 255];
}
const limitar = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const suave = (a, b, v) => { v = limitar((v - a) / (b - a)); return v * v * (3 - 2 * v); };
const canto = (x, y, z) => tabela[tabela[tabela[x & 255] + (y & 255)] + (z & 255)] / 127.5 - 1;
function ruido(x, y, z) {
  const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z);
  const f = (t) => t * t * (3 - 2 * t), l = (a, b, t) => a + (b - a) * t;
  const u = f(x - X), v = f(y - Y), w = f(z - Z);
  const face = (k) => l(l(canto(X, Y, k), canto(X + 1, Y, k), u), l(canto(X, Y + 1, k), canto(X + 1, Y + 1, k), u), v);
  return l(face(Z), face(Z + 1), w);
}

// ---------- icosfera: os vértices de um nível são sempre os primeiros do nível seguinte
function icosfera(nivel) {
  const t = (1 + Math.sqrt(5)) / 2;
  const v = [-1, t, 0, 1, t, 0, -1, -t, 0, 1, -t, 0, 0, -1, t, 0, 1, t, 0, -1, -t, 0, 1, -t, t, 0, -1, t, 0, 1, -t, 0, -1, -t, 0, 1];
  let f = [0, 11, 5, 0, 5, 1, 0, 1, 7, 0, 7, 10, 0, 10, 11, 1, 5, 9, 5, 11, 4, 11, 10, 2, 10, 7, 6, 7, 1, 8, 3, 9, 4, 3, 4, 2, 3, 2, 6, 3, 6, 8, 3, 8, 9, 4, 9, 5, 2, 4, 11, 6, 2, 10, 8, 6, 7, 9, 8, 1];
  const normalizar = (i) => { const l = Math.hypot(v[i], v[i + 1], v[i + 2]); v[i] /= l; v[i + 1] /= l; v[i + 2] /= l; };
  for (let i = 0; i < v.length; i += 3) normalizar(i);
  const pais = [];
  for (let s = 0; s < nivel; s++) {
    const mapa = new Map(), g = [], novos = [];
    const meio = (a, b) => {
      const k = a < b ? a * 4194304 + b : b * 4194304 + a;
      let r = mapa.get(k);
      if (r === undefined) {
        r = v.length / 3;
        v.push(v[a * 3] + v[b * 3], v[a * 3 + 1] + v[b * 3 + 1], v[a * 3 + 2] + v[b * 3 + 2]);
        normalizar(r * 3); mapa.set(k, r); novos.push([r, a, b]);
      }
      return r;
    };
    for (let i = 0; i < f.length; i += 3) {
      const [a, b, c] = [f[i], f[i + 1], f[i + 2]], x = meio(a, b), y = meio(b, c), z = meio(c, a);
      g.push(a, x, z, b, y, x, c, z, y, x, y, z);
    }
    f = g; pais.push(novos);
  }
  return { v, f, pais, n: v.length / 3 };
}
function vizinhos(n, f) {
  const s = Array.from({ length: n }, () => new Set());
  for (let i = 0; i < f.length; i += 3) {
    const [a, b, c] = [f[i], f[i + 1], f[i + 2]];
    s[a].add(b).add(c); s[b].add(a).add(c); s[c].add(a).add(b);
  }
  const o = new Int32Array(n + 1), l = [];
  s.forEach((q, i) => { l.push(...q); o[i + 1] = l.length; });
  return { o, l: Int32Array.from(l) };
}
function normais(p, f) {
  const n = new Float32Array(p.length);
  for (let i = 0; i < f.length; i += 3) {
    const a = f[i] * 3, b = f[i + 1] * 3, c = f[i + 2] * 3;
    const x = p[b] - p[a], y = p[b + 1] - p[a + 1], z = p[b + 2] - p[a + 2];
    const X = p[c] - p[a], Y = p[c + 1] - p[a + 1], Z = p[c + 2] - p[a + 2];
    for (const j of [a, b, c]) { n[j] += y * Z - z * Y; n[j + 1] += z * X - x * Z; n[j + 2] += x * Y - y * X; }
  }
  for (let i = 0; i < n.length; i += 3) { const l = Math.hypot(n[i], n[i + 1], n[i + 2]) || 1; n[i] /= l; n[i + 1] /= l; n[i + 2] /= l; }
  return n;
}

// ---------- forma de um hemisfério (x para fora, y para cima, z para a frente)
const unir = (a, b, k) => { const q = limitar(0.5 + (0.5 * (b - a)) / k); return b + (a - b) * q - k * q * (1 - q); };
const cortar = (a, b, k) => -unir(-a, -b, k);
const elipsoide = (x, y, z, a, b, c) => {
  const k = Math.hypot(x / a, y / b, z / c), m = Math.hypot(x / a / a, y / b / b, z / c / c) || 1e-6;
  return (k * (k - 1)) / m;
};
function capsula(x, y, z, a, b, ra, rb) {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], q = [x - a[0], y - a[1], z - a[2]];
  const t = limitar((q[0] * d[0] + q[1] * d[1] + q[2] * d[2]) / (d[0] ** 2 + d[1] ** 2 + d[2] ** 2));
  return Math.hypot(q[0] - d[0] * t, q[1] - d[1] * t, q[2] - d[2] * t) - (ra + (rb - ra) * t);
}
function hemisferio(x, y, z) {
  let d = elipsoide(x - 0.03, y - 0.1, z - 0.02, 0.63, 0.56, 0.86);
  d = cortar(d, -(y + 0.25 - 0.1 * suave(0.2, 0.8, z)), 0.16); // base
  d = unir(d, elipsoide(x - 0.2, y + 0.04, z + 0.52, 0.35, 0.34, 0.37), 0.12); // lobo occipital
  d = unir(d, capsula(x, y, z, [0.42, -0.27, 0.31], [0.43, -0.17, -0.4], 0.17, 0.205), 0.05); // lobo temporal
  return cortar(d, -(x - 0.022), 0.045); // face interior
}
const CENTRO = [0.3, -0.02, -0.02];
function raio(dx, dy, dz) {
  const em = (r) => hemisferio(CENTRO[0] + dx * r, CENTRO[1] + dy * r, CENTRO[2] + dz * r);
  let a = 0, b = 1.4;
  for (let r = 1.4; r > 0; r -= 0.02) if (em(r) < 0) { a = r; b = r + 0.02; break; }
  for (let i = 0; i < 16; i++) { const m = (a + b) / 2; if (em(m) < 0) a = m; else b = m; }
  return a;
}
// sulcos principais, que ficam sempre no mesmo sítio
const SULCOS = {
  lateral: { l: [[0.5, -0.17, 0.5], [0.6, -0.1, 0.25], [0.62, 0, -0.05], [0.58, 0.12, -0.3]], f: 1.6, w: 0.035 },
  central: { l: [[0.06, 0.66, -0.1], [0.35, 0.55, -0.02], [0.55, 0.3, 0.07], [0.62, 0.06, 0.14]], f: 1.1, w: 0.028 },
  precentral: { l: [[0.1, 0.63, 0.12], [0.4, 0.5, 0.18], [0.57, 0.25, 0.25]], f: 0.7, w: 0.026 },
  poscentral: { l: [[0.1, 0.62, -0.3], [0.4, 0.5, -0.22], [0.58, 0.25, -0.13]], f: 0.7, w: 0.026 },
  temporal: { l: [[0.55, -0.32, 0.4], [0.6, -0.24, 0.05], [0.58, -0.13, -0.4]], f: 0.8, w: 0.026 },
  parietooccipital: { l: [[0.05, 0.5, -0.62], [0.4, 0.3, -0.6]], f: 0.6, w: 0.026 },
};
const aLinha = (p, l) => { let m = 9; for (let i = 0; i + 1 < l.length; i++) m = Math.min(m, capsula(...p, l[i], l[i + 1], 0, 0)); return m; };

// Dobras: equação de Swift-Hohenberg resolvida na própria malha. Forma cristas de largura quase constante.
function dobrar(malha, base, u, tempo) {
  const { n, f } = malha, A = vizinhos(n, f), K = ((2 * Math.PI) / 0.118) ** 2;
  const D = new Float32Array(n), F = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const p = [base[i * 3], base[i * 3 + 1], base[i * 3 + 2]];
    let e = 0;
    for (let k = A.o[i]; k < A.o[i + 1]; k++) { const j = A.l[k] * 3; e += (base[j] - p[0]) ** 2 + (base[j + 1] - p[1]) ** 2 + (base[j + 2] - p[2]) ** 2; }
    D[i] = 4 / Math.max(e, 1e-7);
    const torto = [p[0] + 0.05 * ruido(p[0] * 6, p[1] * 6, p[2] * 6), p[1] + 0.05 * ruido(p[1] * 6, p[2] * 6 + 9, p[0] * 6), p[2] + 0.05 * ruido(p[2] * 6 + 3, p[0] * 6, p[1] * 6)];
    for (const s of Object.values(SULCOS)) F[i] -= s.f * Math.exp(-((aLinha(torto, s.l) / s.w) ** 2));
  }
  const teto = Float32Array.from(D).sort()[n >> 1] * 1.8;
  for (let i = 0; i < n; i++) D[i] = Math.min(D[i], teto);
  const a = new Float32Array(n), b = new Float32Array(n);
  const passo = (x, y) => { for (let i = 0; i < n; i++) { let q = 0; for (let k = A.o[i]; k < A.o[i + 1]; k++) q += x[A.l[k]] - x[i]; y[i] = x[i] + (D[i] * q) / K; } };
  const dt = 1.5 / (((teto * 9) / K) ** 2 + 1), voltas = Math.ceil(tempo / dt);
  for (let q = 0; q < voltas; q++) {
    passo(u, a); passo(a, b);
    const g = q < voltas * 0.6 ? 1 : 0.4;
    for (let i = 0; i < n; i++) { const x = u[i]; u[i] = x + dt * (0.75 * x - b[i] - x * x * x + 0.25 * x * x + F[i] * g); }
  }
  return u;
}

// 0 pré-frontal, 1 motor, 2 parietal, 3 visual, 4 auditivo, 5 linguagem, 6 temporal medial (hipocampo)
function zona(x, y, z) {
  const frente = z - (0.02 + 0.11 * (0.66 - y) - 0.1);
  if (z < -0.56 + 0.12 * (y - 0.1)) return 3;
  if (y <= -0.17 + (0.5 - z) * 0.36 && y < 0.1) return x < 0.3 || y < -0.33 ? 6 : 4;
  if (Math.abs(frente - 0.06) < 0.1) return 1;
  if (frente > 0) return x > 0.42 && y < 0.2 && z < 0.56 ? 5 : 0;
  return 2;
}

function construirHemisferio(lado) {
  semente = lado > 0 ? 11 : 42;
  const g = icosfera(NIVEL_FINO), n = g.n, base = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const d = [g.v[i * 3], g.v[i * 3 + 1], g.v[i * 3 + 2]], r = raio(...d); for (let k = 0; k < 3; k++) base[i * 3 + k] = CENTRO[k] + d[k] * r; }
  const grossa = icosfera(NIVEL_PADRAO - 1), media = icosfera(NIVEL_PADRAO);
  let u = new Float32Array(grossa.n).map(() => (acaso() - 0.5) * 0.5);
  u = dobrar(grossa, base, u, 40);
  const um = new Float32Array(media.n); um.set(u);
  for (const [r, a, b] of g.pais[NIVEL_PADRAO - 1]) um[r] = (um[a] + um[b]) / 2;
  u = dobrar(media, base, um, 2);
  let U = new Float32Array(n); U.set(u);
  for (let s = NIVEL_PADRAO; s < NIVEL_FINO; s++) for (const [r, a, b] of g.pais[s]) U[r] = (U[a] + U[b]) / 2;
  const viz = vizinhos(n, g.f);
  const alisar = (x, passos, k, peso) => {
    for (let q = 0; q < passos; q++) {
      const y = new Float32Array(x.length);
      for (let i = 0; i < n; i++) { const c = viz.o[i + 1] - viz.o[i]; for (let d = 0; d < k; d++) { let s = 0; for (let e = viz.o[i]; e < viz.o[i + 1]; e++) s += x[viz.l[e] * k + d]; y[i * k + d] = x[i * k + d] * (1 - peso) + (peso * s) / c; } }
      x = y;
    }
    return x;
  };
  U = alisar(U, 10, 1, 0.6);
  const nb = normais(base, g.f), crista = new Float32Array(n);
  let pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const p = [base[i * 3], base[i * 3 + 1], base[i * 3 + 2]];
    const h = 1 - (1 - limitar((U[i] + 0.85) / 1.75)) ** 2.6; crista[i] = h;
    const interior = 1 - 0.55 * suave(0.09, 0.03, p[0]);
    const d = (-0.078 * (1 - h) + 0.012 * ruido(p[0] * 9, p[1] * 9, p[2] * 9) + 0.011 * ruido(p[0] * 19, p[1] * 19, p[2] * 19)) * interior - Math.exp(-((aLinha(p, SULCOS.lateral.l) / 0.05) ** 2)) * 0.035;
    for (let k = 0; k < 3; k++) pos[i * 3 + k] = p[k] + nb[i * 3 + k] * d;
  }
  pos = alisar(pos, 3, 3, 0.5);
  const nor = normais(pos, g.f), zonas = new Uint8Array(n);
  for (let i = 0; i < n; i++) zonas[i] = zona(base[i * 3], base[i * 3 + 1], base[i * 3 + 2]);
  const vasos = [arvore([0.52, -0.16, 0.44], 210, (p) => p[0] > 0.12 && p[1] > -0.4, 0), arvore([0.05, 0.66, -0.05], 110, (p) => p[1] > 0, 1)].flat();

  // vasos: caminhos mais curtos pela malha; os mais usados ficam mais baratos e juntam-se em ramos
  function arvore(origem, pontas, serve, tipo) {
    const m = media.n, L = vizinhos(m, media.f), em = (i) => [base[i * 3], base[i * 3 + 1], base[i * 3 + 2]];
    const dist2 = (i, j) => Math.hypot(base[i * 3] - base[j * 3], base[i * 3 + 1] - base[j * 3 + 1], base[i * 3 + 2] - base[j * 3 + 2]);
    let raiz = 0, melhor = 9;
    const c0 = new Float32Array(m);
    for (let i = 0; i < m; i++) {
      const p = em(i), d = Math.hypot(p[0] - origem[0], p[1] - origem[1], p[2] - origem[2]);
      if (d < melhor) { melhor = d; raiz = i; }
      c0[i] = 0.45 + 0.9 * crista[i] + 1.1 * (ruido(p[0] * 13, p[1] * 13, p[2] * 13) + 1);
    }
    const custo = Float32Array.from(c0), fins = [];
    while (fins.length < pontas) { const i = (acaso() * m) | 0; if (serve(em(i))) fins.push(i); }
    let dist, antes, uso;
    for (let volta = 0; volta < 6; volta++) {
      dist = new Float64Array(m).fill(1e9); antes = new Int32Array(m).fill(-1); dist[raiz] = 0;
      const pilha = [[0, raiz]];
      const por = (x) => { pilha.push(x); let i = pilha.length - 1; while (i) { const q = (i - 1) >> 1; if (pilha[q][0] <= pilha[i][0]) break; [pilha[q], pilha[i]] = [pilha[i], pilha[q]]; i = q; } };
      const tirar = () => { const r = pilha[0], l = pilha.pop(); if (pilha.length) { pilha[0] = l; let i = 0; for (;;) { let c = 2 * i + 1; if (c >= pilha.length) break; if (c + 1 < pilha.length && pilha[c + 1][0] < pilha[c][0]) c++; if (pilha[i][0] <= pilha[c][0]) break; [pilha[i], pilha[c]] = [pilha[c], pilha[i]]; i = c; } } return r; };
      while (pilha.length) {
        const [d, i] = tirar(); if (d > dist[i]) continue;
        for (let k = L.o[i]; k < L.o[i + 1]; k++) { const j = L.l[k], nd = d + dist2(i, j) * custo[j]; if (nd < dist[j]) { dist[j] = nd; antes[j] = i; por([nd, j]); } }
      }
      uso = new Map();
      for (let i of fins) while (i >= 0) { uso.set(i, (uso.get(i) || 0) + 1); i = antes[i]; }
      for (let i = 0; i < m; i++) custo[i] = c0[i] / (1 + 0.55 * Math.sqrt(uso.get(i) || 0));
      for (const [i, w] of uso) if (w > 1) for (let k = L.o[i]; k < L.o[i + 1]; k++) if ((uso.get(L.l[k]) || 0) < w) custo[L.l[k]] *= 1.5;
    }
    const vistos = new Set(), ramos = [];
    for (const f of fins.sort((a, b) => dist[b] - dist[a])) {
      const c = []; let i = f;
      while (i >= 0) { c.push(i); if (vistos.has(i)) break; vistos.add(i); i = antes[i]; }
      if (c.length < 8) continue;
      c.reverse();
      let q = c.map((i) => [0, 1, 2].map((k) => (k ? 1 : lado) * (pos[i * 3 + k] + nb[i * 3 + k] * 0.0085)));
      for (let s = 0; s < 3; s++) q = q.map((v, i) => (i && i < q.length - 1 ? v.map((x, k) => x * 0.5 + (q[i - 1][k] + q[i + 1][k]) * 0.25) : v));
      ramos.push({ tipo, pontos: q.map((v, i) => [...v, Math.min(0.02, 0.0025 + 0.0022 * Math.sqrt(uso.get(c[i]) * Math.min(1, (q.length - 1 - i) / 6)))]) });
    }
    return ramos;
  }
  const px = Float32Array.from(pos, (v, i) => (i % 3 ? v : v * lado)), nx = Float32Array.from(nor, (v, i) => (i % 3 ? v : v * lado));
  return { pos: px, nor: nx, crista, zonas, vasos };
}

function construirCerebelo() {
  const g = icosfera(7), n = g.n, pos = new Float32Array(n * 3), crista = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const [x, y, z] = [g.v[i * 3], g.v[i * 3 + 1], g.v[i * 3 + 2]];
    let r = 1 - 0.16 * Math.exp(-((x / 0.13) ** 2)) * suave(0.2, -0.6, z);
    const lat = Math.atan2(y + 0.12 * Math.abs(x) + 0.05 * ruido(x * 3, y * 3, z * 3), -z + 1.5), polo = suave(1, 0.8, Math.abs(x));
    const folha = 1 - (1 - Math.abs(Math.sin(lat * 40)) ** 0.55) * polo, grande = 1 - (1 - Math.abs(Math.sin(lat * 8 + 0.4)) ** 0.3) * polo;
    crista[i] = limitar(folha * 0.75 + 0.25) * grande;
    r *= 1 - 0.05 * (1 - folha) - 0.07 * (1 - grande);
    pos.set([x * 0.47 * r, -0.42 + y * 0.225 * r, -0.47 + z * 0.31 * r], i * 3);
  }
  return { pos, nor: normais(pos, g.f), crista, zonas: new Uint8Array(n).fill(7) };
}
const TRONCO = { aneis: 64, lados: 40 };
function construirTronco() {
  const { aneis, lados } = TRONCO, pos = [], f = [];
  for (let i = 0; i <= aneis; i++) for (let j = 0; j < lados; j++) {
    const t = i / aneis, a = (j / lados) * 2 * Math.PI;
    let r = 0.13 - 0.055 * t + 0.055 * Math.exp(-(((t - 0.33) / 0.11) ** 2));
    if (t > 0.94) r *= Math.sqrt(Math.max(0, 1 - ((t - 0.94) / 0.06) ** 2)) + 0.001;
    const e = 0.004 * Math.sin(a * 9 + t * 4);
    pos.push(Math.cos(a) * (r * 1.08 + e), -0.12 - 0.85 * t, -0.06 - 0.2 * t - 0.06 * t * t + Math.sin(a) * (r + e));
    if (i < aneis) { const k = i * lados + j, l = i * lados + ((j + 1) % lados); f.push(k, l, k + lados, l, l + lados, k + lados); }
  }
  const p = Float32Array.from(pos), n = p.length / 3;
  return { pos: p, nor: normais(p, f), crista: new Float32Array(n).fill(0.8), zonas: new Uint8Array(n).fill(8) };
}

// ---------- fios: curvas de Bézier entre pontos da superfície, por dentro
function construirFios(D, E, C) {
  semente = 77;
  const r = acaso, fios = [], V = (x, y, z) => [x, y, z];
  const mistura = (a, b, t) => a.map((x, k) => x + (b[k] - x) * t);
  const longe = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  const sortear = (h) => { for (;;) { const i = (r() * h.crista.length) | 0; if (h.crista[i] < 0.75) continue; const p = [...h.pos.subarray(i * 3, i * 3 + 3)]; if (r() > 1.1 * Math.abs(p[0]) + 0.35) continue; return { p, n: [...h.nor.subarray(i * 3, i * 3 + 3)], z: h.zonas[i] }; } };
  const dentro = (a, d) => a.p.map((x, k) => x - a.n[k] * d);
  const juntar = (c, za, zb, tipo = 0) => fios.push({ c, za, zb, tipo, s: (r() * 1000) | 0 });
  const lado = (i) => (i % 2 ? [D, 1] : [E, -1]);
  for (let i = 0; i < 2600; i++) { // corpo caloso
    const a = sortear(D), b = sortear(E), zc = a.p[2] * 0.55; b.p[2] = b.p[2] * 0.25 + a.p[2] * 0.75;
    const y = 0.1 - 0.12 * Math.abs(zc) + 0.05 * (r() - 0.5);
    juntar([a.p, mistura(dentro(a, 0.32), V(0.1, y, zc), 0.35), V(0.22, y + 0.06, zc), V(0, y, zc)], a.z, a.z);
    if (Math.abs(b.p[2]) < 0.8) juntar([b.p, mistura(dentro(b, 0.3), V(-0.1, y, zc), 0.35), V(-0.22, y + 0.06, zc), V(0, y, zc)], b.z, b.z);
  }
  for (let i = 0; i < 2600; i++) { // descem para o tronco
    const [h, l] = lado(i), a = sortear(h); if (a.p[1] < 0) continue; const j = r();
    juntar([a.p, V(a.p[0] * 0.6, a.p[1] * 0.4 + 0.1, a.p[2] * 0.4), V(l * (0.1 + 0.12 * r()), -0.1, -0.06 + 0.1 * r()), V(l * (0.01 + 0.1 * r()), -0.55 - 0.38 * j, -0.1 - 0.14 * j - 0.12 * r())], a.z, 8);
  }
  for (let i = 0; i < 4200; i++) { // da frente para trás
    const [h] = lado(i), a = sortear(h); let b = sortear(h), q = 0; while ((longe(a.p, b.p) < 0.35 || Math.abs(a.p[2] - b.p[2]) < 0.3) && q++ < 20) b = sortear(h);
    juntar([a.p, dentro(a, 0.26), dentro(b, 0.26), b.p], a.z, b.z);
  }
  for (let i = 0; i < 5200; i++) { // entre dobras vizinhas
    const [h] = lado(i), a = sortear(h); let b = sortear(h), q = 0; while (longe(a.p, b.p) > 0.3 && q++ < 60) b = sortear(h);
    if (longe(a.p, b.p) < 0.42) juntar([a.p, dentro(a, 0.12), dentro(b, 0.12), b.p], a.z, b.z);
  }
  for (let i = 0; i < 1500; i++) { // cerebelo
    const j = ((r() * C.pos.length) / 3) | 0, p = [...C.pos.subarray(j * 3, j * 3 + 3)];
    juntar([p, mistura(p, V(0, -0.42, -0.42), 0.5), V(p[0] * 0.2, -0.4, -0.28), V(p[0] * 0.12, -0.42, -0.12)], 7, 7);
  }
  for (let i = fios.length - 1; i > 0; i--) { const j = (r() * (i + 1)) | 0; [fios[i], fios[j]] = [fios[j], fios[i]]; }
  const feixe = [], w = () => (r() - 0.5) * 0.07; // o feixe do hipocampo vai à frente, para existir em todos os tamanhos
  for (let i = 0; i < 420; i++) feixe.push({ c: [V(0.44 + w() * 1.6, -0.4 + w(), 0.3 + w() * 2), V(0.42 + w(), -0.25 + w(), -0.55 + w()), V(0.16 + w(), 0.3 + w(), -0.5 + w()), V(0.08 + w(), 0.02 + w(), 0.22 + w())], za: 6, zb: 6, tipo: 1, s: (r() * 1000) | 0 });
  return [...feixe, ...fios];
}

// ---------- gravar
const inteiros = (a) => Int16Array.from(a, (v) => Math.round(limitar(v * ESCALA, -32767, 32767)));
const gravar = (nome, partes) => { const b = Buffer.concat(partes.map((a) => Buffer.from(a.buffer, a.byteOffset, a.byteLength))); writeFileSync(SAIDA + nome, b); console.log(nome, Math.round(b.length / 1024) + ' KB'); };
function parte(h, n) {
  const extra = new Int8Array(n * 4), info = new Uint8Array(n * 2);
  for (let i = 0; i < n; i++) { for (let k = 0; k < 3; k++) extra[i * 4 + k] = Math.round(h.nor[i * 3 + k] * 127); info[i * 2] = Math.round(h.crista[i] * 255); info[i * 2 + 1] = h.zonas[i]; }
  const pos4 = new Int16Array(n * 4), p = inteiros(h.pos.subarray(0, n * 3));
  for (let i = 0; i < n; i++) pos4.set(p.subarray(i * 3, i * 3 + 3), i * 4);
  for (let i = 0; i < n; i++) pos4[i * 4 + 3] = info[i * 2 + 1] * 256 + info[i * 2]; // zona e altura da dobra
  return [pos4, extra];
}

if (!isMainThread) parentPort.postMessage(construirHemisferio(workerData));
else {
  mkdirSync(SAIDA, { recursive: true });
  const emParalelo = (l) => new Promise((ok, mal) => new Worker(fileURLToPath(import.meta.url), { workerData: l }).once('message', ok).once('error', mal));
  const [D, E] = await Promise.all([emParalelo(1), emParalelo(-1)]);
  const C = construirCerebelo(), T = construirTronco(), conta = (nivel) => 10 * 4 ** nivel + 2;
  for (const nivel of [5, 6]) gravar(`malha-${nivel}.bin`, [...parte(D, conta(nivel)), ...parte(E, conta(nivel)), ...parte(C, conta(5)), ...parte(T, T.crista.length)]);
  const ramos = [...D.vasos, ...E.vasos];
  gravar('vasos.bin', [Int16Array.from([ramos.length, ...ramos.flatMap((q) => [q.pontos.length, q.tipo])]), inteiros(ramos.flatMap((q) => q.pontos.flat()))]);
  const fios = construirFios(D, E, C);
  gravar('fios.bin', [Int16Array.from(fios.flatMap((f) => [...inteiros(f.c.flat()), f.za * 16 + f.zb, f.tipo * 1000 + f.s]))]);
}
