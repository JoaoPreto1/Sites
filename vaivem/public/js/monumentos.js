import { agua } from '/js/agua.js';
import { casas } from './casas.js';
import { antigos } from './antigos.js';
import { sombras } from './sombras.js';
import { tabuleiros } from './pontes.js';

// Pontes e edifícios que os dados do mapa não têm em altura, desenhados em metros reais com three.js.
const ORIGEM = [-8.6105, 41.147];
const RAD = Math.PI / 180;
// A mesma projeção do mapa (Mercator), em metros: uma conta aproximada desviava 7 m na Foz
const RAIO = 6371008.8 * Math.cos(ORIGEM[1] * RAD), merc = (lat) => Math.log(Math.tan(Math.PI / 4 + (lat * RAD) / 2)), Y0 = merc(ORIGEM[1]);
const xz = ([lng, lat]) => [(lng - ORIGEM[0]) * RAD * RAIO, -(merc(lat) - Y0) * RAIO];
const lnglat = (x, z) => [ORIGEM[0] + x / RAIO / RAD, (2 * Math.atan(Math.exp(Y0 - z / RAIO)) - Math.PI / 2) / RAD];

export function camadaMonumentos(T, ml, { luz: inicial, paleta, movel }) {
  const cena = new T.Scene(), camara = new T.Camera(), base = new T.Matrix4();
  const mat = (cor, extra = {}) => new T.MeshLambertMaterial({ color: cor, ...extra });
  const M = { betao: mat('#dcdad3'), ferro: mat('#8794a0'), estrada: mat('#8f969d'), azul: mat('#8d9caa'), branco: mat('#f1f1ec'), vidro: mat('#7f97a6'), cobre: mat('#9dbfb2'), relva: mat('#8db67c'), bancada: mat('#4a78b5') };
  const sol = new T.DirectionalLight('#fff6e6', 2.3), ceu = new T.HemisphereLight('#eaf3fa', '#9aa3a8', 1.7);
  sol.position.set(-0.6, 1, 0.75);
  cena.add(sol, ceu);

  // Cada monumento é uma obra com nome, para poder aparecer e desaparecer com o ano
  const obras = new Map();
  let onde = cena;
  // Construir todas de uma vez prendia o telemóvel mais de dois segundos: ficam em fila e fazem-se nos intervalos
  const fila = [];
  const obra = (id, f) => { const grupo = new T.Group(); grupo.userData.sombra = true; cena.add(grupo); const o = { grupo, caixa: new T.Box3(), feita: false }; obras.set(id, o); fila.push([o, f]); };
  const erguer = ([o, f]) => { onde = new T.Group(); f(); fundir(onde); o.caixa.setFromObject(onde); if (onde.children.length) o.grupo.add(...onde.children); o.feita = true; onde = cena; };
  let adiado = 0;
  const trabalhar = () => {
    if (mapa?.isMoving() && adiado++ < 40) return setTimeout(trabalhar, 100);
    adiado = 0;
    const t = performance.now();
    do erguer(fila.shift()); while (fila.length && performance.now() - t < 7);
    sombra?.velho(); mapa?.triggerRepaint();
    if (fila.length) setTimeout(trabalhar, movel ? 40 : 8);
  };
  // Junta todas as peças do mesmo material numa só: menos trabalho para a placa gráfica
  const fundir = (g) => {
    const por = new Map(), fora = [];
    g.updateMatrixWorld(true);
    g.traverse((o) => { if (o.isMesh) { por.has(o.material) ? por.get(o.material).push(o) : por.set(o.material, [o]); fora.push(o.geometry); } });
    g.clear();
    for (const [m, l] of por) {
      const gs = l.map((o) => (o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()).applyMatrix4(o.matrixWorld)), n = gs.reduce((t, x) => t + x.attributes.position.count, 0) * 3;
      const p = new Float32Array(n), q = new Float32Array(n); let i = 0;
      for (const x of gs) { p.set(x.attributes.position.array, i); q.set(x.attributes.normal.array, i); i += x.attributes.position.array.length; x.dispose(); }
      const t = new T.BufferGeometry(); t.setAttribute('position', new T.BufferAttribute(p, 3)); t.setAttribute('normal', new T.BufferAttribute(q, 3));
      if (m.map) t.setAttribute('uv', new T.BufferAttribute(new Float32Array(gs.flatMap((x) => [...x.attributes.uv.array])), 2));
      g.add(new T.Mesh(t, m));
    }
    fora.forEach((x) => x.dispose());
  };
  const sitio = (x, y, z, graus = 0) => { const g = new T.Group(); g.position.set(x, y, z); g.rotation.y = graus * RAD; onde.add(g); return g; };
  const peca = (g, m, pai = onde) => { const o = new T.Mesh(g, m); pai.add(o); return o; };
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
    onde.add(g);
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
  obra('ponte-luiz-i', () => {
    const [g, c] = eixo([-8.61007, 41.14193], [-8.60894, 41.13836]);
    const meio = c * 0.505, tab = 64;
    tabuleiro(g, -3, 67.1, c + 3, 63.4, 9, 3.2, M.ferro);
    // Os carris do metro, um para cada lado
    for (const z of [-2.55, -1.1, 1.1, 2.55]) barra([0, 67.45, z], [c, 63.75, z], 0.12, 0.12, M.ferro, g);
    arco(g, { x1: meio - 86, x2: meio + 86, pe: 14, topo: 60, tab: 61, larg: 7.5, corda: [7, 15], m: M.ferro, trelica: true, passos: 20, montantes: 3 });
    tabuleiro(g, meio - 92, 11.5, meio + 92, 11.5, 9, 2, M.ferro);
    for (const d of [-62, -37, -12, 12, 37, 62]) { const t = (d + 86) / 172; const y = 14 + 46 * (1 - (2 * t - 1) ** 2) - 9; for (const z of [-3.6, 3.6]) barra([meio + d, 11.5, z], [meio + d + 0.01, y, z], 0.5, 0.5, M.ferro, g); }
    for (const d of [-93, 93]) { pilar(g, meio + d, 2, tab - 3, 9, 6.5, M.betao); }
    for (const d of [-135, 130]) pilar(g, meio + d, 12, tab - 3, 6, 3.5, M.ferro);
  });
  // Ponte da Arrábida: arco de betão de 270 m
  obra('ponte-da-arrabida', () => {
    const [g, c] = eixo([-8.64087, 41.1496], [-8.63978, 41.1452]);
    const meio = c * 0.49, tab = 70;
    arco(g, { x1: meio - 135, x2: meio + 135, pe: 6, topo: 65, tab: tab - 2, larg: 16, corda: [4, 6], m: M.betao, montantes: 2, passos: 20 });
    for (const d of [-138, 138]) pilar(g, meio + d, 2, tab - 2, 20, 6, M.betao);
    for (const d of [-172, -205, 172, 205]) pilar(g, meio + d, 15, tab - 2, 18, 2.5, M.betao);
  });
  // Ponte Infante Dom Henrique: arco muito abatido, de linhas retas
  obra('ponte-do-infante', () => {
    const [g, c] = eixo([-8.60205, 41.14286], [-8.6013, 41.13927]);
    const meio = c * 0.49, tab = 73;
    for (const s of [-1, 1]) {
      const p = [[140, 48], [105, 58], [70, 65], [35, 69]];
      for (let i = 0; i < 3; i++) barra([meio + s * p[i][0], p[i][1], 0], [meio + s * p[i + 1][0], p[i + 1][1], 0], 14, 1.8, M.betao, g);
      for (const [x, y] of p) pilar(g, meio + s * x, y, tab - 2, 14, 1.2, M.betao);
      pilar(g, meio + s * 141, 20, 50, 14, 5, M.betao);
    }
  });
  // São João e Freixo: tabuleiros e pilares vêm dos dados, em pontes.js
  obra('ponte-de-sao-joao', () => {});
  obra('ponte-do-freixo', () => {});
  // Casa da Música: bloco facetado de betão branco com as duas janelas grandes
  obra('casa-da-musica', () => {
    const g = new T.Group(), [x, z] = xz([-8.63074, 41.15888]);
    g.position.set(x, 83, z); g.rotation.y = 38 * RAD; onde.add(g);
    const p = { a: [-22, 0, 14], b: [16, 0, 16], c: [20, 0, -12], d: [-18, 0, -14], e: [-34, 17, 19], f: [30, 14, 23], g: [33, 19, -18], h: [-30, 15, -21], i: [-27, 38, 13], j: [17, 43, 15], k: [22, 36, -12], l: [-22, 40, -14] };
    const f = ['abf', 'afe', 'bcg', 'bgf', 'cdh', 'chg', 'dae', 'deh', 'efj', 'eji', 'fgk', 'fkj', 'ghl', 'glk', 'hei', 'hil', 'ijk', 'ikl'];
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(f.flatMap((t) => [...t].flatMap((v) => p[v])), 3));
    geo.computeVertexNormals();
    peca(geo, mat('#f3f2ec', { side: T.DoubleSide, flatShading: true }), g);
    for (const [lx, lz, r] of [[-33.2, -1, 0], [31.5, 1, 0]]) { const v = peca(new T.BoxGeometry(2, 13, 21), M.vidro, g); v.position.set(lx * 0.97, 24, lz); v.rotation.z = lx < 0 ? -0.14 : 0.32; }
  });
  // Estádio do Dragão: bancadas em anel e cobertura ondulada suspensa
  obra('estadio-do-dragao', () => {
    const g = new T.Group(), [x, z] = xz([-8.58375, 41.1618]);
    g.position.set(x, 106, z); g.rotation.y = -8 * RAD; g.scale.set(1, 1, 1.22); onde.add(g);
    const v = (a) => a.map((q) => new T.Vector2(...q));
    peca(new T.LatheGeometry(v([[52, 0], [54, 2], [92, 28], [94, 28], [94, 0]]), 72), mat('#4f7fc0', { side: T.DoubleSide }), g);
    const r = peca(new T.BoxGeometry(68, 0.6, 86), M.relva, g); r.position.y = 1;
    const tel = new T.LatheGeometry(v([[60, 40], [104, 36], [104, 37], [60, 41]]), 96), pos = tel.attributes.position;
    for (let i = 0; i < pos.count; i++) { const a = Math.atan2(pos.getZ(i), pos.getX(i)); pos.setY(i, pos.getY(i) - 5 * Math.cos(4 * a)); }
    tel.computeVertexNormals();
    peca(tel, mat('#eef2f5', { side: T.DoubleSide }), g);
    for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2, o = peca(new T.CylinderGeometry(0.8, 0.8, 34, 6), M.branco, g); o.position.set(Math.cos(a) * 99, 17, Math.sin(a) * 99); }
  });
  // Pavilhão Rosa Mota: cúpula verde com janelas redondas
  obra('pavilhao-rosa-mota', () => {
    const g = new T.Group(), [x, z] = xz([-8.62589, 41.14682]);
    g.position.set(x, 80, z); onde.add(g);
    peca(new T.CylinderGeometry(46, 46, 7, 64), M.branco, g).position.y = 3.5;
    const cup = peca(new T.SphereGeometry(44, 48, 20, 0, Math.PI * 2, 0, Math.PI / 2), M.cobre, g); cup.position.y = 7; cup.scale.y = 0.62;
    for (let l = 0; l < 6; l++) for (let i = 0; i < 32; i++) { const f = (14 + l * 11) * RAD, a = (i + (l % 2) / 2) / 32 * Math.PI * 2, d = peca(new T.SphereGeometry(1.25 - l * 0.12, 8, 6), M.vidro, g); d.position.set(Math.cos(a) * Math.cos(f) * 44, 7 + Math.sin(f) * 27.3, Math.sin(a) * Math.cos(f) * 44); }
    peca(new T.CylinderGeometry(5, 6, 4, 24), M.branco, g).position.y = 35;
  });

  // As peças do Jardim do Marquês chegam à parte e entram na fila das obras
  Promise.all([fetch('/mapa/pormenor/pecas?v=2').then((r) => r.json()), import('/js/marques.js')]).then(([d, { marques }]) => { const parada = !fila.length && mapa; marques({ T, mat, peca, barra, obra, sitio, xz }, d); if (parada) trabalhar(); }).catch(() => {});
  antigos({ T, mat, M, peca, barra, eixo, tabuleiro, arco, pilar, obra, sitio, xz });

  let r3, mapa, bairro, pontes, linhas = [];
  const terreno = (x, z) => mapa.queryTerrainElevation(lnglat(x, z));
  /** Altura do chão, ou do tabuleiro para quem vai em cima de uma ponte: precisa da direção (veículos) ou da altura que se espera (a pé). */
  const chao = (x, z, y = null, dir = null, trilho = false) => {
    const p = pontes && (dir || y !== null) ? pontes.altura(x, z, { y, dir, trilho }) : null;
    if (p !== null) return p + 0.15;
    const h = terreno(x, z) ?? y ?? 0;
    return y !== null && y - h > 7 ? y : h;
  };
  fetch('/mapa/pontes?v=4').then((r) => r.json()).then((d) => {
    pontes = tabuleiros(T, d, xz);
    pontes.pintar(estado.p);
    for (const [id, g] of pontes.malhas) (obras.get(id)?.grupo ?? cena).add(g);
    perto = pontes.malhas.get('todas');
    if (mapa) { tracar(); mapa.triggerRepaint(); }
    esperam.forEach((f) => f());
  }).catch(() => {});
  let perto;
  const esperam = [];
  // Metros por píxel no meio do mapa, para o que tem de se ver de longe
  const mpp = () => (40075016.7 * Math.cos(ORIGEM[1] * RAD)) / (512 * 2 ** mapa.getZoom());

  // Ruas, linhas e percursos desenham-se por cima das casas, para nunca ficarem escondidos
  const fita = new T.Mesh(new T.BufferGeometry(), new T.ShaderMaterial({
    transparent: true, depthTest: false, depthWrite: false, side: T.DoubleSide, uniforms: { meia: { value: 3.6 }, passo: { value: 10 } },
    vertexShader: 'attribute vec3 lado; attribute vec3 cor; attribute vec2 fio; uniform float meia; varying vec3 vCor; varying vec2 vFio; varying float vL; void main() { vCor = cor; vFio = fio; vL = lado.y; gl_Position = projectionMatrix * vec4(position + vec3(lado.x, 0., lado.z) * meia, 1.); }',
    fragmentShader: 'uniform float passo; varying vec3 vCor; varying vec2 vFio; varying float vL; void main() { if (vFio.y > .5 && fract(vFio.x / passo) > .56) discard; float b = abs(vL); gl_FragColor = vec4(b > .74 ? vec3(1.) : vCor, b > .74 ? .85 : .95); }',
  }));
  fita.renderOrder = 10; fita.frustumCulled = false; cena.add(fita);
  const hex = (c) => { const n = parseInt(c.slice(1), 16); return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]; };
  const tracar = () => {
    const pos = [], lado = [], cor = [], fio = [];
    for (const { pontos, cor: c, tracejado } of linhas) {
      const rgb = hex(c), p = [];
      let s = 0;
      for (const q of pontos) { const [x, z] = xz(q), u = p.at(-1); if (u) { const d = Math.hypot(x - u[0], z - u[2]); if (d < 0.05) continue; s += d; } const w = pontos[pontos.indexOf(q) + 1] ?? pontos[pontos.indexOf(q) - 1], [wx, wz] = w ? xz(w) : [x + 1, z], dl = Math.hypot(wx - x, wz - z) || 1; p.push([x, chao(x, z, q[2] ?? null, q[2] == null ? [(wx - x) / dl, (wz - z) / dl] : null) + 1.4, z, s]); }
      const n = p.map((_, i) => { const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[2] - a[2]) || 1; return [-(b[2] - a[2]) / d, (b[0] - a[0]) / d]; });
      for (let i = 1; i < p.length; i++) for (const [k, e] of [[i - 1, 1], [i - 1, -1], [i, 1], [i - 1, -1], [i, -1], [i, 1]]) { pos.push(p[k][0], p[k][1], p[k][2]); lado.push(n[k][0] * e, e, n[k][1] * e); cor.push(...rgb); fio.push(p[k][3], tracejado ? 1 : 0); }
    }
    fita.geometry.dispose();
    const g = (fita.geometry = new T.BufferGeometry());
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('lado', new T.Float32BufferAttribute(lado, 3)); g.setAttribute('cor', new T.Float32BufferAttribute(cor, 3)); g.setAttribute('fio', new T.Float32BufferAttribute(fio, 2));
    fita.visible = pos.length > 0;
    mapa.triggerRepaint();
  };
  // Quem faz o percurso, para a barra do tempo
  const viajante = new T.Mesh(new T.SphereGeometry(1, 20, 14), new T.MeshBasicMaterial({ color: '#ffffff', depthTest: false, transparent: true })), nucleo = new T.Mesh(viajante.geometry, new T.MeshBasicMaterial({ color: '#d6336c', depthTest: false, transparent: true }));
  viajante.renderOrder = 11; nucleo.renderOrder = 12; viajante.visible = nucleo.visible = false; cena.add(viajante, nucleo);
  const cada = [];
  let volta = 0;

  // Os números dos autocarros vão numa camada à parte, por cima dos nomes do mapa
  const cima = new T.Scene();
  const o = ml.MercatorCoordinate.fromLngLat(ORIGEM, 0), s = o.meterInMercatorCoordinateUnits();
  base.makeTranslation(o.x, o.y, 0).scale(new T.Vector3(s, -s, s)).multiply(new T.Matrix4().makeRotationX(Math.PI / 2));
  let compilado = false, sombra, rio, estado = { e: inicial, p: paleta };
  // Direção para o sol, com o norte para trás (z negativo)
  const dirDe = ({ alt, az }) => { const a = az * RAD, h = alt * RAD; return new T.Vector3(Math.sin(a) * Math.cos(h), Math.sin(h), -Math.cos(a) * Math.cos(h)); };
  const luz = (e, p) => {
    estado = { e, p, dir: dirDe(e) };
    pontes?.pintar(p);
    sol.position.copy(estado.dir); sol.intensity = 0.4 + 2 * e.sol * (1 - e.k); ceu.intensity = 0.75 + 1.05 * (1 - e.k);
    sol.color.set('#fff6e6').lerp(new T.Color('#ff9a4d'), e.quente * 0.8);
    bairro?.pintar(e, p.nevoa, estado.dir);
    rio?.pintar(e, p, estado.dir);
    sombra?.sol(estado.dir, e.sol * (1 - e.k * 0.8));
  };
  // Há água por perto? O meio do Douro, ponto a ponto, e o mar para lá da Foz
  const DOURO = [[-8.672, 41.1482], [-8.655, 41.1482], [-8.64, 41.1475], [-8.632, 41.1451], [-8.624, 41.1429], [-8.616, 41.1391], [-8.608, 41.1404], [-8.6, 41.1411], [-8.592, 41.1388], [-8.584, 41.1417], [-8.574, 41.1445]].map(xz);
  const aVista = () => { const [x, z] = xz(mapa.getCenter().toArray()), r = Math.min(2600, mpp() * Math.max(innerWidth, innerHeight) * 1.3) + 250; return x < -5600 || DOURO.some((p, i) => { const q = DOURO[i + 1]; if (!q) return false; const a = q[0] - p[0], b = q[1] - p[1], t = Math.max(0, Math.min(1, ((x - p[0]) * a + (z - p[1]) * b) / (a * a + b * b))); return Math.hypot(p[0] + a * t - x, p[1] + b * t - z) < r; }); };
  luz(inicial, paleta);
  const camada = {
    id: 'monumentos', type: 'custom', renderingMode: '3d', luz,
    T, cena, cima, camara, mat, peca, barra, juntar: fundir,
    placas: { id: 'placas', type: 'custom', renderingMode: '2d', render() { if (mapa.getZoom() < 10 || !cima.children.length) return; r3.resetState(); r3.render(cima, camara); } },
    xz, chao, mpp, cada, lnglat,
    pontesProntas(f) { if (pontes) f(); else esperam.push(f); },
    // A altura do terreno só se sabe depois de o mapa chegar lá, por isso repete no fim do voo
    fio(l) { linhas = l ?? []; if (!mapa) return; tracar(); if (linhas.length) mapa.once('idle', tracar); },
    viajar(p, cor) { viajante.visible = nucleo.visible = !!p; if (p) { const [x, z] = xz(p); viajante.position.set(x, chao(x, z, p[2] ?? null) + 2, z); nucleo.position.copy(viajante.position); if (cor) nucleo.material.color.set(cor); } mapa.triggerRepaint(); },
    // Mostra só o que existia nesse ano
    ano(y, lista) { for (const h of lista) { const o = obras.get(h.id); if (o) o.grupo.visible = !(o.fora = y < h.ano || (h.ate && y >= h.ate)); } mapa?.triggerRepaint(); },
    // Que edifício está debaixo do dedo
    tocar(p) {
      const { clientWidth: w, clientHeight: h } = mapa.getCanvas(), inv = camara.projectionMatrix.clone().invert(), nx = (p.x / w) * 2 - 1, ny = 1 - (p.y / h) * 2;
      const a = new T.Vector3(nx, ny, -1).applyMatrix4(inv), d = new T.Vector3(nx, ny, 0.9).applyMatrix4(inv).sub(a).normalize(), raio = new T.Ray(a, d), v = new T.Vector3();
      let melhor = null, m = Infinity;
      for (const [id, o] of obras) if (o.feita && o.grupo.visible && !id.startsWith('ponte') && raio.intersectBox(o.caixa, v)) { const q = v.distanceTo(a); if (q < m) { m = q; melhor = id; } }
      return melhor;
    },
    // Visto de dentro de um autocarro: sem placas no ar e com a névoa mais longe
    dentro(sim) { cima.visible = !sim; fita.material.visible = !sim; bairro.longe(sim ? 9 : 1); mapa.triggerRepaint(); },
    limpo(sim) { cima.visible = !sim; fita.material.visible = !sim; mapa.triggerRepaint(); },
    candeeiros(v) { bairro?.candeeiros(v); mapa?.triggerRepaint(); },
    estacao(v) { bairro?.estacao(v); mapa?.triggerRepaint(); },
    ruas: () => bairro?.ruas() ?? [], vias: () => bairro?.vias() ?? [],
    casas: () => bairro?.quantos() ?? 0,
    onAdd(m, gl) { mapa = m; r3 = new T.WebGLRenderer({ canvas: m.getCanvas(), context: gl, antialias: true }); r3.autoClear = false; sombra = sombras(T, m, camada, cena, { movel }); bairro = casas(T, m, cena, { ox: o.x, oy: o.y, s }, { luz: estado, nevoa: estado.p.nevoa, movel, sombra }); rio = agua(T, m, cena, { movel, calmo: matchMedia('(prefers-reduced-motion: reduce)'), sombra }); luz(estado.e, estado.p);
      // Os programas da placa gráfica preparam-se à parte, sem prender a página
      setTimeout(trabalhar, 60);
      const amostras = [mat('#fff'), mat('#fff', { side: T.DoubleSide }), mat('#fff', { side: T.DoubleSide, flatShading: true }), mat('#fff', { vertexColors: true })].map((x) => { const a = new T.Mesh(new T.BufferGeometry(), x); a.visible = false; cena.add(a); return a; });
      amostras.push(...[amostras[0], amostras[3]].map((a) => { const i = new T.InstancedMesh(new T.BufferGeometry(), a.material, 1); i.setColorAt(0, new T.Color()); i.visible = false; cena.add(i); return i; }));
      const pronto = () => { if (compilado) return; compilado = true; m.triggerRepaint(); };
      r3.resetState(); r3.compileAsync(cena, camara).then(pronto, pronto); r3.resetState(); setTimeout(pronto, 4000);
    },
    render(gl, a) {
      if (!compilado || mapa.getZoom() < 10) return;
      bairro.antes(a.defaultProjectionData.mainMatrix);
      // O que já está dentro da névoa não se desenha: ficava a flutuar e gastava bateria
      const M = a.defaultProjectionData.mainMatrix, fundo = Math.max(1700, bairro.alcance() * 6);
      for (const [id, q] of obras) if (q.feita && !id.startsWith('ponte')) { const p = (q.meio ??= q.caixa.getCenter(new T.Vector3()).applyMatrix4(base)); q.grupo.visible = !q.fora && M[3] * p.x + M[7] * p.y + M[11] * p.z + M[15] < fundo; }
      camara.projectionMatrix.fromArray(a.defaultProjectionData.mainMatrix).multiply(base);
      const e = mpp();
      fita.material.uniforms.meia.value = Math.max(1.3, e * 2.6); fita.material.uniforms.passo.value = Math.max(9, e * 13);
      viajante.scale.setScalar(Math.max(4, e * 10)); nucleo.scale.setScalar(Math.max(2.8, e * 7));
      // Enquanto o mapa se mexe no telemóvel, a vida da cidade reparte-se pelas imagens para não o travar
      volta++;
      if (movel && mapa.isMoving() && !mapa.isZooming()) cada.forEach((f, i) => { if ((volta + i) % 3 === 0) f(e); }); else for (const f of cada) f(e);
      rio.antes(camara, aVista());
      // De longe só se veem as placas dos números
      if (mapa.getZoom() < 12.5) return;
      if (perto) perto.visible = mapa.getZoom() >= 14;
      r3.resetState();
      sombra.desenhar(r3);
      r3.render(cena, camara);
    },
    // O retrato para as sombras faz-se antes de o mapa começar a desenhar
    prerender(gl, a) {
      if (!compilado || mapa.getZoom() < 14) return;
      r3.resetState(); sombra.retratar(r3);
      rio.refletir(r3, camara, new T.Matrix4().fromArray(a.defaultProjectionData.mainMatrix).multiply(base), aVista());
      r3.resetState();
    },
  };
  return camada;
}
