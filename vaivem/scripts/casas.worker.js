// Transforma um quadrado do mapa em casas com telhado, fachada e janelas, e em árvores nos jardins.
// Corre fora da página principal. As medidas são metros a partir da origem que a página envia.
import { abrirPronta, embrulhar, guardarPronta } from './prontas.js';
import clareiras from './clareiras.json';
import { vagas } from './covelo.json';
import pormenor from './pormenor.json';
import { VectorTile } from '@mapbox/vector-tile';
import { PbfReader } from 'pbf';
import earcut from 'earcut';
import { obras } from './obras.js';

const Z = 14, N = 2 ** Z, GRELHA = 1024, ANDAR = 3.1;
const cor = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const CENTRO = ['#f3ead6', '#efe4cc', '#f7f4ec', '#f1e7d2', '#efd9a7', '#e8c06f', '#d98a5b', '#b9604c', '#e9b9a4', '#a9c4d6', '#7d9cbb', '#b9cfae', '#cfc8ba', '#8fae9b', '#c4b79e', '#ded7c8'].map(cor);
const FORA = ['#f7f4ec', '#f3ead6', '#efe9dc', '#ffffff', '#ece2cd', '#e9d3ae', '#e3c3a5', '#d8d3c8', '#dfc79b', '#cfd6d6'].map(cor);
const ALTOS = ['#f0ece2', '#e4ddcf', '#d9d6cf', '#efe3c8', '#cdc9c1', '#e6cdb0', '#c9b8a4'].map(cor);
const TELHAS = ['#cb7450', '#bf6a4a', '#d58a62', '#b46248', '#c67d5c', '#b87258'].map(cor);
const PLANOS = ['#d3cfc5', '#c3c5c4', '#dad4c6', '#bdbab2'].map(cor);
const COPAS = ['#5f9a4c', '#74ad57', '#4d8747', '#8ab860'].map(cor);
const GRANITO = cor('#c4b79e');
const TELHA = 85, LISO = 170, COPA = 255;
// Coberturas com textura: laje com juntas, estacionamento marcado, vidro e chapa. O desenho está em public/js/casas.js
const LAJE = 180, LUGARES = 190, TETO_VIDRO = 200, TETO_CHAPA = 210;
// O que é cada edifício, tal como em scripts/edificios.mjs. A parede guarda o número para o desenho das janelas.
const [CASA, PREDIO, NAVE, IGREJA, PUBLICO, ANEXO, COBERTO, RUINA, NOBRE] = [0, 1, 2, 3, 4, 5, 6, 7, 8];
const [LOJA, VIDRACA, FITAS, PARQUE, CHAPA, VARANDAS, PASTILHA] = [9, 10, 11, 12, 13, 14, 15];
const TONS = { [LOJA]: ['#e2dfd7', '#d6d3ca', '#cfd3d4', '#e6dccb'], [VIDRACA]: ['#8fa9b5', '#7e98a6', '#9fb0b4', '#8a9a92'], [FITAS]: ['#e4ddcd', '#d9d6cf', '#cfc4b2', '#e9e6df'], [PARQUE]: ['#c9c6be', '#bdbab2'], [CHAPA]: ['#cdd2d3', '#b9c3c8', '#d8d3c5', '#a9b9c1', '#c5b9a6'], [VARANDAS]: ['#efe9dc', '#e6dccb', '#f4f1ea', '#d9cbb6', '#e2d5c6'], [PASTILHA]: ['#d9c7a8', '#c7b39a', '#b9c4bd', '#d8b89c', '#a9b7c0', '#c99f7f', '#dcd6c6'] };
for (const k in TONS) TONS[k] = TONS[k].map(cor);
const parede = (estilo) => estilo * 2, CEGA = parede(ANEXO);
// [longitude, latitude, raio em metros]
const DE_GRANITO = [[-8.61440, 41.14575, 45], [-8.61121, 41.1428, 40], [-8.61085, 41.14985, 45], [-8.60960, 41.14550, 50], [-8.6158, 41.14135, 35]];
// Aqui estão os modelos feitos à mão, por isso as casas do mapa saem
const TIRAR = [[-8.63078, 41.15888, 30], [-8.58375, 41.1618, 60], [-8.62589, 41.14682, 30],
  ...[[-8.614634, 41.14566, 6], [-8.614437, 41.145723, 7], [-8.614234, 41.145768, 9], [-8.614043, 41.145813, 13], [-8.6139, 41.145858, 7], [-8.611323, 41.142782, 36], [-8.610512, 41.145561, 9], [-8.610512, 41.145822, 8], [-8.610297, 41.145804, 19], [-8.610357, 41.145354, 18], [-8.609939, 41.145597, 25], [-8.610703, 41.149896, 5], [-8.689914, 41.168575, 13]],
  // Serralves, Lello, São Francisco com a torre ao lado, Bolsa e Câmara
  [-8.659345, 41.159085, 8], [-8.656319, 41.159566, 8], [-8.614790, 41.146889, 4], [-8.615642, 41.140955, 6], [-8.616074, 41.141072, 3], [-8.615808, 41.141412, 12], [-8.615735, 41.141350, 6], [-8.610675, 41.150055, 8],
  // Bolhão, Carmo com a casa ao meio, Carmelitas, Coliseu e Câmara de Gaia
  [-8.606952, 41.149648, 9], [-8.607172, 41.148722, 3], [-8.607667, 41.14886, 3], [-8.616259, 41.147438, 5], [-8.616362, 41.147363, 3], [-8.616439, 41.147464, 5], [-8.605321, 41.147214, 8], [-8.606653, 41.129992, 6],
  [-8.609581, 41.145570, 50]];

// Coberturas com jardim em cima: a Praça de Lisboa
const JARDIM = [[-8.614779, 41.146179, 12]], RELVA = cor('#7fb35c');

const sorte = (a, b) => { const s = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453; return s - Math.floor(s); };

async function altitudes(x, y) {
  const r = await fetch(`/mapa/relevo/${Z}/${x}/${y}.png?v=4`);
  const img = await createImageBitmap(await r.blob(), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' });
  const g = new OffscreenCanvas(256, 256).getContext('2d', { willReadFrequently: true });
  g.drawImage(img, 0, 0);
  const d = g.getImageData(0, 0, 256, 256).data;
  const em = (i, j) => { const k = (Math.max(0, Math.min(255, j)) * 256 + Math.max(0, Math.min(255, i))) * 4; return d[k] * 256 + d[k + 1] + d[k + 2] / 256 - 32768; };
  // u e v de 0 a 1 dentro do quadrado
  return (u, v) => {
    const a = u * 256 - 0.5, b = v * 256 - 0.5, i = Math.floor(a), j = Math.floor(b), s = a - i, t = b - j;
    return (em(i, j) * (1 - s) + em(i + 1, j) * s) * (1 - t) + (em(i, j + 1) * (1 - s) + em(i + 1, j + 1) * s) * t;
  };
}

function malha() {
  let nv = 0, ni = 0, cap = 1 << 16, ci = 1 << 17;
  let pos = new Float32Array(cap * 3), nor = new Int8Array(cap * 4), co = new Uint8Array(cap * 4), uv = new Float32Array(cap * 2), ind = new Uint32Array(ci);
  const cresce = (a, n) => { const b = new a.constructor(n); b.set(a); return b; };
  return {
    v(x, y, z, nx, ny, nz, c, tipo, a = 0, b = 0) {
      if (nv === cap) { cap *= 2; pos = cresce(pos, cap * 3); nor = cresce(nor, cap * 4); co = cresce(co, cap * 4); uv = cresce(uv, cap * 2); }
      pos.set([x, y, z], nv * 3); nor.set([nx * 127, ny * 127, nz * 127, 0], nv * 4); co.set([c[0], c[1], c[2], tipo], nv * 4); uv.set([a, b], nv * 2);
      return nv++;
    },
    t(a, b, c) { if (ni + 3 > ci) { ci *= 2; ind = cresce(ind, ci); } ind[ni++] = a; ind[ni++] = b; ind[ni++] = c; },
    fim: () => ({ pos: pos.slice(0, nv * 3), nor: nor.slice(0, nv * 4), cor: co.slice(0, nv * 4), uv: uv.slice(0, nv * 2), ind: ind.slice(0, ni) }),
  };
}

const area = (r) => { let s = 0; for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length]; s += a[0] * b[1] - b[0] * a[1]; } return s / 2; };

