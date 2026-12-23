// Os monumentos com história, modelados à mão em metros reais sobre a planta de cada um.
// Simplificados: as proporções gerais estão certas, os ornamentos são sugeridos.
import { palacios } from '/js/palacios.js';
import { edificios } from '/js/edificios.js';

export function antigos({ T, mat, M, peca, barra, eixo, tabuleiro, arco, pilar, obra, sitio, xz }) {
  const G = { granito: mat('#b3a896'), claro: mat('#cdc3b1'), cal: mat('#efe9dc'), telha: mat('#c06f4d'), ardosia: mat('#5d6b78'), escuro: mat('#39424c'), vidro: mat('#6f8fa3'), ferro: mat('#5f7d72'), bronze: mat('#7d9a8a'), pedra: mat('#978d7e'), madeira: mat('#7a5638'), azulejo: mat('#5b85bd'), ouro: mat('#d8b45a') };
  const caixa = (g, x, y, z, lx, ly, lz, m, ry = 0) => { const o = peca(new T.BoxGeometry(lx, ly, lz), m, g); o.position.set(x, y + ly / 2, z); o.rotation.y = ry; return o; };
  const rolo = (g, x, y, z, r1, r2, h, m, n = 16) => { const o = peca(new T.CylinderGeometry(r2, r1, h, n), m, g); o.position.set(x, y + h / 2, z); return o; };
  const torno = (g, x, y, z, perfil, m, n = 20) => { const o = peca(new T.LatheGeometry(perfil.map((p) => new T.Vector2(...p)), n), m, g); o.position.set(x, y, z); return o; };
  // Telhado de duas águas, com a cumeeira ao longo de x ou de z
  const aguas = (g, x, y, z, lx, lz, h, m, aoLongoDeZ = false) => {
    const l = (aoLongoDeZ ? lx : lz) / 2 + 0.5, c = (aoLongoDeZ ? lz : lx) + 0.6, f = new T.Shape([new T.Vector2(-l, 0), new T.Vector2(l, 0), new T.Vector2(0, h)]);
    const o = peca(new T.ExtrudeGeometry(f, { depth: c, bevelEnabled: false }), m, g);
    if (aoLongoDeZ) o.position.set(x, y, z - c / 2); else { o.rotation.y = Math.PI / 2; o.position.set(x - c / 2, y, z); }
    return o;
  };
  // Pirâmide de quatro lados: remates de torre e telhados de quatro águas
  const piramide = (g, x, y, z, lx, lz, h, m, topo = 0) => { const geo = new T.CylinderGeometry(topo * Math.SQRT1_2, Math.SQRT1_2, h, 4); geo.rotateY(Math.PI / 4); geo.scale(lx, 1, lz); const o = peca(geo.toNonIndexed(), m, g); o.geometry.computeVertexNormals(); o.position.set(x, y + h / 2, z); return o; };
  // Vão com arco, virado para +x quando ry é 0
  const vao = (g, x, y, z, larg, alt, ry, m = G.escuro, moldura = G.claro, redondo = true) => {
    const forma = (w, h) => { const s = new T.Shape(), r = w / 2; s.moveTo(-r, 0); s.lineTo(r, 0); if (redondo) { s.lineTo(r, h - r); s.absarc(0, h - r, r, 0, Math.PI, false); } else { s.lineTo(r, h); s.lineTo(-r, h); } s.lineTo(-r, 0); return s; };
    const p = new T.Group(); p.position.set(x, y, z); p.rotation.y = ry + Math.PI / 2; g.add(p);
    if (moldura) { const f = peca(new T.ExtrudeGeometry(forma(larg + 0.9, alt + 0.5), { depth: 0.3, bevelEnabled: false, curveSegments: 8 }), moldura, p); f.position.y = -0.05; }
    peca(new T.ExtrudeGeometry(forma(larg, alt), { depth: 0.42, bevelEnabled: false, curveSegments: 8 }), m, p);
  };
  const disco = (g, x, y, z, r, ry, m, esp = 0.5) => { const geo = new T.CylinderGeometry(r, r, esp, 28); geo.rotateZ(Math.PI / 2); const o = peca(geo, m, g); o.position.set(x, y, z); o.rotation.y = ry; return o; };
  const LADOS = [0, Math.PI / 2, Math.PI, -Math.PI / 2];
  const aVolta = (d, f) => LADOS.forEach((a) => f(Math.cos(a) * d, -Math.sin(a) * d, a));
  const cruz = (g, x, y, z, h, m = G.escuro) => { caixa(g, x, y, z, 0.3, h, 0.3, m); caixa(g, x, y + h * 0.62, z, 0.3, 0.3, h * 0.55, m); };
  const urna = (g, x, y, z, e = 1) => torno(g, x, y, z, [[0.5 * e, 0], [0.3 * e, 0.6 * e], [0.75 * e, 1.3 * e], [0.35 * e, 2 * e], [0.12 * e, 3 * e], [0, 3.2 * e]], G.claro, 8);
  const cimalha = (g, x, y, z, lx, lz, m = G.claro, h = 0.8) => caixa(g, x, y, z, lx, h, lz, m);
  const varanda = (g, x, y, z, lx, lz) => {
    cimalha(g, x, y, z, lx, lz, G.claro, 0.7);
    for (const s of [-1, 1]) { caixa(g, x, y + 1.6, z + s * (lz / 2 - 0.25), lx, 0.3, 0.4, G.claro); caixa(g, x + s * (lx / 2 - 0.25), y + 1.6, z, 0.4, 0.3, lz, G.claro); }
    const n = Math.round(lx / 0.9);
    for (let i = 0; i <= n; i++) for (const s of [-1, 1]) { caixa(g, x - lx / 2 + 0.25 + (i / n) * (lx - 0.5), y + 0.7, z + s * (lz / 2 - 0.25), 0.25, 0.9, 0.25, G.claro); caixa(g, x + s * (lx / 2 - 0.25), y + 0.7, z - lz / 2 + 0.25 + (i / n) * (lz - 0.5), 0.25, 0.9, 0.25, G.claro); }
  };
  const merloes = (g, x1, z1, x2, z2, y, m = G.granito) => { const d = Math.hypot(x2 - x1, z2 - z1), n = Math.max(2, Math.round(d / 2)), a = Math.atan2(-(z2 - z1), x2 - x1); for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, o = caixa(g, x1 + (x2 - x1) * t, y, z1 + (z2 - z1) * t, 1.05, 1.5, 0.7, m, a); void o; } };

  const pecas = { G, caixa, rolo, torno, aguas, piramide, vao, disco, cruz, urna, cimalha, varanda };
  palacios({ T, mat, peca, obra, sitio, pecas });
  edificios({ T, mat, peca, barra, obra, sitio, pecas });

  /* ---------- Igreja e Torre dos Clérigos ---------- */
  obra('clerigos', () => {
    // x corre da torre (0) até à fachada da igreja (69), que olha para a Rua dos Clérigos
    const g = sitio(-346.5, 0, 149, 18.4), b = 89;
    caixa(g, 0, b - 10, 0, 10, 13, 10, G.pedra);
    // Seis andares, cada um mais estreito, com os cantos reforçados
    const andar = (y, h, l) => { caixa(g, 0, b + y, 0, l, h, l, G.granito); for (const sx of [-1, 1]) for (const sz of [-1, 1]) caixa(g, sx * (l / 2 - 0.35), b + y, sz * (l / 2 - 0.35), 1.7, h, 1.7, G.claro, Math.PI / 4); };
    andar(3, 13, 8.2); cimalha(g, 0, b + 16, 0, 10, 10);
    andar(16.8, 11, 8); cimalha(g, 0, b + 27.8, 0, 9.8, 9.8);
    andar(28.6, 9, 7.8); varanda(g, 0, b + 37.6, 0, 10.6, 10.6);
    andar(38.3, 12.5, 7.4); varanda(g, 0, b + 50.8, 0, 9.8, 9.8);
    andar(51.5, 8, 5.4); varanda(g, 0, b + 59.5, 0, 7.4, 7.4);
    aVolta(4.05, (x, z, a) => { vao(g, x, b + 5, z, 2.2, 6, a); vao(g, x * 0.99, b + 19, z * 0.99, 1.7, 5, a); disco(g, x * 0.98, b + 33, z * 0.98, 1.6, a, G.claro, 0.7); disco(g, x, b + 33, z, 1.1, a, G.escuro, 0.8); });
    aVolta(3.72, (x, z, a) => { vao(g, x, b + 40.5, z, 2.8, 8, a); });
    aVolta(2.74, (x, z, a) => { disco(g, x, b + 56.6, z, 1.5, a, G.cal, 0.5); disco(g, x * 1.01, b + 56.6, z * 1.01, 0.25, a, G.escuro, 0.6); vao(g, x, b + 52, z, 1.2, 2.6, a); });
    for (const [y, d, e] of [[38.3, 4.7, 1.1], [51.5, 4.3, 0.95], [60.2, 3.2, 0.8]]) for (const sx of [-1, 1]) for (const sz of [-1, 1]) urna(g, sx * d, b + y, sz * d, e);
    torno(g, 0, b + 60.2, 0, [[2.1, 0], [2.1, 4.2], [2.6, 4.4], [2.6, 4.9], [2.3, 5.2], [2.5, 6.6], [1.7, 8.2], [0.7, 9.2], [0.65, 10.4], [0.95, 10.7], [0.4, 11.4], [0, 11.6]], G.granito, 16);
    aVolta(2.1, (x, z, a) => vao(g, x, b + 60.8, z, 1, 3, a, G.escuro, null));
    const bola = peca(new T.SphereGeometry(0.7, 12, 8), G.ouro, g); bola.position.y = b + 72.2;
    cruz(g, 0, b + 72.6, 0, 3);

    // Corpo do meio, onde ficava a irmandade
    caixa(g, 18, 78, 0, 28, 28, 15.4, G.cal); cimalha(g, 18, 106, 0, 28.6, 16.4); aguas(g, 18, 106.8, 0, 28, 15.6, 4, G.telha);
    for (const x of [4.4, 11, 18, 25, 31.6]) for (const s of [-1, 1]) caixa(g, x, 78, s * 7.8, 0.9, 28, 0.5, G.granito);
    for (let i = 0; i < 4; i++) for (const y of [84, 90, 96, 101]) for (const s of [-1, 1]) vao(g, 7.7 + i * 6.9, y, s * 7.72, 1.5, y > 100 ? 2.2 : 3.2, -s * Math.PI / 2, G.escuro, G.granito, false);
    // Nave oval, a primeira do género em Portugal, com a cobertura baixa
    const oval = (r1, r2, h, m, y) => { const o = rolo(g, 50, y, 0, r1, r2, h, m, 40); o.scale.set(1.55, 1, 1); return o; };
    oval(11, 11, 27, G.cal, 78); oval(11.6, 11.6, 0.9, G.claro, 105); oval(11.4, 4, 4.6, G.telha, 105.9); oval(3, 3, 2, G.cal, 110.2); oval(3.3, 0.3, 1.8, G.telha, 112.2);
    for (let i = 0; i < 14; i++) { const a = (i + 0.5) / 14 * Math.PI * 2; if (Math.abs(Math.cos(a)) > 0.9) continue; caixa(g, 50 + Math.cos(a) * 17.1, 78, Math.sin(a) * 11.1, 1, 27, 0.8, G.granito, -a); }
    for (const x of [40, 46, 52, 58]) for (const s of [-1, 1]) vao(g, x, 96, s * 11 * Math.sqrt(1 - ((x - 50) / 17.05) ** 2) * 1.0, 2, 4.2, -s * Math.PI / 2, G.escuro, G.claro);
    // Fachada: dois andares, pilastras, janela grande e frontão curvo
    const f = 68.6;
    caixa(g, 65.8, 76, 0, 5, 30, 15.6, G.cal);
    for (const z of [-7.2, -3.6, 3.6, 7.2]) caixa(g, f - 0.1, 81, z, 0.9, 24.6, 1.2, G.granito);
    caixa(g, f, 91.5, 0, 1.2, 1.3, 16.4, G.claro); caixa(g, f, 105, 0, 1.4, 1.2, 17, G.claro);
    vao(g, f - 0.3, 81.4, 0, 2.6, 5.4, 0, G.madeira); vao(g, f - 0.3, 94.6, 0, 3, 7.4, 0, G.vidro);
    for (const z of [-5.4, 5.4]) { vao(g, f - 0.3, 82.5, z, 1.4, 4, 0); vao(g, f - 0.3, 95.6, z, 1.4, 4.4, 0); rolo(g, f + 0.3, 95.6, z, 0.5, 0.35, 2.6, G.claro, 8); }
    { const s = new T.Shape(); s.moveTo(-7.8, 0); s.quadraticCurveTo(-6.6, 3.4, -4.2, 3.2); s.quadraticCurveTo(-3.4, 6.6, 0, 7.2); s.quadraticCurveTo(3.4, 6.6, 4.2, 3.2); s.quadraticCurveTo(6.6, 3.4, 7.8, 0); s.lineTo(-7.8, 0); const o = peca(new T.ExtrudeGeometry(s, { depth: 1.8, bevelEnabled: false }), G.granito, g); o.rotation.y = Math.PI / 2; o.position.set(f - 1.6, 106.2, 0); disco(g, f + 0.2, 109.2, 0, 1.5, 0, G.claro, 0.6); }
    for (const z of [-7, 7]) urna(g, f - 0.6, 106.2, z, 1.3);
    cruz(g, f - 0.7, 113.2, 0, 3.2);
    // Escadaria dupla, a vencer a inclinação da rua
    for (let i = 0; i < 9; i++) for (const s of [-1, 1]) caixa(g, f + 3.2, 76, s * (2.6 + i * 0.85), 4.2, 5.2 - i * 0.56, 0.86, G.claro);
    caixa(g, f + 2.7, 76, 0, 5.2, 5.2, 4.4, G.claro); caixa(g, f + 5.4, 76, 0, 0.5, 6.3, 5, G.granito);
  });

  /* ---------- Sé do Porto ---------- */
  obra('se-do-porto', () => {
    const g = sitio(-54, 0, 461, 0), b = 66, p = b - 9;
    // Torres gémeas, com contrafortes e cúpulas barrocas
    for (const z of [15.4, -1.4]) {
      caixa(g, -34, p, z, 9.4, 36, 9.4, G.granito);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) { caixa(g, -34 + sx * 4.7, p, z + sz * 3.6, 1.5, 28, 1.7, G.pedra); caixa(g, -34 + sx * 3.6, p, z + sz * 4.7, 1.7, 28, 1.5, G.pedra); }
      cimalha(g, -34, b + 18.5, z, 10.2, 10.2, G.claro, 0.6);
      LADOS.forEach((a) => { const x = Math.cos(a) * 4.72, q = -Math.sin(a) * 4.72; for (const d of [-1.7, 1.7]) vao(g, -34 + x + Math.abs(Math.sin(a)) * d, b + 20.4, z + q + Math.abs(Math.cos(a)) * d, 1.7, 4.8, a); vao(g, -34 + x, b + 9, z + q, 0.7, 4, a, G.escuro, null); });
      varanda(g, -34, b + 27, z, 10.6, 10.6);
      rolo(g, -34, b + 27.7, z, 3.7, 3.7, 2.2, G.claro, 8);
      torno(g, -34, b + 29.9, z, [[4.1, 0], [4.1, 0.4], [3.7, 0.8], [3.3, 2.4], [2.1, 3.9], [0.9, 4.6], [0.8, 6], [1.05, 6.2], [0.3, 7], [0, 7.2]], G.claro, 12);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) piramide(g, -34 + sx * 4.6, b + 28, z + sz * 4.6, 1.2, 1.2, 3.8, G.claro);
      cruz(g, -34, b + 37, z, 2, G.escuro);
    }
    // Frontaria: rosácea românica dentro de um arco fundo e portal barroco
    caixa(g, -33.4, p, 7, 8.4, 28, 8, G.granito);
    vao(g, -37.7, b + 1, 7, 6.4, 16.6, Math.PI, G.pedra, G.claro);
    disco(g, -38.2, b + 13.2, 7, 2.75, 0, G.claro, 0.5); disco(g, -38.4, b + 13.2, 7, 2.35, 0, G.vidro, 0.5);
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; barra([-38.7, b + 13.2, 7], [-38.71, b + 13.2 + Math.sin(a) * 2.4, 7 + Math.cos(a) * 2.4], 0.16, 0.16, G.claro, g); }
    disco(g, -38.6, b + 13.2, 7, 0.55, 0, G.claro, 0.5);
    caixa(g, -38.4, b, 7, 1, 8.6, 5.6, G.claro); vao(g, -38.8, b, 7, 2.6, 5.4, Math.PI, G.madeira, G.claro); caixa(g, -38.6, b + 8.6, 7, 1.5, 0.6, 6.4, G.claro);
    merloes(g, -37.4, 3.2, -37.4, 10.8, b + 19);
    // Naves, transepto, lanterna e capela-mor
    caixa(g, -15.5, p, 7, 28, 28.5, 9.4, G.granito); aguas(g, -15.5, b + 19.5, 7, 28, 9, 3.2, G.telha);
    for (const [z, l] of [[-1, 6.6], [13.4, 4.8]]) { caixa(g, -15.5, p, z, 28, 23.6, l, G.granito); caixa(g, -15.5, b + 14.6, z, 28, 0.4, l, G.telha); }
    merloes(g, -29, -4.2, -2, -4.2, b + 14.6); merloes(g, -29, 15.7, -2, 15.7, b + 14.6);
    for (const x of [-25, -18.5, -12, -5.5]) { caixa(g, x, p, -4.8, 1.6, 21, 1.4, G.pedra); vao(g, x + 3.2, b + 9.6, -4.4, 1, 3.4, Math.PI / 2); vao(g, x + 3.2, b + 9.6, 15.9, 1, 3.4, -Math.PI / 2); }
    caixa(g, 3, p, 5, 10.4, 28.6, 33, G.granito); aguas(g, 3, b + 19.6, 5, 10.4, 33, 3.4, G.telha, true);
    merloes(g, -2.2, -11.5, 8.2, -11.5, b + 19.6); merloes(g, -2.2, 21.5, 8.2, 21.5, b + 19.6); vao(g, 3, b + 8, -11.6, 2.2, 7, Math.PI / 2, G.vidro); vao(g, 3, b + 8, 21.6, 2.2, 7, -Math.PI / 2, G.vidro);
    caixa(g, 3, b + 18, 6, 8.4, 9, 8.4, G.granito); piramide(g, 3, b + 27, 6, 9.4, 9.4, 3, G.telha); aVolta(4.24, (x, z, a) => vao(g, 3 + x, b + 22, 6 + z, 1.4, 3.6, a, G.vidro));
    caixa(g, 18.5, p, 5.4, 21.5, 30.6, 16, G.granito); cimalha(g, 18.5, b + 21.6, 5.4, 22.2, 16.8); aguas(g, 18.5, b + 22.4, 5.4, 21.5, 16, 4, G.telha);
    for (const x of [11.5, 18.5, 25.5]) for (const s of [-1, 1]) vao(g, x, b + 13, 5.4 + s * 8, 1.9, 5, -s * Math.PI / 2, G.vidro);
    // Galilé de Nasoni, do lado norte
    caixa(g, -16, p, -7.4, 25, 17.4, 6, G.cal); varanda(g, -16, b + 8.4, -7.4, 25.6, 6.8);
    for (let i = 0; i < 5; i++) { const x = -25.8 + i * 4.9; vao(g, x, b + 2, -10.4, 2.9, 5.4, Math.PI / 2, G.azulejo, G.claro); caixa(g, x + 2.45, b, -10.6, 0.8, 8.4, 0.6, G.claro); }
    caixa(g, 13, p, -7, 10, 18, 7.5, G.cal); piramide(g, 13, b + 9, -7, 10.8, 8.2, 2.4, G.telha, 0.3);
    // Claustro gótico, com o pátio aberto e o cruzeiro ao meio
    const [cx, cz] = [-15, 29.8];
    for (const [x, z, lx, lz] of [[cx, 18.6, 28, 5.6], [cx, 41, 28, 5.6], [-26, cz, 6, 27], [-4, cz, 6, 27]]) { caixa(g, x, p, z, lx, 18.6, lz, G.granito); caixa(g, x, b + 9.6, z, lx - 1, 0.25, lz - 1, G.claro); }
    caixa(g, cx, p, cz, 17, 10.6, 17.5, G.claro);
    for (let i = 0; i < 4; i++) { const d = -6 + i * 4; vao(g, cx + d, b + 1.8, 21.5, 2.7, 5.6, -Math.PI / 2, G.azulejo); vao(g, cx + d, b + 1.8, 38.1, 2.7, 5.6, Math.PI / 2, G.azulejo); vao(g, -22.9, b + 1.8, cz + d, 2.7, 5.6, 0, G.azulejo); vao(g, -7.1, b + 1.8, cz + d, 2.7, 5.6, Math.PI, G.azulejo); }
    merloes(g, -29, 43.8, -1, 43.8, b + 9.6); merloes(g, -23, 21.4, -7, 21.4, b + 9.6); merloes(g, -23, 38.2, -7, 38.2, b + 9.6);
    rolo(g, cx, b + 1.6, cz, 1.4, 1.4, 0.7, G.pedra, 8); rolo(g, cx, b + 2.3, cz, 0.3, 0.25, 4, G.pedra, 8); cruz(g, cx, b + 6.3, cz, 1.8, G.pedra);
    // Casa do Cabido e sacristia
    caixa(g, -33, p, 34.5, 9.6, 27.5, 27, G.cal); cimalha(g, -33, b + 18.5, 34.5, 10.4, 27.8, G.claro, 0.6); piramide(g, -33, b + 19.1, 34.5, 10.4, 27.8, 3.4, G.telha, 0.45);
    for (let i = 0; i < 6; i++) for (const y of [2, 7.5, 13]) vao(g, -37.8, b + y, 24 + i * 4.2, 1.5, 3, Math.PI, G.escuro, G.granito, false);
    caixa(g, 3.4, p, 31, 9, 21.6, 17.5, G.cal); piramide(g, 3.4, b + 12.6, 31, 9.8, 18.2, 2.6, G.telha, 0.4);
    // Pelourinho do terreiro
    for (let i = 0; i < 4; i++) rolo(g, -60, b - 1 + i * 0.4, 26, 3 - i * 0.5, 3 - i * 0.5, 0.4, G.claro, 8);
    rolo(g, -60, b + 0.6, 26, 0.45, 0.4, 7, G.claro, 10); torno(g, -60, b + 7.6, 26, [[0.9, 0], [1.1, 0.5], [0.5, 1.1], [0.7, 1.8], [0, 3]], G.claro, 10);
  });

  /* ---------- Estação de São Bento ---------- */
  obra('sao-bento', () => {
    // x entra pela estação dentro; a fachada olha para a Praça de Almeida Garrett
    const g = sitio(-9, 0, 159.5, -5.4), b = 65, p = b - 6;
    caixa(g, 8.5, p, 0, 17, 20, 41, G.claro); cimalha(g, 8.5, b + 14, 0, 18, 42); piramide(g, 8.5, b + 14.8, 0, 17, 41, 5.4, G.ardosia, 0.55);
    // Pavilhões dos cantos, com mansardas
    for (const [z, l] of [[-28, 16.4], [25, 9.5]]) {
      caixa(g, 7, p, z, 15.4, 24, l, G.claro); cimalha(g, 7, b + 18, z, 16.6, l + 1.2); piramide(g, 7, b + 18.8, z, 15.6, l + 0.2, 6.5, G.ardosia, 0.68); caixa(g, 7, b + 25.3, z, 11, 0.4, l * 0.7, G.claro);
      const n = l > 12 ? 3 : 2;
      for (let i = 0; i < n; i++) { const q = z + (i - (n - 1) / 2) * (l / n); for (const [y, h] of [[1, 4.6], [7.4, 4.4], [13, 3.4]]) vao(g, -0.75, b + y, q, 1.9, h, Math.PI, G.escuro, G.granito, y < 7); caixa(g, 0.6, b + 19.4, q, 1.4, 3.2, 1.8, G.claro); vao(g, -0.2, b + 19.8, q, 1, 2.2, Math.PI, G.escuro, null); }
      for (const s of [-1, 1]) caixa(g, -0.8, p, z + s * (l / 2 - 0.7), 0.6, 24, 1.3, G.granito);
    }
    for (const z of [-16.4, -11, -5.5, 0, 5.5, 11, 16.4]) vao(g, 0, b + 0.4, z, 3.4, 6.2, Math.PI, G.escuro, G.granito);
    for (const z of [-11, 0, 11]) vao(g, 0, b + 8, z, 5.6, 5.4, Math.PI, G.vidro, G.granito);
    for (const z of [-18.8, -8.2, -2.9, 2.9, 8.2, 18.8]) caixa(g, -0.2, p, z, 0.7, 20, 1, G.granito);
    caixa(g, -0.4, b + 7, 0, 1.2, 0.7, 41, G.claro);
    // Relógio no frontão do meio
    caixa(g, 0.5, b + 14.8, 0, 1.8, 4.6, 6, G.claro); aguas(g, 0.5, b + 19.4, 0, 1.8, 6.4, 2, G.claro); disco(g, -0.5, b + 17.2, 0, 1.6, 0, G.cal, 0.4); caixa(g, -0.8, b + 17.1, 0, 0.12, 1.2, 0.18, G.escuro); caixa(g, -0.8, b + 17.1, 0.4, 0.12, 0.18, 0.9, G.escuro);
    for (const z of [-20, 20]) urna(g, 0, b + 14.8, z, 1.2);
    // Alas compridas e gare de ferro e vidro
    for (const [z, l] of [[-25, 15.5], [24.4, 8.4]]) { caixa(g, 28.5, p, z, 28, 18, l, G.claro); piramide(g, 28.5, b + 12, z, 28.6, l + 0.8, 3.4, G.telha, 0.5); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) for (const y of [1.5, 7]) vao(g, 17 + i * 4.6, b + y, z + s * (l / 2 + 0.05), 1.6, 3.4, -s * Math.PI / 2, G.escuro, G.granito, false); }
    for (let k = 0; k < 3; k++) {
      const z = -10.7 + k * 11;
      aguas(g, 62, b + 9, z, 88, 10.4, 3.2, G.vidro);
      for (let x = 19; x <= 106; x += 7.25) { barra([x, b + 9, z - 5.6], [x, b + 12.5, z], 0.35, 0.45, G.ferro, g); barra([x, b + 9, z + 5.6], [x, b + 12.5, z], 0.35, 0.45, G.ferro, g); if (k) rolo(g, x, b - 2, z - 5.5, 0.28, 0.22, 11, G.ferro, 8); }
      caixa(g, 62, b + 0.2, z, 88, 0.9, 4.2, G.claro);
    }
  });

  /* ---------- Mosteiro da Serra do Pilar ---------- */
  obra('serra-do-pilar', () => {
    // A igreja é redonda, com o claustro também redondo logo a seguir; x vai de uma para o outro
    const [x1, z1] = xz([-8.60811, 41.13819]), [x2, z2] = xz([-8.6078, 41.13824]), g = sitio(x1, 0, z1, (Math.atan2(-(z2 - z1), x2 - x1) * 180) / Math.PI), b = 70, c = Math.hypot(x2 - x1, z2 - z1);
    rolo(g, 0, b - 9, 0, 16, 16, 26.5, G.cal, 48); rolo(g, 0, b - 9, 0, 16.4, 16.4, 11, G.granito, 48);
    rolo(g, 0, b + 17.5, 0, 16.9, 16.9, 0.9, G.claro, 48); rolo(g, 0, b + 9.4, 0, 16.3, 16.3, 0.6, G.claro, 48);
    for (let i = 0; i < 16; i++) { const a = ((i + 0.5) / 16) * Math.PI * 2, x = Math.cos(a), z = Math.sin(a); caixa(g, x * 16, b - 6, z * 16, 0.9, 23.5, 1.5, G.granito, -a); urna(g, x * 16.2, b + 19.4, z * 16.2, 1.1); }
    for (let i = 0; i < 16; i += 2) { const a = (i / 16) * Math.PI * 2; vao(g, Math.cos(a) * 15.8, b + 11, Math.sin(a) * 15.8, 2, 4.6, -a, G.escuro, G.granito); }
    // Balaustrada à volta do terraço, de onde sai a cúpula
    const anel = (r, y, h, m) => torno(g, 0, y, 0, [[r, 0], [r + 0.4, 0], [r + 0.4, h], [r, h], [r, 0]], m, 48);
    anel(16.1, b + 18.4, 0.3, G.claro); anel(16.1, b + 19.5, 0.3, G.claro);
    for (let i = 0; i < 80; i++) { const a = (i / 80) * Math.PI * 2; caixa(g, Math.cos(a) * 16.3, b + 18.6, Math.sin(a) * 16.3, 0.28, 1, 0.28, G.claro, -a); }
    rolo(g, 0, b + 18, 0, 11.4, 11.4, 4.2, G.cal, 40); rolo(g, 0, b + 22.2, 0, 11.8, 11.8, 0.6, G.claro, 40);
    for (let i = 0; i < 8; i++) { const a = ((i + 0.5) / 8) * Math.PI * 2; vao(g, Math.cos(a) * 11.2, b + 19.2, Math.sin(a) * 11.2, 1.6, 2.4, -a, G.escuro, G.granito, false); }
    torno(g, 0, b + 22.8, 0, [[11.4, 0], [10.6, 2], [8.8, 4], [6, 5.6], [2.9, 6.5], [2.4, 6.6]], G.telha, 40);
    // Lanternim
    rolo(g, 0, b + 29.2, 0, 2.1, 2.1, 3.4, G.cal, 12); for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; vao(g, Math.cos(a) * 1.95, b + 29.7, Math.sin(a) * 1.95, 0.8, 2.2, -a, G.escuro, null); }
    torno(g, 0, b + 32.6, 0, [[2.5, 0], [2.4, 0.5], [1.7, 1.6], [0.5, 2.2], [0.3, 3], [0, 3.1]], G.claro, 16); cruz(g, 0, b + 35.4, 0, 2.6);
    // Claustro: galeria coberta em anel, 36 colunas e o pátio com a fonte
    const d = b + 2.5, galeria = (r1, r2, y, h, m) => { const o = torno(g, c, y, 0, [[r1, 0], [r2, 0], [r2, h], [r1, h], [r1, 0]], m, 48); return o; };
    rolo(g, c, d - 6, 0, 16.4, 16.4, 6.3, G.claro, 48);
    galeria(15.6, 16.4, d, 6.4, G.granito); galeria(11.2, 16.8, d + 5.4, 0.8, G.claro); galeria(11.2, 11.6, d + 6.2, 1.3, G.granito); galeria(11.4, 16.4, d + 6.2, 0.4, G.telha);
    for (let i = 0; i < 36; i++) { const a = (i / 36) * Math.PI * 2, x = c + Math.cos(a) * 11.5, z = Math.sin(a) * 11.5; rolo(g, x, d + 0.3, z, 0.34, 0.28, 4.7, G.claro, 8); caixa(g, x, d + 4.9, z, 0.85, 0.5, 0.85, G.claro, -a); if (i % 3 === 0) urna(g, x, d + 7.5, z, 0.6); }
    rolo(g, c, d + 0.3, 0, 2.2, 2.2, 0.8, G.pedra, 16); rolo(g, c, d + 1.1, 0, 0.35, 0.25, 2.2, G.pedra, 8); rolo(g, c, d + 3.2, 0, 0.9, 1.1, 0.4, G.pedra, 12);
    // Corpo que liga a igreja ao claustro e a torre dos sinos
    caixa(g, 0.5, b - 4, -19, 7, 24, 7, G.granito); cimalha(g, 0.5, b + 20, -19, 7.8, 7.8); aVolta(3.55, (x, z, a) => vao(g, 0.5 + x, b + 14, -19 + z, 1.9, 4.4, a)); piramide(g, 0.5, b + 20.8, -19, 7, 7, 3.6, G.telha); cruz(g, 0.5, b + 24.2, -19, 1.8);
  });

  /* ---------- Torre da Câmara Municipal ---------- */
  obra('camara-municipal', () => {
    pecas.camara();
    const g = sitio(-16.5, 0, -321.8, -9.5), b = 87;
    caixa(g, 0, b, 0, 12.4, 37, 12.4, G.claro); cimalha(g, 0, b + 37, 0, 13.8, 13.8); caixa(g, 0, b + 37.8, 0, 10.4, 11, 10.4, G.claro); varanda(g, 0, b + 48.8, 0, 12, 12);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { caixa(g, sx * 5, b + 30, sz * 5, 2, 18.8, 2, G.granito); urna(g, sx * 5.2, b + 49.5, sz * 5.2, 1.3); }
    aVolta(5.24, (x, z, a) => { for (const d of [-1.9, 1.9]) vao(g, x + Math.abs(Math.sin(a)) * d, b + 39, z + Math.abs(Math.cos(a)) * d, 1.7, 8, a); });
    caixa(g, 0, b + 49.5, 0, 8, 7.5, 8, G.claro); cimalha(g, 0, b + 57, 0, 9.2, 9.2);
    aVolta(4.05, (x, z, a) => { disco(g, x, b + 53.2, z, 2.6, a, G.cal, 0.5); disco(g, x * 1.03, b + 53.2, z * 1.03, 0.3, a, G.escuro, 0.5); });
    for (let i = 0; i < 8; i++) { const a = (i + 0.5) / 8 * Math.PI * 2; rolo(g, Math.cos(a) * 2.9, b + 57.8, Math.sin(a) * 2.9, 0.38, 0.34, 4.6, G.claro, 8); }
    rolo(g, 0, b + 57.8, 0, 2, 2, 4.6, G.escuro, 8);
    torno(g, 0, b + 62.4, 0, [[3.6, 0], [3.6, 0.6], [3, 0.8], [2.5, 2.4], [1.2, 3.6], [0.7, 4.2], [0.6, 5.2], [0, 7.6]], G.bronze, 16);
  });

  /* ---------- Castelo do Queijo ---------- */
  obra('castelo-do-queijo', () => {
    const g = sitio(-6681, 0, -2424, 0), planta = [[23, 0], [48, 7], [35, 20], [31, 18], [22, 35], [27, 37], [24, 56], [2, 35], [3, 33], [7, 11], [8, 10]];
    const bloco = (e, y, h, m) => { const s = new T.Shape(planta.map(([x, z]) => new T.Vector2(24 + (x - 24) * e, -(26 + (z - 26) * e)))); const o = peca(new T.ExtrudeGeometry(s, { depth: h, bevelEnabled: false }), m, g); o.rotation.x = -Math.PI / 2; o.position.y = y; };
    bloco(1.12, -4, 7, G.pedra); bloco(1, 2, 9, G.granito); bloco(1.03, 10.2, 0.5, G.claro); bloco(1, 10.7, 1.4, G.granito); bloco(0.88, 11.6, 0.7, G.claro);
    for (const [x, z] of [[23, 0], [48, 7], [24, 56], [2, 35]]) { rolo(g, x, 7, z, 0.5, 1.5, 3, G.granito, 10); rolo(g, x, 10, z, 1.5, 1.5, 3.6, G.granito, 10); torno(g, x, 13.6, z, [[1.8, 0], [1.5, 0.8], [0.5, 1.9], [0, 2.8]], G.claro, 10); }
    caixa(g, 17, 12, 27, 9, 4.5, 15, G.cal, 0.1); piramide(g, 17, 16.5, 27, 10, 16, 2.6, G.telha, 0.3);
    vao(g, 42, 3, 13.6, 2.6, 4.6, -Math.PI / 4, G.madeira);
    rolo(g, 32, 12, 10, 0.15, 0.12, 9, G.cal, 6);
  });

  /* ---------- Ponte D. Maria Pia ---------- */
  obra('ponte-maria-pia', () => {
    const [g, c] = eixo([-8.59528, 41.14085], [-8.59860, 41.13889]), meio = c / 2 + 8, tab = 61, m = G.ferro;
    // Viga treliçada por baixo da linha
    for (const z of [-2.2, 2.2]) { barra([0, tab, z], [c, tab, z], 0.6, 0.7, m, g); barra([0, tab - 4, z], [c, tab - 4, z], 0.6, 0.7, m, g); for (let x = 0; x < c - 4; x += 5) { barra([x, tab, z], [x + 5, tab - 4, z], 0.3, 0.3, m, g); barra([x, tab - 4, z], [x + 5, tab, z], 0.3, 0.3, m, g); } }
    barra([0, tab + 0.5, 0], [c, tab + 0.5, 0], 5.4, 0.35, M.estrada, g); for (const z of [-2.6, 2.6]) barra([0, tab + 1.6, z], [c, tab + 1.6, z], 0.15, 0.15, m, g);
    // Arco em crescente: grosso ao meio, fino nos apoios, e mais aberto em baixo
    const n = 22, em = (t, s) => { const q = 2 * t - 1, meia = 2.2 + 5.3 * q * q, esp = 10 * (1 - q * q) + 0.6, y = 14 + 42.5 * (1 - q * q); return [meio - 80 + 160 * t, s ? y - esp : y, meia]; };
    for (const l of [-1, 1]) for (let i = 0; i < n; i++) {
      const [a, b, k, d] = [em(i / n, 0), em((i + 1) / n, 0), em(i / n, 1), em((i + 1) / n, 1)].map(([x, y, z]) => [x, y, z * l]);
      barra(a, b, 0.9, 0.9, m, g); barra(k, d, 0.9, 0.9, m, g); barra(a, d, 0.35, 0.35, m, g); barra(k, b, 0.35, 0.35, m, g); barra(a, k, 0.45, 0.45, m, g);
      if (l > 0) { barra(a, [a[0] + 0.01, a[1], -a[2]], 0.4, 0.4, m, g); barra(k, [k[0] + 0.01, k[1], -k[2]], 0.4, 0.4, m, g); barra(k, [d[0], d[1], -d[2]], 0.25, 0.25, m, g); }
    }
    // Pilares de ferro em pirâmide, com base de granito
    const torre = (x, y1, y2) => { const l1 = 2.2 + (y2 - y1) * 0.055; for (const sx of [-1, 1]) for (const sz of [-1, 1]) barra([x + sx * l1 * 0.6, y1, sz * l1], [x + sx * 1.1, y2, sz * 2.2], 0.55, 0.55, m, g); const k = Math.max(1, Math.round((y2 - y1) / 6)); for (let i = 0; i < k; i++) { const e = (t) => [l1 + (2.2 - l1) * t, y1 + (y2 - y1) * t], [u, p] = e(i / k), [v, q] = e((i + 1) / k); for (const sx of [-1, 1]) { barra([x + sx, p, -u], [x + sx, q, v], 0.25, 0.25, m, g); barra([x + sx, p, u], [x + sx, q, -v], 0.25, 0.25, m, g); } for (const sz of [-1, 1]) barra([x - 1.2, p, sz * u], [x + 1.2, q, sz * v], 0.25, 0.25, m, g); } };
    for (const d of [-84, 84]) { torre(meio + d, 14, tab - 4); caixa(g, meio + d, -2, 0, 11, 16.5, 19, G.granito); }
    for (const [d, y] of [[-46, 41], [46, 41], [-24, 51], [24, 51]]) torre(meio + d, y, tab - 4);
    for (const [d, y] of [[-115, 38], [-146, 50], [115, 26], [146, 42]]) { torre(meio + d, y, tab - 4); caixa(g, meio + d, y - 22, 0, 6, 22.5, 8, G.granito); }
    for (const x of [-6, c + 6]) caixa(g, x, tab - 26, 0, 14, 26, 8, G.granito);
  });

  /* ---------- As que já não existem ---------- */
  obra('ponte-das-barcas', () => {
    const [g, c] = eixo([-8.61087, 41.14061], [-8.61003, 41.13875]), n = 20;
    for (let i = 0; i < n; i++) {
      const x = 5 + (i / (n - 1)) * (c - 10), o = peca(new T.SphereGeometry(1, 12, 6, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), G.madeira, g);
      o.scale.set(2.5, 3, 11); o.position.set(x, 3.6, 0); caixa(g, x, 3.5, 0, 4, 0.25, 17, G.pedra);
      for (const s of [-1, 1]) caixa(g, x, 3, s * 10.2, 0.4, 2.2, 1.4, G.madeira);
    }
    barra([0, 4.3, 0], [c, 4.3, 0], 6, 0.5, G.claro, g);
    for (const z of [-2.9, 2.9]) { barra([0, 5.6, z], [c, 5.6, z], 0.2, 0.2, G.madeira, g); for (let x = 1; x < c; x += 3) caixa(g, x, 4.3, z, 0.2, 1.4, 0.2, G.madeira); }
    for (const z of [-7, 7]) barra([0, 3.2, z], [c, 3.2, z], 0.18, 0.18, G.escuro, g);
  });
  obra('ponte-pensil', () => {
    const [g, c] = eixo([-8.60988, 41.14066], [-8.60941, 41.13915]), y = 11, topo = 28;
    barra([-6, y, 0], [c + 6, y, 0], 6, 0.8, G.madeira, g);
    for (const x of [0, c]) { caixa(g, x, 0, 0, 7, 10.5, 11, G.granito); for (const s of [-1, 1]) { piramide(g, x, 10, s * 4, 3.4, 3.4, 18, G.granito, 0.66); cimalha(g, x, 27.6, s * 4, 3.2, 3.2); const o = peca(new T.SphereGeometry(1, 10, 8), G.claro, g); o.position.set(x, 29.4, s * 4); } }
    const n = 30;
    for (const s of [-1, 1]) for (const f of [0, 0.7]) {
      const em = (t) => [c * t, y + 2.2 + f + (topo - y - 2.2) * (2 * t - 1) ** 2, s * 3.6];
      for (let i = 0; i < n; i++) { barra(em(i / n), em((i + 1) / n), 0.28, 0.28, G.escuro, g); if (!f && i) { const [x, h, z] = em(i / n); barra([x, y, z], [x + 0.01, h, z], 0.14, 0.14, G.escuro, g); } }
      for (const [a, b] of [[0, -26], [c, c + 26]]) barra([a, topo + f, s * 3.6], [b, y - 1, s * 3.6], 0.28, 0.28, G.escuro, g);
      barra([-6, y + 1.5, s * 3], [c + 6, y + 1.5, s * 3], 0.15, 0.15, G.madeira, g);
    }
  });
}
