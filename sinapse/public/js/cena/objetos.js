// O objeto por baixo do ecrã de cada zona. Todos cabem em x de -1,7 a 1,7 e y de -0,12 a 0,85.
import { BufferAttribute, BufferGeometry } from '/vendor/three.min.js';
import { ponte } from './ponte.js';

const TAU = Math.PI * 2;
class Peca {
  p = []; n = []; i = [];
  // superfície dada por uma função de (u, v), com as normais tiradas da própria forma
  sup(f, nu, nv) {
    const b = this.p.length / 3, e = 1e-3;
    for (let a = 0; a <= nu; a++) for (let c = 0; c <= nv; c++) {
      const u = a / nu, v = c / nv, o = f(u, v), u1 = Math.min(1 - e, u), v1 = Math.min(1 - e, v), q = f(u1, v1), x = f(u1 + e, v1), y = f(u1, v1 + e);
      const s = x.map((t, k) => t - q[k]), t = y.map((w, k) => w - q[k]);
      const m = [s[1] * t[2] - s[2] * t[1], s[2] * t[0] - s[0] * t[2], s[0] * t[1] - s[1] * t[0]], l = Math.hypot(...m) || 1;
      this.p.push(...o); this.n.push(m[0] / l, m[1] / l, m[2] / l);
      if (a < nu && c < nv) { const k = b + a * (nv + 1) + c; this.i.push(k, k + 1, k + nv + 1, k + 1, k + nv + 2, k + nv + 1); }
    }
    return this;
  }
  // perfil [raio, altura] à volta de um eixo
  torno(perfil, [x, y, z], { eixo = 'y', lados = 28, onda = 0, inclina = 0 } = {}) {
    const n = perfil.length - 1, ci = Math.cos(inclina), si = Math.sin(inclina);
    for (let k = 0; k < n; k++) {
      const [r0, h0] = perfil[k], [r1, h1] = perfil[k + 1];
      this.sup((u, v) => {
        const r = (r0 + (r1 - r0) * u) * (1 + onda * Math.cos(v * TAU * 12)), h = h0 + (h1 - h0) * u, a = Math.cos(v * TAU) * r, b = Math.sin(v * TAU) * r;
        const [X, Y, Z] = eixo === 'y' ? [a, h, b] : [h, a, b];
        return [x + X, y + Y * ci + Z * si, z - Y * si + Z * ci];
      }, 1, lados);
    }
    return this;
  }
  bola(c, r, achata = 1) { return this.sup((u, v) => [c[0] + r * Math.sin(u * Math.PI) * Math.cos(v * TAU), c[1] + r * achata * Math.cos(u * Math.PI), c[2] + r * Math.sin(u * Math.PI) * Math.sin(v * TAU)], 20, 30); }
  anel([x, y, z], rx, rz, g, incl = 0) { return this.sup((u, v) => { const a = u * TAU, b = v * TAU, X = Math.cos(a) * (rx + Math.cos(b) * g), Z = Math.sin(a) * (rz + Math.cos(b) * g), Y = Math.sin(b) * g; return [x + X, y + Y * Math.cos(incl) + Z * Math.sin(incl), z - Y * Math.sin(incl) + Z * Math.cos(incl)]; }, 90, 8); }
  vara(a, b, g) { const d = b.map((t, k) => t - a[k]), l = Math.hypot(...d), t = d.map((x) => x / l), w = Math.abs(t[1]) < 0.9 ? [-t[2], 0, t[0]] : [1, 0, 0], m = Math.hypot(...w), U = w.map((x) => x / m), V = [t[1] * U[2] - t[2] * U[1], t[2] * U[0] - t[0] * U[2], t[0] * U[1] - t[1] * U[0]]; return this.sup((u, v) => a.map((x, k) => x + d[k] * u + g * (Math.cos(v * TAU) * U[k] + Math.sin(v * TAU) * V[k])), 1, 10); }
  caixa([x, y, z], [a, h, p]) { for (const [f] of [[(u, v) => [(u - 0.5) * a, h / 2, (v - 0.5) * p]], [(u, v) => [(u - 0.5) * a, -h / 2, (v - 0.5) * p]], [(u, v) => [(u - 0.5) * a, (v - 0.5) * h, p / 2]], [(u, v) => [a / 2, (u - 0.5) * h, (v - 0.5) * p]], [(u, v) => [-a / 2, (u - 0.5) * h, (v - 0.5) * p]]]) this.sup((u, v) => { const q = f(u, v); return [x + q[0], y + q[1], z + q[2]]; }, 1, 1); return this; }
  fim() {
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(new Float32Array(this.p), 3));
    g.setAttribute('normal', new BufferAttribute(new Float32Array(this.n), 3));
    g.setIndex(new BufferAttribute(new Uint32Array(this.i), 1));
    return g;
  }
}