// Retângulo mais justo à volta da planta
function retangulo(r) {
  let melhor = null;
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length], m = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (m < 1) continue;
    const u = [(b[0] - a[0]) / m, (b[1] - a[1]) / m];
    let x1 = Infinity, x2 = -Infinity, y1 = Infinity, y2 = -Infinity;
    for (const p of r) { const x = p[0] * u[0] + p[1] * u[1], y = -p[0] * u[1] + p[1] * u[0]; x1 = Math.min(x1, x); x2 = Math.max(x2, x); y1 = Math.min(y1, y); y2 = Math.max(y2, y); }
    const s = (x2 - x1) * (y2 - y1);
    if (!melhor || s < melhor.s) melhor = { s, u, x1, x2, y1, y2 };
  }
  return melhor;
}

function face(m, pts, c, tipo) {
  // Normal pela soma dos lados: não falha quando os primeiros pontos estão em linha
  let n = [0, 0, 0];
  for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; n[0] += (p[1] - q[1]) * (p[2] + q[2]); n[1] += (p[2] - q[2]) * (p[0] + q[0]); n[2] += (p[0] - q[0]) * (p[1] + q[1]); }
  if (Math.hypot(...n) < 1e-4) return;
  const l = Math.hypot(...n) || 1, s = n[1] < 0 ? -1 : 1;
  n = n.map((k) => (k / l) * s);
  const base = pts.map((v) => m.v(...v, ...n, c, tipo, v[0] * n[2] - v[2] * n[0], v[1]));
  for (let i = 2; i < base.length; i++) m.t(base[0], base[i - 1], base[i]);
}

// Telhado sobre um retângulo: de quatro águas, de duas (com a empena na parede) ou em abóbada
function telhadoSimples(m, r, topo, c, forma, sobe, fachada, atravessado) {
  let { u, x1, x2, y1, y2 } = r, L = x2 - x1, W = y2 - y1;
  if (W > L !== atravessado) { [x1, x2, y1, y2] = [y1, y2, -x2, -x1]; u = [-u[1], u[0]]; [L, W] = [W, L]; }
  const o = 0.2, em = (x, y, h) => [x * u[0] - y * u[1], h, x * u[1] + y * u[0]];
  x1 -= o; x2 += o; y1 -= o; y2 += o;
  if (forma === 7) {
    const n = 7, em2 = (k) => { const a = (k / n) * Math.PI; return [(y1 + y2) / 2 - (Math.cos(a) * (y2 - y1)) / 2, topo + Math.sin(a) * sobe]; };
    for (let k = 0; k < n; k++) { const [p, h] = em2(k), [q, i] = em2(k + 1); face(m, [em(x1, p, h), em(x2, p, h), em(x2, q, i), em(x1, q, i)], c, LISO); for (const x of [x1, x2]) face(m, [em(x, (y1 + y2) / 2, topo), em(x, p, h), em(x, q, i)], fachada, CEGA); }
    return;
  }
  const meio = (y1 + y2) / 2, h = topo + sobe, recuo = forma === 2 ? 0 : Math.min(W * 0.45, L / 2 - 0.1);
  const a = em(x1, y1, topo), b = em(x2, y1, topo), d = em(x2, y2, topo), e = em(x1, y2, topo), f = em(x1 + recuo, meio, h), g = em(x2 - recuo, meio, h);
  face(m, [a, b, g, f], c, TELHA); face(m, [e, d, g, f], c, TELHA);
  face(m, [b, d, g], recuo ? c : fachada, recuo ? TELHA : CEGA); face(m, [a, e, f], recuo ? c : fachada, recuo ? TELHA : CEGA);
}
// Cúpulas, pirâmides e cones: a planta vai encolhendo até ao centro
function telhadoEmPonta(m, r, topo, c, sobe, redondo, tipo) {
  const cx = r.reduce((t, p) => t + p[0], 0) / r.length, cz = r.reduce((t, p) => t + p[1], 0) / r.length, n = redondo ? 7 : 1;
  const em = (p, k) => { const a = (k / n) * Math.PI / 2, e = redondo ? Math.cos(a) : 1 - k / n; return [cx + (p[0] - cx) * e, topo + (redondo ? Math.sin(a) : k / n) * sobe, cz + (p[1] - cz) * e]; };
  for (let k = 0; k < n; k++) for (let i = 0; i < r.length; i++) { const p = r[i], q = r[(i + 1) % r.length]; face(m, k === n - 1 ? [em(p, k), em(q, k), em(p, n)] : [em(p, k), em(q, k), em(q, k + 1), em(p, k + 1)], c, tipo); }
}

function tampa(m, aneis, y, c, tipo, alto = () => 0, u = [1, 0]) {
  const plano = [], furos = [];
  aneis.forEach((a, i) => { if (i) furos.push(plano.length / 2); for (const p of a) plano.push(p[0], p[1]); });
  const base = [];
  for (let i = 0; i < plano.length; i += 2) base.push(m.v(plano[i], y + alto(plano[i], plano[i + 1]), plano[i + 1], 0, 1, 0, c, tipo, plano[i] * u[0] + plano[i + 1] * u[1], plano[i + 1] * u[0] - plano[i] * u[1]));
  const t = earcut(plano, furos);
  for (let i = 0; i < t.length; i += 3) m.t(base[t[i]], base[t[i + 1]], base[t[i + 2]]);
}

