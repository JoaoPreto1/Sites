// Os carros que andam nas ruas. Quantos são depende da hora e do dia; onde os autocarros vão lentos, formam fila.
import { em } from '/js/pecas.js';
import { carros as quantos } from '/js/movimento.js';

// Por tipo de rua: metros entre carros à hora de ponta e metros por segundo
const RUAS = [[190, 6], [75, 9], [38, 11], [34, 20]], FILA = { 1: [50 / 3, 3], 2: [50 / 6, 0.9] };
const PINTURA = ['#f2f2ef', '#d8dadc', '#9ea4a8', '#3f454b', '#1f2327', '#8f2f2b', '#2d4f77', '#b9b2a2', '#6e767c'], CELA = 14;

// Os pontos de uma rua com a distância desde o início
const linhaDe = (p) => { const s = [0]; for (let i = 1; i < p.length; i++) s.push(s[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); return { p, s }; };

export function trafego(camada, mapa, { geometria, movel, calmo, luz, autocarros }) {
  const { T, cena, xz, chao } = camada, MAX = movel ? 90 : 280;
  const caixa = (l) => { const p = [], n = []; for (const [x, y, z] of l) { const g = new T.BoxGeometry(0.24, 0.3, 0.5).toNonIndexed().translate(x, y, z); p.push(...g.attributes.position.array); n.push(...g.attributes.normal.array); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); return g; };
  const monte = (g, m) => { const o = new T.InstancedMesh(g, m, MAX); o.frustumCulled = false; o.count = 0; o.instanceMatrix.setUsage(T.DynamicDrawUsage); o.userData.reflete = true; cena.add(o); return o; };
  const corpo = monte(geometria, new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }));
  const frente = monte(caixa([[2.1, 0.66, -0.6], [2.1, 0.66, 0.6]]), new T.MeshBasicMaterial({ color: '#fff0c4' })), tras = monte(caixa([[-2.1, 0.72, -0.6], [-2.1, 0.72, 0.6]]), new T.MeshBasicMaterial({ color: '#ff3a28' }));
  const mat = new T.Matrix4(), pos = new T.Vector3(), quat = new T.Quaternion(), esc = new T.Vector3(), eul = new T.Euler(0, 0, 0, 'YZX'), tinta = new T.Color(), sorte = (a) => { const s = Math.sin(a * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
  let visivel = true, feito = null, vagas = [], filas = [], lento = new Set(), relogio, n = 0, emFila = 0;
  const cela = (x, z) => `${Math.floor(x / CELA)},${Math.floor(z / CELA)}`;

  function escolher(x, z, raio, cheio) {
    vagas = []; filas = filas.filter((f) => f.fixa);
    const visto = new Set();
    for (const a of camada.vias()) for (let i = 0; i < a.length;) {
      const m = a[i], tipo = a[i + 1], mao = a[i + 2], j = i + 3; i = j + m * 2;
      let perto = false; for (let k = 0; k < m && !perto; k++) perto = Math.hypot(a[j + k * 2] - x, a[j + k * 2 + 1] - z) < raio;
      if (!perto) continue;
      const pontos = []; for (let k = 0; k < m; k++) pontos.push([a[j + k * 2], a[j + k * 2 + 1]]);
      const id = pontos[0].concat(pontos.at(-1)).map(Math.round).join(); if (visto.has(id)) continue; visto.add(id);
      const c = linhaDe(pontos), total = c.s.at(-1); if (total < 45) continue;
      const [passo, v] = RUAS[tipo], quantas = Math.max(1, Math.floor(total / passo));
      for (const s of mao > 0 ? [1] : mao < 0 ? [-1] : [1, -1]) for (let k = 0; k < quantas; k++) {
        const h = sorte(pontos[0][0] + k * 7.3 + s * 3.1 + pontos[0][1]);
        // Uma rua curta só às vezes tem um carro
        if (h > cheio * Math.min(1, total / passo)) continue;
        vagas.push({ c, total, s0: ((k + 0.5 * sorte(h * 91)) * total) / quantas, sentido: s, v, lado: mao ? 0 : tipo ? 1.9 : 1.3, h: sorte(h * 37) });
      }
    }
    vagas.sort((a, b) => { const d = (q) => Math.hypot(q.c.p[0][0] - x, q.c.p[0][1] - z); return d(a) - d(b); });
  }
  camada.cada.push((mpp) => {
    const ha = visivel && mapa.getZoom() >= 15.4;
    corpo.visible = ha; clearTimeout(relogio);
    if (!ha) { feito = null; n = emFila = 0; frente.visible = tras.visible = false; return; }
    const [cx, cz] = xz(mapa.getCenter().toArray()), rad = (mapa.getBearing() * Math.PI) / 180, raio = Math.min(movel ? 380 : 700, 110 + mpp * Math.max(innerWidth, innerHeight) * 0.85), avanca = raio * 0.35 * Math.sin((mapa.getPitch() * Math.PI) / 180), x = cx + Math.sin(rad) * avanca, z = cz - Math.cos(rad) * avanca;
    const e = luz(), cheio = quantos(e), versao = camada.vias().length;
    if (!feito || Math.hypot(feito.x - x, feito.z - z) > raio * 0.2 || Math.abs(feito.raio / raio - 1) > 0.2 || feito.versao !== versao || Math.abs(feito.cheio - cheio) > 0.04) { escolher(x, z, raio, cheio); feito = { x, z, raio, versao, cheio }; }
    frente.visible = tras.visible = e.escuro || e.nevoeiro > 0 || e.chuva > 1;
    const t = calmo.matches ? 0 : Date.now() / 1000, tam = Math.max(1, Math.min(1.7, mpp * 1.5)), bus = autocarros().filter(([a, b]) => Math.hypot(a - x, b - z) < raio + 20);
    n = 0;
    const por = (c, s, sentido, lado, h, some) => {
      const a = em(c, Math.min(c.s.at(-1), s + 1.6)), b = em(c, Math.max(0, s - 1.6)), dx = (a[0] - b[0]) * sentido, dz = (a[1] - b[1]) * sentido, d = Math.hypot(dx, dz); if (!d) return false;
      const ux = dx / d, uz = dz / d, X = (a[0] + b[0]) / 2 - uz * lado, Z = (a[1] + b[1]) / 2 + ux * lado;
      if (Math.hypot(X - x, Z - z) > raio || (some && lento.has(cela(X, Z))) || bus.some(([p, q]) => Math.hypot(p - X, q - Z) < 9 * tam)) return false;
      const y1 = chao(X + ux * 1.6, Z + uz * 1.6, null, [ux, uz]), y2 = chao(X - ux * 1.6, Z - uz * 1.6, null, [ux, uz]), y = (y1 + y2) / 2; if (y < 0.8) return false;
      // Nas pontas da rua entra e sai devagarinho, para não aparecer de repente
      const ponta = some ? Math.min(1, s / 7, (c.s.at(-1) - s) / 7) : 1; if (ponta < 0.08) return false;
      mat.compose(pos.set(X, y + 0.08, Z), quat.setFromEuler(eul.set(0, Math.atan2(-uz, ux), Math.max(-0.35, Math.min(0.35, Math.atan2(y1 - y2, 3.2))))), esc.setScalar(tam * ponta));
      for (const o of [corpo, frente, tras]) o.setMatrixAt(n, mat);
      corpo.setColorAt(n++, tinta.set(PINTURA[Math.floor(h * 997) % PINTURA.length])); return true;
    };
    // Primeiro as filas, que são o que se mede de verdade
    for (const f of filas) { const [passo, v] = FILA[f.nivel]; for (let s = (t * v) % passo, k = Math.floor((t * v) / passo); s < f.c.s.at(-1) && n < MAX; s += passo, k--) por(f.c, s, 1, 0.4, sorte(k % 50), false); }
    emFila = n;
    for (const q of vagas) { if (n >= MAX) break; const s = (q.s0 + t * q.v) % q.total; por(q.c, q.sentido > 0 ? s : q.total - s, q.sentido, q.lado, q.h, true); }
    for (const o of [corpo, frente, tras]) { o.count = n; o.instanceMatrix.needsUpdate = true; if (o.instanceColor) o.instanceColor.needsUpdate = true; }
    if (n && !calmo.matches && !document.hidden) relogio = setTimeout(() => mapa.triggerRepaint(), movel ? 66 : 33);
  });
  return {
    ver(v) { visivel = v; mapa.triggerRepaint(); },
    zonas(l) {
      filas = l.map((z) => ({ nivel: z.nivel, c: linhaDe(z.pontos.map(xz)), fixa: true })).filter((f) => f.c.s.at(-1) > 8);
      lento = new Set(filas.flatMap((f) => { const sai = []; for (let s = 0; s <= f.c.s.at(-1); s += 6) { const [a, b] = em(f.c, s); for (const i of [-5, 0, 5]) for (const j of [-5, 0, 5]) sai.push(cela(a + i, b + j)); } return sai; }));
      mapa.triggerRepaint();
    },
    quantos: () => ({ andam: n - emFila, fila: emFila }),
  };
}
