// Bolhão, Carmo e Carmelitas, Coliseu, Palácio de Cristal e Câmara de Gaia, sobre a planta de cada um.
// As alturas foram tiradas de fotografias, por isso são aproximadas. x para leste e z para sul, em metros.
export function edificios({ T, mat, peca, barra, obra, sitio, pecas }) {
  const { G, caixa, rolo, torno, aguas, piramide, vao, disco, cruz, urna, cimalha, varanda, ler, planta, folga, paredes, janelas, platibanda } = pecas;
  // Telhado entre dois contornos com o mesmo número de cantos
  const rampa = (g, p, y1, q, y2, m) => {
    const v = [];
    p.forEach((a, i) => { const j = (i + 1) % p.length, b = p[j], c = q[j], d = q[i]; for (const [r, y] of [[a, y1], [b, y1], [c, y2], [a, y1], [c, y2], [d, y2]]) v.push(r[0], y, r[1]); });
    // As faces têm de olhar para cima, senão a luz chega-lhes do avesso
    for (let i = 0; i < v.length; i += 9) { const [ax, , az, bx, , bz, cx, , cz] = v.slice(i, i + 9); if ((bz - az) * (cx - ax) - (bx - ax) * (cz - az) < 0) { const t = v.splice(i + 3, 3); v.splice(i + 6, 0, ...t); } }
    const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(v, 3)); geo.computeVertexNormals();
    return peca(geo, m, g);
  };
  const pintura = (l, a, f) => { const c = document.createElement('canvas'); c.width = l; c.height = a; f(c.getContext('2d')); const t = new T.CanvasTexture(c); t.anisotropy = 4; return mat('#ffffff', { map: t, side: T.DoubleSide }); };
  const quadro = (g, x, y, z, lx, ly, ry, m) => { const o = peca(new T.PlaneGeometry(lx, ly), m, g); o.position.set(x, y + ly / 2, z); o.rotation.y = ry; return o; };

  /* ---------- Mercado do Bolhão ---------- */
  obra('mercado-do-bolhao', () => {
    const g = sitio(0, 0, 0), alto = 102.6, creme = mat('#dccaa4'), sombra = mat('#c4b189'), lousa = mat('#7f8b95'), chapa = mat('#c9ced0');
    const fora = ler('283.1,-190.4 281.9,-188.1 279.5,-186.7 276.4,-187 235.1,-203 233.3,-204.6 232.5,-207.4 232.8,-208.8 254.4,-265.4 280.8,-333.9 333,-318.1 304.4,-245.7');
    const canto = ler('280.8,-333.9 333,-318.1 282.6,-186.6 232,-204.4'), patios = [ler('272.8,-269.9 296.7,-260.7 313.8,-305.4 290,-314.4'), ler('251.8,-211.1 274.6,-202 294.3,-254.2 270.4,-263.5')];
    planta(g, fora, 82, alto - 82, creme, patios);
    planta(g, folga(fora, 0.35), alto - 5.4, 0.6, sombra, patios); planta(g, folga(fora, 0.9), alto - 0.5, 0.9, creme, patios);
    paredes(fora, (w) => {
      const n = Math.floor((w.c - 2) / 4.6), ry = Math.atan2(-w.nz, w.nx);
      for (let i = 0; i < n; i++) {
        const t = w.c / 2 + (i - (n - 1) / 2) * 4.6, x = w.x + w.dx * t, z = w.z + w.dz * t, porta = n > 6 && i === n >> 1;
        vao(g, x - w.nx * 0.12, alto - 14, z - w.nz * 0.12, porta ? 3.8 : 3, porta ? 8.8 : 8, ry, G.escuro, sombra, porta);
        for (const d of [-1, 0, 1]) vao(g, x + w.dx * d * 1.1 - w.nx * 0.12, alto - 4, z + w.dz * d * 1.1 - w.nz * 0.12, 0.75, 2.3, ry, G.escuro, null, false);
        caixa(g, x + w.dx * 2.3 + w.nx * 0.15, alto - 16, z + w.dz * 2.3 + w.nz * 0.15, 0.8, 15.6, 0.8, creme, ry);
      }
    }, 9);
    // Telhado de lousa à volta dos dois pátios
    const a = folga(canto, -0.8), c = folga(canto, -6.6), d = folga(canto, -13);
    rampa(g, a, alto + 0.4, c, alto + 3.6, lousa); rampa(g, c, alto + 3.6, d, alto + 0.4, lousa);
    // Torreões dos cantos, com a grade de ferro em cima
    for (const [x, z] of folga(canto, -6.8)) { const t = sitio(x, 0, z, -21.5); caixa(t, 0, alto - 1, 0, 11.6, 3.2, 11.6, creme); cimalha(t, 0, alto + 2.2, 0, 12.6, 12.6, creme, 0.5); piramide(t, 0, alto + 2.7, 0, 12, 12, 5.2, G.ardosia, 0.36); for (const s of [-1, 1]) { rolo(t, s * 1.9, alto + 7.9, 0, 0.1, 0.03, 3, G.escuro, 5); caixa(t, 0, alto + 8.4, s * 1.9, 3.8, 0.12, 0.08, G.escuro); } }
    // Passagem do meio e varandas de cima, viradas para as bancas
    const eixo = (x, z) => sitio(x, 0, z, -21.5), meio = eixo(283.6, -262); caixa(meio, 0, 95.4, 0, 25, 0.7, 6.4, chapa); for (const s of [-1, 1]) caixa(meio, 0, 96.1, s * 3.1, 25, 1.1, 0.1, G.ferro);
    for (const p of patios) planta(g, folga(p, 0.3), 95.4, 0.6, chapa, [folga(p, -2.6)]);
    // Bancas: telhados de chapa em ziguezague
    for (const [x, z, cota, compr] of [[293.3, -287.6, 92.4, 40], [272.8, -232.7, 90, 48]]) { const m = eixo(x, z); caixa(m, 0, cota - 3, 0, 18.6, 3.2, compr + 2, G.cal); for (const s of [-1, 0, 1]) { caixa(m, s * 5.6, cota, 0, 4, 2.4, compr - 2, G.madeira); aguas(m, s * 5.6, cota + 2.7, 0, 4.6, compr, 1.5, chapa, true); } }
  });

  /* ---------- Igrejas do Carmo e dos Carmelitas, com a Casa Escondida ao meio ---------- */
  obra('igreja-do-carmo', () => {
    const b = 89.4, g = sitio(0, 0, 0);
    const frontao = (h, y, l, alt, z, m = G.granito) => { const s = new T.Shape(); s.moveTo(-l, 0); s.quadraticCurveTo(-l * 0.72, alt * 0.12, -l * 0.62, alt * 0.45); s.quadraticCurveTo(-l * 0.34, alt * 0.5, -l * 0.26, alt * 0.8); s.quadraticCurveTo(0, alt * 1.16, l * 0.26, alt * 0.8); s.quadraticCurveTo(l * 0.34, alt * 0.5, l * 0.62, alt * 0.45); s.quadraticCurveTo(l * 0.72, alt * 0.12, l, 0); s.lineTo(-l, 0); const o = peca(new T.ExtrudeGeometry(s, { depth: 1.2, bevelEnabled: false, curveSegments: 6 }), m, h); o.position.set(0, y, z); };
    // Carmo: nave de cal com telhado de duas águas
    planta(g, ler('-475,-37.6 -481.9,-37.1 -488.9,-36.7 -488.7,-55.9 -487.3,-58.1 -486.7,-69.8 -474.5,-69 -474.9,-43.8'), b - 3, 18, G.cal);
    aguas(g, -481.6, b + 15, -53.6, 12.6, 31.6, 4, G.telha, true);
    const f = sitio(-482, 0, -36.2, 3.6), S = -Math.PI / 2;
    caixa(f, 0, b - 2, -0.4, 14.2, 18, 1.6, G.granito); cimalha(f, 0, b + 8.6, 0, 14.8, 2.4, G.claro, 0.6); cimalha(f, 0, b + 15.6, 0, 15.4, 2.8, G.claro, 0.8);
    for (const x of [-6.6, -3.1, 3.1, 6.6]) { caixa(f, x, b - 1, 0.55, 1, 16.6, 0.6, G.claro); }
    vao(f, 0, b, 0.25, 2.6, 5.2, S, G.madeira, G.claro, false); for (const x of [-1.9, 1.9]) { rolo(f, x, b, 0.95, 0.3, 0.26, 5.8, G.claro, 8); } caixa(f, 0, b + 5.8, 0.8, 5, 0.5, 1.2, G.claro);
    vao(f, 0, b + 9.6, 0.25, 1.4, 3.2, S, G.escuro, G.claro); for (const x of [-4.8, 4.8]) { vao(f, x, b + 1.4, 0.25, 1.2, 3.4, S, G.cal, G.claro); vao(f, x, b + 9.8, 0.25, 1.8, 4.2, S, G.vidro, G.claro); }
    frontao(f, b + 16.4, 6.4, 6, -0.4); disco(f, 0, b + 18.6, 0.75, 1.3, S, G.claro, 0.5); cruz(f, 0, b + 22.4, 0.1, 4.4, G.claro);
    // Os quatro Evangelistas e as urnas dos cantos
    for (const [x, y] of [[-4.2, 19.6], [-1.9, 21.6], [1.9, 21.6], [4.2, 19.6]]) torno(f, x, b + y - 0.6, 0.1, [[0.6, 0], [0.55, 0.7], [0.32, 0.8], [0.5, 1.8], [0.46, 2.5], [0.2, 2.9], [0.26, 3.2], [0, 3.5]], G.claro, 8);
    for (const x of [-6.9, 6.9]) urna(f, x, b + 16.4, 0, 1.2);
    // Parede de azulejo para a Praça de Carlos Alberto
    const azul = pintura(1024, 512, (c) => {
      c.fillStyle = '#f0f3f4'; c.fillRect(0, 0, 1024, 512); c.lineCap = 'round';
      const volta = (x, y, r, s) => { c.beginPath(); for (let i = 0; i <= 26; i++) { const a = i * 0.36, q = r * (1 - i / 30); c.lineTo(x + Math.cos(a) * q * s, y + Math.sin(a) * q); } c.stroke(); };
      c.strokeStyle = '#2f73b8'; c.lineWidth = 16; c.strokeRect(10, 10, 1004, 492); c.lineWidth = 5; c.strokeRect(34, 34, 956, 444);
      for (const [cor, larg, d] of [['#8db9df', 9, 5], ['#2b69ad', 5, 0]]) { c.strokeStyle = cor; c.lineWidth = larg; for (let i = 0; i < 17; i++) { const x = 62 + i * 56; for (const y of [70, 440]) volta(x + d, y + d, 26, i % 2 ? 1 : -1); } for (let i = 0; i < 6; i++) for (const y of [150, 215, 300, 370]) for (const s of [-1, 1]) volta(112 + i * 160 + s * 34 + d, y + d, 24, s); }
      // Figuras ao centro de cada pano, só sugeridas
      for (let i = 0; i < 5; i++) { const x = 192 + i * 160; c.fillStyle = '#5b91c8'; c.beginPath(); c.ellipse(x, 268, 26, 44, 0, 0, 7); c.fill(); c.fillStyle = '#f0f3f4'; c.beginPath(); c.ellipse(x, 262, 16, 30, 0, 0, 7); c.fill(); c.fillStyle = '#2f64a5'; c.beginPath(); c.arc(x, 246, 7, 0, 7); c.fill(); c.fillRect(x - 6, 254, 12, 30); }
    });
    quadro(g, -474.62, b + 2.4, -40.6, 5.6, 12, Math.PI / 2 + 0.014, azul); quadro(g, -474.5, b + 2.4, -56.4, 24.2, 12, Math.PI / 2 - 0.016, azul);
    caixa(g, -474.9, b - 3, -53, 0.8, 5.2, 32.4, G.granito); cimalha(g, -474.9, b + 14.6, -53, 1.4, 33, G.granito, 0.7);
    for (const z of [-37.4, -43.8, -69]) caixa(g, -474.8, b - 2, z, 0.9, 17, 1, G.granito);
    for (const z of [-48, -53, -58, -63]) { vao(g, -474.75, b + 4.6, z, 1.5, 4.6, 0, G.escuro, G.claro); vao(g, -474.75, b + 11, z, 1.3, 1.8, 0, G.escuro, G.claro); }
    vao(g, -474.75, b + 0.4, -66.4, 1.6, 3.6, 0, G.madeira, G.claro, false); for (const y of [3.6, 7.4, 11.4]) vao(g, -474.75, b + y, -40.6, 1.1, 1.9, 0, G.escuro, G.claro, false);
    // Casa Escondida: pouco mais de metro e meio de frente
    caixa(g, -489.7, b - 2, -40, 1.7, 13.4, 9, G.cal); for (const y of [0.2, 3.4, 6.4]) vao(g, -489.7, b + y, -35.75, 0.7, y ? 1.5 : 2.2, S, y ? G.escuro : mat('#6d3a34'), null, false);
    // Carmelitas: três arcos em baixo, três janelas e a torre do lado poente
    planta(g, ler('-490.7,-36.5 -496.7,-35.8 -508.3,-34.4 -508.5,-40.1 -501.8,-40.7 -503.9,-60.7 -508,-60.4 -509,-70.3 -491.3,-70.5 -490.5,-61.8 -493.9,-61.4 -492.1,-45.2 -490.7,-45.4'), b - 4, 16.5, G.cal);
    { const t = sitio(-497.6, 0, -53.4, 5.6); aguas(t, 0, b + 12.5, 0, 10.6, 33, 3.6, G.telha, true); }
    const h = sitio(-496.8, 0, -34.6, 7);
    caixa(h, 0, b - 3, -0.4, 12, 17, 1.6, G.granito); cimalha(h, 0, b + 7, 0, 12.4, 2.2, G.claro, 0.5); cimalha(h, 0, b + 13.4, 0, 12.8, 2.6, G.claro, 0.6); aguas(h, 0, b + 14, -0.3, 12, 1.2, 4.4, G.granito, true); disco(h, 0, b + 15.8, 0.6, 1, S, G.claro, 0.5); cruz(h, 0, b + 18.2, 0, 2.8, G.claro);
    for (const x of [-4, 0, 4]) { vao(h, x, b - 0.4, 0.25, x ? 1.8 : 2.8, x ? 4.2 : 5, S, G.escuro, G.claro); vao(h, x, b + 8, 0.25, 1.9, 4.4, S, G.vidro, G.claro); } for (const x of [-6, -2, 2, 6]) caixa(h, x, b - 2, 0.5, 0.8, 15.6, 0.5, G.claro); for (const x of [-5.6, -2.8, 2.8, 5.6]) urna(h, x, b + 14 + (Math.abs(x) < 3 ? 2 : 0), 0, 0.8);
    const t = sitio(-505.6, 0, -36.8, 7);
    caixa(t, 0, b - 5, 0, 5.8, 19, 5.8, G.cal); for (const x of [-1, 1]) for (const z of [-1, 1]) { caixa(t, x * 2.7, b - 5, z * 2.7, 0.9, 27, 0.9, G.granito); urna(t, x * 2.7, b + 22.8, z * 2.7, 0.8); }
    cimalha(t, 0, b + 14, 0, 6.8, 6.8); caixa(t, 0, b + 14.8, 0, 5, 7.4, 5, G.cal); for (const [x, z, a] of [[2.3, 0, 0], [-2.3, 0, Math.PI], [0, 2.3, S], [0, -2.3, -S]]) { vao(t, x, b + 15.8, z, 1.7, 4.8, a); }
    vao(t, 0, b + 6, 2.75, 1.4, 2.2, S, G.vidro, G.granito, false); vao(t, 0, b - 0.8, 2.75, 1.8, 3.6, S, G.escuro, G.granito);
    varanda(t, 0, b + 22, 0, 6.8, 6.8); torno(t, 0, b + 22.7, 0, [[2.4, 0], [2.5, 1.2], [2.2, 2.6], [1.3, 3.6], [0.8, 4], [0.95, 4.8], [0.4, 5.8], [0, 6]], G.granito, 14); cruz(t, 0, b + 28.4, 0, 2);
  });

  /* ---------- Coliseu ---------- */
  obra('coliseu-do-porto', () => {
    const g = sitio(0, 0, 0), b = 89, creme = mat('#e6dab4'), claro = mat('#f0e7c9'), S = -Math.PI / 2;
    const fora = ler('444.3,7.9 424.9,23.5 409.5,19.7 390.8,15.1 393.4,4.2 401.5,6.3 403.7,0.6 408.4,1.9 411.5,-4.1 416.1,-13.3 413.7,-22.3 411,-23.7 408.6,-32.9 413.3,-34.2 412.1,-38.9 415.9,-44.7 418.6,-41.5 424.4,-46.3 432.6,-48.6 435,-43.7 439.6,-46.3 443.1,-57.4 462.7,-50.6 472.7,-49 477,-43.3 478,-38.6 470,-25.1 476.2,-17.9 460.7,-5.6');
    planta(g, fora, b - 5, 20, creme); platibanda(g, fora, b + 15, 0.9, claro);
    // Sala em ferradura e caixa de palco, mais altas do que o resto
    rolo(g, 441, b + 10, -18, 20, 20, 12, creme, 40); rolo(g, 441, b + 22, -18, 20.4, 20.4, 0.7, claro, 40); torno(g, 441, b + 22.7, -18, [[19.6, 0], [10, 2.4], [0, 3]], G.ardosia, 40); rolo(g, 441, b + 25, -18, 3.4, 3.4, 1.8, claro, 20);
    { const p = sitio(458.5, 0, -37, 35); caixa(p, 0, b + 8, 0, 25, 19, 13, creme); cimalha(p, 0, b + 27, 0, 25.6, 13.6, claro, 0.6); }
    // Frente para a Rua de Passos Manuel; z para fora
    const f = sitio(407.8, 0, 19.3, -13.9), m = (y, ly, x, lx, z, lz, c = creme) => caixa(f, x, b + y, z, lx, ly, lz, c);
    m(-3, 22, -1, 32, -4.4, 9); m(19, 0.6, -1, 32.4, -4.4, 9.4, claro); m(19, 5, 4, 14, -5.6, 7);
    for (const y of [7.6, 11.2, 14.8]) { m(y, 1.9, -5.4, 21, 0.06, 0.3, G.escuro); m(y - 0.35, 0.35, -5.4, 21.6, 0.3, 1, claro); m(y + 1.9, 0.35, -5.4, 21.6, 0.3, 1, claro); for (let i = 0; i < 9; i++) m(y, 1.9, -15.4 + i * 2.5, 0.22, 0.16, 0.24, claro); }
    // Entrada envidraçada debaixo da pala
    m(-1, 5.6, -5.4, 21, 0.06, 0.3, G.vidro); for (let i = 0; i < 8; i++) m(-1, 5.6, -15.4 + i * 2.85, 0.4, 0.2, 0.4, G.escuro); m(5, 0.7, -5.4, 23, 1.8, 4, claro);
    // Torre com o brasão, os rasgos verticais e a lâmina que avança sobre a rua
    m(-3, 33, 11, 8.4, -4.2, 9.6); m(30, 0.6, 11, 8.8, -4.2, 10, claro);
    for (let i = 0; i < 4; i++) m(20.5, 12, 8.4 + i * 1.75, 0.45, 0.9, 0.9, claro);
    { const o = disco(f, 11, b + 16.5, 0.75, 1.9, S, claro, 0.3); o.scale.y = 1.25; disco(f, 11, b + 16.5, 0.9, 1.2, S, creme, 0.3); }
    m(4.5, 33.5, 6.2, 1.5, 0.6, 3.6, claro);
    const letras = (t, l, a, fundo) => pintura(l, a, (c) => { c.fillStyle = fundo; c.fillRect(0, 0, l, a); c.fillStyle = '#27231c'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '800 58px sans-serif'; [...t].forEach((q, i) => c.fillText(q, l / 2, (a / t.length) * (i + 0.5))); });
    const nome = letras('COLISEU', 80, 512, '#f0e7c9'); for (const s of [-1, 1]) quadro(f, 6.2 + s * 0.77, b + 11, 0.7, 2.6, 18, s * Math.PI / 2, nome);
    quadro(f, 6.76, b + 24.2, -4.2, 7.4, 5, -Math.PI / 2, letras(['COLISEU', 'DO', 'PORTO'], 300, 200, '#e6dab4'));
  });

  /* ---------- Palácio de Cristal, de 1865 a 1951 ---------- */
  obra('palacio-de-cristal', () => {
    // Fachada comprida para norte; 150 metros de ponta a ponta
    const g = sitio(-1288.7, 0, 20), b = 80.4, vidro = mat('#b4cdd6'), N = Math.PI / 2, S = -N;
    const abobada = (r, compr, y, aoLongoDeZ) => {
      const geo = new T.CylinderGeometry(r, r, compr, 28, 1, false, 0, Math.PI); geo.rotateZ(Math.PI / 2); const o = peca(geo, vidro, g); o.position.y = y; if (aoLongoDeZ) o.rotation.y = Math.PI / 2;
      const n = Math.round(compr / 6); for (let k = 0; k <= n; k++) { const e = -compr / 2 + (k / n) * compr, p = (a) => (aoLongoDeZ ? [Math.cos(a) * (r + 0.1), y + Math.sin(a) * (r + 0.1), e] : [e, y + Math.sin(a) * (r + 0.1), Math.cos(a) * (r + 0.1)]); for (let i = 0; i < 12; i++) barra(p((i / 12) * Math.PI), p(((i + 1) / 12) * Math.PI), 0.35, 0.35, G.ferro, g); }
    };
    caixa(g, 0, b - 6, 0, 146, 17, 46, G.granito); cimalha(g, 0, b + 11, 0, 147, 47, G.claro, 0.8); caixa(g, 0, b + 11.8, 0, 146, 5, 23, G.claro);
    for (const s of [-1, 1]) { const o = caixa(g, 0, b + 12.2, s * 17, 145, 0.4, 11.6, vidro); o.rotation.x = s * 0.24; }
    abobada(11.4, 146, b + 16.4, false);
    // Dois andares de arcos, de um lado e do outro do corpo do meio
    for (const s of [-1, 1]) for (let i = 0; i < 9; i++) for (const lado of [-1, 1]) { const x = s * (18.6 + i * 4.3); vao(g, x, b, lado * 22.9, 3, 4.8, -lado * N, G.escuro, G.claro); vao(g, x, b + 6.2, lado * 22.9, 2.4, 3.8, -lado * N, G.vidro, G.claro); caixa(g, x + 2.15, b - 2, lado * 23.2, 0.6, 13, 0.6, G.claro); }
    // Corpo do meio: o arco de ferro e vidro, com três portas
    caixa(g, 0, b - 6, 0, 31, 17, 62, G.granito); cimalha(g, 0, b + 11, 0, 32, 63); abobada(13.4, 62, b + 11.4, true);
    for (const s of [-1, 1]) {
      const z = s * 31.2, a = (t, r) => [Math.cos(t) * r, b + 11.4 + Math.sin(t) * r, z];
      for (let i = 0; i < 20; i++) { barra(a((i / 20) * Math.PI, 14.3), a(((i + 1) / 20) * Math.PI, 14.3), 1.6, 2.1, G.claro, g); barra(a((i / 20) * Math.PI, 6.4), a(((i + 1) / 20) * Math.PI, 6.4), 0.3, 0.4, G.ferro, g); }
      for (let i = 1; i < 12; i++) barra(a((i / 12) * Math.PI, 0.6), a((i / 12) * Math.PI, 13.4), 0.3, 0.3, G.ferro, g);
      for (const x of [-7.4, 0, 7.4]) vao(g, x, b, s * 30.9, 4.6, 9, -s * N, G.escuro, G.claro); for (const x of [-14.6, -11, -3.7, 3.7, 11, 14.6]) caixa(g, x, b - 2, s * 31.3, 1, 13, 0.9, G.claro);
      for (let i = 0; i < 4; i++) caixa(g, 0, b - 4, s * (32.4 + i * 0.8), 30 - i, 4 - i * 0.6, 1.4, G.pedra);
    }
    rolo(g, 0, b + 25, -30, 0.14, 0.08, 9, G.escuro, 6);
    // Pavilhões das pontas, com duas torres e três arcos grandes para nascente e poente
    for (const s of [-1, 1]) {
      caixa(g, s * 66.5, b - 6, 0, 17, 19.4, 50, G.granito); cimalha(g, s * 66.5, b + 13.4, 0, 18, 51); aguas(g, s * 70, b + 14.2, 0, 10, 24, 5, G.claro);
      for (const z of [-15.6, 0, 15.6]) vao(g, s * 74.9, b, z, 9, 11, s > 0 ? 0 : Math.PI, G.vidro, G.claro);
      for (const lado of [-1, 1]) {
        for (const x of [62.4, 70.6]) vao(g, s * x, b, lado * 24.9, 4, 8.6, -lado * N, G.vidro, G.claro);
        for (const x of [60.8, 72]) { const X = s * x, z = lado * 21.6; caixa(g, X, b + 13.6, z, 5, 7, 5, G.granito); cimalha(g, X, b + 20.6, z, 6, 6, G.claro, 0.6); piramide(g, X, b + 21.2, z, 5.4, 5.4, 1.4, G.ardosia); for (const [dx, dz, r] of [[2.35, 0, 0], [-2.35, 0, Math.PI], [0, 2.35, S], [0, -2.35, N]]) for (const e of [-0.9, 0.9]) vao(g, X + dx + (dx ? 0 : e), b + 15.4, z + dz + (dz ? 0 : e), 1, 4, r, G.escuro, null); }
      }
    }
  });

  /* ---------- Câmara de Gaia ---------- */
  obra('camara-de-gaia', () => {
    const g = sitio(0, 0, 0), b = 100.2, telha = mat('#cf6f45'), n = [0.917, 0.4], graus = -23.5;
    const norte = ler('330.9,1886.8 319.8,1879.8 314.3,1856.1 329.8,1852.4 337.5,1885.3 336.1,1887.5 333.2,1888.2'), sul = ler('325.2,1899.9 327.7,1901 328.9,1903.5 328.1,1906 299.2,1919.9 295.4,1905.3 312.9,1897.1'), meio = ler('330.4,1887.4 325.4,1899.4 312.9,1897.1 309.9,1890.8 314.1,1881.1 319.8,1879.8');
    planta(g, meio, b - 6, 18, G.granito);
    for (const p of [norte, sul]) {
      planta(g, p, b - 6, 17.6, G.cal); planta(g, folga(p, 0.12), b - 6, 6.8, G.granito); planta(g, folga(p, 0.25), b + 5.6, 0.45, G.granito); planta(g, folga(p, 1), b + 11.4, 0.4, G.claro);
      paredes(p, (w) => janelas(g, w, [[b + 1.7, 1.5, 2.9, false, G.escuro, G.granito], [b + 7, 1.5, 3, false, G.escuro, G.granito]], 2.9), 5);
    }
    for (const [x, z, lx, lz, r] of [[325.4, 1869.4, 17.6, 36, 13.2], [312.2, 1907.6, 34, 16.8, 25.7]]) { const t = sitio(x, 0, z, r); piramide(t, 0, b + 11.8, 0, lx, lz, 3.4, telha, 0.3); }
    // Frente de granito recuada entre as duas alas, com varanda sobre colunas; x para fora
    const f = sitio(328, 0, 1893.4, graus);
    cimalha(f, -0.6, b + 12, 0, 2.6, 13.4); { const t = sitio(328 - n[0] * 8, 0, 1893.4 - n[1] * 8, graus); piramide(t, 0, b + 12, 0, 14, 14, 3.4, telha, 0.4); }
    for (const z of [-4.2, 0, 4.2]) { vao(f, -0.2, b + 0.8, z, 2.2, 4.2, 0, G.escuro, G.claro); vao(f, -0.2, b + 7, z, 1.8, 3.4, 0, G.vidro, G.cal); }
    varanda(f, 0.9, b + 5.8, 0, 2.6, 12); for (const z of [-5.4, -2.1, 2.1, 5.4]) rolo(f, 1.8, b + 0.6, z, 0.34, 0.3, 5.2, G.claro, 10); caixa(f, 1, b - 3, 0, 3.4, 3.6, 12.6, G.pedra); for (let i = 0; i < 4; i++) caixa(f, 3 + i * 0.6, b - 3, 0, 1, 3.2 - i * 0.5, 5, G.pedra);
    // Torre do relógio
    const t = sitio(328 - n[0] * 4.6, 0, 1893.4 - n[1] * 4.6, graus);
    caixa(t, 0, b + 12, 0, 4.4, 3.4, 4.4, G.granito); cimalha(t, 0, b + 15.4, 0, 5.2, 5.2, G.claro, 0.5); rolo(t, 0, b + 15.9, 0, 1.9, 1.8, 4.6, G.granito, 8); disco(t, 1.85, b + 17, 0, 0.85, 0, G.cal, 0.4);
    for (let i = 0; i < 8; i++) { const a = ((i + 0.5) / 8) * Math.PI * 2; vao(t, Math.cos(a) * 1.6, b + 18.1, Math.sin(a) * 1.6, 0.7, 2, -a, G.escuro, null); }
    rolo(t, 0, b + 20.5, 0, 2.4, 2.4, 0.5, G.claro, 8); torno(t, 0, b + 21, 0, [[2, 0], [2, 0.7], [1.5, 1.9], [0.6, 2.7], [0.35, 3], [0.4, 3.6], [0.08, 4.2], [0, 5.4]], G.ardosia, 14);
    // Muro baixo e portão para a rua
    const [mx, mz] = [328 + n[0] * 8, 1893.4 + n[1] * 8], m = sitio(mx, 0, mz, graus); for (const s of [-1, 1]) { caixa(m, 0, b - 2, s * 4.6, 0.6, 3, 5.6, G.pedra); caixa(m, 0, b - 2, s * 1.7, 0.9, 4.6, 0.9, G.granito); }
  });
}
