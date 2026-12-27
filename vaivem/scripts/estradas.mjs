// Encosta os percursos da STCP às ruas que o mapa desenha. Os originais cortam curvas e passam por cima das casas.
import { VectorTile } from '@mapbox/vector-tile';
import { PbfReader } from 'pbf';

const Z = 14, N = 2 ** Z, KX = Math.cos(41.155 * Math.PI / 180) * 111320, KY = 111195;
const tx = (lng) => ((lng + 180) / 360) * N, ty = (lat) => ((1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) / 2) * N;
const lngDe = (x) => (x / N) * 360 - 180, latDe = (y) => (Math.atan(Math.sinh(Math.PI * (1 - (2 * y) / N))) * 180) / Math.PI;
const CUSTO = { service: 0.7, track: 1.5, path: 2.5, pedestrian: 1.5 };

export async function rede([oeste, sul, este, norte]) {
  const url = (await (await fetch('https://tiles.openfreemap.org/planet')).json()).tiles[0], quadrados = [];
  for (let x = Math.floor(tx(oeste)); x <= tx(este); x++) for (let y = Math.floor(ty(norte)); y <= ty(sul); y++) quadrados.push([x, y]);
  const lidos = [];
  for (let i = 0; i < quadrados.length; i += 16) lidos.push(...await Promise.all(quadrados.slice(i, i + 16).map(async ([x, y]) => [x, y, new VectorTile(new PbfReader(new Uint8Array(await (await fetch(url.replace('{z}', Z).replace('{x}', x).replace('{y}', y))).arrayBuffer())))])));

  const nos = new Map(), xs = [], ys = [];
  let brutas = [];
  const no = (gx, gy, borda) => {
    const k = `${gx},${gy}`;
    if (nos.has(k)) return nos.get(k);
    if (borda) for (let a = -4; a <= 4; a++) for (let b = -4; b <= 4; b++) { const v = nos.get(`${gx + a},${gy + b}`); if (v !== undefined) return v; }
    const id = xs.length; nos.set(k, id); xs.push(gx); ys.push(gy);
    return id;
  };
  const pontas = new Set();
  for (const [x, y, t] of lidos) {
    const c = t.layers.transportation;
    for (let i = 0; i < (c?.length ?? 0); i++) {
      const f = c.feature(i), p = f.properties;
      if (f.type !== 2 || /rail|transit|ferry|aerialway|raceway|construction/.test(p.class) || (p.class === 'path' && !/pedestrian|bus/.test(p.subclass ?? ''))) continue;
      const custo = CUSTO[p.subclass] ?? CUSTO[p.class] ?? 0, sentido = +(p.oneway ?? 0);
      for (const l of f.loadGeometry()) for (let k = 1; k < l.length; k++) {
        const a = l[k - 1], dx = l[k].x - a.x, dy = l[k].y - a.y;
        let t0 = 0, t1 = 1;
        for (const [o, d] of [[a.x, dx], [a.y, dy]]) { if (!d) { if (o < 0 || o > 4096) t1 = -1; continue; } const u = -o / d, v = (4096 - o) / d; t0 = Math.max(t0, Math.min(u, v)); t1 = Math.min(t1, Math.max(u, v)); }
        if (t1 <= t0) continue;
        const [n1, n2] = [t0, t1].map((q) => { const u = Math.round(a.x + dx * q), v = Math.round(a.y + dy * q); return no(x * 4096 + u, y * 4096 + v, u % 4096 === 0 || v % 4096 === 0); });
        if (n1 === n2) continue;
        brutas.push([n1, n2, custo, sentido]);
        if (k === 1) pontas.add(n1);
        if (k === l.length - 1) pontas.add(n2);
      }
    }
  }
  // Ruas que encostam ao meio de outras
  const CEL = 96, celas = new Map(), cortes = new Map();
  brutas.forEach(([a, b], i) => { for (let u = Math.floor(Math.min(xs[a], xs[b]) / CEL); u <= Math.max(xs[a], xs[b]) / CEL; u++) for (let v = Math.floor(Math.min(ys[a], ys[b]) / CEL); v <= Math.max(ys[a], ys[b]) / CEL; v++) { const k = u + ',' + v; (celas.get(k) ?? celas.set(k, []).get(k)).push(i); } });
  for (const p of pontas) {
    const vistos = new Set();
    for (let u = -1; u <= 1; u++) for (let v = -1; v <= 1; v++) for (const i of celas.get((Math.floor(xs[p] / CEL) + u) + ',' + (Math.floor(ys[p] / CEL) + v)) ?? []) {
      const [a, b] = brutas[i];
      if (vistos.has(i) || a === p || b === p) continue;
      vistos.add(i);
      const dx = xs[b] - xs[a], dy = ys[b] - ys[a], t = ((xs[p] - xs[a]) * dx + (ys[p] - ys[a]) * dy) / (dx * dx + dy * dy);
      if (t < -0.02 || t > 1.02 || Math.hypot(xs[a] + t * dx - xs[p], ys[a] + t * dy - ys[p]) > 5) continue;
      (cortes.get(i) ?? cortes.set(i, []).get(i)).push([t, p]);
    }
  }
  brutas = brutas.flatMap(([a, b, c, s], i) => { const l = [a, ...(cortes.get(i) ?? []).sort((p, q) => p[0] - q[0]).map((q) => q[1]), b]; return l.slice(1).map((n, k) => [l[k], n, c, s]).filter((e) => e[0] !== e[1]); });

  // Em metros, com cada rua nos dois sentidos; em contramão custa mais, mas há faixas só para autocarros
  const px = xs.map((x) => (lngDe(x / 4096) + 8.6) * KX), py = ys.map((y) => (latDe(y / 4096) - 41.15) * KY);
  const arcos = [], saem = xs.map(() => []), grade = new Map(), LADO = 40;
  for (const [a, b, c, s] of brutas) for (const [p, q, contra] of [[a, b, s === -1], [b, a, s === 1]]) {
    const d = Math.hypot(px[q] - px[p], py[q] - py[p]); if (!d) continue;
    const i = arcos.length; arcos.push({ i, p, q, d, custo: c + (contra ? 2.2 : 0), ux: (px[q] - px[p]) / d, uy: (py[q] - py[p]) / d, unico: s !== 0 }); saem[p].push(i);
    for (let n = 0, m = Math.ceil(d / 20); n <= m; n++) { const k = Math.floor((px[p] + ((px[q] - px[p]) * n) / m) / LADO) + ',' + Math.floor((py[p] + ((py[q] - py[p]) * n) / m) / LADO), g = grade.get(k) ?? grade.set(k, []).get(k); if (g.at(-1) !== i) g.push(i); }
  }
  // Caminhos curtos a partir de um cruzamento
  const guardados = new Map(), LONGE = 260;
  const perto = (n) => {
    if (guardados.has(n)) return guardados.get(n);
    const dist = new Map([[n, [0, -1]]]), fila = [[0, n]];
    while (fila.length) {
      let m = 0; for (let i = 1; i < fila.length; i++) if (fila[i][0] < fila[m][0]) m = i;
      const [d, u] = fila[m]; fila[m] = fila.at(-1); fila.pop();
      if (d > dist.get(u)[0]) continue;
      for (const i of saem[u]) { const e = arcos[i], v = d + e.d * (1 + e.custo * 0.15); if (v < LONGE && v < (dist.get(e.q)?.[0] ?? Infinity)) { dist.set(e.q, [v, i]); fila.push([v, e.q]); } }
    }
    // Só os últimos: guardar os caminhos todos passava dos 700 MB
    if (guardados.size > 2500) guardados.clear();
    guardados.set(n, dist);
    return dist;
  };

  /** Recebe [[lng, lat, metros]…]; devolve os pontos em cima da rua e a troca das distâncias antigas pelas novas. */
  function encostar(l) {
    const P = l.map(([lng, lat, s]) => [(lng + 8.6) * KX, (lat - 41.15) * KY, s]), passos = [], PASSO = 18;
    for (let i = 1; i < P.length; i++) { const [a, b] = [P[i - 1], P[i]], d = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.max(1, Math.round(d / PASSO)); if (d < 0.5) continue; for (let k = 0; k < m; k++) passos.push([a[0] + ((b[0] - a[0]) * k) / m, a[1] + ((b[1] - a[1]) * k) / m, a[2] + ((b[2] - a[2]) * k) / m, (b[0] - a[0]) / d, (b[1] - a[1]) / d]); }
    passos.push([...P.at(-1), passos.at(-1)[3], passos.at(-1)[4]]);
    const camadas = passos.map(([x, y, , ux, uy]) => {
      const vistos = new Set(), c = [];
      for (let u = -1; u <= 1; u++) for (let v = -1; v <= 1; v++) for (const i of grade.get((Math.floor(x / LADO) + u) + ',' + (Math.floor(y / LADO) + v)) ?? []) {
        if (vistos.has(i)) continue; vistos.add(i);
        const e = arcos[i], t = Math.max(0, Math.min(e.d, (x - px[e.p]) * e.ux + (y - py[e.p]) * e.uy)), ex = px[e.p] + e.ux * t, ey = py[e.p] + e.uy * t, d = Math.hypot(ex - x, ey - y), vira = 1 - (e.ux * ux + e.uy * uy);
        if (d < 45) c.push({ e, t, x: ex, y: ey, custo: (d * d) / 220 + e.custo + vira * 2.2 });
      }
      return [...c.sort((a, b) => a.custo - b.custo).slice(0, 14), { e: null, x, y, custo: 9 }];
    });
    for (const c of camadas[0]) c.total = c.custo;
    for (let k = 1; k < camadas.length; k++) {
      const reta = Math.hypot(passos[k][0] - passos[k - 1][0], passos[k][1] - passos[k - 1][1]);
      for (const c of camadas[k]) {
        c.total = Infinity;
        for (const a of camadas[k - 1]) {
          let ir;
          if (!a.e || !c.e) ir = a.e === c.e ? 0 : 7 + Math.hypot(a.x - c.x, a.y - c.y) / 6;
          else if (a.e === c.e && c.t >= a.t - 1) ir = Math.abs(c.t - a.t - reta) / 5;
          else { const r = perto(a.e.q).get(c.e.p); if (!r) continue; ir = Math.abs(a.e.d - a.t + r[0] + c.t - reta) / 5 + (a.e.q === c.e.q && a.e.p === c.e.p ? 0 : c.e.p === a.e.q && c.e.q === a.e.p ? 8 : 0); }
          const total = a.total + ir + c.custo;
          if (total < c.total) { c.total = total; c.de = a; }
        }
      }
    }
    let c = camadas.at(-1).reduce((m, x) => (x.total < m.total ? x : m)); const via = [];
    for (; c; c = c.de) via.unshift(c);
    const pontos = [], troca = [];
    let s = 0;
    const por = (x, y, unico) => { const u = pontos.at(-1); if (u) { const d = Math.hypot(x - u[0], y - u[1]); if (d < 0.3) return; s += d; } pontos.push([x, y, s, unico ? 1 : 0]); };
    via.forEach((b, k) => {
      const a = via[k - 1];
      if (a?.e && b.e && a.e !== b.e) { const r = perto(a.e.q), meio = []; let n = b.e.p; while (n !== a.e.q) { meio.unshift(n); n = arcos[r.get(n)[1]].p; } por(px[a.e.q], py[a.e.q], a.e.unico); for (const m of meio) por(px[m], py[m], arcos[r.get(m)[1]].unico); }
      por(b.x, b.y, b.e?.unico);
      troca.push([passos[k][2], s]);
    });
    return { pontos: pontos.map(([x, y, d, u]) => [x / KX - 8.6, y / KY + 41.15, d, u]), troca, livres: via.filter((v) => !v.e).length / via.length, contra: via.filter((v) => v.e?.custo >= 2.2).length / via.length };
  }
  return { encostar, nos: xs.length, arcos: arcos.length };
}