const VIDRO = cor('#8fb0bf'), AR = cor('#dcdcd6');
const hex = (n) => [((n - 1) >> 16) & 255, ((n - 1) >> 8) & 255, (n - 1) & 255];
const LARGURA = [2.7, 3.3, 6, 7, 3.2, 9, 9, 4, 5, 7, 3, 4.5, 5.5, 8, 4.6, 3.4];
function casa(m, [k, base, alto, forma, rh, corParede, corTelhado, , marcas, linhas, pontos, aguas, x = {}], passar, chao, perto, longeDoCentro, detalhe, letreiros) {
  const aneis = linhas.map((l) => { const r = []; for (let i = 0; i < l.length; i += 2) r.push(passar(l[i], l[i + 1])); return r; });
  const fora = aneis[0], s = area(fora), r = retangulo(fora);
  if (!r) return;
  const centro = [fora.reduce((t, p) => t + p[0], 0) / fora.length, fora.reduce((t, p) => t + p[1], 0) / fora.length];
  if (perto(TIRAR, centro)) return;
  const jardim = !base && perto(JARDIM, centro);
  base /= 10; alto /= 10; rh /= 10;
  const atravessado = forma > 15; forma %= 16;
  const h0 = sorte(centro[0], centro[1]), h1 = sorte(centro[1], centro[0]), W = Math.min(r.x2 - r.x1, r.y2 - r.y1);
  const granito = perto(DE_GRANITO, centro) || k === NOBRE || (k === IGREJA && h0 > 0.45) || (marcas & 4 && h0 > 0.6 && k !== CASA);
  const cotas = fora.map(chao), min = Math.min(...cotas), med = cotas.reduce((a, b) => a + b, 0) / cotas.length;
  const medido = marcas & 1, altura = Math.max(0.4, alto - base + (medido || k > IGREJA ? 0 : h1 * 0.9 - 0.3)), piso = med + base, max = Math.max(...cotas);
  // Numa encosta os andares contam-se do lado mais baixo, mas a porta de cima tem de ficar fora da terra
  const topo = !base && max - min > 3.5 && altura > 6 ? Math.max(min + altura, max + 2.8) : piso + (k === RUINA ? Math.min(altura, 6) : altura);
  const andares = k === IGREJA || k === NOBRE ? Math.max(1, Math.round(altura / 8)) : k === NAVE || k === CHAPA ? Math.max(1, Math.round(altura / 6)) : k === LOJA ? Math.max(1, Math.round(altura / 5)) : Math.max(1, Math.round(altura / ANDAR));
  const paleta = TONS[k] ?? (k === PREDIO || alto > 19 || k === NAVE || k === PUBLICO || s > 420 || marcas & 4 ? ALTOS : longeDoCentro(centro) ? FORA : CENTRO);
  const fachada = corParede ? hex(corParede) : k === RUINA ? cor('#a59c8c') : granito ? GRANITO : k === IGREJA ? cor('#f1ede3') : paleta[Math.floor(h0 * paleta.length)];
  // 18 a 21 são casas com a fachada tirada de fotografias
  const cega = parede(k === COBERTO ? ANEXO : x.f ? 17 + x.f : k), pe = k === COBERTO ? topo - 0.5 : base ? piso : min - 1.5, vPe = ((pe - (topo - altura)) / altura) * andares;
  const telha = jardim || x.r ? RELVA : corTelhado ? hex(corTelhado) : forma === 0 ? PLANOS[Math.floor(h1 * PLANOS.length)] : TELHAS[Math.floor(h1 * TELHAS.length)];
  if (k === IGREJA && !x.o && !base && s > 60 && altura > 3.2) igrejas.push({ r, fora, topo, min, altura, tom: fachada, telha, s, W, h: h0, sobe: rh || Math.min(W * 0.36, 6) });
  else if (altura > 9) altos.push([centro, topo]);
  if (x.l) letreiros.push({ t: x.l, m: x.m, fora, topo, min: med, altura });
  if (x.o && x.o !== 'oval') return OBRAS[x.o](m, { fora, aneis, min, piso, topo, fachada, ponto: passarDe(centro, x.o) });
  // Telhado de uma água: uma das paredes fica mais alta
  const sobe1 = forma === 3 ? rh || Math.min(W * 0.16, 1.6) : 0, d = r.x2 - r.x1 < r.y2 - r.y1 ? [r.u, r.x1, r.x2] : [[-r.u[1], r.u[0]], r.y1, r.y2];
  const alem = sobe1 ? (x, z) => sobe1 * Math.max(0, Math.min(1, (x * d[0][0] + z * d[0][1] - d[1]) / (d[2] - d[1]))) : () => 0;
  // Terraços com murete: a cobertura fica um pouco abaixo do cimo da parede
  const murete = forma === 0 && k !== COBERTO && k !== RUINA && altura > 5 ? 0.6 : 0;
  for (const a of aneis) for (let i = 0; i < a.length; i++) {
    const p = a[i], q = a[(i + 1) % a.length], dx = q[0] - p[0], dz = q[1] - p[1], l = Math.hypot(dx, dz);
    if (l < 0.25) continue;
    const vaos = l < 1.8 ? 0 : Math.max(1, Math.round(l / LARGURA[k])), u0 = Math.floor(sorte(p[0], q[1]) * 400), n = [dz / l, 0, -dx / l], tipo = vaos ? cega : CEGA, y1 = topo + alem(...p), y2 = topo + alem(...q);
    const v = (y) => andares + ((y - topo) / altura) * andares;
    // Cada parede conta os andares a partir do chão que tem à frente: do lado de baixo da encosta há mais
    const encosta = vaos && !base && (k === CASA || k === PREDIO || k === NAVE || k === PUBLICO || k >= LOJA), pd = altura / andares, zero = topo - altura;
    const partes = encosta ? Math.max(1, Math.min(vaos, 6, Math.ceil(Math.abs(chao(p) - chao(q)) / pd - 0.4))) : 1;
    for (let w = 0; w < partes; w++) {
      const i1 = Math.round((vaos * w) / partes), i2 = Math.round((vaos * (w + 1)) / partes), t1 = vaos ? i1 / vaos : 0, t2 = vaos ? i2 / vaos : 1;
      const a1 = [p[0] + dx * t1, p[1] + dz * t1], a2 = [p[0] + dx * t2, p[1] + dz * t2], y3 = y1 + (y2 - y1) * t1, y4 = y1 + (y2 - y1) * t2;
      const f0 = encosta ? Math.min(andares - 1, Math.ceil((Math.max(chao(a1), chao(a2)) - zero) / pd - 0.35)) : 0;
      const c = [m.v(a1[0], pe, a1[1], ...n, fachada, tipo, u0 + i1, vPe - f0), m.v(a2[0], pe, a2[1], ...n, fachada, tipo, u0 + i2, vPe - f0), m.v(a2[0], y4, a2[1], ...n, fachada, tipo, u0 + i2, v(y4) - f0), m.v(a1[0], y3, a1[1], ...n, fachada, tipo, u0 + i1, v(y3) - f0)];
      m.t(c[0], c[1], c[2]); m.t(c[0], c[2], c[3]);
    }
  }
  if (k === RUINA) return;
  // Faixa com a cor da marca no cimo da parede
  if (x.m && k === LOJA && !jardim) for (let i = 0; i < fora.length; i++) {
    const p = fora[i], q = fora[(i + 1) % fora.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]), n = [(q[1] - p[1]) / l, 0, -(q[0] - p[0]) / l], c = hex(parseInt(x.m.slice(1), 16) + 1), e = 0.14, h = Math.min(1.3, altura * 0.14);
    if (l < 2) continue;
    const v = [[p, topo - h], [q, topo - h], [q, topo + 0.1], [p, topo + 0.1]].map(([a, y]) => m.v(a[0] + n[0] * e, y, a[1] + n[2] * e, ...n, c, CEGA)); m.t(v[0], v[1], v[2]); m.t(v[0], v[2], v[3]);
  }
  if (x.v) { tampa(m, aneis, topo, telha, TETO_VIDRO, () => 0, r.u); return; }
  if (x.o === 'oval') OBRAS.oval(m, { fora, topo, u: r.u });
  const simples = aneis.length === 1 && s / r.s > 0.86 && fora.length < 6;
  if (forma === 5 || forma === 4 || forma === 6) return telhadoEmPonta(m, fora, topo, telha, rh || (forma === 5 ? W * 0.5 : Math.min(W * 0.5, 12)), forma === 5, forma === 5 ? LISO : TELHA);
  if ((forma === 7 && s / r.s > 0.7) || ((forma === 1 || forma === 2) && simples)) telhadoSimples(m, r, topo, telha, forma, rh || (forma === 7 ? W * 0.25 : Math.min(W * (k === IGREJA ? 0.36 : 0.27), k === IGREJA ? 6 : 3.6)), fachada, atravessado);
  else if (pontos && aguas) {
    let max = 0; for (let i = 2; i < pontos.length; i += 3) max = Math.max(max, pontos[i]);
    const e = (rh || Math.min(max / 10 * (k === IGREJA ? 0.7 : 0.54), k === IGREJA ? 6 : 4)) / max;
    for (const f of aguas) { const v = f.map((i) => { const [x, z] = passar(pontos[i * 3], pontos[i * 3 + 1]); return [x, topo + pontos[i * 3 + 2] * e, z]; }); if (v.length === 3 || convexo(v)) face(m, v, telha, TELHA); else faceLivre(m, v, telha, TELHA); }
  } else {
    const plano = jardim || x.r ? LISO : k === PARQUE || x.p ? LUGARES : k === CHAPA || (k === NAVE && s > 300) ? TETO_CHAPA : s > 220 ? LAJE : LISO;
    tampa(m, aneis, topo - murete, telha, forma === 0 && !(k === CASA && !corTelhado && s < 90) ? plano : TELHA, alem, r.u);
    // Coberturas grandes: claraboias em fila e caixas de ar condicionado, para não serem um plano liso
    if (detalhe && murete && !jardim && !x.r && !x.p && k !== PARQUE && s > 380 && W > 14) {
      const { u, x1, x2, y1, y2 } = r, em = (x, y) => [x * u[0] - y * u[1], x * u[1] + y * u[0]], caixa = (x, y, a, b, h, c, t) => { const q = [[-a, -b], [a, -b], [a, b], [-a, b]].map(([i, j]) => em(x + i, y + j)); if (q.every((p) => dentroDe(p, fora) && !aneis.slice(1).some((f) => dentroDe(p, f)))) bloco(m, q, topo - 0.7, topo - murete + h, c, t); };
      const passo = Math.max(9, Math.sqrt(s) / 4);
      for (let x = x1 + passo / 2; x < x2; x += passo) for (let y = y1 + passo / 2; y < y2; y += passo) { const h = sorte(x, y); if (h < 0.45) caixa(x, y, 2.4, 0.9, 0.55, VIDRO, VIDRO); else if (h < 0.68) caixa(x, y, 1.1, 0.8, 1.2, AR, AR); }
    }
    // Casa das máquinas do elevador
    if (murete && andares > 4 && W > 9 && (k < NAVE + 3 || k > CHAPA || k === FITAS || k === VIDRACA) && !jardim) { const x = 2 + h0 * 1.5, z = 2 + h1 * 2, u = r.u, q = [[-x, -z], [x, -z], [x, z], [-x, z]].map(([a, b]) => [centro[0] + a * u[0] - b * u[1], centro[1] + a * u[1] + b * u[0]]); if (dentroDe(centro, fora)) bloco(m, q, topo - 0.6, topo + 2.3, fachada, telha); }
  }
  // Chaminés, uma em cada três casas
  if (detalhe && (k === CASA) && forma === 1 && h1 > 0.62 && W > 5) { const x = centro[0] + r.u[0] * W * 0.2, z = centro[1] + r.u[1] * W * 0.2; if (dentroDe([x, z], fora)) bloco(m, [[-0.45, -0.35], [0.45, -0.35], [0.45, 0.35], [-0.45, 0.35]].map(([a, b]) => [x + a * r.u[0] - b * r.u[1], z + a * r.u[1] + b * r.u[0]]), topo, topo + Math.min(W * 0.27, 3.4) + 0.9, fachada, telha); }
}
const dentroDe = (p, r) => { let d = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if (r[i][1] > p[1] !== r[j][1] > p[1] && p[0] < ((r[j][0] - r[i][0]) * (p[1] - r[i][1])) / (r[j][1] - r[i][1]) + r[i][0]) d = !d; return d; };
function bloco(m, q, y1, y2, c, c2, t = CEGA) {
  for (let i = 0; i < 4; i++) { const a = q[i], b = q[(i + 1) % 4], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [(b[1] - a[1]) / l, 0, -(b[0] - a[0]) / l], v = [m.v(a[0], y1, a[1], ...n, c, t), m.v(b[0], y1, b[1], ...n, c, t, Math.round(l / 1.6)), m.v(b[0], y2, b[1], ...n, c, t, Math.round(l / 1.6), 1), m.v(a[0], y2, a[1], ...n, c, t, 0, 1)]; m.t(v[0], v[1], v[2]); m.t(v[0], v[2], v[3]); }
  tampa(m, [q], y2, c2, LISO);
}
const OBRAS = obras({ face, tampa, bloco, area, cor, tipos: { CEGA, LISO, LAJE, LUGARES, VIDRO: TETO_VIDRO, CHAPA: TETO_CHAPA, VIDRACA, FITAS, PARQUE, IGREJA, TELHA, parede } });
// O mercado do Bom Sucesso tem a nave desenhada em metros a partir de um ponto do mapa
let passarDe = () => null, igrejas = [], altos = [];
// Em que parede fica o letreiro: a maior das que dão para a rua. Os edifícios grandes têm outro, noutro lado
function ondeFica(l, ruas, longeDe = null) {
  let melhor = null;
  for (let i = 0; i < l.fora.length; i++) {
    const p = l.fora[i], q = l.fora[(i + 1) % l.fora.length], c = Math.hypot(q[0] - p[0], q[1] - p[1]);
    if (c < 7) continue;
    const n = [(q[1] - p[1]) / c, -(q[0] - p[0]) / c], x = (p[0] + q[0]) / 2, z = (p[1] + q[1]) / 2;
    if (longeDe && n[0] * longeDe.n[0] + n[1] * longeDe.n[1] > 0.4) continue;
    if (dentroDe([x + n[0] * 3, z + n[1] * 3], l.fora)) continue;
    let d = 80; for (const [a, b] of ruas) { const dx = a - x, dz = b - z; if (dx * n[0] + dz * n[1] > 0) d = Math.min(d, Math.hypot(dx, dz)); }
    const nota = Math.min(c, 45) - d * 0.9;
    if (!melhor || nota > melhor.nota) melhor = { nota, x, z, n, c };
  }
  return melhor;
}
// A entrada de uma igreja é o topo que dá para a rua; a cabeceira costuma ser redonda e ter mais cantos
function porIgrejas(m, ruas) {
  for (const g of igrejas) {
    const { r, fora } = g, ao = r.x2 - r.x1 >= r.y2 - r.y1, u = ao ? r.u : [-r.u[1], r.u[0]], a = [-u[1], u[0]], p = fora.map(([x, z]) => [x * u[0] + z * u[1], x * a[0] + z * a[1]]), x1 = Math.min(...p.map((q) => q[0])), x2 = Math.max(...p.map((q) => q[0]));
    let melhor = null;
    for (const s of [-1, 1]) {
      const fim = s > 0 ? x2 : x1, la = p.filter((q) => Math.abs(q[0] - fim) < 1.6), y1 = Math.min(...la.map((q) => q[1])), y2 = Math.max(...la.map((q) => q[1])), y = (y1 + y2) / 2, c = [u[0] * fim + a[0] * y, u[1] * fim + a[1] * y];
      let d = 60; for (const q of ruas) { const dx = q[0] - c[0], dz = q[1] - c[1]; if ((dx * u[0] + dz * u[1]) * s > 0) d = Math.min(d, Math.hypot(dx, dz)); }
      const nota = (y2 - y1) * 1.2 - d - p.filter((q) => Math.abs(q[0] - fim) < (x2 - x1) * 0.2).length * 1.5;
      if (!melhor || nota > melhor.nota) melhor = { nota, c, larg: Math.min(y2 - y1, g.W * 1.05), u: [u[0] * s, u[1] * s] };
    }
    const temTorre = altos.some(([c, y]) => y > g.topo + 4 && fora.some((q) => Math.hypot(q[0] - c[0], q[1] - c[1]) < 9)), torres = temTorre || g.s < 230 ? [] : g.s > 520 && g.h < 0.4 ? [-1, 1] : [g.h > 0.7 ? 1 : -1];
    OBRAS.igreja(m, { centro: melhor.c, u: melhor.u, larg: melhor.larg, y0: g.min - 1.5, topo: g.topo, bico: g.topo + g.sobe, tom: g.tom, torres, alto: Math.max(7, Math.min(13, g.altura * 0.75 + g.h * 3)), remate: g.h > 0.5, telhado: g.h > 0.5 ? GRANITO : g.telha, sorte: g.h });
  }
}
function porLetreiros(m, lista, t, paraMetros) {
  const c = t.layers.transportation, ruas = [], sai = [];
  if (!lista.length && !igrejas.length) return sai;
  for (let i = 0; i < (c?.length ?? 0); i++) { const f = c.feature(i); if (f.type === 2 && /minor|primary|secondary|tertiary|trunk|service/.test(f.properties.class)) for (const l of f.loadGeometry()) for (let j = 1; j < l.length; j++) { const a = l[j - 1], b = l[j], n = Math.max(1, Math.round(Math.hypot(b.x - a.x, b.y - a.y) / 30)); for (let k = 0; k <= n; k++) ruas.push(paraMetros(a.x + ((b.x - a.x) * k) / n, a.y + ((b.y - a.y) * k) / n)); } }
  porIgrejas(m, ruas);
  for (const l of lista) {
    const um = ondeFica(l, ruas), dois = um && l.altura > 11.5 ? ondeFica(l, ruas, um) : null;
    for (const o of [um, dois]) {
    if (!o) continue;
    const alt = Math.min(6, Math.max(1.9, l.altura * 0.27)), larg = Math.min(o.c * 0.9, l.t.length * alt * 0.62 + alt);
    sai.push({ t: l.t, m: l.m, x: o.x + o.n[0] * 2, z: o.z + o.n[1] * 2, y: l.topo - Math.min(1.5, l.altura * 0.14) - alt * 0.5 - 0.3, n: o.n, alt: Math.min(alt, larg / (l.t.length * 0.5)), larg });
    // Entrada: caixa de vidro com pala, por baixo do letreiro
    if (l.altura < 25) { const e = [-o.n[1], o.n[0]], w = Math.min(o.c * 0.3, 7), q = (a, b) => [[-a, -1], [a, -1], [a, b], [-a, b]].map(([i, j]) => [o.x + e[0] * i + o.n[0] * j, o.z + e[1] * i + o.n[1] * j]), r = q(w, 1.6), ch = l.min; if (area(r) < 0) r.reverse(); const p = q(w + 1.2, 3.4); if (area(p) < 0) p.reverse(); const k = Math.min(3.6, l.altura * 0.5); bloco(m, r, ch - 1.5, ch + k, cor('#93aeb9'), VIDRO, parede(VIDRACA)); bloco(m, p, ch + k, ch + k + 0.4, cor('#e9e7e0'), cor('#e9e7e0')); }
    }
  }
  return sai;
}
const convexo = (v) => { let s = 0; for (let i = 0; i < v.length; i++) { const a = v[i], b = v[(i + 1) % v.length], c = v[(i + 2) % v.length], k = (b[0] - a[0]) * (c[2] - b[2]) - (b[2] - a[2]) * (c[0] - b[0]); if (Math.abs(k) < 1e-3) continue; if (s && Math.sign(k) !== s) return false; s = Math.sign(k); } return true; };
// Uma água com reentrâncias: triângulos vistos de cima, mas com uma só inclinação
function faceLivre(m, v, c, tipo) {
  const t = earcut(v.flatMap((p) => [p[0], p[2]]));
  for (let i = 0; i < t.length; i += 3) face(m, [v[t[i]], v[t[i + 1]], v[t[i + 2]]], c, tipo);
}

