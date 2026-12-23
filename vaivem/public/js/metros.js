// Os metros e os comboios no mapa. Ninguém publica onde eles andam: a posição é calculada só pelo horário.
import { solido, placas as fazerPlacas, em, tocado } from './pecas.js';

const PARADO = 18, CARRO = 11.8;
// Quantas carruagens e que comprimento tem cada comboio, por alto
const COMPOSICAO = { U: [4, 16.4], R: [3, 23], IR: [4, 23], IC: [6, 26], AP: [6, 26] };

/** Quanto do caminho entre duas estações já fez: arranca, mantém e trava. */
export function avanco(u, r = 0.22) {
  const v = 1 / (1 - r);
  if (u <= 0) return 0; if (u >= 1) return 1;
  return u < r ? (v * u * u) / (2 * r) : u > 1 - r ? 1 - (v * (1 - u) ** 2) / (2 * r) : v * (u - r / 2);
}
/** Posição numa viagem que começou há t segundos. */
export function lugar(dist, tempos, t, paras = null) {
  const n = tempos.length - 1;
  if (t <= 0) return { s: dist[0], parado: true, i: 0 };
  if (t >= tempos[n]) return { s: dist[n], parado: true, i: n };
  let i = 1; while (tempos[i] <= t) i++;
  const a = tempos[i - 1], b = tempos[i], troco = dist[i] - dist[i - 1],
    // O horário só tem minutos certos: onde o tempo é curto, para menos para não passar dos 80 km/h
    para = paras ? Math.max(b - a > 40 ? 12 : 4, Math.min(paras[i], b - a - troco / 45)) : Math.min(PARADO, Math.max(5, b - a - troco / 17.3)), u = (t - a) / (b - a - para);
  return u >= 1 ? { s: dist[i], parado: true, i } : { s: dist[i - 1] + (dist[i] - dist[i - 1]) * avanco(u), parado: false, i };
}

