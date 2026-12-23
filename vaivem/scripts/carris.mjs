// O que os horários do metro e dos comboios têm em comum: ler o ficheiro GTFS e seguir os carris do mapa.
import zlib from 'node:zlib';
import { VectorTile } from '@mapbox/vector-tile';
import { PbfReader } from 'pbf';

export function lerGtfs(zip) {
  const ficheiros = {};
  let fim = zip.length - 22;
  while (zip.readUInt32LE(fim) !== 0x06054b50) fim--;
  for (let i = 0, p = zip.readUInt32LE(fim + 16); i < zip.readUInt16LE(fim + 10); i++) {
    const n = zip.readUInt16LE(p + 28), loc = zip.readUInt32LE(p + 42), nome = zip.toString('utf8', p + 46, p + 46 + n);
    const ini = loc + 30 + zip.readUInt16LE(loc + 26) + zip.readUInt16LE(loc + 28), dados = zip.subarray(ini, ini + zip.readUInt32LE(p + 20));
    ficheiros[nome] = zip.readUInt16LE(p + 10) ? zlib.inflateRawSync(dados) : dados;
    p += 46 + n + zip.readUInt16LE(p + 30) + zip.readUInt16LE(p + 32);
  }
  return function* tabela(nome) {
    const linhas = ficheiros[nome].toString('utf8').replace(/^\uFEFF/, '').split(/\r?\n/), cab = linhas[0].split(',');
    for (const l of linhas.slice(1)) if (l) { const c = l.split(','); yield Object.fromEntries(cab.map((k, j) => [k, c[j]])); }
  };
}

// Um quadrado que falha deixava um buraco na linha sem ninguém dar por isso: insiste, e se não vier diz
async function quadrado(url) {
  for (let n = 0; ; n++) {
    try { const r = await fetch(url, { headers: { 'User-Agent': 'mapa-3d/0.1' } }); if (!r.ok) throw new Error(`${r.status}`); return new Uint8Array(await r.arrayBuffer()); } catch (e) { if (n > 4) throw new Error(`${url}: ${e.message}`); await new Promise((ok) => setTimeout(ok, 500 * 2 ** n)); }
  }
}

