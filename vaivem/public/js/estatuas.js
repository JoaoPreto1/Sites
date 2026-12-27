// As estátuas e as fontes em 3D, em metros. Só aparecem quando alguém liga o grupo.
// As mais conhecidas têm forma própria; as outras são figuras simples no sítio certo.
import { montagem } from './montagem.js';

export function estatuas(camada) {
  const { T, cena, xz, cada, mpp } = camada, { mat, peca, barra, juntar } = montagem(T);
  const B = mat('#4f7466'), E = mat('#3d4a45'), P = mat('#d3cbbb'), C = mat('#eeeae0'), A = mat('#9db9c4'), F = mat('#1f6f63'), V = mat('#c8323a'), R = mat('#c8323a', { transparent: true, opacity: 0.3, side: T.DoubleSide, depthWrite: false });
  const caixa = (g, x, y, z, lx, ly, lz, m, ry = 0) => { const o = peca(new T.BoxGeometry(lx, ly, lz), m, g); o.position.set(x, y + ly / 2, z); o.rotation.y = ry; return o; };
  const rolo = (g, x, y, z, r1, r2, h, m, n = 10) => { const o = peca(new T.CylinderGeometry(r2, r1, h, n), m, g); o.position.set(x, y + h / 2, z); return o; };
  const bola = (g, x, y, z, rx, ry, rz, m) => { const geo = new T.SphereGeometry(1, 10, 7); geo.scale(rx, ry, rz); const o = peca(geo, m, g); o.position.set(x, y, z); return o; };
  const v = (g, a, b, l, m) => barra(a, b, l, l, m, g);
  const grupo = (g, x, y, z, e = 1, graus = 0) => { const o = new T.Group(); o.position.set(x, y, z); o.scale.setScalar(e); o.rotation.y = (graus * Math.PI) / 180; g.add(o); return o; };

  /* ---------- peças ---------- x é a frente */
  // Uma pessoa de pé com 1 de altura; os braços acabam em maos: [frente, altura, lado]
  const pessoa = (pai, x, y, z, h, m, { graus = 0, maos = [[0.1, 0.45, 0.17], [0.1, 0.45, -0.17]], saia = false } = {}) => {
    const g = grupo(pai, x, y, z, h, graus);
    if (saia) rolo(g, 0, 0, 0, 0.17, 0.1, 0.55, m); else for (const s of [-1, 1]) v(g, [s * 0.03, 0, s * 0.07], [0, 0.5, s * 0.055], 0.1, m);
    rolo(g, 0, 0.45, 0, 0.12, 0.15, 0.38, m); bola(g, 0, 0.84, 0, 0.1, 0.05, 0.15, m);
    rolo(g, 0, 0.84, 0, 0.04, 0.04, 0.05, m); bola(g, 0.01, 0.94, 0, 0.065, 0.08, 0.06, m);
    maos.forEach(([a, b, c], i) => { const s = i ? -1 : 1, cot = [(a - 0.02) / 2, (b + 0.8) / 2 - 0.03, (c + s * 0.2) / 2]; v(g, [0, 0.81, s * 0.15], cot, 0.065, m); v(g, cot, [a, b, c], 0.055, m); });
    return g;
  };
  const sentado = (pai, x, y, z, m, graus) => { const g = grupo(pai, x, y, z, 1.5, graus); rolo(g, 0, 0, 0, 0.15, 0.17, 0.45, m); bola(g, 0.04, 0.56, 0, 0.1, 0.11, 0.1, m); for (const s of [-1, 1]) { v(g, [0, 0.05, s * 0.09], [0.33, 0.05, s * 0.1], 0.11, m); v(g, [0.33, 0.05, s * 0.1], [0.35, -0.3, s * 0.1], 0.09, m); v(g, [0, 0.38, s * 0.17], [0.26, 0.16, s * 0.14], 0.07, m); } };
  // Cavalo com 2,4 m até à cabeça; pata levantada quando anda
  const cavalo = (g, m, anda = true) => {
    const c = new T.CylinderGeometry(0.42, 0.45, 1.3, 12); c.rotateZ(Math.PI / 2); peca(c, m, g).position.set(0, 1.45, 0);
    bola(g, 0.65, 1.48, 0, 0.45, 0.47, 0.42, m); bola(g, -0.65, 1.5, 0, 0.5, 0.48, 0.45, m);
    v(g, [0.8, 1.6, 0], [1.25, 2.3, 0], 0.44, m); v(g, [0.95, 1.9, 0], [1.2, 2.45, 0], 0.3, m); v(g, [1.18, 2.4, 0], [1.7, 2.08, 0], 0.27, m);
    for (const s of [-1, 1]) { v(g, [1.17, 2.45, s * 0.08], [1.17, 2.66, s * 0.1], 0.07, m); v(g, [-0.8, 1.35, s * 0.22], [-0.95, 0.75, s * 0.22], 0.26, m); v(g, [-0.95, 0.75, s * 0.22], [-0.85, 0, s * 0.22], 0.15, m); }
    v(g, [0.75, 1.3, 0.2], [0.75, 0, 0.2], 0.17, m);
    if (anda) { v(g, [0.75, 1.3, -0.2], [1.25, 1.05, -0.2], 0.2, m); v(g, [1.25, 1.05, -0.2], [1.15, 0.55, -0.2], 0.13, m); } else v(g, [0.75, 1.3, -0.2], [0.8, 0, -0.2], 0.17, m);
    v(g, [-1.05, 1.75, 0], [-1.4, 1.2, 0], 0.17, m); v(g, [-1.4, 1.2, 0], [-1.42, 0.6, 0], 0.13, m);
  };
  const cavaleiro = (g, m, { maos = [[0.45, 0.35, 0.05], [0.3, 0.4, -0.35]] } = {}) => {
    const c = grupo(g, -0.05, 1.8, 0);
    rolo(c, 0, 0, 0, 0.24, 0.29, 0.75, m); bola(c, 0, 0.76, 0, 0.2, 0.1, 0.3, m); bola(c, 0.03, 1.02, 0, 0.14, 0.17, 0.13, m);
    for (const s of [-1, 1]) { v(c, [0, 0.05, s * 0.3], [0.35, -0.3, s * 0.48], 0.22, m); v(c, [0.35, -0.3, s * 0.48], [0.25, -0.85, s * 0.5], 0.17, m); }
    maos.forEach((f, i) => { const s = i ? -1 : 1; v(c, [0, 0.68, s * 0.3], [f[0] / 2, (f[1] + 0.68) / 2 - 0.05, (f[2] + s * 0.42) / 2], 0.13, m); v(c, [f[0] / 2, (f[1] + 0.68) / 2 - 0.05, (f[2] + s * 0.42) / 2], f, 0.11, m); });
    return c;
  };
  // Pedestal com base, corpo e cornija; desce 1,5 m no chão para não ficar no ar
  const pedestal = (g, lx, lz, h, m = P) => { caixa(g, 0, -1.5, 0, lx * 1.9, 1.8, lz * 1.9, m); caixa(g, 0, 0.3, 0, lx * 1.5, h * 0.16, lz * 1.5, m); caixa(g, 0, 0, 0, lx * 1.05, h * 0.9, lz * 1.05, m); caixa(g, 0, h * 0.88, 0, lx * 1.25, h * 0.12, lz * 1.25, m); return h; };
  const equestre = (g, y, e, m, anda, op) => { const o = grupo(g, 0, y, 0, e); caixa(o, 0, -0.02, 0, 3, 0.14, 1.1, m); const c = grupo(o, 0, 0.1, 0); cavalo(c, m, anda); return [c, cavaleiro(c, m, op)]; };

  /* ---------- as mais conhecidas ---------- [graus, desenho] */
  const PROPRIAS = {
    // Olha para sul, de costas para a Câmara, com a Carta na mão direita
    'monumento-a-d-pedro-iv': [-80, (g) => { pedestal(g, 3.6, 2.4, 5.6, C); for (const s of [-1, 1]) caixa(g, 0, 2, s * 1.28, 2.4, 1.6, 0.1, E); const [, c] = equestre(g, 5.6, 1.45, B, true, { maos: [[0.35, 0.35, 0.05], [0.25, 0.25, -0.6]] }); rolo(c, 0.03, 1.12, 0, 0.24, 0.1, 0.18, B); caixa(c, 0.3, 0.2, -0.62, 0.25, 0.3, 0.04, B); }],
    'estatua-de-vimara-peres': [-35, (g) => { pedestal(g, 3.4, 1.9, 2.6, P); const [, c] = equestre(g, 2.6, 1.75, B, false, { maos: [[0.35, 0.4, 0.3], [0.2, 1.35, -0.45]] }); v(c, [0.2, -0.3, -0.45], [0.2, 2.6, -0.45], 0.06, B); caixa(c, -0.08, 2.05, -0.45, 0.5, 0.36, 0.05, B); const e = new T.CylinderGeometry(0.42, 0.42, 0.08, 16); e.rotateX(Math.PI / 2); peca(e, B, c).position.set(0.1, 0.4, 0.5); rolo(c, 0.03, 1.12, 0, 0.16, 0.02, 0.22, B); }],
    'estatua-equestre-de-d-joao-vi': [-90, (g) => { caixa(g, 0, -1.5, 0, 6, 3.6, 3.6, C); caixa(g, 0, 2.1, 0, 8.5, 0.7, 5, C); equestre(g, 2.8, 1.7, B, true); }],
    'estatua-de-d-afonso-henriques': [0, (g) => { pedestal(g, 3.2, 1.8, 2.2, P); equestre(g, 2.2, 1.4, B, false); }],
    // Coluna de 45 m com o leão em cima da águia
    'monumento-aos-herois-da-guerra-peninsular': [-90, (g) => {
      caixa(g, 0, -1.5, 0, 17, 2.5, 17, P); caixa(g, 0, 1, 0, 13, 2, 13, P); caixa(g, 0, 3, 0, 8.5, 5, 8.5, P); caixa(g, 0, 8, 0, 6, 3, 6, P);
      for (let i = 0; i < 4; i++) { const l = 4.4 - i * 0.35; caixa(g, 0, 11 + i * 6.6, 0, l, 6.6, l, P); caixa(g, 0, 17 + i * 6.6, 0, l + 0.5, 0.6, l + 0.5, C); }
      caixa(g, 0, 37.4, 0, 5, 1.2, 5, C); caixa(g, 0, 38.6, 0, 3.6, 1.4, 3.6, P);
      for (let a = 0; a < 4; a++) { const l = grupo(g, 0, 0, 0, 1, a * 90); for (let i = -2; i <= 2; i++) pessoa(l, 5.4 - Math.abs(i) * 0.35, 3, i * 1.5, 2.6 + (i ? 0 : 0.7), B, { graus: i * -14, maos: i % 2 ? [[0.35, 0.95, 0.1], [0.2, 0.45, -0.2]] : [[0.3, 0.6, 0.1], [0.35, 0.7, -0.1]] }); }
      v(g, [6, 4.5, 0], [8, 11.5, 0], 0.16, B); caixa(g, 7.3, 9, 0.7, 0.1, 1.8, 1.5, B);
      const q = grupo(g, 0, 40, 0, 1.7); bola(q, -0.2, 1.5, 0, 1.15, 0.55, 0.5, B); bola(q, 0.95, 2.05, 0, 0.62, 0.7, 0.6, B); bola(q, 1.4, 2.15, 0, 0.38, 0.35, 0.32, B); for (const s of [-1, 1]) { v(q, [0.75, 1.5, s * 0.3], [1, 0.45, s * 0.3], 0.26, B); v(q, [-1, 1.4, s * 0.3], [-1.15, 0, s * 0.3], 0.3, B); v(q, [0.4, 0.4, 0], [0.2, 0.15, s * 1.4], 0.35, B); } v(q, [-1.25, 1.6, 0], [-1.9, 0.9, 0], 0.13, B); bola(q, 0.6, 0.35, 0, 0.7, 0.3, 0.4, B);
    }],
    'monumento-ao-infante-d-henrique': [-90, (g) => { caixa(g, 0, -1.5, 0, 8, 2.2, 8, P); caixa(g, 0, 0.7, 0, 5.6, 1.3, 5.6, P); caixa(g, 0, 2, 0, 3.6, 4.4, 3.6, C); caixa(g, 0, 6.4, 0, 4.2, 0.5, 4.2, C); caixa(g, 0, 6.9, 0, 2.2, 1.6, 2.2, C); pessoa(g, 0, 8.5, 0, 3.4, B, { saia: true, maos: [[0.42, 0.78, 0.12], [0.12, 0.45, -0.18]] }); pessoa(g, 2.6, 2, 0, 2.6, B, { saia: true, maos: [[0.2, 1.1, 0.25], [0.2, 0.5, -0.25]] }); for (const s of [-1, 1]) pessoa(g, 0.3, 2, s * 2.3, 2, B, { graus: s * -90 }); }],
    'homem-do-leme': [180, (g) => { caixa(g, 0, -1.5, 0, 4.6, 2, 3.4, P); caixa(g, 0, 0.5, 0, 3, 1.9, 2.3, P); caixa(g, -1.9, 0.5, 0, 1, 0.8, 3, P); const f = grupo(g, -0.2, 2.4, 0, 2.7); f.rotation.z = -0.16; pessoa(f, 0, 0, 0, 1, B, { saia: true, maos: [[0.3, 0.68, 0.14], [0.3, 0.5, -0.14]] }); rolo(f, 0, 0.98, 0, 0.12, 0.04, 0.06, B); const c = [0.75, 3.7, 0]; for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4, b = a + Math.PI / 4, r = 0.72; v(g, c, [c[0], c[1] + Math.sin(a) * 1, Math.cos(a) * 1], 0.07, B); v(g, [c[0], c[1] + Math.sin(a) * r, Math.cos(a) * r], [c[0], c[1] + Math.sin(b) * r, Math.cos(b) * r], 0.1, B); } v(g, [0.75, 2.4, 0], c, 0.2, B); }],
    'monumento-a-d-pedro-v': [-90, (g) => { rolo(g, 0, -1.5, 0, 3.8, 3.8, 2, P, 8); caixa(g, 0, 0.5, 0, 3, 1.3, 3, C); caixa(g, 0, 1.8, 0, 1.9, 3.6, 1.9, C); caixa(g, 0, 5.4, 0, 2.4, 0.5, 2.4, C); pessoa(g, 0, 5.9, 0, 2.7, E, { maos: [[0.05, 0.42, 0.26], [0.08, 0.45, -0.24]] }); v(g, [0.2, 5.9, -0.65], [0.2, 7.1, -0.65], 0.07, E); }],
    'monumento-a-almeida-garrett': [-90, (g) => { pedestal(g, 2, 2, 2.2, P); pessoa(g, 0, 2.2, 0, 4, B, { saia: true, maos: [[0.18, 0.58, 0.08], [0.1, 0.42, -0.18]] }); }],
    'monumento-aos-mortos-da-grande-guerra': [-90, (g) => { pedestal(g, 3, 3, 4.5, P); pessoa(g, 0, 4.5, 0, 3, B, { maos: [[0.3, 0.6, 0.1], [0.15, 0.45, -0.18]] }); }],
    'a-juventude-menina-nua': [-90, (g) => { rolo(g, 0, -1.5, 0, 2.6, 2.6, 2.1, C, 16); rolo(g, 0, 0.62, 0, 2.3, 2.3, 0.05, A, 16); caixa(g, 0, 0, 0, 1.3, 2.4, 1.3, C); caixa(g, 0, 2.4, 0, 1.6, 0.3, 1.6, C); pessoa(g, 0, 2.7, 0, 1.8, C, { maos: [[0.02, 0.4, 0.2], [0.02, 0.4, -0.2]] }); }],
    'o-cubo': [0, (g) => { rolo(g, 0, -1.5, 0, 3, 3, 1.8, P, 20); rolo(g, 0, 0.3, 0, 2.7, 2.7, 0.05, A, 20); const o = peca(new T.BoxGeometry(2.4, 2.4, 2.4), E, g); o.position.set(0, 2.2, 0); o.rotation.set(0.62, 0.3, 0.78); }],
    'o-ardina': [-90, (g) => { caixa(g, 0, -1, 0, 0.9, 1.15, 0.9, P); pessoa(g, 0, 0.15, 0, 1.7, B, { maos: [[0.1, 1.05, 0.22], [0.15, 0.55, -0.16]] }); caixa(g, 0.2, 0.9, -0.3, 0.35, 0.45, 0.12, B); }],
    // Uma rede vermelha pendurada de três postes
    'she-changes': [0, (g) => {
      const postes = [[-26, 14], [27, 11], [1, -29]], anel = (r, y, n, l) => { for (let i = 0; i < n; i++) { const a = (i / n) * 2 * Math.PI, b = ((i + 1) / n) * 2 * Math.PI, i1 = y + Math.cos(a) * r * 0.2, i2 = y + Math.cos(b) * r * 0.2; v(g, [Math.cos(a) * r, i1, Math.sin(a) * r], [Math.cos(b) * r, i2, Math.sin(b) * r], l, V); } };
      for (const [x, z] of postes) { for (let i = 0; i < 9; i++) rolo(g, x, i ? i * 5.5 : -2, z, 0.75 - i * 0.03, 0.72 - i * 0.03, i ? 5.5 : 7.5, i % 2 ? V : C); const a = Math.atan2(z, x); v(g, [x, 49, z], [Math.cos(a) * 21, 33 + Math.cos(a) * 4.2, Math.sin(a) * 21], 0.12, E); }
      const perfil = [[21, 33], [18.5, 28], [14.5, 26.5], [13.5, 22.5], [9.5, 21], [8, 17]]; anel(21, 33, 36, 0.5); for (const [r, y] of perfil.slice(1)) anel(r, y, 28, 0.16);
      const geo = new T.LatheGeometry(perfil.map(([r, y]) => new T.Vector2(r, y)), 36), p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) + p.getX(i) * 0.2); geo.computeVertexNormals(); peca(geo, R, g);
    }],
    'fonte-dos-leoes': [45, (g) => {
      rolo(g, 0, -1.5, 0, 6.6, 6.4, 2.3, C, 8); rolo(g, 0, 0.8, 0, 6, 6, 0.06, A, 8); caixa(g, 0, 0.4, 0, 3, 1.3, 3, F); rolo(g, 0, 1.7, 0, 0.75, 0.5, 2.7, F);
      for (let i = 0; i < 4; i++) { const l = grupo(g, 0, 1.7, 0, 1, i * 90); bola(l, 1.35, 0.75, 0, 0.45, 0.75, 0.36, F); bola(l, 1.65, 1.6, 0, 0.34, 0.38, 0.32, F); for (const s of [-1, 1]) { v(l, [1.55, 1, s * 0.22], [1.8, 0, s * 0.25], 0.2, F); v(l, [1.1, 1.1, s * 0.25], [0.75, 2, s * 0.7], 0.3, F); } }
      const taca = (y, r) => { const o = peca(new T.LatheGeometry([[0.3, 0], [r * 0.6, 0.25], [r, 0.7], [r, 0.85], [0.2, 0.75]].map((q) => new T.Vector2(...q)), 24), F, g); o.position.y = y; };
      taca(4.2, 2.3); rolo(g, 0, 4.9, 0, 0.4, 0.28, 1.8, F); taca(6.5, 1.2); rolo(g, 0, 7.2, 0, 0.25, 0.12, 0.9, F); bola(g, 0, 8.3, 0, 0.2, 0.4, 0.2, F);
    }],
  };
  // Os treze homens a rir estão em bancadas, em quatro sítios da Cordoaria
  const RIR = [[-8.616986, 41.145332, 3], [-8.617272, 41.145604, 3], [-8.617368, 41.14595, 4], [-8.617475, 41.146349, 3]];

  /* ---------- as outras ---------- */
  const modelo = (f) => { const g = new T.Group(); f(g); juntar(g); return g.children.map((o) => [o.geometry, o.material]); };
  const MODELOS = {
    Estátua: () => modelo((g) => { pedestal(g, 0.95, 0.95, 1.7); pessoa(g, 0, 1.7, 0, 2.3, B, { maos: [[0.22, 0.56, 0.08], [0.06, 0.42, -0.2]] }); }),
    Busto: () => modelo((g) => { caixa(g, 0, -1, 0, 0.8, 1.2, 0.8, P); caixa(g, 0, 0.2, 0, 0.5, 1.4, 0.5, P); rolo(g, 0, 1.6, 0, 0.12, 0.3, 0.38, B); bola(g, 0, 2, 0, 0.24, 0.1, 0.36, B); rolo(g, 0, 2, 0, 0.1, 0.1, 0.2, B); bola(g, 0.03, 2.35, 0, 0.18, 0.23, 0.17, B); }),
    Escultura: () => modelo((g) => { caixa(g, 0, -1, 0, 1.5, 1.35, 1.5, P); for (const [a, y] of [[0.25, 0.35], [0.75, 1.05], [1.3, 1.75]]) caixa(g, 0, y, 0, 0.62, 0.75, 0.62, B, a); }),
    Fonte: () => modelo((g) => { caixa(g, 0, -1, 0, 1.5, 1.7, 2.2, P); caixa(g, 0.1, 0.62, 0, 1.1, 0.1, 1.8, A); caixa(g, -0.6, 0, 0, 0.45, 2.3, 2, P); caixa(g, -0.6, 2.3, 0, 0.65, 0.2, 2.3, C); v(g, [-0.4, 1.35, 0], [-0.05, 1.3, 0], 0.09, E); }),
  };
  const sorte = (s) => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h / 2 ** 32; };
  const sitio = (pai, o) => { const [x, z] = xz(o.centro), g = new T.Group(); g.position.set(x, o.chao, z); pai.add(g); return g; };

  const feitos = new Map(), querem = new Map();
  const fazer = (lista) => {
    const tudo = new T.Group(), juntas = new T.Group(), outras = {};
    tudo.userData.sombra = true;
    for (const o of lista) {
      const p = PROPRIAS[o.id];
      if (p) { const g = sitio(juntas, o); g.rotation.y = (p[0] * Math.PI) / 180; p[1](g); }
      else if (o.id === 'treze-a-rir-uns-dos-outros') for (const [lng, lat, n] of RIR) { const g = sitio(juntas, { centro: [lng, lat], chao: o.chao }); caixa(g, 0, -2, 0, 1.2, 2.45, 3.4, P); caixa(g, -0.8, -2, 0, 0.9, 3.1, 3.4, P); for (let i = 0; i < n; i++) sentado(g, i % 2 ? -0.75 : 0, i % 2 ? 1.1 : 0.45, (i - (n - 1) / 2) * 0.95, B, (i - 1) * 16); }
      else (outras[o.tipo] ??= []).push(o);
    }
    juntar(juntas); tudo.add(juntas);
    const m = new T.Matrix4(), q = new T.Quaternion(), cima = new T.Vector3(0, 1, 0);
    for (const [tipo, l] of Object.entries(outras)) for (const [geo, material] of MODELOS[tipo]()) {
      const malha = new T.InstancedMesh(geo, material, l.length);
      l.forEach((o, i) => { const s = sorte(o.id), [x, z] = xz(o.centro), e = 0.9 + s * 0.3; malha.setMatrixAt(i, m.compose(new T.Vector3(x, o.chao, z), q.setFromAxisAngle(cima, s * 6.28), new T.Vector3(e, e, e))); });
      malha.frustumCulled = false; tudo.add(malha);
    }
    tudo.userData.enfeite = true; cena.add(tudo);
    return tudo;
  };
  // De longe não se veem: poupa trabalho
  const mostrar = () => { const e = mpp(); for (const [g, o] of feitos) o.visible = !!querem.get(g) && e < 5; };
  cada.push(mostrar);
  return { ver(g, lista) { if (lista && !feitos.has(g)) feitos.set(g, fazer(lista)); querem.set(g, !!lista); mostrar(); } };
}