export function metros(camada, mapa, rede, { movel, calmo, comboio = false }) {
  const { T, cena, camara, xz, chao } = camada, MAX = comboio ? 90 : 130, sigla = comboio ? 'c' : 'm', chegou = performance.now();
  const linhas = new Map(rede.linhas.map(([id, nome, cor, percurso]) => [id, { id, nome, cor, percurso }]));
  const tracos = rede.tracos.map((t, n) => {
    const p = [], s = [], ll = [], tipo = rede.tipos[n];
    let x = 0, y = 0, d = 0;
    for (let i = 0; i < t.length; i += 3) { x += t[i]; y += t[i + 1]; d += t[i + 2]; ll.push([x / 1e6, y / 1e6]); p.push(xz(ll.at(-1))); s.push(d / 10); }
    // Começo e fim de cada ponte, para o metro ir a direito por cima dela
    const pontes = [];
    for (let i = 1; i < s.length; i++) if (tipo[i] === '2') { if (tipo[i - 1] !== '2' || !pontes.length) pontes.push({ a: i - 1, b: i }); else pontes.at(-1).b = i; }
    return { p, s, ll, tipo, pontes };
  });
  const padroes = rede.padroes.map((p, i) => ({ ...p, i, linha: linhas.get(p.linha), t: tracos[p.traco ?? i], carros: comboio ? COMPOSICAO[p.tipo] ?? COMPOSICAO.R : [3, CARRO] }));
  let visivel = true, filtro = null, escolhido = null, dentroDe = null, relogio, listados = -1e9, ativos = new Map();
  const segundo = () => rede.seg + (performance.now() - chegou) / 1000;

  /* ---------- modelo: três carros articulados ---------- */
  const cinza = [0.09, 0.11, 0.14], preto = [0.03, 0.03, 0.035], branco = [0.95, 0.95, 0.96];
  const corpo = solido(T, [[0, 0.85, 0, CARRO, 0.7, 2.65], [0, 3.1, 0, CARRO, 0.2, 2.4]]);
  const resto = solido(T, [[0, 1.45, 0, CARRO, 0.5, 2.66, branco], [0, 2.32, 0, CARRO - 0.1, 1.25, 2.56, cinza], [0, 3.35, 0, 5, 0.35, 1.7, branco], ...[-3.6, 0, 3.6].flatMap((x) => [-1, 1].map((s) => [x, 1.95, s * 1.3, 1.3, 2, 0.08, branco])), [0, 0.35, 0, 7, 0.5, 2, preto]]);
  // O comboio é de chapa clara, com a cor da linha numa faixa e a frente envidraçada
  const chapa = [0.86, 0.87, 0.88], faixa = solido(T, [[0, 1.35, 0, CARRO, 0.5, 2.98], [0, 3.55, 0, CARRO, 0.16, 2.7]]);
  const carruagem = solido(T, [[0, 0.95, 0, CARRO - 0.05, 0.5, 2.9, chapa], [0, 2.4, 0, CARRO - 0.04, 1.75, 2.9, chapa], [0, 2.45, 0, CARRO - 0.9, 0.85, 2.95, cinza], [0, 3.75, 0, CARRO * 0.6, 0.35, 1.8, [0.6, 0.62, 0.64]], ...[-3.2, 3.2].flatMap((x) => [-1, 1].map((s) => [x, 2.1, s * 1.46, 0.9, 1.9, 0.08, chapa])), ...[-1, 1].map((s) => [s * (CARRO / 2 - 0.01), 2.65, 0, 0.12, 0.95, 2.2, preto]), ...[-4, 4].map((x) => [x, 0.4, 0, 2, 0.6, 2.2, preto])]);
  const conjunto = (extra) => [[comboio ? faixa : corpo, new T.MeshLambertMaterial(extra)], [comboio ? carruagem : resto, new T.MeshLambertMaterial({ vertexColors: true, ...extra })]].map(([g, m]) => { const o = new T.InstancedMesh(g, m, MAX * (comboio ? 6 : 3)); o.count = 0; o.frustumCulled = false; m.transparent = true; o.renderOrder = 13; o.instanceMatrix.setUsage(T.DynamicDrawUsage); cena.add(o); return o; });
  // Debaixo da terra veem-se à transparência
  const fora = conjunto({}), dentro = conjunto({ opacity: 0.42, depthTest: false, depthWrite: false });
  const placas = fazerPlacas(T, camada, mapa, [...linhas.values()], MAX, !comboio, comboio ? 170 : 100);

  const listar = (agora) => {
    const novos = new Map();
    for (const p of padroes) for (let k = 0; k < p.partidas.length; k += 2) {
      const h = p.partidas[k];
      if (h - 45 > agora) break;
      const tempos = p.tempos[p.partidas[k + 1]];
      if (h + tempos.at(-1) + 25 < agora) continue;
      const id = `${sigla}${p.linha.id}-${p.destino}-${p.paragens.length}-${p.traco ?? p.i}-${h}`;
      novos.set(id, ativos.get(id) ?? { id, p, h, tempos, paras: p.paras?.[p.partidas[k + 1]], numero: p.numeros?.[k / 2], linha: p.linha, k: -1 });
    }
    ativos = novos; listados = agora;
  };
  const altura = (t, s, i, x, z) => {
    if (t.tipo[i] !== '2') return chao(x, z);
    const [p, q] = [t.p[i - 1], t.p[i]], d = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, h = chao(x, z), y = chao(x, z, null, [(q[0] - p[0]) / d, (q[1] - p[1]) / d], true);
    if (y !== h) return y;
    // Sem tabuleiro no mapa, vai a direito entre as pontas
    const o = t.pontes.find((k) => i > k.a && i <= k.b);
    if (!o) return h;
    const [a, b] = [t.p[o.a], t.p[o.b]], k = (s - t.s[o.a]) / (t.s[o.b] - t.s[o.a] || 1);
    return Math.max(h, chao(...a) * (1 - k) + chao(...b) * k);
  };
  const mostra = (b) => visivel && (b.id === escolhido || !filtro || filtro.has(b.linha.id));
  const mat = new T.Matrix4(), pos = new T.Vector3(), quat = new T.Quaternion(), esc = new T.Vector3(), eul = new T.Euler(0, 0, 0, 'YZX'), cor = new T.Color();
  camada.cada.push((mpp) => {
    const agora = segundo();
    if (Math.abs(agora - listados) > 5) listar(agora);
    const e = Math.max(1, Math.min(comboio ? 2.6 : 3.6, (mpp * 25) / 22)), alcance = mpp * Math.max(innerWidth, innerHeight) * 1.7, [cx, cz] = xz(mapa.getCenter().toArray());
    let n = 0, nf = 0, nd = 0;
    for (const b of ativos.values()) {
      b.k = -1;
      const { t, dist } = b.p, l = lugar(dist, b.tempos, agora - b.h, b.paras), [quantos, comp] = b.p.carros;
      // Nas pontas da linha o comboio fica todo dentro da estação
      if (comboio) l.s = Math.max(t.s[0] + (quantos * comp) / 2, Math.min(t.s.at(-1) - (quantos * comp) / 2, l.s));
      Object.assign(b, { s: l.s, parado: l.parado, i: l.i });
      const c = em(t, l.s);
      b.x = b.px = c[0]; b.z = b.pz = c[1]; b.tunel = t.tipo[c[2]] === '1';
      const f = em(t, l.s + 6), r = em(t, l.s - 6);
      b.r = Math.atan2(-(f[1] - r[1]), f[0] - r[0]);
      if (b.id === dentroDe || n >= MAX || !mostra(b) || Math.hypot(b.x - cx, b.z - cz) > alcance) continue;
      const grande = b.id === escolhido ? e * 1.15 : e, malhas = b.tunel ? dentro : fora;
      for (let q0 = 0; q0 < quantos; q0++) {
        const k = q0 - (quantos - 1) / 2, meio = comp * 0.42 * grande, s = l.s + k * (comp + 0.35) * grande, a = em(t, s + meio), z = em(t, s - meio), ya = altura(t, s + meio, a[2], a[0], a[1]), yz = altura(t, s - meio, z[2], z[0], z[1]);
        const y = (ya + yz) / 2;
        if (q0 === quantos >> 1) { b.y = y; b.topo = y + 3.7 * grande; }
        eul.set(0, Math.atan2(-(a[1] - z[1]), a[0] - z[0]), Math.max(-0.12, Math.min(0.12, Math.atan2(ya - yz, 2 * meio))));
        mat.compose(pos.set((a[0] + z[0]) / 2, y + 0.15, (a[1] + z[1]) / 2), quat.setFromEuler(eul), esc.set((grande * comp) / CARRO, grande, grande));
        const q = b.tunel ? nd++ : nf++;
        for (const o of malhas) o.setMatrixAt(q, mat);
        malhas[0].setColorAt(q, cor.set(b.linha.cor));
      }
      placas.por(n, b.x, b.topo, b.z, b.linha.i, b.id === escolhido ? 1.45 : 1);
      b.k = n++;
    }
    for (const [l, q] of [[fora, nf], [dentro, nd]]) { for (const o of l) { o.count = q; o.instanceMatrix.needsUpdate = true; } if (l[0].instanceColor) l[0].instanceColor.needsUpdate = true; }
    placas.fim(n, mpp);
    clearTimeout(relogio);
    if (n && !document.hidden) relogio = setTimeout(() => mapa.triggerRepaint(), calmo.matches ? 1000 : movel ? 45 : 30);
  });

  // Uma linha por cor no mapa, lado a lado onde partilham os carris
  const LADO = { a: -2, b: -1, bexp: -1, c: 0, d: 0, e: 1, f: 2 }, feitas = [], sobre = [];
  // Os carris dos comboios já estão no mapa: só o metro leva cor
  for (const id of comboio ? [] : linhas.keys()) {
    if (id === 'bexp') continue;
    const p = padroes.filter((q) => q.linha.id === id).sort((a, b) => b.dist.length - a.dist.length)[0], { ll, tipo } = p.t;
    let i = 0;
    const ponte = (j) => tipo[j] === '2';
    while (i < ll.length - 1) {
      let j = i + 1;
      while (j < ll.length - 1 && tipo[j + 1] === tipo[i + 1]) j++;
      // Em cima das pontes a linha desenha-se no tabuleiro; ao longe, no chão como as outras
      if (ponte(i + 1)) sobre.push({ t: p.t, a: i, b: j, cor: p.linha.cor, lado: LADO[id], id });
      feitas.push({ type: 'Feature', properties: { linha: id, cor: p.linha.cor, lado: LADO[id], tunel: tipo[i + 1] === '1', ponte: ponte(i + 1) }, geometry: { type: 'LineString', coordinates: ll.slice(i, j + 1) } }); i = j;
    }
  }
  // As linhas em cima das pontes, com a mesma largura que as do chão
  const tinta = new T.ShaderMaterial({
    side: T.DoubleSide, uniforms: { meia: { value: 1 } },
    vertexShader: 'attribute vec3 lado; attribute vec3 cor; uniform float meia; varying vec3 vCor; void main() { vCor = cor; gl_Position = projectionMatrix * vec4(position + vec3(lado.x, 0., lado.z) * meia * lado.y, 1.); }',
    fragmentShader: 'varying vec3 vCor; void main() { gl_FragColor = vec4(vCor, 1.); }',
  });
  const fitas = [];
  camada.pontesProntas(() => {
    for (const id of new Set(sobre.map((q) => q.id))) {
      const pos = [], lado = [], cores = [];
      for (const { t, a, b, cor: c, lado: l } of sobre.filter((q) => q.id === id)) {
        const n = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16) / 255), v = [];
        for (let s = t.s[a]; ; s = Math.min(t.s[b], s + 8)) {
          const q = em(t, s), f = em(t, s + 2), r = em(t, s - 2), d = Math.hypot(f[0] - r[0], f[1] - r[1]) || 1;
          v.push([q[0], altura(t, s, Math.min(b, Math.max(a + 1, q[2])), q[0], q[1]) + 0.35, q[1], -(f[1] - r[1]) / d, (f[0] - r[0]) / d]);
          if (s >= t.s[b]) break;
        }
        for (let i = 1; i < v.length; i++) for (const [k, e] of [[i - 1, 1], [i - 1, -1], [i, 1], [i - 1, -1], [i, -1], [i, 1]]) { pos.push(v[k][0], v[k][1], v[k][2]); lado.push(v[k][3], e + l * 2.35, v[k][4]); cores.push(...n); }
      }
      const g = new T.BufferGeometry(), o = new T.Mesh(g, tinta);
      g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('lado', new T.Float32BufferAttribute(lado, 3)); g.setAttribute('cor', new T.Float32BufferAttribute(cores, 3));
      o.frustumCulled = false; cena.add(o); fitas.push({ id, o });
    }
    mapa.triggerRepaint();
  });
  camada.cada.push((mpp) => { for (const { id, o } of fitas) o.visible = visivel && (!filtro || filtro.has(id)); tinta.uniforms.meia.value = Math.max(0.5, mpp * 1.7); });
  const relativo = (s) => { const x = Math.max(0, s - segundo()); return Math.floor(x / 60); };
  const horas = (s) => { const m = Math.floor((((s % 86400) + 86400) % 86400) / 60); return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };
  listar(segundo());
  return {
    comboio, linhas, tracos, tracoDe: (n) => tracos[rede.quais ? rede.quais[n] : n], desenho: { type: 'FeatureCollection', features: feitas },
    tem: (id) => ativos.has(id),
    quantos: () => { listar(segundo()); return ativos.size; },
    ver(v) { visivel = v; mapa.triggerRepaint(); },
    filtrar(f) { filtro = f; mapa.triggerRepaint(); },
    escolher(id) { escolhido = id; mapa.triggerRepaint(); },
    tocar: (p) => tocado(T, mapa, camara, p, ativos.values()),
    rumo(id) { const b = ativos.get(id); return b?.r === undefined ? null : 90 - (b.r * 180) / Math.PI; },
    onde(id) { const b = ativos.get(id); return b?.x === undefined ? null : camada.lnglat(b.x, b.z); },
    dentro(id) { dentroDe = id; mapa.triggerRepaint(); },
    olho(id) {
      const b = ativos.get(id); if (b?.x === undefined) return null;
      const c = em(b.p.t, b.s);
      return { x: b.x, z: b.z, y: altura(b.p.t, b.s, c[2], b.x, b.z), r: b.r, tunel: b.tunel };
    },
    traco: (id) => ativos.get(id)?.p.t.ll,
    /** O que se mostra na ficha deste metro. */
    ficha(id) {
      const b = ativos.get(id);
      if (!b) return null;
      const l = lugar(b.p.dist, b.tempos, segundo() - b.h, b.paras), nome = (i) => rede.estacoes[b.p.paragens[i]];
      return { id, comboio, numero: b.numero, linha: b.linha, destino: b.p.destino, tunel: b.tunel, agora: l.parado ? `parado em ${nome(l.i)[1]}` : `a caminho de ${nome(l.i)[1]}`, seguintes: b.p.paragens.map((_, i) => ({ id: nome(i)[0], nome: nome(i)[1], ...(comboio && !nome(i)[4] && { noMapa: false }), i, min: relativo(b.h + b.tempos[i]), hora: horas(b.h + b.tempos[i]) })).filter((x) => x.i >= l.i).slice(0, 10) };
    },
  };
}