function xadrez() {
  const q = new Peca().caixa([0, 0.82, 0], [3.4, 0.05, 0.34]);
  const pe = [[0, -0.1], [0.17, -0.1], [0.17, -0.05], [0.13, 0], [0.09, 0.05]];
  const peao = [...pe, [0.055, 0.2], [0.1, 0.23], [0.05, 0.26]], alta = [...pe, [0.06, 0.38], [0.12, 0.42], [0.06, 0.45]];
  [-1.5, -1.05, -0.62, -0.21, 0.21, 0.62, 1.05, 1.5].forEach((x, i) => {
    const c = [x, 0, 0];
    if (i === 0 || i === 7) q.torno(peao, c).bola([x, 0.34, 0], 0.1);
    if (i === 1 || i === 6) q.torno([...pe, [0.075, 0.36], [0.13, 0.4], [0.13, 0.55], [0.09, 0.55], [0.09, 0.5], [0, 0.5]], c);
    if (i === 2 || i === 5) q.torno(alta, c).bola([x, 0.54, 0], 0.09, 1.35).bola([x, 0.68, 0], 0.03);
    if (i === 3) q.torno([...alta, [0.13, 0.64], [0.05, 0.67], [0, 0.67]], c).bola([x, 0.71, 0], 0.045);
    if (i === 4) q.torno([...alta, [0.11, 0.62], [0.04, 0.65], [0, 0.65]], c).caixa([x, 0.71, 0], [0.035, 0.14, 0.035]).caixa([x, 0.72, 0], [0.11, 0.035, 0.035]);
  });
  return q.fim();
}
function lanternas() {
  const q = new Peca().vara([-1.7, 0.83, 0], [1.7, 0.83, 0], 0.022);
  [[-1.35, 0.44, 0.2], [-0.72, 0.3, 0.24], [0, 0.4, 0.29], [0.72, 0.3, 0.24], [1.35, 0.44, 0.2]].forEach(([x, y, r]) => {
    q.vara([x, 0.83, 0], [x, y + r * 0.8, 0], 0.008);
    q.sup((u, v) => { const a = u * Math.PI * 0.8 + Math.PI * 0.1, R = r * Math.sin(a) * (1 + 0.035 * Math.cos(v * TAU * 14)); return [x + R * Math.cos(v * TAU), y + r * 0.82 * Math.cos(a), R * Math.sin(v * TAU)]; }, 22, 112);
    for (const s of [1, -1]) q.torno([[0, s * r * 0.86], [r * 0.38, s * r * 0.86], [r * 0.38, s * r * 0.74]], [x, y, 0]);
    for (let k = -2; k <= 2; k++) q.vara([x + k * 0.012, y - r * 0.86, 0], [x + k * 0.022, y - r * 0.86 - 0.17, 0], 0.006);
  });
  return q.fim();
}
function barra() {
  const q = new Peca().torno([[0, -1.7], [0.045, -1.7], [0.045, 1.7], [0, 1.7]], [0, 0.4, 0], { eixo: 'x' });
  for (const s of [-1, 1]) for (const [x, r, g] of [[0.92, 0.43, 0.13], [1.09, 0.43, 0.13], [1.25, 0.33, 0.1], [1.38, 0.23, 0.08], [1.49, 0.09, 0.07]]) {
    const h = g / 2;
    q.torno([[0, -h], [r * 0.34, -h], [r * 0.4, -h * 0.55], [r * 0.78, -h * 0.55], [r * 0.84, -h], [r * 0.97, -h], [r, -h * 0.7], [r, h * 0.7], [r * 0.97, h], [r * 0.84, h], [r * 0.78, h * 0.55], [r * 0.4, h * 0.55], [r * 0.34, h], [0, h]], [s * x, 0.4, 0], { eixo: 'x', lados: 48 });
  }
  return q.fim();
}
function planetas() {
  const q = new Peca().bola([0, 0.38, 0], 0.31), i = 0.32;
  q.anel([0, 0.38, 0], 0.5, 0.5, 0.012, i).anel([0, 0.38, 0], 0.57, 0.57, 0.02, i);
  q.anel([0, 0.38, 0], 1.02, 0.72, 0.006, i).anel([0, 0.38, 0], 1.55, 0.95, 0.006, i);
  const em = (rx, rz, a) => [Math.cos(a) * rx, 0.38 + Math.sin(a) * rz * Math.sin(i), Math.sin(a) * rz * Math.cos(i)];
  q.bola(em(1.02, 0.72, 0.5), 0.1).bola(em(1.02, 0.72, 3.5), 0.07).bola(em(1.55, 0.95, 5.9), 0.15).bola(em(1.55, 0.95, 2.75), 0.12).bola(em(1.55, 0.95, 1.2), 0.05);
  return q.fim();
}
function disco() {
  const q = new Peca(), i = 0.42, c = [-0.25, 0.36, 0], sulcos = [];
  for (let k = 0; k <= 44; k++) sulcos.push([0.42 + k * 0.0165, 0.02 + (k % 2) * 0.011]);
  q.torno([[1.32, -0.12], [1.32, -0.03], [1.2, -0.02]], c, { inclina: i, lados: 90 });
  q.torno([[0.03, 0.09], [0.03, 0.035], [0.36, 0.035], [0.38, 0.018], ...sulcos, [1.17, 0.012], [1.17, -0.02]], c, { inclina: i, lados: 90 });
  q.torno([[0, 0.2], [0.13, 0.2], [0.16, 0.16], [0.16, -0.08]], [1.36, 0.62, -0.1], { inclina: i });
  q.vara([1.36, 0.86, -0.02], [1.22, 0.5, 0.55], 0.022).vara([1.22, 0.5, 0.55], [0.5, 0.36, 0.55], 0.022).caixa([0.44, 0.34, 0.56], [0.17, 0.05, 0.09]);
  return q.fim();
}
// cinco rodas que encaixam: o raio é proporcional ao número de dentes e as pequenas ficam meio dente à frente
function rodas() {
  const q = new Peca(), MOD = 0.05, incl = 0.3, ci = Math.cos(incl), si = Math.sin(incl);
  let x = -1.7;
  for (const n of [16, 10, 16, 10, 16]) {
    const R = (n * MOD) / 2, fase = n === 10 ? Math.PI / n : 0, esp = 0.1;
    x += R;
    const cx = x, no = ([a, b, z]) => [cx + a, 0.37 + b * ci - z * si, b * si + z * ci];
    const raio = (v) => { const d = (((v * n) % 1) + 1) % 1, k = Math.abs(d - 0.5) * 2; return R + MOD * (k > 0.62 ? 0.95 : k < 0.36 ? -1.05 : ((k - 0.36) / 0.26) * 2 - 1.05); };
    const p = (r, v, z) => { const a = v * TAU + fase; return no([Math.cos(a) * r, Math.sin(a) * r, z]); };
    const passos = n * 16;
    q.sup((u, v) => p(raio(v), v, esp * (1 - 2 * u)), 1, passos); // dentes
    q.sup((u, v) => p(R * 0.74 + (raio(v) - R * 0.74) * u, v, esp), 1, passos); // aro
    q.sup((u, v) => p(R * (0.68 + 0.06 * u), v, esp * (0.35 + 0.65 * u)), 1, 60);
    q.sup((u, v) => p(R * (0.34 + 0.34 * u), v, esp * 0.35), 1, 60);
    q.sup((u, v) => p(R * (0.3 + 0.04 * u), v, esp * (1.5 - 1.15 * u)), 1, 40);
    q.sup((u, v) => p(R * (0.13 + 0.17 * u), v, esp * 1.5), 1, 40);
    q.sup((u, v) => p(R * 0.13, v, esp * (-0.4 + 1.9 * u)), 1, 30);
    x += R;
  }
  return q.fim();
}

const fabrica = { 6: ponte, 0: xadrez, 5: lanternas, 1: barra, 3: planetas, 4: disco, 8: rodas };
// cor nos fios e cor no vidro
export const cores = { 6: [[1, 0.7, 0.28], [0.42, 0.14, 0.82]], 0: [[0.9, 0.93, 1], [0.27, 0.05, 0.16]], 5: [[1, 0.33, 0.16], [0.82, 0.05, 0.16]], 1: [[0.62, 0.95, 0.2], [0.42, 0.14, 0.82]], 3: [[0.62, 0.78, 1], [0.1, 0.22, 0.74]], 4: [[1, 0.5, 0.14], [0.27, 0.05, 0.16]], 8: [[0.78, 0.56, 1], [0.86, 0.1, 0.42]] };
const feitos = new Map();
export function objeto(zona) {
  if (!fabrica[zona]) return null;
  if (!feitos.has(zona)) feitos.set(zona, fabrica[zona]());
  return feitos.get(zona);
}
