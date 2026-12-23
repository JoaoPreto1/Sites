// Pontes, viadutos e passadiços: o tabuleiro segue o traçado verdadeiro e liga às ruas à altura delas.
const CLASSES = { 0: 'viaGrande', 1: 'viaRapida', 2: 'travessas', 3: 'passeio', 4: 'travessas', 5: 'via' };
const ESPESSURA = { 0: 1.5, 1: 1.7, 2: 1.8, 3: 0.45, 4: 1.5, 5: 1.1 };

/** Que tabuleiros há num sítio e a que altura. Os pontos já vêm em metros. */
export function indice(pontes) {
  const CEL = 40, celas = new Map();
  for (const p of pontes) for (let i = 1; i < p.v.length; i++) {
    const [x1, h1, z1] = p.v[i - 1], [x2, h2, z2] = p.v[i], l = Math.hypot(x2 - x1, z2 - z1);
    if (l < 0.01) continue;
    const s = { x1, z1, h1, h2, l, ux: (x2 - x1) / l, uz: (z2 - z1) / l, meia: p.larg / 2 + 1, tipo: p.tipo }, m = s.meia;
    for (let u = Math.floor((Math.min(x1, x2) - m) / CEL); u <= (Math.max(x1, x2) + m) / CEL; u++) for (let v = Math.floor((Math.min(z1, z2) - m) / CEL); v <= (Math.max(z1, z2) + m) / CEL; v++) { const k = `${u},${v}`; (celas.get(k) ?? celas.set(k, []).get(k)).push(s); }
  }
  const carril = (t) => t === 2 || t === 4;
  /** Com uma direção, só contam os tabuleiros que vão para esse lado; com uma altura, o mais perto dela. */
  return (x, z, { y = null, dir = null, trilho = false } = {}) => {
    let melhor = null, nota = Infinity;
    for (const s of celas.get(`${Math.floor(x / CEL)},${Math.floor(z / CEL)}`) ?? []) {
      if (dir && (carril(s.tipo) !== trilho || s.tipo === 3 || Math.abs(dir[0] * s.ux + dir[1] * s.uz) < 0.8)) continue;
      const a = (x - s.x1) * s.ux + (z - s.z1) * s.uz, b = Math.abs((x - s.x1) * s.uz - (z - s.z1) * s.ux);
      if (a < -0.6 || a > s.l + 0.6 || b > s.meia) continue;
      const h = s.h1 + (s.h2 - s.h1) * Math.max(0, Math.min(1, a / s.l)), n = y === null ? b : Math.abs(h - y) * 4 + b;
      if (y !== null && Math.abs(h - y) > 7) continue;
      if (n < nota) { nota = n; melhor = h; }
    }
    return melhor;
  };
}