// Quatro árvores: folha caduca (plátano, tília), folha que não cai, pinheiro-manso e palmeira.
// O uv diz ao desenho qual é e dá-lhe um número à sorte, para as cores de cada estação.
const [CADUCA, PERENE, PINHEIRO, PALMEIRA] = [0, 1, 2, 3], TRONCO = cor('#7b6653'), TRONCO_PINHO = cor('#8a5f47'), RAMO = cor('#5f8a45'), PINHO = cor('#4a7a45'), TRONCO_PLATANO = cor('#b8ad97');
function tronco(m, x, y, z, r, h, c) {
  const v = []; for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI * 2, q = Math.cos(a), s = Math.sin(a); v.push([m.v(x + q * r, y, z + s * r, q, 0, s, c, LISO), m.v(x + q * r * 0.7, y + h, z + s * r * 0.7, q, 0, s, c, LISO)]); }
  for (let i = 0; i < 4; i++) { const a = v[i], b = v[(i + 1) % 4]; m.t(a[0], b[0], b[1]); m.t(a[0], b[1], a[1]); }
}
function copa(m, x, y, z, raio, alt, aneis, c, qual, h) {
  const base = m.v(x, y, z, 0, -1, 0, c, COPA, qual, h), linhas = aneis.map(([q, r], k) => { const l = []; for (let i = 0; i < 6; i++) { const a = ((i + k / 2) / 6 + h) * Math.PI * 2, s = Math.sin(a), o = Math.cos(a), R = raio * r * (0.86 + 0.28 * sorte(i + k * 7, h * 91)); l.push(m.v(x + o * R, y + alt * q, z + s * R, o * 0.8, q > 0.5 ? 0.6 : -0.1, s * 0.8, c, COPA, qual, h)); } return l; });
  const cimo = m.v(x, y + alt, z, 0, 1, 0, c, COPA, qual, h), [a, b] = linhas;
  for (let i = 0; i < 6; i++) { const j = (i + 1) % 6; m.t(base, a[i], a[j]); m.t(a[i], a[j], b[i]); m.t(a[j], b[j], b[i]); m.t(b[i], b[j], cimo); }
}
// Nas zonas desenhadas ao pormenor não se põe nada ao acaso
let zona = [0, 0, 0];
// Neste quadrado as ruas têm as medidas verdadeiras: os carros parados e os candeeiros vêm já com sítio
let naRua = () => false;
const KX = Math.cos(pormenor.centro[1] * Math.PI / 180) * 111320, KY = 111195;
// Carros, candeeiros, semáforos e abrigos deste quadrado, que vêm com os edifícios
let daRua = {};
function desta(nome, n) { const v = daRua[nome] ?? [], l = []; for (let i = 0; i < v.length; i += n) l.push([...zona.passar(v[i], v[i + 1]), ...v.slice(i + 2, i + n).map((o) => o / 1000)]); return l; }
/** Os sítios de uma lista do pormenor que caem neste quadrado do mapa: x, z e o resto. */
function daqui(lista, n) {
  const l = [];
  for (let i = 0; i < lista.length; i += n) { const [x, z] = zona.de([pormenor.centro[0] + lista[i] / 10 / KX, pormenor.centro[1] - lista[i + 1] / 10 / KY]); if (zona.ca(x, z)) l.push([x, z, ...lista.slice(i + 2, i + n).map((v) => v / 1000)]); }
  return l;
}
const naZona = (x, z) => Math.hypot(x - zona[0], z - zona[1]) < zona[2];
function arvore(m, x, y, z, raio, c, qual = CADUCA) {
  if (clareiras.some(([a, b]) => Math.hypot(x - a, z - b) < 7) || vagas.some(([a, b, r]) => Math.hypot(x - a, z - b) < r)) return;
  const h = sorte(x, z);
  if (qual === PALMEIRA) {
    const alto = 6 + h * 5, t = y + alto; tronco(m, x, y, z, 0.32, alto, TRONCO);
    for (let i = 0; i < 9; i++) {
      const a = ((i + h) / 9) * Math.PI * 2, q = Math.cos(a), s = Math.sin(a), l = 0.42, p = (d, dy, e) => m.v(x + q * d - s * l * e, t + dy, z + s * d + q * l * e, q * 0.35, 0.9, s * 0.35, RAMO, COPA, qual, h);
      const n = p(0, 0, 0), a1 = p(1.5, 0.75, 1), a2 = p(1.5, 0.75, -1), b1 = p(2.7, 0.1, 0.9), b2 = p(2.7, 0.1, -0.9), f = p(3.5, -1.2, 0);
      m.t(n, a1, a2); m.t(a1, b1, a2); m.t(a2, b1, b2); m.t(b1, f, b2);
    }
    return;
  }
  if (qual === PINHEIRO) { const alto = raio * 2.2; tronco(m, x, y, z, 0.28, alto, TRONCO_PINHO); return copa(m, x, y + alto * 0.86, z, raio * 1.25, raio * 1.05, [[0.28, 1], [0.7, 0.72]], PINHO, qual, h); }
  if (qual === 'platano') { const pe = 6 + h * 1.6; tronco(m, x, y, z, 0.42, pe + raio * 1.4, TRONCO_PLATANO); return copa(m, x, y + pe, z, raio, raio * 2.9, [[0.22, 0.72], [0.62, 1]], c, CADUCA, h); }
  const pe = raio * (qual === CADUCA ? 0.8 : 0.45); tronco(m, x, y, z, 0.2 + raio * 0.04, pe + raio * 0.5, TRONCO);
  copa(m, x, y + pe, z, raio, raio * 1.9, [[0.3, 0.92], [0.7, 0.8]], c, qual, h);
}
// Junto ao mar há palmeiras, nas matas pinheiros, nas ruas quase só folha caduca
const especie = (x, z, h, onde) => (x < -4300 && z > -2600 && onde !== 'mata' ? (h < 0.45 ? PALMEIRA : h < 0.7 ? PERENE : CADUCA) : onde === 'mata' ? (h < 0.34 ? PINHEIRO : h < 0.72 ? PERENE : CADUCA) : onde === 'jardim' ? (h < 0.1 ? PINHEIRO : h < 0.45 ? PERENE : CADUCA) : h < 0.22 ? PERENE : CADUCA);
function arvores(m, t, paraMetros, chao, porMetro, limite) {
  const g = new OffscreenCanvas(GRELHA, GRELHA).getContext('2d', { willReadFrequently: true }), k = GRELHA / 4096;
  g.scale(k, k);
  const tracar = (f) => { g.beginPath(); for (const r of f.loadGeometry()) r.forEach((p, i) => (i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y))); };
  const cada = (nome, fn) => { const c = t.layers[nome]; if (c) for (let i = 0; i < c.length; i++) fn(c.feature(i)); };
  const encher = (f, c) => { if (f.type !== 3) return; tracar(f); g.fillStyle = c; g.fill('evenodd'); };
  cada('landcover', (f) => { const { class: a, subclass: b } = f.properties; if (a === 'wood') encher(f, '#ff0000'); else if (['park', 'garden', 'scrub', 'village_green'].includes(b)) encher(f, b === 'garden' ? '#500000' : '#900000'); });
  cada('landuse', (f) => { if (['pitch', 'cemetery', 'playground', 'track', 'stadium'].includes(f.properties.class)) encher(f, '#000000'); });
  cada('water', (f) => encher(f, '#000000'));
  cada('building', (f) => { encher(f, '#000000'); g.strokeStyle = '#000000'; g.lineWidth = 5 / porMetro; g.stroke(); });
  cada('transportation', (f) => { if (f.type === 3) return encher(f, '#000000'); if (f.properties.brunnel === 'tunnel') return; tracar(f); g.strokeStyle = '#000000'; g.lineWidth = ({ path: 4, track: 5, service: 8, rail: 10, transit: 10, minor: 11 }[f.properties.class] ?? 19) / porMetro; g.stroke(); });
  const d = g.getImageData(0, 0, GRELHA, GRELHA).data, passo = 4.6 / porMetro, sitios = [];
  for (let y = 0; y < 4096; y += passo) for (let x = 0; x < 4096; x += passo) {
    const px = x + sorte(x, y) * passo, py = y + sorte(y, x) * passo;
    if (px >= 4096 || py >= 4096) continue;
    const i = (Math.floor(py * k) * GRELHA + Math.floor(px * k)) * 4, verde = d[i] / 255, h = sorte(px, py);
    if (verde) { if (h < verde * 0.5) sitios.push([px, py, 1, verde > 0.9 ? 'mata' : 'jardim']); continue; }
    // Sem nada marcado no mapa: mato nas escarpas e uma ou outra árvore nos quintais
    if (d[i + 3] || h > 0.4) continue;
    const [mx, mz] = paraMetros(px, py), a = chao([mx, mz]), decl = Math.hypot(chao([mx + 5, mz]) - a, chao([mx, mz + 5]) - a) / 5;
    if (a > 5 && (decl > 0.42 ? h < 0.4 : h < 0.05)) sitios.push([px, py, decl > 0.42 ? 0.62 : 0.85, decl > 0.42 ? 'mato' : 'quintal']);
  }
  const salto = Math.max(1, sitios.length / limite);
  for (let i = 0; i < sitios.length; i += salto) {
    const [px, py, e, onde] = sitios[Math.floor(i)], [x, z] = paraMetros(px, py), h = sorte(px, py * 3);
    if (onde === 'jardim' && naZona(x, z) || onde === 'quintal' && Math.hypot(x - zona[0], z - zona[1]) < 115) continue;
    arvore(m, x, chao([x, z]) - 0.3, z, (2 + h * 2.3) * e, COPAS[Math.floor(sorte(py, px * 7) * COPAS.length)], onde === 'mato' ? PERENE : especie(x, z, sorte(px * 5, py), onde));
  }
}