// Tira os pontos do traçado que não mudam a forma mais de 60 cm
export function simples(l, tol = 0.6) {
  const fica = new Uint8Array(l.length), pilha = [[0, l.length - 1]];
  fica[0] = fica[l.length - 1] = 1;
  while (pilha.length) {
    const [a, b] = pilha.pop(), dx = (l[b][1] - l[a][1]) * KX, dy = (l[b][2] - l[a][2]) * KY, m = dx * dx + dy * dy;
    let pior = tol, qual = 0;
    for (let i = a + 1; i < b; i++) {
      const px = (l[i][1] - l[a][1]) * KX, py = (l[i][2] - l[a][2]) * KY, t = m ? Math.max(0, Math.min(1, (px * dx + py * dy) / m)) : 0, d = Math.hypot(px - t * dx, py - t * dy);
      if (d > pior) { pior = d; qual = i; }
    }
    if (qual) { fica[qual] = 1; pilha.push([a, qual], [qual, b]); }
  }
  return l.filter((_, i) => fica[i]);
}
// A distância de cada paragem, medida no traçado novo: perto de onde estava e em cima do sinal
export function naRua({ pontos, troca }, d, [lng, lat], antes) {
  let i = 1; while (i < troca.length - 1 && troca[i][0] < d) i++;
  const [a, b] = [troca[i - 1], troca[i]], s0 = a[1] + (b[1] - a[1]) * Math.max(0, Math.min(1, (d - a[0]) / (b[0] - a[0] || 1)));
  let melhor = s0, m = Infinity;
  for (let k = 1; k < pontos.length; k++) {
    const [p, q] = [pontos[k - 1], pontos[k]]; if (q[2] < s0 - 60 || p[2] > s0 + 60) continue;
    const dx = (q[0] - p[0]) * KX, dy = (q[1] - p[1]) * KY, x = (lng - p[0]) * KX, y = (lat - p[1]) * KY, t = Math.max(0, Math.min(1, (x * dx + y * dy) / (dx * dx + dy * dy || 1))), s = p[2] + (q[2] - p[2]) * t, c = Math.hypot(x - t * dx, y - t * dy) + Math.abs(s - s0) / 6;
    if (s >= antes && c < m) { m = c; melhor = s; }
  }
  return Math.max(antes, melhor);
}
