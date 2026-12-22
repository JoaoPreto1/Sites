import { casas } from './casas.js';

// Pontes e edifícios que os dados do mapa não têm em altura, desenhados em metros reais com three.js.
const ORIGEM = [-8.6105, 41.147];
const RAD = Math.PI / 180;
const KX = Math.cos(ORIGEM[1] * RAD) * 111320, KY = 111195;
const xz = ([lng, lat]) => [(lng - ORIGEM[0]) * KX, -(lat - ORIGEM[1]) * KY];

export function camadaMonumentos(T, ml, { noite, nevoa, movel }) {
  const cena = new T.Scene(), camara = new T.Camera(), base = new T.Matrix4();
  const mat = (cor, extra = {}) => new T.MeshLambertMaterial({ color: cor, ...extra });
  const M = { betao: mat('#dcdad3'), ferro: mat('#8794a0'), estrada: mat('#8f969d'), azul: mat('#8d9caa'), branco: mat('#f1f1ec'), vidro: mat('#7f97a6'), cobre: mat('#9dbfb2'), relva: mat('#8db67c'), bancada: mat('#4a78b5') };
  const sol = new T.DirectionalLight('#fff6e6', 2.3), ceu = new T.HemisphereLight('#eaf3fa', '#9aa3a8', 1.7);
  sol.position.set(-0.6, 1, 0.75);
  cena.add(sol, ceu);

  const peca = (g, m, pai = cena) => { const o = new T.Mesh(g, m); pai.add(o); return o; };
  // Barra entre dois pontos, para vigas, pilares e treliças
  const barra = (a, b, larg, alt, m, pai) => {
    const va = new T.Vector3(...a), vb = new T.Vector3(...b), d = va.distanceTo(vb);
    const o = peca(new T.BoxGeometry(larg, alt, d), m, pai);
    o.position.copy(va).add(vb).multiplyScalar(0.5);
    o.quaternion.setFromRotationMatrix(new T.Matrix4().lookAt(vb, va, Math.abs(vb.y - va.y) > d * 0.95 ? new T.Vector3(0, 0, 1) : new T.Vector3(0, 1, 0)));
    return o;
  };
  // Eixo da ponte: x corre ao longo dela, y é a altitude
  const eixo = (a, b) => {
    const [x1, z1] = xz(a), [x2, z2] = xz(b), g = new T.Group();
    g.position.set(x1, 0, z1);
    g.rotation.y = Math.atan2(-(z2 - z1), x2 - x1);
    cena.add(g);
    return [g, Math.hypot(x2 - x1, z2 - z1)];
  };
  const tabuleiro = (g, x1, y1, x2, y2, larg, esp, m) => {
    barra([x1, y1 - esp / 2, 0], [x2, y2 - esp / 2, 0], larg, esp, m, g);
    barra([x1, y1 + 0.15, 0], [x2, y2 + 0.15, 0], larg * 0.8, 0.3, M.estrada, g);
    for (const z of [-1, 1]) barra([x1, y1 + 0.7, z * larg * 0.48], [x2, y2 + 0.7, z * larg * 0.48], 0.3, 1.2, m, g);
  };
  // Arco em duas nervuras com montantes até ao tabuleiro
  const arco = (g, { x1, x2, pe, topo, tab, larg, corda = [3, 7], m, passos = 22, trelica = false, montantes = 2 }) => {
    const em = (t, d) => [x1 + (x2 - x1) * t, pe + (topo - pe) * (1 - (2 * t - 1) ** 2) - d];
    for (const lado of [-1, 1]) {
      const z = lado * larg / 2;
      for (let i = 0; i < passos; i++) {
        const t = i / passos, u = (i + 1) / passos, esp = (k) => corda[0] + (corda[1] - corda[0]) * Math.abs(2 * k - 1);
        const [ax, ay] = em(t, 0), [bx, by] = em(u, 0);
        if (trelica) {
          const [cx, cy] = em(t, esp(t)), [dx, dy] = em(u, esp(u));
          barra([ax, ay, z], [bx, by, z], 1.1, 1.1, m, g); barra([cx, cy, z], [dx, dy, z], 1.1, 1.1, m, g);
          barra([ax, ay, z], [dx, dy, z], 0.5, 0.5, m, g); barra([cx, cy, z], [bx, by, z], 0.5, 0.5, m, g); barra([ax, ay, z], [cx, cy, z], 0.6, 0.6, m, g);
        } else barra([ax, ay - corda[0] / 2, z], [bx, by - corda[0] / 2, z], larg * 0.32, corda[0], m, g);
        if (i && i % montantes === 0 && tab - ay > 3) barra([ax, ay, z], [ax + 0.01, tab, z], 1.1, 1.6, m, g);
      }
    }
    for (let i = 0; i <= passos; i += 2) { const [x, y] = em(i / passos, 1); barra([x, y, -larg / 2], [x + 0.01, y, larg / 2], 0.7, 0.7, m, g); }
  };
  const pilar = (g, x, y1, y2, larg, esp, m) => { const o = peca(new T.BoxGeometry(esp, y2 - y1, larg), m, g); o.position.set(x, (y1 + y2) / 2, 0); };

  // Ponte Luiz I: tabuleiro de cima a 62 m, o de baixo preso ao arco de 172 m
  {
    const [g, c] = eixo([-8.61003, 41.14193], [-8.60893, 41.13837]);
    const meio = c * 0.53, tab = 66;
    tabuleiro(g, -6, 71, 40, tab, 8, 3.4, M.ferro); tabuleiro(g, 40, tab, c - 40, tab, 8, 3.4, M.ferro); tabuleiro(g, c - 40, tab, c + 4, 65, 8, 3.4, M.ferro);
    arco(g, { x1: meio - 86, x2: meio + 86, pe: 14, topo: 61, tab: 63, larg: 7.5, corda: [7, 15], m: M.ferro, trelica: true, passos: 20, montantes: 3 });
    tabuleiro(g, meio - 94, 13, meio + 94, 13, 8.5, 2.2, M.ferro);
    for (const d of [-62, -37, -12, 12, 37, 62]) { const t = (d + 86) / 172; const y = 14 + 47 * (1 - (2 * t - 1) ** 2) - 9; for (const z of [-3.6, 3.6]) barra([meio + d, 13, z], [meio + d + 0.01, y, z], 0.5, 0.5, M.ferro, g); }
    for (const d of [-93, 93]) { pilar(g, meio + d, 2, tab - 3, 9, 6.5, M.betao); }
    for (const d of [-135, 130]) pilar(g, meio + d, 12, tab - 3, 6, 3.5, M.ferro);
  }
  // Ponte da Arrábida: arco de betão de 270 m
  {
    const [g, c] = eixo([-8.64081, 41.14961], [-8.63989, 41.1452]);
    const meio = c * 0.49, tab = 70;
    tabuleiro(g, -30, 69, c + 30, 72, 26, 3, M.betao);
    arco(g, { x1: meio - 135, x2: meio + 135, pe: 6, topo: 65, tab: tab - 2, larg: 16, corda: [4, 6], m: M.betao, montantes: 2, passos: 20 });
    for (const d of [-138, 138]) pilar(g, meio + d, 2, tab - 2, 20, 6, M.betao);
    for (const d of [-172, -205, 172, 205]) pilar(g, meio + d, 15, tab - 2, 18, 2.5, M.betao);
  }
  // Ponte Infante Dom Henrique: arco muito abatido, de linhas retas
  {
    const [g, c] = eixo([-8.60211, 41.14328], [-8.60129, 41.13927]);
    const meio = c * 0.49, tab = 73;
    tabuleiro(g, -8, 74, c + 8, 73, 20, 4.5, M.betao);
    for (const s of [-1, 1]) {
      const p = [[140, 48], [105, 58], [70, 65], [35, 69]];
      for (let i = 0; i < 3; i++) barra([meio + s * p[i][0], p[i][1], 0], [meio + s * p[i + 1][0], p[i + 1][1], 0], 14, 1.8, M.betao, g);
      for (const [x, y] of p) pilar(g, meio + s * x, y, tab - 4, 14, 1.2, M.betao);
      pilar(g, meio + s * 141, 20, 50, 14, 5, M.betao);
    }
  }
  // Ponte de São João: comboio, dois pilares grandes dentro de água
  {
    const [g, c] = eixo([-8.59114, 41.14183], [-8.60142, 41.13499]);
    tabuleiro(g, 0, 66, c, 66, 12, 7, M.branco);
    for (const x of [0.12, 0.24, 0.36, 0.61, 0.73, 0.85]) pilar(g, c * x, x > 0.3 && x < 0.65 ? -2 : 18, 61, x > 0.3 && x < 0.65 ? 13 : 7, x > 0.3 && x < 0.65 ? 11 : 4, M.branco);
  }
  // Ponte do Freixo: dois tabuleiros baixos lado a lado
  {
    const [g, c] = eixo([-8.58106, 41.14528], [-8.58077, 41.14001]);
    for (const z of [-10, 10]) { const s = new T.Group(); s.position.z = z; g.add(s); tabuleiro(s, 0, 30, c, 22, 17, 4, M.betao); for (const x of [0.12, 0.27, 0.45, 0.68, 0.84]) pilar(s, c * x, -2, 27 - x * 8, 9, 5, M.betao); }
  }
  // Casa da Música: bloco facetado de betão branco com as duas janelas grandes
  {
    const g = new T.Group(), [x, z] = xz([-8.63074, 41.15888]);
    g.position.set(x, 83, z); g.rotation.y = 38 * RAD; cena.add(g);
    const p = { a: [-22, 0, 14], b: [16, 0, 16], c: [20, 0, -12], d: [-18, 0, -14], e: [-34, 17, 19], f: [30, 14, 23], g: [33, 19, -18], h: [-30, 15, -21], i: [-27, 38, 13], j: [17, 43, 15], k: [22, 36, -12], l: [-22, 40, -14] };
    const f = ['abf', 'afe', 'bcg', 'bgf', 'cdh', 'chg', 'dae', 'deh', 'efj', 'eji', 'fgk', 'fkj', 'ghl', 'glk', 'hei', 'hil', 'ijk', 'ikl'];
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(f.flatMap((t) => [...t].flatMap((v) => p[v])), 3));
    geo.computeVertexNormals();
    peca(geo, mat('#f3f2ec', { side: T.DoubleSide, flatShading: true }), g);
    for (const [lx, lz, r] of [[-33.2, -1, 0], [31.5, 1, 0]]) { const v = peca(new T.BoxGeometry(2, 13, 21), M.vidro, g); v.position.set(lx * 0.97, 24, lz); v.rotation.z = lx < 0 ? -0.14 : 0.32; }
  }
  // Estádio do Dragão: bancadas em anel e cobertura ondulada suspensa
  {
    const g = new T.Group(), [x, z] = xz([-8.58375, 41.1618]);
    g.position.set(x, 106, z); g.rotation.y = -8 * RAD; g.scale.set(1, 1, 1.22); cena.add(g);
    const v = (a) => a.map((q) => new T.Vector2(...q));
    peca(new T.LatheGeometry(v([[52, 0], [54, 2], [92, 28], [94, 28], [94, 0]]), 72), mat('#4f7fc0', { side: T.DoubleSide }), g);
    const r = peca(new T.BoxGeometry(68, 0.6, 86), M.relva, g); r.position.y = 1;
    const tel = new T.LatheGeometry(v([[60, 40], [104, 36], [104, 37], [60, 41]]), 96), pos = tel.attributes.position;
    for (let i = 0; i < pos.count; i++) { const a = Math.atan2(pos.getZ(i), pos.getX(i)); pos.setY(i, pos.getY(i) - 5 * Math.cos(4 * a)); }
    tel.computeVertexNormals();
    peca(tel, mat('#eef2f5', { side: T.DoubleSide }), g);
    for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2, o = peca(new T.CylinderGeometry(0.8, 0.8, 34, 6), M.branco, g); o.position.set(Math.cos(a) * 99, 17, Math.sin(a) * 99); }
  }
  // Pavilhão Rosa Mota: cúpula verde com janelas redondas
  {
    const g = new T.Group(), [x, z] = xz([-8.62589, 41.14682]);
    g.position.set(x, 80, z); cena.add(g);
    peca(new T.CylinderGeometry(46, 46, 7, 64), M.branco, g).position.y = 3.5;
    const cup = peca(new T.SphereGeometry(44, 48, 20, 0, Math.PI * 2, 0, Math.PI / 2), M.cobre, g); cup.position.y = 7; cup.scale.y = 0.62;
    for (let l = 0; l < 6; l++) for (let i = 0; i < 32; i++) { const f = (14 + l * 11) * RAD, a = (i + (l % 2) / 2) / 32 * Math.PI * 2, d = peca(new T.SphereGeometry(1.25 - l * 0.12, 8, 6), M.vidro, g); d.position.set(Math.cos(a) * Math.cos(f) * 44, 7 + Math.sin(f) * 27.3, Math.sin(a) * Math.cos(f) * 44); }
    peca(new T.CylinderGeometry(5, 6, 4, 24), M.branco, g).position.y = 35;
  }

  let r3, mapa, bairro, linhas = [];
  // A rua escolhida desenha-se por cima das casas, para nunca ficar escondida
  const fita = new T.Mesh(new T.BufferGeometry(), new T.MeshBasicMaterial({ transparent: true, opacity: 0.88, depthTest: false, depthWrite: false, side: T.DoubleSide }));
  fita.renderOrder = 10; fita.frustumCulled = false; cena.add(fita);
  const tracarRua = () => {
    const v = [], meia = 3.6;
    for (const l of linhas) {
      const p = l.map((q) => { const [x, z] = xz(q); return [x, (mapa.queryTerrainElevation(q) ?? 0) + 1.2, z]; });
      const lados = p.map((_, i) => { const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[2] - a[2]) || 1; return [(-(b[2] - a[2]) / d) * meia, ((b[0] - a[0]) / d) * meia]; });
      for (let i = 1; i < p.length; i++) {
        const [a, b, m, n] = [p[i - 1], p[i], lados[i - 1], lados[i]];
        const c = [[a[0] + m[0], a[1], a[2] + m[1]], [a[0] - m[0], a[1], a[2] - m[1]], [b[0] + n[0], b[1], b[2] + n[1]], [b[0] - n[0], b[1], b[2] - n[1]]];
        v.push(...c[0], ...c[1], ...c[2], ...c[1], ...c[3], ...c[2]);
      }
    }
    fita.geometry.dispose();
    fita.geometry = new T.BufferGeometry();
    fita.geometry.setAttribute('position', new T.Float32BufferAttribute(v, 3));
    fita.visible = v.length > 0;
    mapa.triggerRepaint();
  };
  const o = ml.MercatorCoordinate.fromLngLat(ORIGEM, 0), s = o.meterInMercatorCoordinateUnits();
  base.makeTranslation(o.x, o.y, 0).scale(new T.Vector3(s, -s, s)).multiply(new T.Matrix4().makeRotationX(Math.PI / 2));
  const luz = (n, cor) => { bairro?.pintar(n, cor); fita.material.color.set(n ? '#7fb0ff' : '#1648c8'); sol.intensity = n ? 0.55 : 2.3; ceu.intensity = n ? 0.75 : 1.7; };
  luz(noite, nevoa);
  return {
    id: 'monumentos', type: 'custom', renderingMode: '3d', luz,
    // A altura do terreno só se sabe depois de o mapa chegar lá, por isso repete no fim do voo
    rua(l) { linhas = l ?? []; if (!mapa) return; tracarRua(); if (linhas.length) mapa.once('idle', tracarRua); },
    casas: () => bairro?.quantos() ?? 0,
    onAdd(m, gl) { mapa = m; r3 = new T.WebGLRenderer({ canvas: m.getCanvas(), context: gl, antialias: true }); r3.autoClear = false; bairro = casas(T, m, cena, { ox: o.x, oy: o.y, s }, { noite, nevoa, movel }); },
    render(gl, a) {
      if (mapa.getZoom() < 12.5) return;
      bairro.antes(a.defaultProjectionData.mainMatrix);
      camara.projectionMatrix.fromArray(a.defaultProjectionData.mainMatrix).multiply(base);
      r3.resetState();
      r3.render(cena, camara);
    },
  };
}