// Candeeiros ao longo das ruas: um poste fino em cada sítio e, para a noite, onde está a luz
const RUA = { primary: [4.6, 30], secondary: [4.6, 30], tertiary: [3.6, 32], minor: [3.3, 34], pedestrian: [2.6, 28] };
const POSTE = cor('#3f4a4c'), LUZ = cor('#f4ecd2'), ESCURO_SEMAFORO = cor('#2d3338'), VERMELHO = cor('#b8322b'), VERDE_SEMAFORO = cor('#2f8a4c'), VIDRO_ABRIGO = cor('#8ea6ae'), BANCO_ABRIGO = cor('#8a6440');
function candeeiros(m, t, paraMetros, chao, porMetro, folga) {
  const c = t.layers.transportation, g = new OffscreenCanvas(GRELHA, GRELHA).getContext('2d', { willReadFrequently: true }), k = GRELHA / 4096, casas = t.layers.building, sai = [], ha = new Set();
  g.scale(k, k);
  for (let i = 0; i < (casas?.length ?? 0); i++) { g.beginPath(); for (const r of casas.feature(i).loadGeometry()) r.forEach((p, j) => (j ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y))); g.fill('evenodd'); }
  // Nem em cima de carris nem no meio de outra rua
  for (let i = 0; i < (c?.length ?? 0); i++) {
    const f = c.feature(i), { class: q, brunnel } = f.properties, meia = /rail|transit/.test(q) ? 2.6 : RUA[q] ? RUA[q][0] - 1 : 0;
    if (f.type !== 2 || !meia || brunnel === 'tunnel') continue;
    g.lineWidth = (meia * 2) / porMetro; g.beginPath(); for (const l of f.loadGeometry()) l.forEach((p, j) => (j ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y))); g.stroke();
  }
  const d = g.getImageData(0, 0, GRELHA, GRELHA).data, ocupado = (x, y) => d[(Math.floor(y * k) * GRELHA + Math.floor(x * k)) * 4 + 3] > 110;
  for (let i = 0; i < (c?.length ?? 0); i++) {
    const f = c.feature(i), { class: classe, subclass: sub, brunnel } = f.properties, r = RUA[classe] ?? (sub === 'pedestrian' ? RUA.pedestrian : null);
    if (f.type !== 2 || !r || brunnel) continue;
    const passo = (r[1] * folga) / porMetro, meia = r[0] / porMetro;
    for (const l of f.loadGeometry()) {
      let falta = passo * 0.4, n = 0;
      for (let q = 1; q < l.length; q++) {
        const a = l[q - 1], dx = l[q].x - a.x, dy = l[q].y - a.y, c2 = Math.hypot(dx, dy);
        for (; falta < c2; falta += passo) {
          const cx = a.x + (dx * falta) / c2, cy = a.y + (dy * falta) / c2, nx = -dy / c2, ny = dx / c2;
          for (const s of n++ % 2 ? [1, -1] : [-1, 1]) {
            const x = cx + nx * meia * s, y = cy + ny * meia * s, chave = `${Math.round(x * porMetro / 9)},${Math.round(y * porMetro / 9)}`;
            if (x < 0 || y < 0 || x >= 4096 || y >= 4096 || ocupado(x, y) || ha.has(chave)) continue;
            ha.add(chave);
            const [X, Z] = paraMetros(x, y), Y = chao([X, Z]);
            if (Y < 1.2 || (sub !== 'pedestrian' && naRua(X, Z))) break;
            prisma(m, X, Y - 0.3, Z, 0.09, 5.2, POSTE); prisma(m, X - nx * s * 0.5, Y + 4.8, Z - ny * s * 0.5, 0.26, 0.32, LUZ);
            sai.push(X - nx * s * 0.5, Y, Z - ny * s * 0.5);
            break;
          }
        }
        falta -= c2;
      }
    }
  }
  // Com menos pormenor fica um candeeiro sim, um não
  for (const [i, [X, Z]] of desta('postes', 2).entries()) { const Y = chao([X, Z]); if (Y < 1.2 || (folga > 1 && i % 2)) continue; prisma(m, X, Y - 0.3, Z, 0.09, 5.2, POSTE); prisma(m, X, Y + 4.8, Z, 0.26, 0.32, LUZ); sai.push(X, Y, Z); }
  // Semáforos: poste, caixa e as duas luzes viradas para quem vem
  for (const [X, Z, r] of desta('semaforos', 3)) {
    const Y = chao([X, Z]), dx = -Math.cos(r) * 0.12, dz = Math.sin(r) * 0.12;
    prisma(m, X, Y - 0.3, Z, 0.06, 3.3, POSTE); prisma(m, X, Y + 2.3, Z, 0.2, 0.95, ESCURO_SEMAFORO); prisma(m, X + dx, Y + 2.9, Z + dz, 0.12, 0.2, VERMELHO); prisma(m, X + dx, Y + 2.42, Z + dz, 0.12, 0.2, VERDE_SEMAFORO);
  }
  // Abrigos das paragens: cobertura, vidro atrás, banco e o painel do lado
  for (const [X, Z, r] of desta('abrigos', 3)) {
    const Y = chao([X, Z]), c = Math.cos(r), s = Math.sin(r), caixa = (x1, x2, z1, z2, a, b, k) => { const q = [[x1, z1], [x2, z1], [x2, z2], [x1, z2]].map(([x, z]) => [X + x * c + z * s, Z - x * s + z * c]); if (area(q) < 0) q.reverse(); bloco(m, q, Y + a, Y + b, k, k); };
    caixa(-2.05, 2.05, -0.8, 0.8, 2.4, 2.54, POSTE); caixa(-1.85, 1.85, -0.7, -0.64, 0.25, 2.3, VIDRO_ABRIGO); caixa(-1.2, 1.2, -0.5, -0.15, 0.4, 0.48, BANCO_ABRIGO); caixa(1.9, 2.02, -0.6, 0.6, 0, 2.1, VERMELHO); for (const x of [-1.9, 1.85]) caixa(x, x + 0.08, -0.7, -0.62, -0.3, 2.4, POSTE);
  }
  return new Float32Array(sai);
}

