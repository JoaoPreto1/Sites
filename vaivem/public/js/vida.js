// O que dá vida ao rio e à marginal: rabelos, barcos de passeio e o elétrico da linha 1.
// Os barcos são ilustrativos. O elétrico segue os carris verdadeiros, com horas aproximadas.
import { solido, placas as fazerPlacas, em, tocado } from '/js/pecas.js';
import { lugar } from '/js/metros.js';
import { volta } from '/js/rio.js';
import { barcos as quantosBarcos } from '/js/movimento.js';

// O meio do Douro, da Arrábida até depois do Freixo
const RIO = [[-8.6400, 41.1475], [-8.6360, 41.1467], [-8.6320, 41.1451], [-8.6280, 41.1438], [-8.6240, 41.1429], [-8.6200, 41.1402], [-8.6160, 41.1391], [-8.6120, 41.13955], [-8.6080, 41.1404], [-8.6040, 41.1409], [-8.6000, 41.1411], [-8.5960, 41.1390], [-8.5920, 41.1388], [-8.5880, 41.1402], [-8.5840, 41.1417]];
// Rabelos atracados ao longo do Cais de Gaia, onde as caves os têm à vista
const CAIS = [[-8.6112, 41.13850], [-8.6148, 41.13772]], ATRACADOS = 8;
const VELAS = ['#f4efe2', '#c9a45c', '#f4efe2', '#a8443a', '#f4efe2', '#2f3b46', '#f4efe2', '#c9a45c'];

