// Transforma um quadrado do mapa em casas com telhado, fachada e janelas, e em árvores nos jardins.
// Corre fora da página principal. As medidas são metros a partir da origem que a página envia.
import { VectorTile } from '@mapbox/vector-tile';
import { PbfReader } from 'pbf';
import earcut from 'earcut';

const Z = 14, N = 2 ** Z, GRELHA = 1024, ANDAR = 3.1;
const cor = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const FACHADAS = ['#f3ead6', '#f3ead6', '#ffffff', '#efd9a7', '#e8c06f', '#d98a5b', '#c9604a', '#e9b9a4', '#a9c4d6', '#5f8fbf', '#b9cfae', '#cfc8ba', '#ded7c8'].map(cor);
const TELHAS = ['#cb7450', '#bf6a4a', '#d58a62', '#b46248', '#c67d5c', '#b87258'].map(cor);
const PLANOS = ['#cbc8c0', '#b9bcbd', '#d8d3c6'].map(cor);
const COPAS = ['#5f9a4c', '#74ad57', '#4d8747', '#8ab860'].map(cor);
const GRANITO = cor('#c4b79e');
const PAREDE = 0, TELHA = 85, LISO = 170, COPA = 255;
// [longitude, latitude, raio em metros]
const DE_GRANITO = [[-8.61440, 41.14575, 45], [-8.61121, 41.1428, 40], [-8.61085, 41.14985, 45], [-8.60960, 41.14550, 50], [-8.6158, 41.14135, 35]];
const TIRAR = [[-8.63078, 41.15888, 30], [-8.58375, 41.1618, 60], [-8.62589, 41.14682, 30]];

const sorte = (a, b) => { const s = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453; return s - Math.floor(s); };

async function altitudes(x, y) {
  const r = await fetch(`https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${Z}/${x}/${y}.png`);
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
  const [a, b, d] = pts;
  const p = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], q = [d[0] - a[0], d[1] - a[1], d[2] - a[2]];
  let n = [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]];
  const l = Math.hypot(...n) || 1, s = n[1] < 0 ? -1 : 1;
  n = n.map((k) => (k / l) * s);
  const base = pts.map((v) => m.v(...v, ...n, c, tipo, v[0] * n[2] - v[2] * n[0], v[1]));
  for (let i = 2; i < base.length; i++) m.t(base[0], base[i - 1], base[i]);
}

function telhadoDeAguas(m, r, topo, c, semente) {
  let { u, x1, x2, y1, y2 } = r;
  let L = x2 - x1, W = y2 - y1;
  if (W > L) { [x1, x2, y1, y2] = [y1, y2, -x2, -x1]; u = [-u[1], u[0]]; [L, W] = [W, L]; }
  const o = 0.2, em = (x, y, h) => [x * u[0] - y * u[1], h, x * u[1] + y * u[0]];
  x1 -= o; x2 += o; y1 -= o; y2 += o;
  const sobe = Math.min(W * 0.3, 3.4), meio = (y1 + y2) / 2, h = topo + sobe;
  const recuo = semente > 0.72 ? 0 : Math.min(W * 0.42, L / 2 - 0.2);
  const a = em(x1, y1, topo), b = em(x2, y1, topo), d = em(x2, y2, topo), e = em(x1, y2, topo), f = em(x1 + recuo, meio, h), g = em(x2 - recuo, meio, h);
  face(m, [a, b, g, f], c, TELHA); face(m, [e, d, g, f], c, TELHA); face(m, [b, d, g], c, TELHA); face(m, [a, e, f], c, TELHA);
}

