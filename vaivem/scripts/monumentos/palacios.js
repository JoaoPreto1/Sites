// Palácio da Bolsa, São Francisco, Lello, Câmara e Serralves: levantados sobre a planta real de cada um.
// Coordenadas em metros, as mesmas do mapa: x para leste e z para sul.
export function palacios({ T, mat, peca, obra, sitio, pecas }) {
  const { G, caixa, rolo, torno, aguas, piramide, vao, disco, cruz, urna, cimalha, varanda } = pecas;
  const ler = (t) => t.split(' ').map((p) => p.split(',').map(Number));
  // Levanta uma planta com a altura que se quer; os buracos são os pátios
  const planta = (g, pts, y, h, m, buracos = []) => {
    const forma = (l) => l.map(([x, z]) => new T.Vector2(x, -z)), s = new T.Shape(forma(pts));
    for (const b of buracos) s.holes.push(new T.Path(forma(b)));
    const geo = new T.ExtrudeGeometry(s, { depth: h, bevelEnabled: false }); geo.rotateX(-Math.PI / 2);
    const o = peca(geo, m, g); o.position.y = y; return o;
  };
  const area = (p) => p.reduce((s, [x, z], i) => { const [a, b] = p[(i + 1) % p.length]; return s + x * b - a * z; }, 0);
  // Encolhe ou alarga a planta, para cornijas e platibandas
  const folga = (p, d) => {
    const l = area(p) > 0 ? 1 : -1, n = p.length, q = p.filter(([x, z], i) => Math.hypot(x - p[(i + n - 1) % n][0], z - p[(i + n - 1) % n][1]) > 0.05), k = q.length;
    return q.map(([x, z], i) => {
      const [ax, az] = q[(i + k - 1) % k], [bx, bz] = q[(i + 1) % k], u = Math.hypot(x - ax, z - az), v = Math.hypot(bx - x, bz - z);
      const n1 = [((z - az) / u) * l, (-(x - ax) / u) * l], n2 = [((bz - z) / v) * l, (-(bx - x) / v) * l], c = Math.max(0.45, 1 + n1[0] * n2[0] + n1[1] * n2[1]);
      return [x + ((n1[0] + n2[0]) / c) * d, z + ((n1[1] + n2[1]) / c) * d];
    });
  };
  const paredes = (p, f, minimo = 5) => { const l = area(p) > 0 ? 1 : -1; p.forEach(([x, z], i) => { const [a, b] = p[(i + 1) % p.length], c = Math.hypot(a - x, b - z); if (c >= minimo) f({ x, z, dx: (a - x) / c, dz: (b - z) / c, c, nx: ((b - z) / c) * l, nz: (-(a - x) / c) * l }); }); };
  // Filas de janelas ao longo de uma parede
  const janelas = (g, w, filas, passo) => {
    const n = Math.max(1, Math.floor((w.c - 1.2) / passo)), ry = Math.atan2(-w.nz, w.nx);
    for (let i = 0; i < n; i++) { const t = w.c / 2 + (i - (n - 1) / 2) * passo; for (const [y, larg, alt, redondo, vidro = G.escuro, moldura = G.claro] of filas) vao(g, w.x + w.dx * t - w.nx * 0.12, y, w.z + w.dz * t - w.nz * 0.12, larg, alt, ry, vidro, moldura, !!redondo); }
  };
  const platibanda = (g, p, y, h, m) => planta(g, folga(p, 0.15), y, h, m, [folga(p, -0.45)]);
  Object.assign(pecas, { ler, planta, folga, paredes, janelas, platibanda });

  /* ---------- Palácio da Bolsa ---------- */
  obra('palacio-da-bolsa', () => {
    const g = sitio(0, 0, 0), b = 28;
    const fora = ler('-411.8,602.5 -412.2,617 -412.4,623.3 -412.4,636.1 -412.7,636.1 -413.5,658 -460.3,655.8 -460.1,647.3 -469.9,647.3 -470.1,620.9 -473,620.8 -473,616.2 -485.2,616 -484.7,600.3 -442.3,600.9'), patio = ler('-425.4,615.3 -426.1,641.5 -451.3,640.9 -450.7,615.2');
    planta(g, fora, b - 7, 25.5, G.granito, [patio]);
    planta(g, folga(fora, 0.2), b - 7, 8, G.pedra, [patio]);
    for (const [y, d, h] of [[b + 5.6, 0.3, 0.5], [b + 18.2, 0.9, 0.7]]) planta(g, folga(fora, d), y, h, G.claro, [patio]);
    platibanda(g, fora, b + 18.9, 1.3, G.claro);
    paredes(fora, (w) => { if (w.z > 646 && w.nz > 0.5) return; janelas(g, w, [[b + 1.5, 1.5, 2.9], [b + 7, 1.6, 4, true], [b + 13, 1.5, 3]], 3.55); }, 6);
    // Telhados baixos atrás da platibanda
    for (const [x, z, lx, lz, aoZ] of [[-418.8, 630, 11, 50, true], [-438, 608, 26, 11, false], [-438.5, 648.6, 24, 11.5, false], [-460.6, 631, 16, 26, true]]) aguas(g, x, b + 19, z, lx, lz, 2.6, G.telha, aoZ);
    // Corpo central: três arcos em baixo, quatro colunas e frontão em cima
    const x = -411.6, z = 630;
    caixa(g, x - 2.5, b - 3, z, 6, 22.6, 14.4, G.granito); cimalha(g, x - 2, b + 5.7, z, 8.2, 15.4);
    for (const d of [-4.4, 0, 4.4]) { vao(g, x + 0.4, b, z + d, 2.7, 5, 0); vao(g, x + 0.4, b + 7, z + d, 1.9, 4.6, 0); vao(g, x + 0.4, b + 13.2, z + d, 1.6, 2.6, 0, G.escuro, G.claro, false); }
    for (const d of [-6.4, -2.2, 2.2, 6.4]) { rolo(g, x + 1.3, b + 6.4, z + d, 0.62, 0.52, 10.8, G.claro, 14); caixa(g, x + 1.3, b + 17.1, z + d, 1.5, 0.5, 1.5, G.claro); }
    cimalha(g, x - 1.2, b + 17.6, z, 7.4, 16, G.claro, 1.4); aguas(g, x - 1.2, b + 19, z, 6.8, 15.6, 3.6, G.claro);
    // Escadaria de dois lanços
    for (let i = 0; i < 6; i++) caixa(g, x + 2 + i * 0.75, b - 3, z, 1.5, 3 - i * 0.5, 13 - i * 0.2, G.pedra);
    // Torre do relógio
    caixa(g, x - 6, b + 19, z, 6.4, 4.4, 6.4, G.granito); varanda(g, x - 6, b + 23.4, z, 7.4, 7.4);
    rolo(g, x - 6, b + 24, z, 2.7, 2.6, 5.4, G.claro, 8); for (const [a, dx, dz] of [[0, 2.6, 0], [Math.PI, -2.6, 0], [Math.PI / 2, 0, -2.6], [-Math.PI / 2, 0, 2.6]]) disco(g, x - 6 + dx, b + 27, z + dz, 1.25, a, G.cal, 0.5);
    cimalha(g, x - 6, b + 29.4, z, 5.9, 5.9, G.claro, 0.5);
    for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; rolo(g, x - 6 + Math.cos(a) * 1.7, b + 29.9, z + Math.sin(a) * 1.7, 0.24, 0.22, 2.8, G.claro, 6); }
    torno(g, x - 6, b + 32.7, z, [[2.3, 0], [2.2, 0.5], [1.7, 1.7], [0.7, 2.5], [0.3, 2.9], [0.12, 5], [0, 5.2]], G.ardosia, 14);
    // Pátio das Nações, com a cobertura de ferro e vidro
    const vidro = mat('#a9c6d2'), px = -438.4, pz = 628.2;
    planta(g, folga(patio, 0.2), b + 14, 5.4, G.claro);
    piramide(g, px, b + 19.4, pz, 24.6, 25.4, 3.4, vidro, 0.62); caixa(g, px, b + 22.8, pz, 15.4, 2, 15.8, G.escuro); piramide(g, px, b + 24.8, pz, 16.4, 16.8, 4.2, vidro, 0.12);
    for (const s of [-1, 1]) for (let i = -3; i <= 3; i++) { const u = peca(new T.BoxGeometry(6.4, 0.16, 0.2), G.ferro, g); u.position.set(px + s * 10.1, b + 21.2, pz + i * 2.2); u.rotation.z = -s * 0.63; }
  });

  /* ---------- Igreja de São Francisco ---------- */
  obra('igreja-de-sao-francisco', () => {
    const g = sitio(0, 0, 0), b = 25, xo = -461.8, cz = 667.4;
    // Naves laterais baixas, nave central alta, com a empena virada para poente
    caixa(g, -445.4, b - 6, cz, 32.8, 17, 21, G.granito);
    for (const s of [-1, 1]) { const o = peca(new T.BoxGeometry(33.4, 0.4, 6.4), G.telha, g); o.position.set(-445.4, b + 12.4, cz + s * 7.9); o.rotation.x = s * 0.42; }
    caixa(g, -445.4, b + 9, cz, 32.8, 10, 10, G.granito); aguas(g, -445.4, b + 19, cz, 32.4, 10.4, 3.2, G.telha);
    // Transepto e as três capelas do fundo
    caixa(g, -425.2, b - 6, 671.4, 8, 22.6, 27.4, G.granito); aguas(g, -425.2, b + 16.6, 671.4, 7.8, 27, 3, G.telha, true);
    rolo(g, -416.4, b - 6, 667.6, 5.6, 5.6, 21, G.granito, 9); torno(g, -416.4, b + 15, 667.6, [[6, 0], [0, 2.8]], G.telha, 9);
    for (const z of [660.4, 675.2]) { rolo(g, -418, b - 6, z, 3.4, 3.4, 15, G.granito, 8); torno(g, -418, b + 9, z, [[3.8, 0], [0, 1.9]], G.telha, 8); }
    for (let i = 0; i < 5; i++) { const x = -457.6 + i * 6.2; caixa(g, x, b - 6, 678.4, 1.2, 15.4, 1.6, G.claro); if (i < 4) { vao(g, x + 3.1, b + 4, 677.8, 1, 4.6, -Math.PI / 2); for (const s of [-1, 1]) vao(g, x + 3.1, b + 13, cz + s * 4.9, 0.9, 3.8, -s * Math.PI / 2); } }
    for (const z of [664.4, 667.6, 670.8]) vao(g, -416.4 + Math.sqrt(31.4 - (z - 667.6) ** 2) - 0.4, b + 5, z, 0.9, 6.4, 0);
    // Rosácea: aro de pedra, vidro e doze raios
    disco(g, xo - 0.1, b + 12.6, cz, 4.1, 0, G.claro, 0.9); disco(g, xo - 0.3, b + 12.6, cz, 3.4, 0, G.vidro, 0.9); disco(g, xo - 0.5, b + 12.6, cz, 0.75, 0, G.claro, 0.9);
    for (let i = 0; i < 12; i++) { const o = peca(new T.BoxGeometry(0.3, 3.3, 0.2), G.claro, g), a = (i / 12) * Math.PI * 2; o.position.set(xo - 0.8, b + 12.6 + Math.cos(a) * 1.9, cz + Math.sin(a) * 1.9); o.rotation.x = a; }
    for (const s of [-1, 1]) caixa(g, xo, b - 4, cz + s * 5.4, 1.4, 21.4, 1.2, G.claro);
    // Portal barroco: colunas em dois andares e a porta ao meio
    caixa(g, xo - 0.2, b, cz, 1, 5.8, 7.6, G.claro); cimalha(g, xo - 0.5, b + 5.8, cz, 2, 8.4); caixa(g, xo - 0.1, b + 6.6, cz, 0.8, 2.2, 5, G.claro);
    vao(g, xo - 0.6, b, cz, 2.6, 4.7, Math.PI); for (const d of [-3.3, -2.2, 2.2, 3.3]) rolo(g, xo - 1, b, cz + d, 0.3, 0.26, 5.7, G.granito, 8);
    for (let i = 0; i < 7; i++) caixa(g, xo - 2 - i * 0.7, b - 4, cz, 1.4, 4 - i * 0.45, 11 + i, G.pedra);
    // Torre da Ordem Terceira, encostada à fachada
    const tx = -467.2, tz = 659.9;
    caixa(g, tx, b - 5, tz, 5.2, 22, 6, G.cal); for (const sx of [-1, 1]) for (const sz of [-1, 1]) caixa(g, tx + sx * 2.4, b - 5, tz + sz * 2.8, 0.9, 27.6, 0.9, G.granito);
    cimalha(g, tx, b + 17, tz, 6.4, 7.2); caixa(g, tx, b + 17.8, tz, 4.6, 5.4, 5.2, G.granito); for (const [dx, dz, a] of [[2.1, 0, 0], [-2.1, 0, Math.PI], [0, 2.4, -Math.PI / 2], [0, -2.4, Math.PI / 2]]) vao(g, tx + dx, b + 18.6, tz + dz, 1.5, 3.8, a);
    cimalha(g, tx, b + 23.2, tz, 6, 6.6); torno(g, tx, b + 24, tz, [[2.5, 0], [2.5, 1.2], [1.6, 2.6], [1.1, 3], [1.2, 4], [0.5, 5], [0, 5.4]], G.granito, 8); cruz(g, tx, b + 29.2, tz, 2.2);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) urna(g, tx + sx * 2.4, b + 24, tz + sz * 2.7, 0.7);
    for (const y of [b + 2, b + 8]) vao(g, tx, y, tz + 2.9, 1.5, 3, -Math.PI / 2);
  });

  /* ---------- Livraria Lello ---------- */
  obra('livraria-lello', () => {
    // Eixo x para fora, para a Rua das Carmelitas; a fachada tem 6 m de largura
    const ax = -369.5, az = 19.9, bx = -364.7, bz = 23.7, ry = Math.atan2(-4.8, -3.8), g = sitio((ax + bx) / 2, 0, (az + bz) / 2, (ry * 180) / Math.PI), b = 92.5, creme = mat('#f3eee2'), oca = mat('#d9c7a3'), azul = mat('#9db7c4');
    planta(sitio(0, 0, 0), ler('-348.9,3.9 -354,1.8 -369.5,19.9 -364.7,23.7'), b - 3, 14, G.cal);
    const fundo = sitio(0, 0, 0), claraboia = peca(new T.BoxGeometry(9, 1.2, 3), azul, fundo); claraboia.position.set(-359.5, b + 11.6, 12.2); claraboia.rotation.y = 0.83;
    caixa(g, -0.3, b - 2, 0, 0.9, 14.6, 5.6, creme);
    // Em baixo, um só arco largo com a porta ao meio e uma montra de cada lado
    vao(g, -0.05, b, 0, 4.4, 4.7, 0, G.escuro, oca); for (const d of [-0.75, 0.75]) caixa(g, 0.4, b, d, 0.2, 3.4, 0.16, creme); caixa(g, 0.4, b + 3.1, 0, 0.2, 0.2, 4.3, creme);
    cimalha(g, 0, b + 5.3, 0, 1.1, 5.8, oca, 0.35);
    // Três janelas altas entre as duas figuras pintadas, a Arte e a Ciência
    for (const d of [-0.95, 0, 0.95]) { vao(g, 0, b + 6.2, d, 0.68, 3.5, 0, azul, null); caixa(g, 0.3, b + 7.7, d, 0.14, 0.12, 0.7, creme); }
    for (const d of [-2, 2]) { caixa(g, 0.1, b + 6.2, d, 0.16, 3.2, 0.95, oca); caixa(g, 0.2, b + 6.5, d, 0.12, 2, 0.42, mat(d < 0 ? '#8a5f6d' : '#5d7a8a')); caixa(g, 0.22, b + 8.5, d, 0.12, 0.4, 0.3, mat('#e3c3a4')); }
    cimalha(g, 0, b + 10.2, 0, 1.2, 5.8, oca, 0.3);
    // Coroamento: rendilhado, pináculos e a empena do meio
    for (let i = 0; i < 9; i++) vao(g, 0, b + 10.7, -2.4 + i * 0.6, 0.34, 1.3, 0, oca, null);
    for (const d of [-2.7, -0.95, 0.95, 2.7]) { caixa(g, 0.15, b + 5.3, d, 0.5, 7.6, 0.34, creme); const alto = Math.abs(d) < 1 ? 2.6 : 2; piramide(g, 0.15, b + 12.9, d, 0.6, 0.6, alto, creme); }
    piramide(g, -0.1, b + 12.6, 0, 0.6, 1.9, 2.4, creme); disco(g, 0.2, b + 11.6, 0, 0.42, 0, oca, 0.3);
  });

  /* ---------- Câmara Municipal: o corpo do edifício; a torre está em antigos.js ---------- */
  pecas.camara = () => {
    const g = sitio(0, 0, 0), b = 91.5;
    const fora = ler('-25.2,-369 -48.7,-326.6 -42.4,-323 -42.8,-319.7 -24.2,-316.9 -14.7,-315.4 6.5,-312.1 7.3,-315.5 14.3,-316.8 4.4,-364.5 -2.6,-363 -2.5,-364 -18.7,-366.5 -18.8,-365.4'), patios = [ler('-2.5,-347.3 -6,-347.8 -7.9,-334.2 0.9,-333'), ler('-24,-350.8 -20.6,-350.3 -22.5,-336.7 -31.3,-338')];
    planta(g, fora, b - 5, 27, G.claro, patios); planta(g, folga(fora, 0.35), b - 5, 11.4, G.granito, patios);
    for (const [y, d, h] of [[b + 6.4, 0.7, 0.6], [b + 17.4, 0.6, 0.5], [b + 21.8, 1.2, 0.8]]) planta(g, folga(fora, d), y, h, G.claro, patios);
    platibanda(g, fora, b + 22.6, 1.5, G.claro); planta(g, folga(fora, -2.4), b + 22.6, 2, G.ardosia, patios.map((p) => folga(p, 2)));
    paredes(fora, (w) => janelas(g, w, [[b + 0.6, 2, 4.8, true], [b + 7.8, 1.6, 3.6], [b + 12.6, 1.7, 4.2, true], [b + 18.4, 1.3, 2.4]], 3.9), 5.5);
    // Frente para os Aliados: corpo do meio saliente, colunas e os dois torreões das pontas
    const f = sitio(-17.6, 0, -315.7, -8.7);
    caixa(f, 0, b - 4, -0.4, 17, 30, 4.4, G.claro); cimalha(f, 0, b + 25.6, -0.4, 18.4, 5.8, G.claro, 1);
    for (const d of [-6, -2, 2, 6]) { vao(f, d, b, 1.75, 2.6, 5.6, -Math.PI / 2); vao(f, d, b + 8, 1.75, 1.8, 4.4, -Math.PI / 2); vao(f, d, b + 14, 1.75, 1.8, 4.4, -Math.PI / 2); vao(f, d, b + 20.4, 1.75, 1.6, 3, -Math.PI / 2, G.escuro, G.claro, false); }
    for (const d of [-8, -4, 0, 4, 8]) { rolo(f, d, b + 7.2, 2.5, 0.52, 0.46, 12.4, G.claro, 12); caixa(f, d, b + 19.6, 2.4, 1.3, 0.6, 1.3, G.claro); urna(f, d, b + 26.6, 1.6, 0.8); }
    varanda(f, 0, b + 6.2, 2.6, 17.6, 2.6); for (let i = 0; i < 5; i++) caixa(f, 0, b - 4, 2.6 + i * 0.7, 16 + i, 4 - i * 0.55, 1.4, G.pedra);
    for (const d of [-22, 21]) { caixa(f, d, b + 22, -2.2, 7, 5.6, 6.6, G.claro); cimalha(f, d, b + 27.6, -2.2, 8, 7.6); piramide(f, d, b + 28.4, -2.2, 7, 6.6, 3.4, G.ardosia, 0.3); vao(f, d, b + 23.2, 1.05, 2, 3.4, -Math.PI / 2); for (const s of [-1, 1]) urna(f, d + s * 3.4, b + 28.4, 0.8, 0.8); }
  };

  /* ---------- Casa de Serralves ---------- */
  obra('casa-de-serralves', () => {
    const g = sitio(0, 0, 0), b = 68, rosa = mat('#e6b3a4'), branco = mat('#f3ede6');
    const fora = ler('-3858.2,-1413.6 -3857.1,-1418.4 -3832,-1412.6 -3833.1,-1407.8 -3826.2,-1406.2 -3828.7,-1395.4 -3823.5,-1394.2 -3821.8,-1401.2 -3814.7,-1399.6 -3814.2,-1401.7 -3810,-1400.8 -3809.1,-1399 -3809.9,-1395.7 -3811.8,-1396.1 -3814.2,-1385.4 -3818.1,-1386.3 -3818.3,-1385.4 -3821.7,-1385.5 -3824.9,-1386.9 -3824.7,-1387.8 -3840.5,-1391.5 -3841.6,-1386.4 -3842.9,-1385.5 -3847.8,-1386.6 -3848.5,-1388 -3846.2,-1398 -3857.3,-1400.6 -3857.7,-1398.9 -3865.7,-1400.7 -3865.2,-1402.8 -3867.2,-1403.3 -3865,-1413.1 -3862.9,-1412.6 -3862.5,-1414.6');
    planta(g, fora, b - 3, 13, rosa); planta(g, folga(fora, 0.15), b - 3, 3.7, branco); platibanda(g, fora, b + 10, 0.7, branco);
    // Janelas largas e baixas, de caixilho branco, nos dois pisos
    paredes(fora, (w) => janelas(g, w, [[b + 1.6, 2.4, 2.3, false, G.escuro, branco], [b + 6, 2.4, 2.2, false, G.escuro, branco]], 3.7), 4.4);
    // Corpo central mais alto, com os rasgos verticais para o jardim
    const c = sitio(-3839.5, 0, -1402, -13);
    caixa(c, 0, b + 5, 0, 17, 8, 14, rosa); caixa(c, 0, b + 13, 0, 17.6, 0.6, 14.6, branco);
    const m = sitio(-3832.4, 0, -1389.4, -13);
    for (let i = -2; i <= 2; i++) { caixa(m, i * 2.6, b, 0.3, 0.5, 11.4, 1.2, branco); if (i < 2) vao(m, i * 2.6 + 1.3, b + 0.6, 0.1, 1.7, 9.4, -Math.PI / 2, G.escuro, null, false); }
    caixa(m, 0, b + 11.2, 0.2, 12, 0.7, 1.6, branco);
    // Terraço e degraus
    for (let i = 0; i < 4; i++) caixa(m, 0, b - 3, 3 + i * 1.1, 15 + i * 1.4, 3 - i * 0.55, 2.2, mat('#cf9c86'));
  });

  /* ---------- Museu de Serralves ---------- */
  obra('museu-de-serralves', () => {
    const g = sitio(0, 0, 0), branco = mat('#f4f3ee'), pedra = mat('#a9a69e'), zinco = mat('#d5d6d2'), y = 57;
    const fora = ler('-4084.1,-1372.5 -4086.8,-1373.9 -4088.4,-1378.9 -4087.1,-1385.1 -4098.9,-1381 -4112.6,-1374.9 -4121.6,-1393.2 -4123.7,-1394.6 -4120.3,-1396.3 -4118.1,-1392.2 -4105.2,-1398.4 -4087.2,-1410.5 -4077.2,-1378.3 -4073.4,-1379.7 -4066.7,-1374.5 -4069.5,-1369.5 -4072.4,-1371.3 -4066.2,-1344.3 -4062.7,-1344 -4064.6,-1340.4 -4053.8,-1306.4 -4048,-1297.4 -4058.6,-1290.1 -4060.5,-1293.5 -4054.7,-1297.4 -4056.3,-1302.7 -4068.3,-1299 -4072,-1311.4 -4074.6,-1311.6 -4075,-1320.6 -4086.9,-1315.6 -4088.3,-1316.3 -4083.9,-1301.8 -4079.8,-1295.7 -4081.6,-1295 -4076.3,-1278.1 -4091.1,-1268.4 -4103.5,-1286.7 -4099.3,-1289.3 -4103.7,-1292.7 -4102.1,-1295.9 -4114.6,-1349.7 -4117.3,-1367.3 -4113,-1368.7 -4111.5,-1363.6 -4100.8,-1367.2 -4099.8,-1370.3 -4097,-1371.1 -4094.3,-1369.3');
    planta(g, fora, y - 3, 14.4, branco); planta(g, folga(fora, 0.12), y - 3, 5.6, pedra); platibanda(g, fora, y + 11.4, 0.9, branco); planta(g, folga(fora, -0.5), y + 11.4, 0.25, zinco);
    // Paredes quase cegas, com poucos vãos grandes, e as salas mais altas com luz de cima
    let n = 0; paredes(fora, (w) => { if (n++ % 3 === 0) vao(g, w.x + w.dx * w.c * 0.6, y + 3, w.z + w.dz * w.c * 0.6, Math.min(5.5, w.c * 0.4), 2.8, Math.atan2(-w.nz, w.nx), G.escuro, branco, false); }, 11);
    for (const [x, z, lx, lz, r, h] of [[-4094, -1330, 15, 26, 13, 4], [-4083, -1351, 15, 13, 13, 5.6], [-4105, -1352, 7, 15, 13, 2.8], [-4091, -1283, 11, 14, 34, 3.4], [-4093, -1394, 12, 9, -26, 3]]) { const s = sitio(x, 0, z, r); caixa(s, 0, y + 11, 0, lx, h, lz, branco); caixa(s, 0, y + 11 + h, 0, lx * 0.55, 0.7, lz * 0.7, G.vidro); }
  });
}