/* ---------- carris: o ficheiro só traz retas entre estações, o caminho vem do mapa ---------- */
export async function carris({ estacoes, lista, serve, mao = 1, folga = 0.35, encosto = 5, cose = 0 }) {
  const Z = 14, N = 2 ** Z, KX = Math.cos(41.18 * Math.PI / 180) * 111320, KY = 111195, UNI = 40075016.7 * Math.cos(41.18 * Math.PI / 180) / N / 4096;
  const tx = (lng) => ((lng + 180) / 360) * N, ty = (lat) => ((1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) / 2) * N;
  const lngDe = (x) => (x / N) * 360 - 180, latDe = (y) => (Math.atan(Math.sinh(Math.PI * (1 - (2 * y) / N))) * 180) / Math.PI;
  const quadrados = new Set();
  for (const p of lista) for (let i = 1; i < p.paragens.length; i++) { const a = estacoes[p.paragens[i - 1]], b = estacoes[p.paragens[i]], n = Math.max(8, Math.ceil(Math.hypot(tx(a[2]) - tx(b[2]), ty(a[3]) - ty(b[3])) * 2)); for (let k = 0; k <= n; k++) { const x = tx(a[2] + ((b[2] - a[2]) * k) / n), y = ty(a[3] + ((b[3] - a[3]) * k) / n); for (const u of [-folga, 0, folga]) for (const v of [-folga, 0, folga]) quadrados.add(`${Math.floor(x + u)}/${Math.floor(y + v)}`); } }
  const url = (await (await fetch('https://tiles.openfreemap.org/planet')).json()).tiles[0], pedir = [...quadrados], lidos = [];
  for (let i = 0; i < pedir.length; i += 16) lidos.push(...await Promise.all(pedir.slice(i, i + 16).map(async (k) => { const [x, y] = k.split('/').map(Number); return [x, y, new VectorTile(new PbfReader(await quadrado(url.replace('{z}', Z).replace('{x}', x).replace('{y}', y))))]; })));

  const nos = new Map(), gx = [], gy = [], pontas = new Set();
  let brutas = [];
  const no = (x, y, borda) => {
    const k = `${x},${y}`;
    if (nos.has(k)) return nos.get(k);
    // Na borda, os dois quadrados podem cortar o mesmo carril em pontos um pouco diferentes: junta ao mais perto
    if (borda) { let m = encosto + 0.1, qual; for (let a = -encosto; a <= encosto; a++) for (let b = -encosto; b <= encosto; b++) { const v = nos.get(`${x + a},${y + b}`), d = Math.hypot(a, b); if (v !== undefined && d < m) { m = d; qual = v; } } if (qual !== undefined) return qual; }
    nos.set(k, gx.length); gx.push(x); gy.push(y);
    return gx.length - 1;
  };
  const CUSTO = { crossover: 2.5, yard: 4, siding: 2, spur: 4 };
  for (const [x, y, t] of lidos) {
    const c = t.layers.transportation;
    for (let i = 0; i < (c?.length ?? 0); i++) {
      const f = c.feature(i), p = f.properties;
      if (f.type !== 2 || !serve(p)) continue;
      const tipo = p.brunnel === 'tunnel' ? 1 : p.brunnel === 'bridge' ? 2 : 0;
      for (const l of f.loadGeometry()) for (let k = 1; k < l.length; k++) {
        const a = l[k - 1], dx = l[k].x - a.x, dy = l[k].y - a.y;
        let t0 = 0, t1 = 1;
        for (const [o, d] of [[a.x, dx], [a.y, dy]]) { if (!d) { if (o < 0 || o > 4096) t1 = -1; continue; } const u = -o / d, v = (4096 - o) / d; t0 = Math.max(t0, Math.min(u, v)); t1 = Math.min(t1, Math.max(u, v)); }
        if (t1 <= t0) continue;
        const [n1, n2] = [t0, t1].map((q) => { const u = Math.round(a.x + dx * q), v = Math.round(a.y + dy * q); return no(x * 4096 + u, y * 4096 + v, u % 4096 === 0 || v % 4096 === 0); });
        if (n1 === n2) continue;
        brutas.push([n1, n2, CUSTO[p.service] ?? 1, tipo]);
        if (k === 1) pontas.add(n1);
        if (k === l.length - 1) pontas.add(n2);
      }
    }
  }
  // Agulhas que encostam ao meio de outra via
  const cortes = new Map();
  for (const p of pontas) brutas.forEach(([a, b], i) => {
    if (a === p || b === p || Math.min(gx[a], gx[b]) > gx[p] + 6 || Math.max(gx[a], gx[b]) < gx[p] - 6 || Math.min(gy[a], gy[b]) > gy[p] + 6 || Math.max(gy[a], gy[b]) < gy[p] - 6) return;
    const dx = gx[b] - gx[a], dy = gy[b] - gy[a], t = ((gx[p] - gx[a]) * dx + (gy[p] - gy[a]) * dy) / (dx * dx + dy * dy);
    if (t > -0.02 && t < 1.02 && Math.hypot(gx[a] + t * dx - gx[p], gy[a] + t * dy - gy[p]) < 5) (cortes.get(i) ?? cortes.set(i, []).get(i)).push([t, p]);
  });
  // Pedaços de 15 m no máximo, para haver sempre um ponto ao pé de cada estação
  brutas = brutas.flatMap(([a, b, c, tipo], i) => {
    const l = [a, ...(cortes.get(i) ?? []).sort((p, q) => p[0] - q[0]).map((q) => q[1]), b], sai = [];
    for (let k = 1; k < l.length; k++) {
      const [p, q] = [l[k - 1], l[k]], m = Math.max(1, Math.ceil((Math.hypot(gx[q] - gx[p], gy[q] - gy[p]) * UNI) / 15));
      let antes = p;
      for (let n = 1; n <= m; n++) { let este = q; if (n < m) { este = gx.length; gx.push(gx[p] + ((gx[q] - gx[p]) * n) / m); gy.push(gy[p] + ((gy[q] - gy[p]) * n) / m); } if (este !== antes) sai.push([antes, este, c, tipo]); antes = este; }
    }
    return sai;
  });
  const px = gx.map((v) => v * UNI), py = gy.map((v) => -v * UNI), saem = px.map(() => []), grade = new Map(), LADO = 20;
  brutas.forEach(([a, b], i) => { const k = `${Math.floor((px[a] + px[b]) / 2 / LADO)},${Math.floor((py[a] + py[b]) / 2 / LADO)}`; (grade.get(k) ?? grade.set(k, []).get(k)).push(i); });
  // Pontas soltas a poucos metros de outro troço que não lhes toca: são o mesmo carril, partido nos dados
  if (cose) {
    const pai = px.map((_, i) => i), raiz = (i) => { while (pai[i] !== i) i = pai[i] = pai[pai[i]]; return i; }, grau = new Uint16Array(px.length), casas = new Map();
    for (const [a, b] of brutas) { pai[raiz(a)] = raiz(b); grau[a]++; grau[b]++; }
    px.forEach((x, i) => { if (grau[i]) { const k = `${Math.floor(x / cose)},${Math.floor(py[i] / cose)}`; (casas.get(k) ?? casas.set(k, []).get(k)).push(i); } });
    const juntas = [];
    px.forEach((x, i) => {
      if (grau[i] !== 1) return;
      const X = Math.floor(x / cose), Y = Math.floor(py[i] / cose);
      for (let u = -1; u <= 1; u++) for (let v = -1; v <= 1; v++) for (const j of casas.get(`${X + u},${Y + v}`) ?? []) { const d = Math.hypot(px[j] - x, py[j] - py[i]); if (d < cose) juntas.push([d, i, j]); }
    });
    let n = 0;
    for (const [, a, b] of juntas.sort((p, q) => p[0] - q[0])) if (raiz(a) !== raiz(b)) { pai[raiz(a)] = raiz(b); brutas.push([a, b, 1, 0]); n++; }
    console.log('pontas cosidas', n);
  }
  // O metro circula pela direita e os comboios pela esquerda: custa mais ir na via do lado errado
  const contra = (a, b, i) => {
    const mx = (px[a] + px[b]) / 2, my = (py[a] + py[b]) / 2, d = Math.hypot(px[b] - px[a], py[b] - py[a]), ux = (px[b] - px[a]) / d, uy = (py[b] - py[a]) / d;
    for (let u = -1; u <= 1; u++) for (let v = -1; v <= 1; v++) for (const j of grade.get(`${Math.floor(mx / LADO) + u},${Math.floor(my / LADO) + v}`) ?? []) {
      if (j === i || brutas[j][2] > 1) continue;
      const [p, q] = brutas[j], e = Math.hypot(px[q] - px[p], py[q] - py[p]), c = Math.abs(((px[q] - px[p]) * ux + (py[q] - py[p]) * uy) / e), x = (px[p] + px[q]) / 2 - mx, y = (py[p] + py[q]) / 2 - my, lado = x * uy - y * ux, longe = Math.abs(x * ux + y * uy);
      if (c > 0.97 && lado * mao > 2 && lado * mao < 12 && longe < 12) return true;
    }
    return false;
  };
  brutas.forEach(([a, b, c, tipo], i) => { const d = Math.hypot(px[b] - px[a], py[b] - py[a]); saem[a].push([b, d, d * (contra(a, b, i) ? c * 1.35 : c), tipo]); saem[b].push([a, d, d * (contra(b, a, i) ? c * 1.35 : c), tipo]); });
  console.log('quadrados', pedir.length, 'vazios', lidos.filter((l) => !Object.keys(l[2].layers).length).length, 'troços de carril', brutas.length);

  class Monte { constructor() { this.a = []; } por(x) { const a = this.a; let i = a.push(x) - 1; while (i) { const p = (i - 1) >> 1; if (a[p][0] <= x[0]) break; a[i] = a[p]; i = p; } a[i] = x; } tirar() { const a = this.a, r = a[0], x = a.pop(); if (a.length) { let i = 0; for (;;) { let c = 2 * i + 1; if (c >= a.length) break; if (c + 1 < a.length && a[c + 1][0] < a[c][0]) c++; if (a[c][0] >= x[0]) break; a[i] = a[c]; i = c; } a[i] = x; } return r; } }
  const xy = (e) => [tx(e[2]) * 4096 * UNI, -ty(e[3]) * 4096 * UNI];
  function caminho(paragens) {
    const perto = paragens.map((i) => { const [x, y] = xy(estacoes[i]); for (const raio of [70, 200]) { const m = new Map(); px.forEach((v, n) => { const d = Math.hypot(v - x, py[n] - y); if (d < raio && saem[n].length) m.set(n, d * 1.5); }); if (m.size) return m; } throw new Error(`sem carris ao pé de ${estacoes[i][1]}`); });
    let custo = perto[0];
    const voltas = [];
    for (let k = 1; k < paragens.length; k++) {
      const dist = new Map(), de = new Map(), fila = new Monte(), falta = new Set(perto[k].keys()), novo = new Map(), max = Math.min(...custo.values()) + 1e5;
      for (const [n, c] of custo) { dist.set(n, c); fila.por([c, n]); }
      while (fila.a.length && falta.size) {
        const [d, n] = fila.tirar();
        if (d > dist.get(n) || d > max) continue;
        if (falta.delete(n)) novo.set(n, d + perto[k].get(n));
        for (const [q, , c, tipo] of saem[n]) if (d + c < (dist.get(q) ?? Infinity)) { dist.set(q, d + c); de.set(q, [n, tipo]); fila.por([d + c, q]); }
      }
      if (!novo.size) throw new Error(`não há carris entre ${estacoes[paragens[k - 1]][1]} e ${estacoes[paragens[k]][1]}`);
      voltas.push(de); custo = novo;
    }
    let n = [...custo].sort((a, b) => a[1] - b[1])[0][0];
    const via = [[n, null]];
    for (let k = voltas.length - 1; k >= 0; k--) while (voltas[k].has(n)) { const [a, tipo] = voltas[k].get(n); via[0][1] = tipo; via.unshift([a, null]); n = a; }
    // Cada ponto guarda se o carril que lá chega vai em túnel ou em ponte
    via[0][1] = via[1][1];
    const pontos = [];
    let s = 0;
    for (const [i, tipo] of via) { const u = pontos.at(-1); if (u) { const d = Math.hypot(px[i] - u[0], py[i] - u[1]); if (d < 0.05) continue; s += d; } pontos.push([px[i], py[i], s, tipo ?? 0]); }
    let antes = 0;
    const dist = paragens.map((i) => {
      const [x, y] = xy(estacoes[i]); let m = Infinity, melhor = antes;
      for (let k = 1; k < pontos.length; k++) { const [a, b] = [pontos[k - 1], pontos[k]]; if (b[2] < antes) continue; const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy))), d = Math.hypot(a[0] + t * dx - x, a[1] + t * dy - y); if (d < m - 0.01) { m = d; melhor = a[2] + t * (b[2] - a[2]); } }
      return (antes = Math.max(antes, melhor));
    });
    return { pontos, dist };
  }
  function simples(l, tol = 0.35) {
    const fica = new Uint8Array(l.length), pilha = [[0, l.length - 1]];
    fica[0] = fica[l.length - 1] = 1;
    l.forEach((p, i) => { if (i && p[3] !== l[i - 1][3]) fica[i - 1] = 1; });
    while (pilha.length) {
      const [a, b] = pilha.pop(), dx = l[b][0] - l[a][0], dy = l[b][1] - l[a][1], m = dx * dx + dy * dy;
      let pior = tol, qual = 0;
      for (let i = a + 1; i < b; i++) { const x = l[i][0] - l[a][0], y = l[i][1] - l[a][1], t = m ? Math.max(0, Math.min(1, (x * dx + y * dy) / m)) : 0, d = Math.hypot(x - t * dx, y - t * dy); if (d > pior) { pior = d; qual = i; } }
      if (qual) { fica[qual] = 1; pilha.push([a, qual], [qual, b]); }
    }
    return l.filter((_, i) => fica[i]);
  }
  const lnglat = (a, b) => [lngDe(a / UNI / 4096), latDe(-b / UNI / 4096)];
  return { caminho, simples, xy, lnglat };
}
