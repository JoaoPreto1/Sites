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
    /** Igreja do Marquês (Senhora da Conceição), medida em fotografias de frente: torre dos sinos, torre pequena, fachada recuada entre as duas e escadaria. */
    marques(m, { fora, min, ponto }) {
      const y0 = min - 1.5, g = min, pedra = cor('#d8cfba'), clara = cor('#e4dccb'), sombra = cor('#bfb49b'), telha = cor('#b9684a'), verde = cor('#7f9a7c'), porta = cor('#2f463c'), u = [0.88, 0.475], a = [-u[1], u[0]], meio = [17.3, 8];
      const P = ([i, j]) => ponto([meio[0] + a[0] * i + u[0] * j, meio[1] + a[1] * i + u[1] * j]), V = (i, y, j) => { const q = P([i, j]); return [q[0], g + y, q[1]]; }, n = P([0, 1]), o = P([0, 0]), un = [n[0] - o[0], n[1] - o[1]], an = [-un[1], un[0]];
      const plano = (l, j, c) => { for (let k = 1; k + 1 < l.length; k++) face(m, [V(...l[0], j), V(...l[k], j), V(...l[k + 1], j)].map((p) => p), c, LISO); };
      const caixa = (i1, i2, j1, j2, b, t, c, topo = c) => { const q = [[i1, j1], [i2, j1], [i2, j2], [i1, j2]].map(P); if (area(q) < 0) q.reverse(); bloco(m, q, g + b, g + t, c, topo); };
      // Vão com o arco em degraus, como os da igreja; serve em qualquer parede
      const degraus = ([x, z], dir, nor, y, l, h, c) => { const w = l / 2, p = [[0, 0], [w, 0], [w, h * 0.7], [w * 0.68, h * 0.7], [w * 0.68, h * 0.82], [w * 0.36, h * 0.82], [w * 0.36, h * 0.93], [0, h], [-w * 0.36, h * 0.93], [-w * 0.36, h * 0.82], [-w * 0.68, h * 0.82], [-w * 0.68, h * 0.7], [-w, h * 0.7], [-w, 0], [0, 0]].map(([i, j]) => m.v(x + dir[0] * i + nor[0] * 0.08, y + j, z + dir[1] * i + nor[1] * 0.08, nor[0], 0, nor[1], c, LISO)); for (let i = 1; i + 1 < p.length; i++) m.t(p[0], p[i], p[i + 1]); };
      const vao = (i, j, y, l, h, c) => degraus(P([i, j]), an, un, g + y, l, h, c);

      // Nave: paredes altas com janelas e telhado de duas águas
      muro(m, fora, y0, g + 15.5, pedra, tipos.IGREJA, 1, 5); tampa(m, [fora], g + 15.4, sombra, LISO);
      for (const s of [-1, 1]) face(m, [V(s * 11, 15.5, -0.3), V(s * 11, 15.5, -48), V(0, 23.6, -48), V(0, 23.6, -0.3)], telha, tipos.TELHA);
      face(m, [V(-11, 15.5, -48), V(11, 15.5, -48), V(0, 23.6, -48)], pedra, LISO);

      // Fachada: empena com cumeeira de pedra e cruz
      const F = 0.6, L = 7.2, PISO = 4.2, EMP = [[-L, -1.5], [L, -1.5], [L, 19.6], [0, 25.6], [-L, 19.6]];
      plano(EMP, F, pedra); plano([[-L, 14], [L, 14], [L, 19.6], [0, 25.6], [-L, 19.6]], -0.7, sombra);
      for (const s of [-1, 1]) { face(m, [V(s * L, 19.6, F + 0.35), V(0, 25.8, F + 0.35), V(0, 25.8, -0.8), V(s * L, 19.6, -0.8)], clara, LISO); face(m, [V(s * L, 19.1, F + 0.35), V(0, 25.3, F + 0.35), V(0, 25.8, F + 0.35), V(s * L, 19.6, F + 0.35)], clara, LISO); }
      caixa(-0.55, 0.55, -0.45, 0.45, 25.4, 26.5, clara); { const q = P([0, 0]), b = (e, y1, y2) => bloco(m, [[-e, -0.2], [e, -0.2], [e, 0.2], [-e, 0.2]].map(([i, j]) => [q[0] + an[0] * i - an[1] * j, q[1] + an[1] * i + an[0] * j]), g + y1, g + y2, clara, clara); b(0.25, 26.4, 29.4); b(1.05, 27.7, 28.25); b(0.5, 29.1, 29.5); }
      // Relevo da Senhora entre dois anjos, debaixo da empena
      plano([[-5, 18.7], [-1.2, 18.7], [-1.2, 21.4]], F + 0.1, sombra); plano([[1.2, 18.7], [5, 18.7], [1.2, 21.4]], F + 0.1, sombra); vao(0, F + 0.1, 17.9, 1.9, 4.9, sombra); vao(0, F + 0.3, 18.3, 1, 3.7, clara); for (const s of [-1, 1]) plano([[s * 1.6, 18.9], [s * 4.2, 18.9], [s * 1.7, 20.8]], F + 0.25, clara);
      // Três portas em ogiva com grelha de pedra por cima, e as janelinhas em fila
      for (const i of [-3.75, 0, 3.75]) {
        vao(i, F, PISO, 2.9, 7.1, clara); vao(i, F + 0.06, PISO, 2.5, 6.6, ESCURO); arco(m, P([i, F + 0.12]), an, un, g + PISO, 2.3, 4.3, porta); caixa(i - 0.04, i + 0.04, F + 0.1, F + 0.3, PISO, PISO + 4.1, ESCURO);
        for (const s of [-1, 1]) for (let k = -2; k <= 2; k++) { const c = k * 0.55, q = (t) => [i + c + s * t, PISO + 5.25 + t], ok = [q(-0.62), q(0.62)].map(([x, y]) => [Math.max(i - 1.1, Math.min(i + 1.1, x)), Math.min(y, PISO + 6.5 - Math.abs(x - i) * 1.1)]); face(m, [V(ok[0][0] - 0.05, ok[0][1], F + 0.2), V(ok[0][0] + 0.05, ok[0][1], F + 0.2), V(ok[1][0] + 0.05, ok[1][1], F + 0.2), V(ok[1][0] - 0.05, ok[1][1], F + 0.2)], clara, LISO); }
        plano([[i - 1.45, 13], [i + 1.45, 13], [i + 1.45, 15.4], [i - 1.45, 15.4]], F + 0.08, clara); for (let k = 0; k < 4; k++) vao(i - 1.05 + k * 0.7, F + 0.12, 13.3, 0.46, 1.8, ESCURO);
      }
      // Quatro colunas com um santo em cada, debaixo de um dossel
      for (const i of [-5.65, -1.88, 1.88, 5.65]) {
        caixa(i - 0.3, i + 0.3, F, F + 0.65, -1.5, 10.2, clara); caixa(i - 0.48, i + 0.48, F, F + 1, 10.2, 10.6, sombra); caixa(i - 0.24, i + 0.24, F + 0.2, F + 0.7, 10.6, 12.7, pedra); caixa(i - 0.13, i + 0.13, F + 0.3, F + 0.6, 12.7, 13.1, pedra); caixa(i - 0.45, i + 0.45, F, F + 0.95, 13.5, 14.6, clara);
        const b = [[-0.45, F], [0.45, F], [0.45, F + 0.95], [-0.45, F + 0.95]]; b.forEach(([x, z], k) => { const [x2, z2] = b[(k + 1) % 4]; face(m, [V(i + x, 14.6, z), V(i + x2, 14.6, z2), V(i, 17.2, F + 0.45)], clara, LISO); });
      }
      for (const s of [-1, 1]) vao(s * 6.6, F + 0.05, PISO + 0.6, 0.8, 1.9, ESCURO);

      // Escadaria larga, entre dois muros que descem com ela
      caixa(-L, L, F, 5.2, -1.5, PISO, clara, sombra);
      for (let k = 0; k < 16; k++) caixa(-6.4, 6.4, 5.2 + k * 0.42, 5.2 + (k + 1) * 0.42, -1.5, PISO - (k + 1) * (PISO / 17), sombra, k % 2 ? clara : pedra);
      for (const s of [-1, 1]) { const x = s * 6.4, y = s * 7.1, A = 5, B = 12.3; for (const i of [x, y]) face(m, [V(i, -1.5, A), V(i, -1.5, B), V(i, 1.2, B), V(i, PISO + 1, A)], clara, LISO); face(m, [V(x, PISO + 1, A), V(y, PISO + 1, A), V(y, 1.2, B), V(x, 1.2, B)], pedra, LISO); face(m, [V(x, -1.5, B), V(y, -1.5, B), V(y, 1.2, B), V(x, 1.2, B)], clara, LISO); caixa(Math.min(x, y) - 0.15, Math.max(x, y) + 0.15, B - 0.1, B + 0.9, -1.5, 1.5, clara); }

      // Torres de oito lados
      const lado8 = Math.PI / 8, torre = (i, j, r, h) => {
        const q = P([i, j]), giro = Math.atan2(un[1], un[0]) + lado8, anel = (k) => roda(q, r * k, r * k, 8, giro), ap = Math.cos(lado8), alta = r > 3.5, faces = (f) => { for (let k = 0; k < 8; k++) { const b = giro + lado8 + (k / 8) * Math.PI * 2, d = [Math.cos(b), Math.sin(b)]; f(d, [-d[1], d[0]], (e) => [q[0] + d[0] * r * e * ap, q[1] + d[1] * r * e * ap], k); } };
        muro(m, anel(1.05), y0, g + 1.6, sombra); muro(m, anel(1), g + 1.6, g + h.fuste, pedra);
        // Cachorros que abrem para a sineira
        entre(m, anel(1), g + h.fuste - 2, anel(1.05), g + h.fuste - 1.2, sombra, LISO); entre(m, anel(1.05), g + h.fuste - 1.2, anel(1.2), g + h.fuste - 0.2, sombra, LISO); muro(m, anel(1.24), g + h.fuste - 0.2, g + h.fuste + 0.35, clara); entre(m, anel(1.24), g + h.fuste + 0.35, anel(1.1), g + h.fuste + 0.45, clara, LISO);
        muro(m, anel(1.12), g + h.fuste + 0.3, g + h.sinos, pedra); muro(m, anel(1.22), g + h.sinos - 0.4, g + h.sinos + 0.2, clara); entre(m, anel(1.22), g + h.sinos - 0.4, anel(1.12), g + h.sinos - 0.6, sombra, LISO); entre(m, anel(1.22), g + h.sinos + 0.2, anel(0.7), g + h.sinos + 0.5, sombra, LISO);
        const L8 = 2 * r * Math.sin(lado8), H = h.sinos - h.fuste;
        faces((d, t, em) => { degraus(em(1.12), t, d, g + h.fuste + 0.8, L8 * 0.74, H - 1.5, clara); degraus(em(1.13), t, d, g + h.fuste + 0.8, L8 * 0.58, H - 1.9, ESCURO); if (alta) for (let k = 0; k < 5; k++) { const [x, z] = em(1.16), w = L8 * 0.28, y = g + h.fuste + 1.3 + k * 0.62; face(m, [[x - t[0] * w, y, z - t[1] * w], [x + t[0] * w, y, z + t[1] * w], [x + t[0] * w, y + 0.16, z + t[1] * w], [x - t[0] * w, y + 0.16, z - t[1] * w]], sombra, LISO); } });
        // Janelas do fuste e relógio, só nos lados que se veem da praça
        faces((d, t, em) => { const v = d[0] * un[0] + d[1] * un[1]; if (v < 0.5) return; for (const y of h.janelas) for (const s of alta ? [-0.32, 0.32] : [-0.42, 0, 0.42]) { const [x, z] = em(1), c = [x + t[0] * s, z + t[1] * s]; alta ? degraus(c, t, d, g + y, 0.5, 1.9, ESCURO) : arco(m, c, t, d, g + y, 0.24, 1.9, ESCURO); } if (alta) { const [x, z] = em(1); arco(m, [x, z], t, d, g + 19.5, 0.3, 1.9, ESCURO); if (v > 0.9) { const r1 = roda([0, 0], 0.72, 0.72, 12).map(([i, k]) => [x + t[0] * i + d[0] * 0.1, g + 26 + k, z + t[1] * i + d[1] * 0.1]); for (let k = 1; k < 11; k++) face(m, [r1[0], r1[k], r1[k + 1]], clara, LISO); for (const [i, k] of [[0.06, 0.5], [0.4, 0.06]]) face(m, [[x - t[0] * i + d[0] * 0.14, g + 26 - k * 0.1, z - t[1] * i + d[1] * 0.14], [x + t[0] * i + d[0] * 0.14, g + 26 - k * 0.1, z + t[1] * i + d[1] * 0.14], [x + t[0] * i + d[0] * 0.14, g + 26 + k, z + t[1] * i + d[1] * 0.14], [x - t[0] * i + d[0] * 0.14, g + 26 + k, z - t[1] * i + d[1] * 0.14]], ESCURO, LISO); } } });
        if (alta) {
          // Coroa: um pináculo em cada canto, lanterna que afunila e agulha de escamas verdes
          for (const e of anel(1.14)) { const z = roda(e, 0.36, 0.36, 4, giro), y = g + h.sinos + 0.2; muro(m, z, y, y + 1.1, clara); z.forEach((p, k) => { const s = z[(k + 1) % 4]; face(m, [[p[0], y + 1.1, p[1]], [s[0], y + 1.1, s[1]], [e[0], y + 2.9, e[1]]], clara, LISO); }); }
          faces((d, t, em) => { const [x, z] = em(1.16), w = L8 * 0.42, y = g + h.sinos + 0.2; face(m, [[x - t[0] * w, y, z - t[1] * w], [x + t[0] * w, y, z + t[1] * w], [x, y + 1.7, z]], pedra, LISO); });
          muro(m, anel(0.74), g + h.sinos + 0.3, g + h.sinos + 2.4, pedra); entre(m, anel(0.74), g + h.sinos + 2.4, anel(0.56), g + h.sinos + 2.9, clara, LISO); muro(m, anel(0.54), g + h.sinos + 2.8, g + h.lanterna, pedra); muro(m, anel(0.62), g + h.lanterna - 0.2, g + h.lanterna + 0.2, clara); faces((d, t, em) => degraus(em(0.55), t, d, g + h.sinos + 3, 0.7, h.lanterna - h.sinos - 3.4, sombra));
          const N = 6, sobe = (h.ponta - h.lanterna) / N; for (let k = 0; k < N; k++) { const e = 0.55 * (1 - k / N), f = 0.55 * (1 - (k + 1) / N) + 0.015; entre(m, anel(e), g + h.lanterna + 0.1 + k * sobe, anel(f), g + h.lanterna + 0.1 + (k + 1) * sobe, k % 2 ? verde : cor('#6e8c70'), LISO); }
        } else { const top = g + h.sinos + 0.3; for (const e of anel(1.12)) bloco(m, roda(e, 0.22, 0.22, 4, giro), top, top + 0.8, clara, clara); entre(m, anel(1), top, anel(0.03), g + h.ponta, clara, LISO); }
        cruz(m, q[0], g + h.ponta - 0.3, q[1], an, alta ? 2.4 : 1, ESCURO);
      };
      torre(10.3, 0.9, 3.85, { fuste: 30, sinos: 36.6, lanterna: 41.2, ponta: 46.8, janelas: [7.2, 13.4] }); torre(-10.2, 0.9, 3.4, { fuste: 22.4, sinos: 26, ponta: 31.6, janelas: [6.8, 13] });
      // Os panos de parede que ligam as torres à fachada
      for (const s of [-1, 1]) caixa(Math.min(s * 6.9, s * 11), Math.max(s * 6.9, s * 11), -3, F, -1.5, 19.4, pedra);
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