// Quem anda na rua, carros estacionados, esplanadas e bancos. Cada linha: tipo, x, y, z, e o resto conforme o tipo
const [GENTE, CARRO, MESA, BANCO] = [0, 1, 2, 3];
function vida(t, paraMetros, chao, porMetro, centro, muito) {
  const c = t.layers.transportation, sai = [], casas = t.layers.building, G = 2048, k = G / 4096;
  if (!c) return new Float32Array(0);
  // Num desenho ficam as casas, a água e os carris; noutro, quantas ruas passam em cada sítio
  const tela = () => { const g = new OffscreenCanvas(G, G).getContext('2d', { willReadFrequently: true }); g.scale(k, k); return g; }, cheio = tela(), cruza = tela();
  const risca = (g, f) => { g.beginPath(); for (const r of f.loadGeometry()) r.forEach((p, i) => (i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y))); };
  for (const n of ['building', 'water']) for (let i = 0; i < (t.layers[n]?.length ?? 0); i++) { risca(cheio, t.layers[n].feature(i)); cheio.fill('evenodd'); }
  cruza.globalCompositeOperation = 'lighter'; cruza.strokeStyle = '#500000';
  for (let i = 0; i < c.length; i++) {
    const f = c.feature(i), { class: q, brunnel } = f.properties;
    if (f.type !== 2 || brunnel === 'tunnel') continue;
    if (/rail|transit/.test(q)) { risca(cheio, f); cheio.lineWidth = 5 / porMetro; cheio.stroke(); }
    else if (RUA[q] || /service|trunk|motorway/.test(q)) { risca(cruza, f); cruza.lineWidth = ((RUA[q]?.[0] ?? 3) * 2) / porMetro; cruza.stroke(); }
  }
  const a = cheio.getImageData(0, 0, G, G).data, b = cruza.getImageData(0, 0, G, G).data, em = (x, y) => (Math.floor(y * k) * G + Math.floor(x * k)) * 4;
  const fora = (x, y) => x < 0 || y < 0 || x >= 4096 || y >= 4096, livre = (x, y) => !fora(x, y) && a[em(x, y) + 3] < 60, semCruzar = (x, y) => !fora(x, y) && b[em(x, y)] < 100;
  const ponto = (x, y) => { const [X, Z] = paraMetros(x, y); return [X, chao([X, Z]), Z]; };
  const pessoa = (x, y, dx, dy, m, h) => { const x2 = x + (dx * m) / porMetro, y2 = y + (dy * m) / porMetro; if (!livre(x, y) || !livre(x2, y2) || !livre((x + x2) / 2, (y + y2) / 2)) return; const p = ponto(x, y), q = ponto(x2, y2); if (p[1] > 1.2 && q[1] > 1.2) sai.push(GENTE, ...p, ...q, h); };
  const parado = (tipo, x, y, rumo, inclina, h) => { const p = ponto(x, y); if (tipo === CARRO && naRua(p[0], p[2])) return; if (p[1] > 1.2) sai.push(tipo, ...p, rumo, inclina, 0, h); };
  for (let i = 0; i < c.length; i++) {
    const f = c.feature(i), { class: q, subclass: s, brunnel } = f.properties, peao = s === 'pedestrian', caminho = q === 'path' && !peao;
    if (brunnel || s === 'steps') continue;
    if (f.type === 3) {
      // Praças e cais: gente espalhada e esplanadas encostadas às casas
      if (!peao && s !== 'footway') continue;
      risca(cruza, f); const cx = f.loadGeometry()[0]; let [x0, y0, x1, y1] = [4096, 4096, 0, 0]; for (const p of cx) { x0 = Math.min(x0, p.x); y0 = Math.min(y0, p.y); x1 = Math.max(x1, p.x); y1 = Math.max(y1, p.y); }
      const passo = (muito ? 7 : 10) / porMetro;
      for (let y = Math.max(0, y0); y < Math.min(4096, y1); y += passo) for (let x = Math.max(0, x0); x < Math.min(4096, x1); x += passo) {
        const h = sorte(x + i, y), g = sorte(y, x + i), px = x + g * passo, py = y + h * passo;
        if (h > 0.6 || !cruza.isPointInPath(px * k, py * k, 'evenodd')) continue;
        const r = g * Math.PI * 2, perto = [[6, 0], [-6, 0], [0, 6], [0, -6]].some(([dx, dy]) => !fora(px + dx / porMetro, py + dy / porMetro) && a[em(px + dx / porMetro, py + dy / porMetro) + 3] > 60);
        if (h < 0.2 && perto && livre(px + 2 / porMetro, py) && livre(px - 2 / porMetro, py) && livre(px, py + 2 / porMetro) && livre(px, py - 2 / porMetro)) parado(MESA, px, py, r, 0, g); else pessoa(px, py, Math.cos(r), Math.sin(r), g < 0.35 ? 0.6 : 5 + g * 9, h);
      }
      continue;
    }
    if (f.type !== 2 || !(RUA[q] || peao || caminho)) continue;
    const meia = peao ? 1.6 : caminho ? 0.9 : RUA[q][0];
    for (const l of f.loadGeometry()) {
      let n = 0, comp = 0; for (let j = 1; j < l.length; j++) comp += Math.hypot(l[j].x - l[j - 1].x, l[j].y - l[j - 1].y);
      const lado = sorte(l[0].x, l[0].y) < 0.5 ? 1 : -1, comprido = comp * porMetro;
      const ao = (passo, fn) => { let falta = 4 / porMetro; for (let j = 1; j < l.length; j++) { const dx = l[j].x - l[j - 1].x, dy = l[j].y - l[j - 1].y, d = Math.hypot(dx, dy) || 1; for (; falta < d; falta += passo / porMetro) fn(l[j - 1].x + (dx * falta) / d, l[j - 1].y + (dy * falta) / d, dx / d, dy / d, sorte(l[j - 1].x + falta, dy + n++)); falta -= d; } };
      // Gente nos passeios, mais no centro e nas ruas de peões
      ao(peao ? 5 : centro ? 15 : caminho ? 30 : 42, (x, y, dx, dy, h) => { const s = h < 0.5 ? 1 : -1, o = ((peao || caminho ? (h * 7 % 1) * meia : meia + 0.9) * s) / porMetro; if (h * 11 % 1 < (muito ? 0.75 : 0.4)) pessoa(x - dy * o, y + dx * o, dx * s, dy * s, 6 + (h * 5 % 1) * 12, h); });
      if ((q === 'minor' || q === 'tertiary') && comprido > 24) ao(6.1, (x, y, dx, dy, h) => {
        const o = ((meia - 0.1) * lado) / porMetro, X = x - dy * o, Y = y + dx * o, f = 2.6 / porMetro;
        if (h > (muito ? 0.68 : 0.34) || !livre(X, Y) || !livre(X + dx * f, Y + dy * f) || !livre(X - dx * f, Y - dy * f) || ![-8, -4, 0, 4, 8].every((m) => fora(x + (dx * m) / porMetro, y + (dy * m) / porMetro) || semCruzar(x + (dx * m) / porMetro, y + (dy * m) / porMetro))) return;
        const p = ponto(X + dx * f, Y + dy * f), q = ponto(X - dx * f, Y - dy * f), vira = h < 0.34 ? 0 : Math.PI, sobe = Math.atan2(p[1] - q[1], 5.2);
        parado(CARRO, X, Y, Math.atan2(-dy, dx) + vira, vira ? -sobe : sobe, (h * 3.7) % 1);
      });
      if (peao && comprido > 20) ao(centro ? 13 : 26, (x, y, dx, dy, h) => { const s = h * 9 % 1 < 0.5 ? 1 : -1, o = (2.1 * s) / porMetro, X = x - dy * o, Y = y + dx * o; if (h < 0.5 && livre(X - (dy * s) / porMetro, Y + (dx * s) / porMetro) && semCruzar(X, Y)) parado(h < 0.38 ? MESA : BANCO, X, Y, Math.atan2(-dy, dx) + (s > 0 ? 0 : Math.PI), 0, h * 2); });
      if (caminho && comprido > 30) ao(24, (x, y, dx, dy, h) => { const s = h < 0.25 ? 1 : -1, o = (1.7 * s) / porMetro, X = x - dy * o, Y = y + dx * o; if (h < 0.42 && livre(X, Y) && !fora(X, Y) && b[em(X, Y)] < 20) parado(BANCO, X, Y, Math.atan2(-dy, dx) + (s > 0 ? Math.PI : 0), 0, h); });
    }
  }
  for (const [X, Z, r, h] of desta('carros', 4)) { if (chao([X, Z]) < 1.2) continue; const dx = Math.cos(r) * 2.6, dz = -Math.sin(r) * 2.6; sai.push(CARRO, X, chao([X, Z]), Z, r, Math.atan2(chao([X + dx, Z + dz]) - chao([X - dx, Z - dz]), 5.2), 0, h); }
  return new Float32Array(sai);
}
// Por onde andam os carros: número de pontos, tipo (0 rua, 1 média, 2 grande, 3 via rápida), sentido, e os pontos em metros
const VIAS = { minor: 0, tertiary: 1, secondary: 2, primary: 2, trunk: 3, motorway: 3 };
function vias(t, paraMetros) {
  const c = t.layers.transportation, sai = [];
  for (let i = 0; i < (c?.length ?? 0); i++) {
    const f = c.feature(i), { class: q, brunnel, oneway, ramp } = f.properties;
    if (f.type !== 2 || !(q in VIAS) || brunnel === 'tunnel' || ramp) continue;
    for (const l of f.loadGeometry()) if (l.length > 1) { sai.push(l.length, VIAS[q], oneway ?? 0); for (const p of l) sai.push(...paraMetros(p.x, p.y)); }
  }
  return new Float32Array(sai);
}
function prisma(m, x, y, z, r, h, c) {
  for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2, b = ((i + 1) / 3) * Math.PI * 2, n = (a + b) / 2, v = [[a, 0], [b, 0], [b, h], [a, h]].map(([q, s]) => m.v(x + Math.cos(q) * r, y + s, z + Math.sin(q) * r, Math.cos(n), 0, Math.sin(n), c, LISO)); m.t(v[0], v[1], v[2]); m.t(v[0], v[2], v[3]); }
}

