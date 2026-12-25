// O Parque do Covelo em 3D: a casa da quinta em ruínas, o parque infantil, os muros, os bancos e o café.
// As plantas e os sítios vêm do OpenStreetMap; o aspeto, de fotografias. O lado da fachada trabalhada é uma estimativa.
export function covelo({ T, mat, peca, barra, obra, sitio, xz }, d) {
  obra('parque-do-covelo', () => {
    const pedra = mat('#b3a68f'), velha = mat('#9c907b'), clara = mat('#cbbfa8'), vao = mat('#3a352e'), porta = mat('#7a3f2a'), erva = mat('#7f9a5c'), muro = mat('#8f8878');
    const laranja = mat('#d9622b'), azul = mat('#2f7fb8'), vermelho = mat('#c23a34'), amarelo = mat('#e6b43c'), aco = mat('#8d979d'), madeira = mat('#8a6440'), areia = mat('#dcc896'), cal = mat('#efece3'), vidro = mat('#7f9aa3'), betao = mat('#c9c5ba'), luz = mat('#fbf3dc');
    const caixa = (g, x, y, z, a, b, c, m, r = 0) => { const o = peca(new T.BoxGeometry(a, b, c), m, g); o.position.set(x, y + b / 2, z); o.rotation.y = r; return o; };
    const rolo = (g, x, y, z, r1, r2, h, m, n = 8) => { const o = peca(new T.CylinderGeometry(r2, r1, h, n), m, g); o.position.set(x, y + h / 2, z); return o; };
    const em = ([a, b, y], r = 0) => { const [x, z] = xz([a, b]), g = sitio(x, y, z); g.rotation.y = r; return g; };

    // Paredes sem telhado à volta da planta, com os cimos desiguais e as janelas vazias
    const ruina = (planta, alto, janelas) => {
      const q = planta.slice(0, -1).map((p) => [...xz(p), p[2]]), base = Math.min(...q.map((p) => p[2])), n = q.length;
      const lado = Math.sign(q.reduce((s, p, i) => { const b = q[(i + 1) % n]; return s + p[0] * b[1] - b[0] * p[1]; }, 0));
      q.forEach((a, i) => {
        const b = q[(i + 1) % n], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz); if (l < 0.4) return;
        const g = sitio(a[0], base, a[1]); g.rotation.y = Math.atan2(-dz, dx);
        const trocos = Math.max(1, Math.round(l / 3)), fora = -lado, h0 = alto((a[0] + b[0]) / 2, i);
        for (let k = 0; k < trocos; k++) {
          const w = l / trocos, x = (k + 0.5) * w, h = h0 - 0.5 + 0.9 * Math.abs(Math.sin(i * 5.3 + k * 2.7));
          caixa(g, x, -1.5, 0, w + 0.3, h + 1.5, 0.6, (i + k) % 3 ? pedra : velha);
          if (janelas && w > 1.6) for (let y = 1.1; y + 1.6 < h; y += 3.4) caixa(g, x, y, 0, 0.95, 1.5, 0.72, vao);
        }
        caixa(g, l / 2, 0.5, fora * 0.06, l, 0.18, 0.68, clara);
      });
      // Chão de erva por dentro
      const f = new T.Shape(q.map((p) => new T.Vector2(p[0] - q[0][0], -(p[1] - q[0][1])))), chao = peca(new T.ExtrudeGeometry(f, { depth: 1.2, bevelEnabled: false }), erva, sitio(q[0][0], Math.max(...q.map((p) => p[2])) - 1.05, q[0][1]));
      chao.rotation.x = -Math.PI / 2;
      return { q, base };
    };
    const xs = d.casa.map((p) => xz(p)[0]), dir = Math.max(...xs);
    const { q, base } = ruina(d.casa, (x) => (x > dir - 10 ? 7.8 : 4.4), true);
    // O frontão curvo com a janela redonda, por cima da porta grande, na parte alta da casa
    {
      const sul = q.map((a, i) => [a, q[(i + 1) % q.length]]).filter(([a, b]) => Math.abs(b[0] - a[0]) > 6).sort((u, v) => (v[0][1] + v[1][1]) - (u[0][1] + u[1][1]))[0], [a, b] = sul[0][0] < sul[1][0] ? sul : [sul[1], sul[0]];
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]), g = sitio(a[0], base, a[1]); g.rotation.y = Math.atan2(-(b[1] - a[1]), b[0] - a[0]);
      const f = new T.Shape(), c = l - 3.4; f.moveTo(c - 3.2, -1.5); f.lineTo(c + 3.2, -1.5); f.lineTo(c + 3.2, 7.4); f.bezierCurveTo(c + 2.6, 7.4, c + 2.6, 8.4, c + 1.8, 8.5); f.bezierCurveTo(c + 1.4, 9.6, c - 1.4, 9.6, c - 1.8, 8.5); f.bezierCurveTo(c - 2.6, 8.4, c - 2.6, 7.4, c - 3.2, 7.4); f.closePath();
      peca(new T.ExtrudeGeometry(f, { depth: 0.8, bevelEnabled: false, curveSegments: 5 }), pedra, g).position.z = -0.25;
      const frente = 0.58, oculo = peca(new T.CylinderGeometry(0.62, 0.62, 0.12, 14), vao, g); oculo.rotation.x = Math.PI / 2; oculo.position.set(c, 7, frente);
      const aro = peca(new T.TorusGeometry(0.78, 0.13, 5, 16), clara, g); aro.position.set(c, 7, frente);
      caixa(g, c, 0, frente, 1.9, 3, 0.1, porta); caixa(g, c, 3, frente, 2.6, 0.3, 0.3, clara); caixa(g, c, 5.6, frente, 6.4, 0.25, 0.3, clara);
      for (const s of [-1, 1]) { caixa(g, c + s * 2.1, 3.7, frente, 0.9, 1.5, 0.1, vao); caixa(g, c + s * 3.1, -1, frente, 0.45, 8.4, 0.22, clara); }
    }
    ruina(d.anexo, () => 3.4, true);
    // Ervas dentro das paredes
    for (const planta of [d.casa, d.anexo]) { const p = planta.slice(0, -1), m = [0, 1, 2].map((k) => p.reduce((s, v) => s + v[k], 0) / p.length), g = em(m); for (let i = 0; i < 5; i++) { const o = peca(new T.IcosahedronGeometry(0.7 + (i % 3) * 0.25, 0), erva, g); o.position.set(Math.sin(i * 2.4) * 2.4, 0.3, Math.cos(i * 2.4) * 1.8); } }

    // Muros de pedra
    for (const [h, l] of d.muros) for (let i = 1; i < l.length; i++) { const [a, b] = [l[i - 1], l[i]], [x1, z1] = xz(a), [x2, z2] = xz(b); if (Math.hypot(x2 - x1, z2 - z1) < 0.3) continue; barra([x1, a[2] + h / 2 - 0.6, z1], [x2, b[2] + h / 2 - 0.6, z2], 0.5, h + 1.2, muro); }

    // Torre com cobertura, ponte de corda e escorrega
    const torres = (g, k) => {
      for (const [x, c] of [[-2.6 * k, laranja], [2.6 * k, azul]]) { for (const [i, j] of [[-0.8, -0.8], [0.8, -0.8], [0.8, 0.8], [-0.8, 0.8]]) rolo(g, x + i, -0.3, j, 0.07, 0.07, 3.6, aco, 5); caixa(g, x, 1.4, 0, 1.8, 0.12, 1.8, madeira); for (const s of [-0.85, 0.85]) caixa(g, x, 1.5, s, 1.7, 0.7, 0.06, c); const t = peca(new T.ConeGeometry(1.45, 0.9, 4), c === laranja ? vermelho : amarelo, g); t.rotation.y = Math.PI / 4; t.position.set(x, 3.7, 0); }
      caixa(g, 0, 1.4, 0, 3.6 * k, 0.1, 1, madeira); for (const s of [-0.5, 0.5]) caixa(g, 0, 2.1, s, 3.6 * k, 0.07, 0.05, vermelho);
      barra([3.5 * k, 1.5, 0], [6 * k, 0.15, 0], 0.7, 0.08, amarelo, g); barra([-3.5 * k, 1.5, 0], [-4.6 * k, 0, 0], 0.7, 0.08, aco, g);
    };
    const baloicos = (g) => { for (const x of [-1.8, 1.8]) for (const s of [-1, 1]) barra([x, 2.3, 0], [x, -0.1, s], 0.1, 0.1, azul, g); barra([-1.9, 2.3, 0], [1.9, 2.3, 0], 0.1, 0.1, azul, g); for (const x of [-0.8, 0.8]) { for (const s of [-0.22, 0.22]) barra([x + s, 2.3, 0], [x + s + 0.01, 0.55, 0], 0.03, 0.03, aco, g); caixa(g, x, 0.5, 0, 0.55, 0.06, 0.25, vermelho); } };
    d.infantis.forEach((p, i) => { const g = em(p, i * 0.9); if (i === 4) torres(g, 1.1); else if (i === 1) torres(g, 0.75); else if (i % 2) baloicos(g); else { rolo(g, 0, 0, 0, 1.3, 1.3, 0.25, vermelho, 14); rolo(g, 0, 0.2, 0, 0.05, 0.05, 0.8, aco, 5); caixa(g, 2.1, 0, 0, 0.35, 0.9, 0.9, amarelo); } });
    { const g = em(d.areia); rolo(g, 0, -0.3, 0, 3.4, 3.4, 0.5, madeira, 18); rolo(g, 0, 0.02, 0, 3.15, 3.15, 0.22, areia, 18); }
    // Anfiteatro pequeno: três degraus em meia-lua
    { const g = em(d.anfiteatro, Math.PI); for (let i = 0; i < 3; i++) { const r = 3.6 + i * 1.1, o = peca(new T.CylinderGeometry(r, r, 0.4 * (i + 1) + 0.5, 20, 1, false, -Math.PI / 2, Math.PI), i % 2 ? clara : betao, g); o.position.y = (0.4 * (i + 1) - 0.5) / 2 - 0.02 * i; o.scale.setScalar(1); } }

    // Café: pavilhão baixo com vidro à volta
    { const p = d.cafe.slice(0, 4).map((v) => [...xz(v), v[2]]), m = [0, 1, 2].map((k) => p.reduce((s, v) => s + v[k], 0) / 4), l = Math.hypot(p[1][0] - p[0][0], p[1][1] - p[0][1]), w = Math.hypot(p[2][0] - p[1][0], p[2][1] - p[1][1]), g = sitio(m[0], m[2], m[1]); g.rotation.y = Math.atan2(-(p[1][1] - p[0][1]), p[1][0] - p[0][0]); caixa(g, 0, -0.6, 0, l, 3.4, w, cal); caixa(g, 0, 0.5, 0, l * 0.82, 1.9, w + 0.08, vidro); caixa(g, 0, 2.8, 0, l + 1.2, 0.22, w + 1.6, betao); }

    for (const [i, c] of d.bancos.entries()) { const g = em(c, Math.PI / 2 + (i % 2) * Math.PI); caixa(g, 0, 0.4, 0, 1.8, 0.07, 0.46, madeira); caixa(g, 0, 0.6, -0.24, 1.8, 0.32, 0.05, madeira); for (const s of [-0.75, 0.75]) caixa(g, s, -0.1, 0, 0.07, 0.5, 0.44, aco); }
    for (const c of d.candeeiros) { const g = em(c); rolo(g, 0, -0.3, 0, 0.08, 0.05, 5, aco, 6); caixa(g, 0.35, 4.6, 0, 0.9, 0.1, 0.25, luz); }
  });
}