export function tabuleiros(T, dados, xz) {
  const cores = {}, tinta = (nome) => (cores[nome] ??= new T.MeshBasicMaterial({ color: '#888888', side: T.DoubleSide }));
  const betao = new T.MeshLambertMaterial({ color: '#d3cfc5', side: T.DoubleSide }), pedra = new T.MeshLambertMaterial({ color: '#bdb8ad', side: T.DoubleSide }), aco = new T.MeshLambertMaterial({ color: '#8f9a9f', side: T.DoubleSide });
  const pontes = dados.map(([tipo, larg, c, pil, modelo]) => { const v = []; for (let i = 0; i < c.length; i += 3) { const [x, z] = xz([c[i] / 1e6, c[i + 1] / 1e6]); v.push([x, c[i + 2] / 10, z]); } return { tipo, larg, v, pil, modelo: modelo || null }; });
  const grupos = new Map();
  const juntar = (chave, m, pts) => { const g = grupos.get(chave) ?? grupos.set(chave, new Map()).get(chave), l = g.get(m) ?? g.set(m, []).get(m); for (const p of pts) l.push(p[0], p[1], p[2]); };

  for (const p of pontes) {
    // O tabuleiro da Luiz I é desenhado à mão, com o arco
    if (p.modelo === 'ponte-luiz-i') continue;
    const { v, larg, tipo } = p, chave = p.modelo ?? 'todas', meia = larg / 2, esp = p.modelo === 'ponte-de-sao-joao' ? 7 : p.modelo ? 2.6 : ESPESSURA[tipo], s = [0];
    const lado = v.map((_, i) => {
      if (i) s.push(s[i - 1] + Math.hypot(v[i][0] - v[i - 1][0], v[i][2] - v[i - 1][2]));
      const a = v[Math.max(0, i - 1)], b = v[Math.min(v.length - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[2] - a[2]) || 1;
      return [-(b[2] - a[2]) / d, (b[0] - a[0]) / d];
    });
    const em = (i, d, y) => [v[i][0] + lado[i][0] * d, v[i][1] + y, v[i][2] + lado[i][1] * d];
    const faixa = (m, d1, y1, d2, y2) => { for (let i = 1; i < v.length; i++) { const a = em(i - 1, d1, y1), b = em(i - 1, d2, y2), c = em(i, d2, y2), e = em(i, d1, y1); juntar(chave, m, [a, b, c, a, c, e]); } };
    const corpo = tipo === 3 ? aco : betao, passeio = tipo === 0 || tipo === 5 ? Math.min(1.5, larg * 0.14) : tipo === 1 ? 0.6 : 0.5;
    faixa(tinta(CLASSES[tipo]), -meia + passeio, 0.1, meia - passeio, 0.1);
    for (const l of [-1, 1]) {
      if (tipo !== 3) faixa(tipo === 1 || tipo === 2 || tipo === 4 ? betao : tinta('passeio'), l * (meia - passeio), 0.2, l * meia, 0.2);
      faixa(corpo, l * meia, tipo === 2 || tipo === 4 ? 0.5 : 1.05, l * meia, tipo === 3 ? -esp : -0.5);
      if (tipo !== 3) { faixa(corpo, l * meia, -0.5, l * meia * 0.72, -esp); }
      if (tipo === 2 || tipo === 4) faixa(tinta('carril'), l * 0.72 - 0.09, 0.26, l * 0.72 + 0.09, 0.26);
      if (tipo === 1) faixa(tinta('traco'), l * (meia - passeio - 0.55) - 0.09, 0.16, l * (meia - passeio - 0.55) + 0.09, 0.16);
    }
    faixa(corpo, -meia * (tipo === 3 ? 1 : 0.72), -esp, meia * (tipo === 3 ? 1 : 0.72), -esp);
    // Traços entre as vias, de 3 em 3 metros
    if (tipo < 2) {
      const vias = Math.max(2, Math.round((larg - passeio * 2) / 3.5)), tot = s.at(-1);
      let i = 1;
      for (let a = 2; a + 3 < tot; a += 9) {
        while (s[i] < a) i++;
        if (a + 3 > s[i]) continue;
        const ponto = (q, d) => { const t = (q - s[i - 1]) / (s[i] - s[i - 1]), e = em(i - 1, d, 0.16), f = em(i, d, 0.16); return e.map((k, n) => k + (f[n] - k) * t); };
        for (let k = 1; k < vias; k++) { const d = -meia + passeio + ((larg - passeio * 2) * k) / vias, q = [ponto(a, d - 0.08), ponto(a, d + 0.08), ponto(a + 3, d + 0.08), ponto(a + 3, d - 0.08)]; juntar(chave, tinta('traco'), [q[0], q[1], q[2], q[0], q[2], q[3]]); }
      }
    }
    for (let k = 0; k < p.pil.length; k += 2) {
      const i = p.pil[k], y2 = v[i][1] - esp + 0.2, y1 = p.pil[k + 1] / 10 - 1.5, [nx, nz] = lado[i], grosso = p.modelo === 'ponte-de-sao-joao', a = tipo === 3 ? 0.25 : grosso ? 3.6 : larg * 0.24, b = tipo === 3 ? 0.25 : grosso ? 4 : 0.75;
      const q = [[-a, -b], [a, -b], [a, b], [-a, b]].map(([m, n]) => [v[i][0] + nx * m + nz * n, v[i][2] + nz * m - nx * n]);
      for (let j = 0; j < 4; j++) { const e = q[j], f = q[(j + 1) % 4]; juntar(chave, tipo === 3 ? aco : pedra, [[e[0], y1, e[1]], [f[0], y1, f[1]], [f[0], y2, f[1]], [e[0], y1, e[1]], [f[0], y2, f[1]], [e[0], y2, e[1]]]); }
    }
  }
  const malhas = new Map([...grupos].map(([chave, por]) => {
    const g = new T.Group(); g.userData.sombra = true;
    for (const [m, l] of por) { const o = new T.BufferGeometry(); o.setAttribute('position', new T.Float32BufferAttribute(l, 3)); o.computeVertexNormals(); g.add(new T.Mesh(o, m)); }
    return [chave, g];
  }));
  return { malhas, altura: indice(pontes), pintar(p) { for (const [n, m] of Object.entries(cores)) if (p[n]) m.color.set(p[n]); } };
}