// Arruma os triângulos em 16 pedaços do quadrado, para a página só desenhar os que estão à vista
function partir(o, x0, z0, lado) {
  const N = 4, n = o.ind.length / 3, onde = new Uint8Array(n), conta = new Uint32Array(N * N + 1), { pos, ind } = o;
  const cel = (v, a) => Math.max(0, Math.min(N - 1, Math.floor(((v - a) / lado) * N)));
  for (let i = 0; i < n; i++) { const p = ind[i * 3] * 3; onde[i] = cel(pos[p + 2], z0) * N + cel(pos[p], x0); conta[onde[i] + 1]++; }
  for (let i = 0; i < N * N; i++) conta[i + 1] += conta[i];
  const novo = new Uint32Array(ind.length), vai = conta.slice(), pedacos = [];
  for (let i = 0; i < n; i++) { const k = vai[onde[i]]++ * 3; novo[k] = ind[i * 3]; novo[k + 1] = ind[i * 3 + 1]; novo[k + 2] = ind[i * 3 + 2]; }
  for (let c = 0; c < N * N; c++) {
    if (conta[c] === conta[c + 1]) continue;
    const a = [Infinity, Infinity, Infinity], b = [-Infinity, -Infinity, -Infinity];
    for (let i = conta[c] * 3; i < conta[c + 1] * 3; i++) for (let k = 0; k < 3; k++) { const v = pos[novo[i] * 3 + k]; if (v < a[k]) a[k] = v; if (v > b[k]) b[k] = v; }
    pedacos.push([conta[c] * 3, (conta[c + 1] - conta[c]) * 3, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) / 2]);
  }
  o.ind = novo; o.pedacos = pedacos;
  return o;
}
self.onmessage = async ({ data: { chave, x, y, url, origem: [ox, oy, s], limite, detalhe } }) => {
  // Uma zona que o aparelho já calculou abre-se logo, sem refazer as contas
  const nome = `/casas-prontas/${x}/${y}/${detalhe ? 'pc' : 'leve'}${self.location.search}&mapa=${encodeURIComponent(url)}`, feita = await abrirPronta(nome);
  if (feita) return self.postMessage({ chave, pronta: true, ...feita.dados }, feita.memoria);
  try {
    const [resposta, edificios, alt] = await Promise.all([fetch(url), fetch(`/mapa/casas/${x}/${y}?v=12`), altitudes(x, y)]);
    const t = new VectorTile(new PbfReader(new Uint8Array(await resposta.arrayBuffer()))), { e, a, r = {} } = edificios.ok ? await edificios.json() : { e: [], a: [] };
    const lado = 1 / N / s, x0 = (x / N - ox) / s, z0 = (y / N - oy) / s, porMetro = lado / 4096;
    const paraMetros = (px, py) => [x0 + px * porMetro, z0 + py * porMetro], passar = (px, py) => paraMetros(px / 4, py / 4);
    const chao = ([mx, mz]) => alt((mx - x0) / lado, (mz - z0) / lado);
    const lng0 = ox * 360 - 180;
    const pontoDe = ([lng, lat]) => [((lng - lng0) / 360) / s, ((1 - Math.asinh(Math.tan(lat * Math.PI / 180)) / Math.PI) / 2 - oy) / s];
    const cache = new Map();
    const perto = (lista, c) => lista.some((p) => { if (!cache.has(p)) cache.set(p, pontoDe(p)); const q = cache.get(p); return Math.hypot(q[0] - c[0], q[1] - c[1]) < p[2]; });
    const m = malha(), longeDoCentro = (c) => Math.hypot(c[0], c[1] - 100) > 1900;
    // Partes altas que não têm nada por baixo assentam no chão; as passagens sobre a rua ficam
    for (const b of e) if (b[1] > 60 && b[0] !== COBERTO) {
      const l = b[9][0], pts = []; for (let i = 0; i < l.length; i += 2) pts.push([l[i], l[i + 1]]);
      const c = [0, 1].map((q) => pts.reduce((t, p) => t + p[q], 0) / pts.length), prova = [c, ...pts.map((p) => p.map((v, q) => v * 0.8 + c[q] * 0.2))];
      const apoio = e.some((q) => { if (q === b || q[1] >= b[1] || q[2] < b[1] - 15) return false; const r = []; for (let i = 0; i < q[9][0].length; i += 2) r.push([q[9][0][i], q[9][0][i + 1]]); return prova.some((p) => dentroDe(p, r)); });
      if (!apoio) b[1] = 0;
    }
    const letreiros = [], ORIGEM = { marques: [-8.6058, 41.1614] };
    igrejas = []; altos = []; zona = [...pontoDe(pormenor.centro), pormenor.raio]; { const [a, b, c, d] = pormenor.quadro, [x1, z1] = pontoDe([pormenor.centro[0] + a / KX, pormenor.centro[1] - b / KY]), [x2, z2] = pontoDe([pormenor.centro[0] + c / KX, pormenor.centro[1] - d / KY]); naRua = (x, z) => x > x1 && z > z1 && x < x2 && z < z2; } zona.de = pontoDe; zona.passar = passar; daRua = r; zona.ca = (x, z) => x >= x0 && z >= z0 && x < x0 + lado && z < z0 + lado;
    passarDe = (_, o) => { const [bx, bz] = pontoDe(ORIGEM[o] ?? [-8.62915, 41.15586]); return ([a, b]) => [bx + a, bz + b]; };
    for (const b of e) casa(m, b, passar, chao, perto, longeDoCentro, detalhe, letreiros);
    const placas = porLetreiros(m, letreiros, t, paraMetros);
    // Primeiro as árvores que estão no mapa, uma a uma; depois as das matas e jardins
    const salto = Math.max(1, a.length / 2 / limite);
    for (let i = 0; i < a.length / 2; i += salto) { const k = Math.floor(i) * 2, [mx, mz] = passar(a[k], a[k + 1]), h = sorte(a[k], a[k + 1]); if (!naZona(mx, mz)) arvore(m, mx, chao([mx, mz]) - 0.3, mz, 1.9 + h * 1.7, COPAS[Math.floor(h * 97) % COPAS.length], especie(mx, mz, sorte(a[k + 1], a[k] * 3), 'rua')); }
    arvores(m, t, paraMetros, chao, porMetro, limite);
    for (const [X, Z, r, palma] of daqui(pormenor.arvores, 4)) arvore(m, X, chao([X, Z]) - 0.3, Z, r, COPAS[Math.floor(sorte(X, Z) * COPAS.length)], palma ? PALMEIRA : 'platano');
    const lampadas = candeeiros(m, t, paraMetros, chao, porMetro, detalhe ? 1 : 1.8), rua = vida(t, paraMetros, chao, porMetro, Math.hypot(x0 + lado / 2, z0 + lado / 2 - 100) < 1500, detalhe), estradas = vias(t, paraMetros), o = partir(m.fim(), x0, z0, lado);
    const copia = resposta.ok && (edificios.ok || edificios.status === 404) && embrulhar({ ...o, placas, lampadas, rua, estradas });
    self.postMessage({ chave, ...o, placas, lampadas, rua, estradas }, [lampadas.buffer, rua.buffer, estradas.buffer, o.pos.buffer, o.nor.buffer, o.cor.buffer, o.uv.buffer, o.ind.buffer]);
    if (copia) await guardarPronta(nome, copia);
  } catch (e) { self.postMessage({ chave, erro: e.message }); }
};
