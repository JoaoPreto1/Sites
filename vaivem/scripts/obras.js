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

  return {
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
