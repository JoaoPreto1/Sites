// Desenhos próprios de edifícios que se reconhecem de longe, levantados sobre a planta verdadeira.
// Correm no mesmo processo das casas, por isso saem na mesma malha e não custam nada a mais ao telemóvel.
export function obras({ face, tampa, bloco, area, cor, tipos }) {
  const { CEGA, LISO, LAJE, VIDRO, CHAPA, VIDRACA, FITAS, parede } = tipos, BRANCO = cor('#f3f1ea'), ESCURO = cor('#3d474d');
  const centro = (r) => [r.reduce((t, p) => t + p[0], 0) / r.length, r.reduce((t, p) => t + p[1], 0) / r.length];
  // Contorno mais pequeno (d negativo) ou maior, com os mesmos cantos
  const folga = (p, d) => {
    const l = area(p) > 0 ? 1 : -1, n = p.length;
    return p.map(([x, z], i) => {
      const [ax, az] = p[(i + n - 1) % n], [bx, bz] = p[(i + 1) % n], u = Math.hypot(x - ax, z - az) || 1, v = Math.hypot(bx - x, bz - z) || 1;
      const a = [((z - az) / u) * l, (-(x - ax) / u) * l], b = [((bz - z) / v) * l, (-(bx - x) / v) * l], c = Math.max(0.5, 1 + a[0] * b[0] + a[1] * b[1]);
      return [x + ((a[0] + b[0]) / c) * d, z + ((a[1] + b[1]) / c) * d];
    });
  };
  // Parede à volta de um contorno; sem fachada fica lisa
  const muro = (m, r, y1, y2, c, fachada = null, andares = 1, vao = 3) => {
    for (let i = 0; i < r.length; i++) {
      const p = r[i], q = r[(i + 1) % r.length], dx = q[0] - p[0], dz = q[1] - p[1], l = Math.hypot(dx, dz);
      if (l < 0.05) continue;
      const n = [dz / l, 0, -dx / l], v = Math.max(1, Math.round(l / vao)), t = fachada === null ? CEGA : parede(fachada), u = i * 37;
      const a = [m.v(p[0], y1, p[1], ...n, c, t, u, 0), m.v(q[0], y1, q[1], ...n, c, t, u + v, 0), m.v(q[0], y2, q[1], ...n, c, t, u + v, andares), m.v(p[0], y2, p[1], ...n, c, t, u, andares)];
      m.t(a[0], a[1], a[2]); m.t(a[0], a[2], a[3]);
    }
  };
  // Superfície entre dois contornos com o mesmo número de cantos
  const entre = (m, a, y1, b, y2, c, t) => a.forEach((p, i) => { const j = (i + 1) % a.length; face(m, [[p[0], y1, p[1]], [a[j][0], y1, a[j][1]], [b[j][0], y2, b[j][1]], [b[i][0], y2, b[i][1]]], c, t); });
  const roda = (c, rx, rz, n, giro = 0) => Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2, x = Math.cos(a) * rx, z = Math.sin(a) * rz; return [c[0] + x * Math.cos(giro) - z * Math.sin(giro), c[1] + x * Math.sin(giro) + z * Math.cos(giro)]; });
  const cupula = (m, c, rx, rz, y, h, tom, t, n = 24, aneis = 6, giro = 0) => { for (let k = 0; k < aneis; k++) { const a = (k / aneis) * Math.PI / 2, b = ((k + 1) / aneis) * Math.PI / 2; entre(m, roda(c, rx * Math.cos(a), rz * Math.cos(a), n, giro), y + h * Math.sin(a), roda(c, rx * Math.max(0.02, Math.cos(b)), rz * Math.max(0.02, Math.cos(b)), n, giro), y + h * Math.sin(b), tom, t); } };

  // Triângulo ou quadrado virado para a direção n, para portas, janelas e frontões
  const cruz = (m, x, y, z, a, h, c) => { const b = (e, y1, y2) => bloco(m, [[-e, -0.16], [e, -0.16], [e, 0.16], [-e, 0.16]].map(([i, j]) => [x + a[0] * i - a[1] * j, z + a[1] * i + a[0] * j]), y1, y2, c, c); b(0.16, y, y + h); b(h * 0.3, y + h * 0.58, y + h * 0.58 + 0.34); };
  // Porta ou janela em arco, encostada à parede: meio, direção da parede, normal para fora
  const arco = (m, [x, z], a, n, y, larg, alto, c, t = LISO) => { const r = larg / 2, pts = [[-r, 0], [r, 0], [r, alto - r]]; for (let i = 1; i < 6; i++) { const g = (i / 6) * Math.PI; pts.push([Math.cos(g) * r, alto - r + Math.sin(g) * r]); } pts.push([-r, alto - r]); const w = pts.map(([i, j]) => m.v(x + a[0] * i + n[0] * 0.07, y + j, z + a[1] * i + n[1] * 0.07, n[0], 0, n[1], c, t)); for (let i = 1; i + 1 < w.length; i++) m.t(w[0], w[i], w[i + 1]); };
  /** Torre sineira: fuste, cornija, sinos e remate. */
  const sineira = (m, c, a, lado, y0, y1, tom, remate, telhado) => {
    const q = (e) => { const r = [[-e, -e], [e, -e], [e, e], [-e, e]].map(([i, j]) => [c[0] + a[0] * i - a[1] * j, c[1] + a[1] * i + a[0] * j]); return area(r) < 0 ? r.reverse() : r; }, e = lado / 2, h = Math.min(5.2, lado * 1.15), ys = y1 - h, pedra = cor('#b9ad95');
    bloco(m, q(e), y0, y1, tom, tom); bloco(m, q(e + 0.22), ys - 0.6, ys - 0.2, pedra, pedra); bloco(m, q(e + 0.3), y1 - 0.2, y1 + 0.35, pedra, pedra);
    for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const n = [a[0] * i - a[1] * j, a[1] * i + a[0] * j]; arco(m, [c[0] + n[0] * e, c[1] + n[1] * e], [-n[1], n[0]], n, ys + 0.3, lado * 0.42, h - 1, ESCURO); }
    const p = q(e * 0.94), top = y1 + 0.35, alto = lado * (remate ? 0.62 : 1.15);
    if (remate) cupula(m, c, e * 0.86, e * 0.86, top, alto, telhado, LISO, 8, 3, Math.atan2(a[1], a[0]) + Math.PI / 8); else for (let i = 0; i < 4; i++) { const u = p[i], v = p[(i + 1) % 4]; face(m, [[u[0], top, u[1]], [v[0], top, v[1]], [c[0], top + alto, c[1]]], telhado, LISO); }
    cruz(m, c[0], top + alto - 0.2, c[1], a, 1.9, ESCURO);
  };

  return {
    /** Igrejas sem desenho próprio: frontão com cruz, porta em arco e torre do lado da rua. */
    igreja(m, { centro: c, u, larg, y0, topo, bico, tom, torres, alto, remate, telhado, sorte }) {
      const a = [-u[1], u[0]], em = (i, j) => [c[0] + a[0] * i + u[0] * j, c[1] + a[1] * i + u[1] * j], w = larg / 2, pedra = cor('#b9ad95');
      if (larg > 3.5) {
        const p = (i, y, j) => { const [x, z] = em(i, j); return [x, y, z]; }, F = 0.35, T = -0.6;
        const linha = [[-w, topo - 0.2], [w, topo - 0.2], [w, topo + 0.5], [0, bico + 0.7], [-w, topo + 0.5]];
        for (const j of [F, T]) face(m, linha.map(([i, y]) => p(i, y, j)), tom, LISO); face(m, [p(-w, y0, F), p(w, y0, F), p(w, topo, F), p(-w, topo, F)], tom, LISO);
        for (const s of [-1, 1]) { face(m, [p(s * w, topo + 0.5, F + 0.15), p(0, bico + 0.95, F + 0.15), p(0, bico + 0.95, T - 0.1), p(s * w, topo + 0.5, T - 0.1)], pedra, LISO); face(m, [p(s * w, y0, F), p(s * w, y0, T), p(s * w, topo + 0.5, T), p(s * w, topo + 0.5, F)], pedra, LISO); }
        const h = topo - y0 - 1.5, fr = em(0, F); arco(m, fr, a, u, y0 + 1.5, Math.min(2.6, larg * 0.24), Math.min(4.4, h * 0.6), cor('#5b4332')); if (h > 5.5) arco(m, fr, a, u, y0 + 1.5 + h * 0.68, Math.min(1.8, larg * 0.16), Math.min(2.4, h * 0.26), ESCURO);
        if (larg > 9 && h > 5.5) for (const s of [-1, 1]) arco(m, em(s * w * 0.55, F), a, u, y0 + 1.5 + h * 0.62, 1.1, Math.min(2.2, h * 0.26), ESCURO);
        cruz(m, ...((q) => [q[0], bico + 0.8, q[1]])(em(0, -0.1)), a, 1.7, pedra);
      }
      const lado = Math.max(3, Math.min(5.4, larg * 0.3));
      for (const s of torres) sineira(m, em(s * (w - (torres.length > 1 ? 0 : sorte * lado * 0.3)), -lado / 2 + 0.6), a, lado, y0, topo + alto, tom, remate, telhado);
    },
    /** Igreja do Marquês (Senhora da Conceição): torre alta de agulha verde, torre pequena, frontão e escadaria. */
    marques(m, { fora, min, ponto }) {
      const y0 = min - 1.5, chao = min, pedra = cor('#d6cab0'), sombra = cor('#b8ab90'), verde = cor('#5f7d66'), porta = cor('#33483d'), u = [0.88, 0.475], a = [-u[1], u[0]], meio = [17.3, 8], P = ([i, j]) => ponto([meio[0] + a[0] * i + u[0] * j, meio[1] + a[1] * i + u[1] * j]), V = (i, y, j) => { const q = P([i, j]); return [q[0], y, q[1]]; };
      muro(m, fora, y0, chao + 14, pedra, tipos.IGREJA, 1, 5); tampa(m, [fora], chao + 13.9, sombra, LISO);
      // Nave: telhado de duas águas e o frontão da entrada
      const beira = chao + 14, cume = chao + 21.5, W = 11;
      for (const s of [-1, 1]) face(m, [V(s * W, beira, 0), V(s * W, beira, -48), V(0, cume, -48), V(0, cume, 0)], cor('#b9684a'), tipos.TELHA);
      face(m, [V(-W, beira, -48), V(W, beira, -48), V(0, cume, -48)], pedra, LISO);
      face(m, [V(-9, y0, 0.6), V(9, y0, 0.6), V(9, chao + 17, 0.6), V(-9, chao + 17, 0.6)], pedra, LISO); face(m, [V(-9, chao + 17, 0.6), V(9, chao + 17, 0.6), V(0, chao + 24, 0.6)], pedra, LISO); face(m, [V(-9, beira, -0.4), V(9, beira, -0.4), V(9, chao + 17, -0.4), V(0, chao + 24, -0.4), V(-9, chao + 17, -0.4)], sombra, LISO);
      for (const s of [-1, 1]) face(m, [V(s * 9.2, chao + 17, 0.9), V(0, chao + 24.3, 0.9), V(0, chao + 24.3, -0.6), V(s * 9.2, chao + 17, -0.6)], sombra, LISO);
      const n = P([0, 1]), o = P([0, 0]), un = [n[0] - o[0], n[1] - o[1]], an = [-un[1], un[0]];
      cruz(m, o[0], chao + 24, o[1], an, 3.4, pedra);
      face(m, [V(-5.5, chao + 18, 0.7), V(5.5, chao + 18, 0.7), V(0, chao + 22, 0.7)], sombra, LISO);
      for (const i of [-4.3, 0, 4.3]) { arco(m, P([i, 0.65]), an, un, chao + 2.6, 2.9, 5.2, sombra); arco(m, P([i, 0.75]), an, un, chao + 2.6, 2.3, 3.7, porta); for (const k of [-1, 0, 1]) arco(m, P([i + k * 0.9, 0.65]), an, un, chao + 12.2, 0.6, 1.7, ESCURO); }
      for (const i of [-6.4, -2.15, 2.15, 6.4]) bloco(m, [[-0.35, 0.5], [0.35, 0.5], [0.35, 1.3], [-0.35, 1.3]].map(([x, z]) => P([i + x, z])), y0, chao + 14.5, sombra, sombra);
      // Escadaria
      for (let k = 0; k < 7; k++) { const q = [[-7.4, 0.6], [7.4, 0.6], [7.4, 2.4 + k * 0.95], [-7.4, 2.4 + k * 0.95]].map(P); if (area(q) < 0) q.reverse(); bloco(m, q, y0, chao + 2.6 - k * 0.37, sombra, cor('#c9bfa8')); }
      // Torres de oito lados, com sinos, coroa de pináculos e agulha
      const torre = (c, r, fuste, sinos, agulha, ponta, tom) => {
        const q = ponto(c), g = Math.PI / 8, anel = (k) => roda(q, r * k, r * k, 8, g), larg = r * 0.765;
        muro(m, anel(1), y0, chao + fuste, pedra); entre(m, anel(1), chao + fuste - 1.4, anel(1.17), chao + fuste, sombra, LISO); muro(m, anel(1.17), chao + fuste, chao + sinos, pedra); entre(m, anel(1.17), chao + sinos, anel(1.28), chao + sinos + 0.4, sombra, LISO); entre(m, anel(1.28), chao + sinos + 0.4, anel(0.82), chao + sinos + 0.5, sombra, LISO);
        for (let i = 0; i < 8; i++) { const b = (i / 8) * Math.PI * 2 + g * 2, d = [Math.cos(b), Math.sin(b)], ap = r * 1.17 * Math.cos(g); arco(m, [q[0] + d[0] * ap, q[1] + d[1] * ap], [-d[1], d[0]], d, chao + fuste + 0.6, larg * 0.62, sinos - fuste - 1.2, ESCURO); if (r > 4) { const e = roda(q, r * 1.15, r * 1.15, 8, g)[i], z = roda(e, 0.42, 0.42, 4, 0), t = chao + sinos + 0.4; for (let k = 0; k < 4; k++) face(m, [[z[k][0], t, z[k][1]], [z[(k + 1) % 4][0], t, z[(k + 1) % 4][1]], [e[0], t + 2.6, e[1]]], pedra, LISO); } }
        const base = chao + sinos + 0.5; if (agulha > sinos + 1) entre(m, anel(0.82), base, anel(0.5), chao + agulha, pedra, LISO); entre(m, anel(agulha > sinos + 1 ? 0.5 : 1.05), agulha > sinos + 1 ? chao + agulha : base, anel(0.03), chao + ponta, tom, LISO);
        cruz(m, q[0], chao + ponta - 0.3, q[1], an, r > 4 ? 2.2 : 1.2, ESCURO);
      };
      torre([13.2, 17.3], 4.5, 30, 37, 41, 48, verde); torre([22.8, -0.5], 3.3, 20, 23, 23, 29, pedra);
    },
    /** Terminal de Cruzeiros: fitas brancas que se enrolam à volta de um corpo de vidro. */
    cruzeiros(m, { fora, min }) {
      const c = centro(fora), y0 = min - 1.5, passos = [[1, 0, 0, 9], [0.93, 3, -1.5, 9], [0.86, 5, -4, 8], [0.7, 8, -7, 7]];
      let y = y0;
      const forma = (e, dx, dz, d = 0) => folga(fora.map(([x, z]) => [c[0] + (x - c[0]) * e + dx, c[1] + (z - c[1]) * e + dz]), d);
      for (const [e, dx, dz, h] of passos) {
        muro(m, forma(e, dx, dz, -2.2), y, y + h, cor('#6d858f'), VIDRACA, 2, 3);
        const largo = forma(e, dx, dz, 1.2);
        muro(m, largo, y + h - 3, y + h + 0.6, BRANCO); entre(m, largo, y + h - 3, forma(e, dx, dz, -2.2), y + h - 3, BRANCO, LISO);
        tampa(m, [largo], y + h, cor('#e6e4dc'), LISO); y += h;
      }
      // As fitas sobem de um piso para o outro
      for (let f = 0; f < 3; f++) for (let i = 0; i < 26; i++) {
        const em = (k) => { const t = k / 26, a = f * 2.1 + t * Math.PI * 1.5, n = fora.length, u = ((a / (Math.PI * 2)) * n + n * 2) % n, j = Math.floor(u), s = u - j, e = 1.05 - t * 0.12; const p = fora[j], q = fora[(j + 1) % n]; return [c[0] + (p[0] + (q[0] - p[0]) * s - c[0]) * e + t * 4, y0 + 3 + f * 8 + t * 9, c[1] + (p[1] + (q[1] - p[1]) * s - c[1]) * e - t * 3]; };
        const a = em(i), b = em(i + 1); face(m, [a, b, [b[0], b[1] + 2.6, b[2]], [a[0], a[1] + 2.6, a[2]]], BRANCO, LISO);
      }
    },
    /** Mercado do Bom Sucesso: base de pedra e uma nave de vidro encurvada por cima. */
    bomsucesso(m, { fora, aneis, min, piso, fachada, ponto }) {
      const y0 = min - 1.5, y1 = piso + 7.5;
      muro(m, fora, y0, y1, fachada, FITAS, 2, 5); tampa(m, aneis, y1, cor('#cfccc2'), LAJE);
      // Os dois lados compridos da nave, de topo a topo (metros a partir do meio do mercado)
      const E = [[-12.7, -53.7], [-21.2, -15.4], [-21.8, -8.7], [-21.7, -2.1], [-20.8, 4.5], [-19.2, 11], [-16.7, 17.3], [-13.5, 23.3], [-9.7, 28.9], [-5.2, 33.9], [24.4, 59.9]].map(ponto), D = [[13.8, -47.8], [5.3, -9.5], [5, -7.5], [5, -5.6], [5.3, -1.6], [6, 2.3], [7.5, 6.5], [8.6, 8.6], [9.7, 10.5], [12.4, 14], [41.9, 40]].map(ponto);
      const N = 10, H = 15, vidro = cor('#c3d2d6'), em = (i, k) => { const a = (k / N) * Math.PI, t = (1 - Math.cos(a)) / 2; return [E[i][0] + (D[i][0] - E[i][0]) * t, y1 + 1 + Math.sin(a) ** 0.8 * H, E[i][1] + (D[i][1] - E[i][1]) * t]; };
      for (let i = 0; i + 1 < E.length; i++) for (let k = 0; k < N; k++) face(m, [em(i, k), em(i + 1, k), em(i + 1, k + 1), em(i, k + 1)], k > 3 && k < 6 ? BRANCO : vidro, k > 3 && k < 6 ? CHAPA : VIDRO);
      for (const i of [0, E.length - 1]) for (let k = 0; k < N; k++) { const a = em(i, k), b = em(i, k + 1); face(m, [[a[0], y1, a[2]], [b[0], y1, b[2]], b, a], BRANCO, LISO); }
      // Pala às ondas da entrada, em pilares finos
      const [a, b] = [ponto([-34, 1]), ponto([-24.6, 29])], dx = (b[0] - a[0]) / 5, dz = (b[1] - a[1]) / 5, l = Math.hypot(dx, dz), nx = -dz / l * 5.5, nz = dx / l * 5.5, amarelo = cor('#e9d58a');
      for (let i = 0; i < 5; i++) for (let k = 0; k < 4; k++) { const q = (j) => { const t = j / 4; return [a[0] + dx * (i + t), y1 + 0.4 + Math.sin(t * Math.PI) * 1.8, a[1] + dz * (i + t)]; }, u = q(k), v = q(k + 1); face(m, [[u[0] - nx, u[1], u[2] - nz], [v[0] - nx, v[1], v[2] - nz], [v[0] + nx, v[1], v[2] + nz], [u[0] + nx, u[1], u[2] + nz]], amarelo, LISO); }
      for (let i = 0; i <= 5; i++) { const x = a[0] + dx * i, z = a[1] + dz * i; bloco(m, [[-0.2, -0.2], [0.2, -0.2], [0.2, 0.2], [-0.2, 0.2]].map(([q, s]) => [x + nx * 0.85 + q, z + nz * 0.85 + s]), y0, y1 + 0.6, BRANCO, BRANCO); }
    },
    /** El Corte Inglés: caixa de vidro verde com uma grelha que sobe acima do telhado. */
    corte(m, { fora, aneis, min, topo, fachada }) {
      const alto = topo - min, baixo = min + alto * 0.2;
      muro(m, fora, min - 1.5, baixo, cor('#c9ccca'), FITAS, 2, 7);
      const fole = folga(fora, 1.6); muro(m, fole, baixo, topo + 5, fachada, VIDRACA, 8, 3.2); entre(m, fole, baixo, fora, baixo, BRANCO, LISO);
      muro(m, folga(fora, 1.9), topo - alto * 0.33, topo - alto * 0.33 + 1.1, BRANCO); muro(m, folga(fora, 1), topo, topo + 5, cor('#8fb8ac'));
      tampa(m, aneis, topo, cor('#b9bcb8'), LAJE);
    },
    /** Silo Auto: garagem redonda, com as lajes à vista e a rampa no meio. */
    silo(m, { fora, min, topo, fachada }) {
      const c = centro(fora), R = Math.max(...fora.map((p) => Math.hypot(p[0] - c[0], p[1] - c[1]))), n = 9, h = (topo - min) / n;
      const r = roda(c, R - 1.4, R - 1.4, 30), f = roda(c, R, R, 30);
      muro(m, r, min - 1.5, topo, cor('#5d625f'), tipos.PARQUE, n, 6);
      for (let i = 1; i <= n; i++) { const y = min + i * h; muro(m, f, y - 0.5, y + 0.75, fachada); entre(m, f, y - 0.5, r, y - 0.5, cor('#8d8a82'), LISO); }
      tampa(m, [f], topo, cor('#a6a59f'), tipos.LUGARES); muro(m, roda(c, 7, 7, 18), topo, topo + 4, fachada); tampa(m, [roda(c, 7, 7, 18)], topo + 4, cor('#bdbab1'), LISO);
      for (let i = 0; i < 30; i += 2) { const [x, z] = r[i], u = (x - c[0]) / R, v = (z - c[1]) / R; bloco(m, [[0, -0.35], [1.6, -0.35], [1.6, 0.35], [0, 0.35]].map(([a, b]) => [x + u * a - v * b, z + v * a + u * b]), min - 1.5, topo, fachada, fachada); }
    },
    /** Planetário: corpo baixo com a cúpula branca ao meio. */
    planetario(m, { fora, aneis, min, topo, fachada }) {
      muro(m, fora, min - 1.5, topo, fachada, FITAS, 1, 5); tampa(m, aneis, topo - 0.4, cor('#c9c6bd'), LAJE);
      const c = centro(fora); muro(m, roda(c, 12.5, 12.5, 24), topo - 0.5, topo + 1.6, BRANCO); cupula(m, c, 12, 12, topo + 1.6, 9, cor('#eef0ee'), CHAPA);
    },
    /** Alameda: em cima da caixa de pedra, o óculo de vidro do átrio. */
    oval(m, { fora, topo, u }) { const c = centro(fora), g = Math.atan2(u[1], u[0]); muro(m, roda(c, 27, 16, 28, g), topo - 0.7, topo + 1.6, BRANCO); cupula(m, c, 25.5, 14.5, topo + 1.4, 5, cor('#a9c2cb'), VIDRO, 28, 4, g); },
  };
}