function telhadoRecuado(m, r, topo, c, d) {
  const n = r.length, dentro = [];
  for (let i = 0; i < n; i++) {
    const p = r[(i + n - 1) % n], a = r[i], b = r[(i + 1) % n];
    const l1 = Math.hypot(a[0] - p[0], a[1] - p[1]) || 1, l2 = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const n1 = [-(a[1] - p[1]) / l1, (a[0] - p[0]) / l1], n2 = [-(b[1] - a[1]) / l2, (b[0] - a[0]) / l2];
    const k = 1 + n1[0] * n2[0] + n1[1] * n2[1];
    if (k < 0.35) return false;
    dentro.push([a[0] + ((n1[0] + n2[0]) / k) * d, a[1] + ((n1[1] + n2[1]) / k) * d]);
  }
  // Se alguma aresta virou ao contrário, o recuo não cabe nesta planta
  for (let i = 0; i < n; i++) {
    const a = r[i], b = r[(i + 1) % n], e = dentro[i], f = dentro[(i + 1) % n];
    if ((b[0] - a[0]) * (f[0] - e[0]) + (b[1] - a[1]) * (f[1] - e[1]) <= 0) return false;
  }
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; face(m, [[r[i][0], topo, r[i][1]], [r[j][0], topo, r[j][1]], [dentro[j][0], topo + d * 0.6, dentro[j][1]], [dentro[i][0], topo + d * 0.6, dentro[i][1]]], c, TELHA); }
  tampa(m, [dentro], topo + d * 0.6, c, TELHA);
  return true;
}

function tampa(m, aneis, y, c, tipo) {
  const plano = [], furos = [];
  aneis.forEach((a, i) => { if (i) furos.push(plano.length / 2); for (const p of a) plano.push(p[0], p[1]); });
  const base = [];
  for (let i = 0; i < plano.length; i += 2) base.push(m.v(plano[i], y, plano[i + 1], 0, 1, 0, c, tipo, plano[i], plano[i + 1]));
  const t = earcut(plano, furos);
  for (let i = 0; i < t.length; i += 3) m.t(base[t[i]], base[t[i + 1]], base[t[i + 2]]);
}

function casa(m, aneis, alto, baixo, chao, perto) {
  const fora = aneis[0], s = area(fora);
  if (s < 5) return;
  const r = retangulo(fora);
  if (!r) return;
  const centro = [fora.reduce((t, p) => t + p[0], 0) / fora.length, fora.reduce((t, p) => t + p[1], 0) / fora.length];
  if (perto(TIRAR, centro)) return;
  const h0 = sorte(centro[0], centro[1]), h1 = sorte(centro[1], centro[0]), granito = perto(DE_GRANITO, centro);
  const cotas = fora.map(chao), min = Math.min(...cotas), med = cotas.reduce((a, b) => a + b, 0) / cotas.length;
  const altura = alto - baixo + (alto <= 6 ? h1 * 1.3 : 0), piso = baixo ? med + baixo : med, topo = piso + altura;
  const andares = Math.max(1, Math.round(altura / ANDAR)), grande = alto > 24 || s > 2600;
  const fachada = granito ? GRANITO : grande ? FACHADAS[[0, 2, 11, 12][Math.floor(h0 * 4)]] : FACHADAS[Math.floor(h0 * FACHADAS.length)];
  const pe = baixo ? piso : min - 1.5, vPe = ((pe - piso) / altura) * andares;
  for (const a of aneis) for (let i = 0; i < a.length; i++) {
    const p = a[i], q = a[(i + 1) % a.length], dx = q[0] - p[0], dz = q[1] - p[1], l = Math.hypot(dx, dz);
    if (l < 0.3) continue;
    const vaos = l < 2 ? 0 : Math.max(1, Math.round(l / 2.7)), u0 = Math.floor(sorte(p[0], q[1]) * 400), n = [dz / l, 0, -dx / l];
    const k = [m.v(p[0], pe, p[1], ...n, fachada, PAREDE, u0, vPe), m.v(q[0], pe, q[1], ...n, fachada, PAREDE, u0 + vaos, vPe), m.v(q[0], topo, q[1], ...n, fachada, PAREDE, u0 + vaos, andares), m.v(p[0], topo, p[1], ...n, fachada, PAREDE, u0, andares)];
    m.t(k[0], k[1], k[2]); m.t(k[0], k[2], k[3]);
  }
  const telha = TELHAS[Math.floor(h1 * TELHAS.length)], W = Math.min(r.x2 - r.x1, r.y2 - r.y1);
  if (alto <= 24 && aneis.length === 1) {
    if (s / r.s > 0.8 && W > 2.5 && W < 17) return telhadoDeAguas(m, r, topo, telha, h0);
    if (fora.length <= 24 && s < 2600) for (const d of [Math.min(2.6, W * 0.24), Math.min(1, W * 0.1)]) if (d > 0.3 && telhadoRecuado(m, fora, topo, telha, d)) return;
  }
  tampa(m, aneis, topo, grande ? (granito ? GRANITO : PLANOS[Math.floor(h1 * 3)]) : telha, grande ? LISO : TELHA);
}

