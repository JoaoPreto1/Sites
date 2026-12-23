// O Jardim do Marquês em 3D: a fonte de granito, o coreto, a biblioteca, o quiosque, as sebes e o que há nos passeios.
// As medidas e os sítios vêm do OpenStreetMap; o aspeto, de fotografias. x para leste e z para sul, em metros.
export function marques({ T, mat, peca, barra, obra, sitio, xz }, d) {
  obra('jardim-do-marques', () => {
    const granito = mat('#cfc6b4'), claro = mat('#e4ddce'), agua = mat('#8fb9c6'), espuma = mat('#eef6f8', { transparent: true, opacity: 0.55, side: T.DoubleSide, depthWrite: false }), ferro = mat('#2f4a41'), escuro = mat('#2d3338'), zinco = mat('#77858a'), cal = mat('#f2efe6'), vidro = mat('#7f9aa3'), sebe = mat('#3f6b3a'), madeira = mat('#8a6440'), vermelho = mat('#b8322b'), luz = mat('#fbf3dc'), telha = mat('#b9684a');
    const caixa = (g, x, y, z, a, b, c, m, r = 0) => { const o = peca(new T.BoxGeometry(a, b, c), m, g); o.position.set(x, y + b / 2, z); o.rotation.y = r; return o; };
    const rolo = (g, x, y, z, r1, r2, h, m, n = 12) => { const o = peca(new T.CylinderGeometry(r2, r1, h, n), m, g); o.position.set(x, y + h / 2, z); return o; };
    const torno = (g, y, pts, m, n = 40) => { const o = peca(new T.LatheGeometry(pts.map((p) => new T.Vector2(...p)), n), m, g); o.position.y = y; return o; };
    const em = ([a, b, y], graus = 0) => { const [x, z] = xz([a, b]); return sitio(x, y, z, graus); }, G = 180 / Math.PI;

    // Fonte que esteve na Praça de D. João I: tanque largo e baixo, taça ao meio e a água a cair em leque
    { const g = em(d.fonte); torno(g, 0, [[5.6, -0.6], [5.6, 0.35], [5.75, 0.45], [5.75, 0.72], [5.55, 0.8], [4.9, 0.8], [4.85, 0.3]], granito, 44); rolo(g, 0, 0.3, 0, 4.95, 4.95, 0.18, agua, 44);
      torno(g, 0, [[1.75, 0.2], [1.75, 0.95], [2.05, 1.1], [2.05, 1.45], [1.85, 1.55], [1.5, 1.5]], claro, 32); rolo(g, 0, 1.2, 0, 1.6, 1.6, 0.22, agua, 28);
      for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2, x = Math.cos(a), z = Math.sin(a), p = [[0.35, 1.4], [0.9, 2.7], [1.6, 3.1], [2.4, 2.5], [3, 1.4], [3.25, 0.5]]; for (let k = 1; k < p.length; k++) barra([x * p[k - 1][0], p[k - 1][1], z * p[k - 1][0]], [x * p[k][0], p[k][1], z * p[k][0]], 0.13, 0.13, espuma, g); } }

    // Coreto: base de pedra, colunas de ferro e cobertura de zinco
    { const g = em(d.coreto), R = 4; rolo(g, 0, -0.6, 0, R + 0.25, R + 0.25, 1.9, granito, 8); rolo(g, 0, 1.3, 0, R + 0.4, R + 0.4, 0.18, claro, 8);
      const c = Array.from({ length: 8 }, (_, i) => [Math.sin((i / 8) * Math.PI * 2) * (R - 0.1), Math.cos((i / 8) * Math.PI * 2) * (R - 0.1)]);
      c.forEach(([x, z], i) => { const [x2, z2] = c[(i + 1) % 8]; rolo(g, x, 1.4, z, 0.09, 0.07, 3.6, ferro, 6); barra([x, 4.85, z], [x2, 4.85, z2], 0.08, 0.35, ferro, g); if (i === 5) return; barra([x, 2.35, z], [x2, 2.35, z2], 0.06, 0.08, ferro, g); for (let k = 1; k < 7; k++) rolo(g, x + (x2 - x) * k / 7, 1.45, z + (z2 - z) * k / 7, 0.02, 0.02, 0.9, ferro, 4); });
      torno(g, 5, [[R + 0.55, 0], [R + 0.5, 0.12], [2.6, 1.05], [1.1, 1.75], [0.95, 1.9], [0.95, 2.4], [0.55, 2.9], [0.12, 3.2], [0.05, 4]], zinco, 8);
      for (let i = 0; i < 5; i++) { const o = sitio(0, 0, 0); g.add(o); o.rotation.y = (5.5 / 8) * Math.PI * 2; caixa(o, 0, -0.3, R + 0.3 + i * 0.32, 1.9, 1.5 - i * 0.28, 0.34, granito); } }

    // Biblioteca Popular Pedro Ivo: um piso, paredes brancas e alpendre
    { const g = em(d.biblioteca, 69); caixa(g, 0, -0.6, 0, 9.4, 1, 6.2, granito); caixa(g, 0, 0.4, 0, 9.2, 3.5, 6, cal); caixa(g, 0, 3.9, 0, 9.9, 0.3, 6.7, claro); const t = peca(new T.ConeGeometry(1, 1, 4), telha, g); t.rotation.y = Math.PI / 4; t.position.set(0, 4.9, 0); t.geometry.rotateY(Math.PI / 4); t.rotation.y = 0; t.scale.set(6.7, 1.4, 4.5);
      for (const s of [-1, 1]) { for (const x of [-3.3, -1.1, 1.1, 3.3]) caixa(g, x, 1.3, s * 3.02, 1.1, 1.9, 0.08, vidro); caixa(g, s * 4.62, 0.5, 0, 0.08, 2.6, 1.5, ferro); } }

    // Quiosque de oito lados
    { const g = em(d.quiosque); rolo(g, 0, -0.4, 0, 1.15, 1.15, 0.7, granito, 8); rolo(g, 0, 0.3, 0, 0.95, 0.95, 2.3, cal, 8); rolo(g, 0, 1.2, 0, 0.98, 0.98, 1, vidro, 8); rolo(g, 0, 2.5, 0, 1.6, 1.5, 0.14, ferro, 8); torno(g, 2.6, [[1.45, 0], [0.8, 0.45], [0.35, 1.05], [0.06, 1.4], [0.04, 1.9]], ferro, 8); }

    // Metro: elevador, respiro redondo e as duas bocas com o M
    { const g = em(d.elevador, 20); caixa(g, 0, -0.4, 0, 2.6, 3.3, 2.8, vidro); caixa(g, 0, 2.9, 0, 3, 0.2, 3.2, escuro); const r = em(d.respiro); torno(r, 0, [[4.2, -0.5], [4.2, 0.75], [3.8, 0.75], [3.8, 0.1]], granito, 28); rolo(r, 0, 0.35, 0, 3.8, 3.8, 0.1, escuro, 28); }
    for (const m of d.metro) { const g = em(m, 70); caixa(g, 0, 0.02, 0, 7.6, 0.05, 2.6, escuro); for (const s of [-1, 1]) caixa(g, 0, -0.3, s * 1.5, 8, 1.35, 0.25, claro); caixa(g, -4, -0.3, 0, 0.25, 1.35, 3.2, claro); for (let i = 0; i < 7; i++) caixa(g, 3.6 - i * 0.42, 0.04 + (6 - i) * 0.015, 0, 0.2, 0.05, 2.6, claro); rolo(g, 4.2, 0, 1.6, 0.07, 0.07, 3.4, escuro, 6); caixa(g, 4.2, 2.7, 1.6, 0.9, 0.9, 0.12, mat('#1f6fb5')); }

    // Sebes aparadas à volta dos relvados
    for (const [a, b, y1, e, f, y2] of d.sebes) { const [x1, z1] = xz([a, b]), [x2, z2] = xz([e, f]); barra([x1, y1 + 0.3, z1], [x2, y2 + 0.3, z2], 0.65, 0.85, sebe); }

    // Candeeiros de ferro com globo, bancos de ripas, semáforos e abrigos
    for (const c of d.candeeiros) { const g = em(c); rolo(g, 0, -0.3, 0, 0.17, 0.12, 0.9, ferro, 6); rolo(g, 0, 0.5, 0, 0.07, 0.05, 3.2, ferro, 6); peca(new T.SphereGeometry(0.24, 8, 6), luz, g).position.y = 3.95; rolo(g, 0, 4.12, 0, 0.16, 0.05, 0.16, ferro, 6); }
    for (const [a, b, y, r] of d.bancos) { const g = em([a, b, y], r * G); caixa(g, 0, 0.4, 0, 1.8, 0.07, 0.46, madeira); caixa(g, 0, 0.6, -0.24, 1.8, 0.32, 0.05, madeira); for (const s of [-0.75, 0.75]) caixa(g, s, -0.1, 0, 0.07, 0.5, 0.44, ferro); }
    for (const [a, b, y, r] of d.semaforos) { const g = em([a, b, y], r * G); rolo(g, 0, -0.2, 0, 0.06, 0.06, 3, escuro, 5); caixa(g, -0.05, 2.3, 0, 0.24, 0.85, 0.28, escuro); caixa(g, -0.19, 2.86, 0, 0.04, 0.17, 0.17, vermelho); caixa(g, -0.19, 2.4, 0, 0.04, 0.17, 0.17, mat('#2f8a4c')); }
    for (const [a, b, y, r] of d.abrigos) { const g = em([a, b, y], r * G); for (const s of [-1.8, 1.8]) caixa(g, s, -0.2, -0.6, 0.08, 2.7, 0.08, escuro); caixa(g, 0, 2.45, 0, 4.1, 0.12, 1.6, escuro); caixa(g, 0, 0.3, -0.65, 3.6, 2, 0.05, vidro); caixa(g, 0, 0.42, -0.35, 2.4, 0.07, 0.36, madeira); caixa(g, 1.95, 0.2, 0, 0.12, 1.9, 1.2, vermelho); }
  });
}