export function vida(camada, mapa, dados, { movel, calmo, luz }) {
  const { T, cena, camara, xz, chao } = camada, chegou = performance.now();
  const lambert = (extra = {}) => new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide, ...extra });
  let visivel = true, comEletrico = true, relogio;

  /* ---------- barcos ---------- */
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => v ** 2.2);
  // Casco: secções ao longo do comprimento, [x, meia largura, fundo, borda]
  const casco = (sec, fora, deck) => {
    const p = [], c = [], face = (q, cor) => { for (const k of [0, 1, 2, 0, 2, 3]) { p.push(...q[k]); c.push(...cor); } };
    const v = sec.map(([x, l, f, b]) => [[x, b, -l], [x, f, -l * 0.55], [x, f, l * 0.55], [x, b, l], [x, b - 0.35, l * 0.92], [x, b - 0.35, -l * 0.92]]);
    for (let i = 1; i < v.length; i++) { const a = v[i - 1], b = v[i]; for (const [j, k, cor] of [[0, 1, fora], [1, 2, fora], [2, 3, fora], [4, 5, deck]]) face([a[j], a[k], b[k], b[j]], cor); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); g.computeVertexNormals(); return g;
  };
  const juntar = (lista) => { const g = new T.BufferGeometry(); for (const n of ['position', 'normal', 'color']) g.setAttribute(n, new T.Float32BufferAttribute(lista.flatMap((x) => [...(x.index ? x.toNonIndexed() : x).attributes[n].array]), 3)); return g; };
  const madeira = rgb('#6d4a30'), clara = rgb('#a97f52'), escura = rgb('#2e2119'), pipa = rgb('#8a5a34'), branco = rgb('#f5f5f1'), azul = rgb('#27506e'), vidro = rgb('#4a6170');
  // O rabelo: fundo chato, proa e popa levantadas, a espadela comprida atrás e pipas no meio
  const rabelo = juntar([
    casco([[-9.6, 0.25, 1.5, 2.5], [-7, 1.5, 0.35, 1.7], [-3, 2.25, -0.3, 1.1], [2, 2.3, -0.3, 1.05], [6.5, 1.6, 0.3, 1.6], [9.8, 0.2, 1.9, 3]], madeira, clara),
    solido(T, [[0.4, 5.2, 0, 0.24, 9.4, 0.24, escura], [-6.2, 3, 0, 2.2, 0.16, 2.6, clara], ...[[-7.2, -1.2], [-7.2, 1.2], [-5.2, -1.2], [-5.2, 1.2]].map(([x, z]) => [x, 2, z, 0.14, 2, 0.14, escura]), ...[-2.6, -1.4, 2.4, 3.6].flatMap((x) => [-0.75, 0.75].map((z) => [x, 1.35, z, 1, 1.05, 1.1, pipa]))]),
    (() => { const g = solido(T, [[0, 0, 0, 11, 0.16, 0.2, escura], [-5.2, 0, 0, 2.6, 0.12, 0.7, escura]]); g.rotateZ(0.27); g.translate(-10.4, 2.4, 0); return g; })(),
  ]);
  // A vela quadrada, com um pouco de vento
  const pano = (() => { const g = new T.PlaneGeometry(5.6, 5.2, 6, 6), q = g.attributes.position; for (let i = 0; i < q.count; i++) q.setZ(i, 0.85 * (1 - (q.getX(i) / 2.8) ** 2) * (1 - ((q.getY(i) - 0.6) / 3.4) ** 2)); g.rotateY(Math.PI / 2); g.translate(0.62, 6.6, 0); g.computeVertexNormals(); return g; })();
  const passeio = juntar([
    casco([[-15, 2.7, 0.2, 1.7], [-12, 3.1, -0.4, 1.7], [8, 3.1, -0.4, 1.7], [12.5, 1.9, -0.1, 1.95], [16, 0.15, 0.7, 2.3]], branco, clara),
    solido(T, [[-2, 2.75, 0, 22, 2.1, 5.2, branco], [-2, 2.95, 0, 21.4, 1.05, 5.28, vidro], [-2, 3.95, 0, 23, 0.2, 5.7, branco], [7, 4.85, 0, 3, 1.6, 3.2, branco], [8.2, 5.05, 0, 0.8, 0.8, 3.24, vidro], [-6, 6, 0, 13, 0.14, 5, azul], ...[-12, -6, 0].flatMap((x) => [-2.3, 2.3].map((z) => [x, 5, z, 0.12, 2, 0.12, branco])), [-2, 1.45, 0, 26, 0.28, 6.24, azul]]),
  ]);
  const quantos = movel ? 3 : 5, monte = (g, m, n) => { const o = new T.InstancedMesh(g, m, n); o.frustumCulled = false; o.count = 0; o.userData.reflete = true; o.instanceMatrix.setUsage(T.DynamicDrawUsage); cena.add(o); return o; };
  const cascos = monte(rabelo, lambert(), ATRACADOS + quantos), velas = monte(pano, new T.MeshLambertMaterial({ side: T.DoubleSide }), ATRACADOS + quantos), brancos = monte(passeio, lambert(), quantos);
  // A esteira atrás de quem navega
  const rasto = (() => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([0, 0, 0, -46, 0, -9, -30, 0, -3, 0, 0, 0, -30, 0, 3, -46, 0, 9], 3)); return monte(g, new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.34, depthWrite: false, side: T.DoubleSide }), quantos); })();
  const caminho = volta(RIO.map(xz)), total = caminho.s.at(-1), eC = new T.Color();
  // Um em cada três é um barco de passeio, dos brancos; os outros são rabelos
  const frota = Array.from({ length: quantos }, (_, i) => ({ i, grande: i % 3 === 1, v: i % 3 === 1 ? 3.4 : 2.5, s: (total * i) / quantos + 140 * i }));
  const [c1, c2] = CAIS.map(([x, y]) => xz([x, y + 0.00015])), rumoCais = Math.atan2(-(c2[1] - c1[1]), c2[0] - c1[0]);
  const parados = Array.from({ length: ATRACADOS }, (_, i) => { const t = (i + 0.5) / ATRACADOS; return { x: c1[0] + (c2[0] - c1[0]) * t, z: c1[1] + (c2[1] - c1[1]) * t, n: i }; });

  /* ---------- elétrico ---------- */
  const creme = rgb('#efe0b4'), castanho = rgb('#6b3b22'), janela = rgb('#3b4a52'), teto = rgb('#d9d4c6'), ferro = rgb('#24211f');
  const carro = solido(T, [
    [0, 1.05, 0, 8.6, 0.95, 2.3, castanho], [0, 1.56, 0, 8.62, 0.12, 2.34, creme], [0, 2.1, 0, 8.4, 1, 2.2, janela], ...[-4.15, -2.8, -1.4, 0, 1.4, 2.8, 4.15].flatMap((x) => [-1, 1].map((s) => [x, 2.1, s * 1.1, 0.24, 1, 0.1, creme])), ...[-1, 1].flatMap((s) => [-0.95, -0.35, 0.35, 0.95].map((z) => [s * 4.2, 2.1, z, 0.1, 1, 0.14, creme])),
    [0, 2.72, 0, 9, 0.26, 2.42, creme], [0, 2.95, 0, 8.4, 0.24, 2, teto], [0, 3.2, 0, 5.6, 0.3, 1.1, creme], [0, 3.4, 0, 5.8, 0.1, 1.3, teto], [0, 0.5, 0, 3.4, 0.6, 1.7, ferro], ...[-1, 1].map((s) => [s * 4.45, 0.75, 0, 0.3, 0.25, 1.6, ferro]), [4.33, 1.2, 0, 0.08, 0.3, 0.3, [1, 0.95, 0.75]],
  ]);
  const vara = solido(T, [[0, 0, 0, 5.4, 0.09, 0.09, ferro]]); vara.rotateZ(-0.3); vara.translate(-2.5, 4.2, 0);
  const eletricos = [carro, vara].map((g) => { const o = monte(g, lambert({ transparent: true }), 8); o.renderOrder = 13; return o; });
  const linha = { id: '1', nome: '1', cor: '#2f7d32' }, placas = fazerPlacas(T, camada, mapa, [linha], 8);
  const sentidos = dados.sentidos.map((d) => {
    const p = d.pontos.map(xz), n = d.paragens.length, a = d.paragens[0][1], b = d.paragens[n - 1][1];
    // Sem horário por paragem: o tempo reparte-se pela distância
    return { ...d, t: { p, s: d.dist }, locais: d.paragens.map((x) => x[1]), tempos: d.paragens.map((x) => Math.round((dados.duracao * (x[1] - a)) / (b - a))) };
  });
  const segundo = () => dados.seg + (performance.now() - chegou) / 1000;
  const viagens = () => {
    const agora = segundo(), l = [];
    sentidos.forEach((d, k) => { const [de, ate] = dados.partidas[k]; for (let h = de; h <= ate; h += dados.intervalo) if (agora > h - 60 && agora < h + dados.duracao + 60) l.push({ id: `e${k}-${h}`, h, d, ...lugar(d.locais, d.tempos, agora - h) }); });
    return l;
  };

  /* ---------- desenhar ---------- */
  const mat = new T.Matrix4(), pos = new T.Vector3(), quat = new T.Quaternion(), esc = new T.Vector3(), eul = new T.Euler(0, 0, 0, 'YZX');
  const por = (o, n, x, y, z, r, rola, e, inclina = 0) => { eul.set(rola, r, inclina); mat.compose(pos.set(x, y, z), quat.setFromEuler(eul), esc.setScalar(e)); o.setMatrixAt(n, mat); };
  let ativos = [];
  camada.cada.push((mpp) => {
    const zoom = mapa.getZoom(), agora = performance.now() / 1000, [cx, cz] = xz(mapa.getCenter().toArray()), alcance = mpp * Math.max(innerWidth, innerHeight) * 1.7, dentro = (x, z) => Math.hypot(x - cx, z - cz) < alcance;
    const mostra = visivel && zoom >= 13.6, balanco = calmo.matches ? 0 : 1, e = Math.max(1, Math.min(2.4, mpp * 1.1)), agua = 0.45;
    let nc = 0, nb = 0, nr = 0, ne = 0;
    if (mostra) for (const b of parados) if (dentro(b.x, b.z)) { por(cascos, nc, b.x, agua + balanco * 0.07 * Math.sin(agora * 0.9 + b.n * 2), b.z, rumoCais, balanco * 0.018 * Math.sin(agora * 0.7 + b.n), 1); velas.setMatrixAt(nc, mat); velas.setColorAt(nc++, eC.set(VELAS[b.n])); }
    // Fora das horas dos cruzeiros, ou com mau tempo, só ficam os do cais
    if (mostra) for (const b of frota.slice(0, quantosBarcos(luz()))) {
      const s = (b.s + (Date.now() / 1000) * b.v) % total, a = em(caminho, s + 6), z = em(caminho, Math.max(0, s - 6)), x = (a[0] + z[0]) / 2, y = (a[1] + z[1]) / 2;
      if (!dentro(x, y)) continue;
      const r = Math.atan2(-(a[1] - z[1]), a[0] - z[0]), rola = balanco * 0.02 * Math.sin(agora * 0.8 + b.i * 2);
      por(rasto, nr++, x, agua + 0.12, y, r, 0, e);
      if (b.grande) por(brancos, nb++, x, agua, y, r, rola, e); else { por(cascos, nc, x, agua, y, r, rola, e); velas.setMatrixAt(nc, mat); velas.setColorAt(nc++, eC.set(VELAS[b.i])); }
    }
    ativos = visivel && comEletrico && zoom >= 12.5 ? viagens() : [];
    const et = Math.max(1, Math.min(4.5, (mpp * 25) / 13));
    for (const b of ativos) {
      b.k = -1;
      const f = em(b.d.t, b.s + 3), a = em(b.d.t, b.s - 3); b.x = b.px = (f[0] + a[0]) / 2; b.z = b.pz = (f[1] + a[1]) / 2;
      if (!dentro(b.x, b.z)) continue;
      b.r = Math.atan2(-(f[1] - a[1]), f[0] - a[0]);
      const y1 = chao(f[0], f[1]), y2 = chao(a[0], a[1]); b.y = (y1 + y2) / 2; b.topo = b.y + 4 * et; b.k = ne;
      for (const o of eletricos) por(o, ne, b.x, b.y + 0.15, b.z, b.r, 0, et, Math.max(-0.12, Math.min(0.12, Math.atan2(y1 - y2, 6))));
      linha.i = 0; placas.por(ne++, b.x, b.topo, b.z, 0, 1);
    }
    for (const [o, n] of [[cascos, nc], [velas, nc], [brancos, nb], [rasto, nr], [eletricos[0], ne], [eletricos[1], ne]]) { o.count = n; o.instanceMatrix.needsUpdate = true; if (o.instanceColor) o.instanceColor.needsUpdate = true; }
    placas.fim(ne, mpp);
    clearTimeout(relogio);
    if ((nc + nb + ne) && !document.hidden) relogio = setTimeout(() => mapa.triggerRepaint(), calmo.matches ? 1000 : movel ? 60 : 40);
  });
  return {
    ver(v) { visivel = v; mapa.triggerRepaint(); },
    eletrico(v) { comEletrico = v; mapa.triggerRepaint(); },
    quantos: () => viagens().length,
    onde: () => viagens().map((b) => { const p = em(b.d.t, b.s); return camada.lnglat(p[0], p[1]); }),
    aNavegar: () => Math.min(frota.length, quantosBarcos(luz())),
    barcos: () => frota.map((b) => { const p = em(caminho, (b.s + (Date.now() / 1000) * b.v) % total); return camada.lnglat(p[0], p[1]); }),
    tocar(p) { const id = tocado(T, mapa, camara, p, ativos), b = ativos.find((x) => x.id === id); return b ? { destino: b.d.destino, paragem: b.d.paragens[b.i][0], parado: b.parado } : null; },
  };
}