function arvore(m, x, y, z, raio, c) {
  const alt = raio * 2.3, aneis = [[0.32, 0.82], [0.72, 0.78]], base = m.v(x, y + alt * 0.12, z, 0, -1, 0, c, COPA), linhas = [];
  aneis.forEach(([h, r], k) => { const l = []; for (let i = 0; i < 6; i++) { const a = ((i + k / 2) / 6) * Math.PI * 2, s = Math.sin(a), q = Math.cos(a); l.push(m.v(x + q * raio * r, y + alt * h, z + s * raio * r, q * 0.8, k ? 0.6 : -0.1, s * 0.8, c, COPA)); } linhas.push(l); });
  const cimo = m.v(x, y + alt, z, 0, 1, 0, c, COPA), [a, b] = linhas;
  for (let i = 0; i < 6; i++) { const j = (i + 1) % 6; m.t(base, a[i], a[j]); m.t(a[i], a[j], b[i]); m.t(a[j], b[j], b[i]); m.t(b[i], b[j], cimo); }
}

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
    const verde = d[(Math.floor(py * k) * GRELHA + Math.floor(px * k)) * 4] / 255;
    if (verde && sorte(px, py) < verde * 0.5) sitios.push([px, py]);
  }
  const salto = Math.max(1, sitios.length / limite);
  for (let i = 0; i < sitios.length; i += salto) {
    const [px, py] = sitios[Math.floor(i)], [x, z] = paraMetros(px, py), h = sorte(px, py * 3);
    arvore(m, x, chao([x, z]) - 0.3, z, 2 + h * 2.3, COPAS[Math.floor(sorte(py, px * 7) * COPAS.length)]);
  }
}

self.onmessage = async ({ data: { chave, x, y, url, origem: [ox, oy, s], limite } }) => {
  try {
    const [resposta, alt] = await Promise.all([fetch(url), altitudes(x, y)]);
    const t = new VectorTile(new PbfReader(new Uint8Array(await resposta.arrayBuffer())));
    const lado = 1 / N / s, x0 = (x / N - ox) / s, z0 = (y / N - oy) / s, porMetro = lado / 4096;
    const paraMetros = (px, py) => [x0 + px * porMetro, z0 + py * porMetro];
    const chao = ([mx, mz]) => alt((mx - x0) / lado, (mz - z0) / lado);
    const lng0 = ox * 360 - 180;
    const pontoDe = ([lng, lat]) => [((lng - lng0) / 360) / s, ((1 - Math.asinh(Math.tan(lat * Math.PI / 180)) / Math.PI) / 2 - oy) / s];
    const cache = new Map();
    const perto = (lista, c) => lista.some((p) => { if (!cache.has(p)) cache.set(p, pontoDe(p)); const q = cache.get(p); return Math.hypot(q[0] - c[0], q[1] - c[1]) < p[2]; });
    const m = malha(), b = t.layers.building;
    for (let i = 0; b && i < b.length; i++) {
      const f = b.feature(i), p = f.properties;
      if (p.hide_3d) continue;
      let atual = null;
      const fechar = () => {
        if (!atual) return;
        // As casas na margem vêm repetidas no quadrado do lado: fica com elas o que tem o centro
        const c = atual.px.reduce((q, v) => [q[0] + v.x, q[1] + v.y], [0, 0]).map((v) => v / atual.px.length);
        if (c[0] >= 0 && c[0] < 4096 && c[1] >= 0 && c[1] < 4096) casa(m, atual.aneis, p.render_height || 6, p.render_min_height || 0, chao, perto);
      };
      for (const anel of f.loadGeometry()) {
        const px = anel.slice(0, -1), r = px.map((v) => paraMetros(v.x, v.y));
        if (r.length < 3) continue;
        if (area(r) > 0) { fechar(); atual = { px, aneis: [r] }; } else atual?.aneis.push(r);
      }
      fechar();
    }
    arvores(m, t, paraMetros, chao, porMetro, limite);
    const o = m.fim();
    self.postMessage({ chave, ...o }, [o.pos.buffer, o.nor.buffer, o.cor.buffer, o.uv.buffer, o.ind.buffer]);
  } catch (e) { self.postMessage({ chave, erro: e.message }); }
};
