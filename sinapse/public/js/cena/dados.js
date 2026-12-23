// Lê o cérebro gravado por scripts/modelo.mjs e refaz o que se pode calcular (os triângulos).
import { BufferAttribute, BufferGeometry } from '/vendor/three.min.js';

export const ESCALA = 32767 / 28000;
const buscar = async (nome) => {
  const r = await fetch(`/dados/${nome}.bin`);
  if (!r.ok) throw new Error(`Não abriu ${nome}`);
  return r.arrayBuffer();
};
const respirar = () => new Promise((r) => setTimeout(r));

// Os triângulos da icosfera são sempre os mesmos, por isso não vão pela rede.
function triangulos(nivel) {
  let f = [0, 11, 5, 0, 5, 1, 0, 1, 7, 0, 7, 10, 0, 10, 11, 1, 5, 9, 5, 11, 4, 11, 10, 2, 10, 7, 6, 7, 1, 8, 3, 9, 4, 3, 4, 2, 3, 2, 6, 3, 6, 8, 3, 8, 9, 4, 9, 5, 2, 4, 11, 6, 2, 10, 8, 6, 7, 9, 8, 1];
  let n = 12;
  const niveis = [f];
  for (let s = 0; s < nivel; s++) {
    const mapa = new Map(), g = new Array(f.length * 4);
    const meio = (a, b) => { const k = a < b ? a * 65536 + b : b * 65536 + a; let r = mapa.get(k); if (r === undefined) mapa.set(k, (r = n++)); return r; };
    for (let i = 0, o = 0; i < f.length; i += 3, o += 12) {
      const a = f[i], b = f[i + 1], c = f[i + 2], x = meio(a, b), y = meio(b, c), z = meio(c, a);
      g[o] = a; g[o + 1] = x; g[o + 2] = z; g[o + 3] = b; g[o + 4] = y; g[o + 5] = x; g[o + 6] = c; g[o + 7] = z; g[o + 8] = y; g[o + 9] = x; g[o + 10] = y; g[o + 11] = z;
    }
    f = g; niveis.push(f);
  }
  return niveis;
}
const virar = (f) => { const r = f.slice(); for (let i = 0; i < r.length; i += 3) { const t = r[i + 1]; r[i + 1] = r[i + 2]; r[i + 2] = t; } return r; };

export async function lerMalha(nivel) {
  const b = await buscar(`malha-${nivel}`), niveis = triangulos(nivel);
  await respirar();
  const conta = (k) => 10 * 4 ** k + 2, tronco = { aneis: 64, lados: 40 };
  const tf = [];
  for (let i = 0; i < tronco.aneis; i++) for (let j = 0; j < tronco.lados; j++) { const k = i * tronco.lados + j, l = i * tronco.lados + ((j + 1) % tronco.lados); tf.push(k, l, k + tronco.lados, l, l + tronco.lados, k + tronco.lados); }
  const pecas = [
    [conta(nivel), niveis[nivel], niveis[4]],
    [conta(nivel), virar(niveis[nivel]), niveis[4]],
    [conta(5), niveis[5], niveis[4]],
    [(tronco.aneis + 1) * tronco.lados, tf, tf],
  ];
  let o = 0;
  const geometrias = [], toque = [];
  for (const [n, faces, simples] of pecas) {
    const pos = new Int16Array(b, o, n * 4); o += n * 8;
    const nor = new Int8Array(b, o, n * 4); o += n * 4;
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(pos, 4, true));
    g.setAttribute('normal', new BufferAttribute(nor, 4, true));
    const info = new Uint8Array(n * 4);
    for (let i = 0; i < n; i++) { info[i * 4] = pos[i * 4 + 3] & 255; info[i * 4 + 1] = pos[i * 4 + 3] >> 8; }
    g.setAttribute('aInfo', new BufferAttribute(info, 4));
    g.setIndex(new BufferAttribute(Uint16Array.from(faces), 1));
    geometrias.push(g);
    // versão grosseira, só para saber onde o rato toca
    const m = simples === tf ? n : conta(4), t = new BufferGeometry(), p = new Float32Array(m * 3);
    for (let i = 0; i < m; i++) for (let k = 0; k < 3; k++) p[i * 3 + k] = pos[i * 4 + k] / 28000;
    t.setAttribute('position', new BufferAttribute(p, 3));
    t.setIndex(new BufferAttribute(Uint16Array.from(simples), 1));
    t.computeBoundingSphere();
    toque.push({ geometria: t, zonas: info });
    await respirar();
  }
  return { geometrias, toque };
}

export async function lerVasos() {
  const d = new Int16Array(await buscar('vasos')), n = d[0], ramos = [];
  let o = 1 + n * 2;
  for (let i = 0; i < n; i++) {
    const m = d[1 + i * 2], pontos = [];
    for (let j = 0; j < m; j++, o += 4) pontos.push([d[o] / 28000, d[o + 1] / 28000, d[o + 2] / 28000, d[o + 3] / 28000]);
    ramos.push({ tipo: d[2 + i * 2], pontos });
  }
  return ramos;
}
export const lerFios = async () => new Int16Array(await buscar('fios'));

// Tubo à volta de uma linha de pontos [x, y, z, raio]
export function tubos(ramos, lados = 6) {
  let nv = 0, ni = 0;
  for (const r of ramos) { nv += r.pontos.length * (lados + 1); ni += (r.pontos.length - 1) * lados * 6; }
  const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), inf = new Float32Array(nv * 2), ind = new Uint32Array(ni);
  let v = 0, q = 0;
  for (const { pontos, tipo } of ramos) {
    let u = null;
    const inicio = v;
    pontos.forEach((p, i) => {
      const a = pontos[Math.max(0, i - 1)], b = pontos[Math.min(pontos.length - 1, i + 1)];
      let t = [b[0] - a[0], b[1] - a[1], b[2] - a[2]]; const l = Math.hypot(...t) || 1; t = t.map((x) => x / l);
      if (!u) u = Math.abs(t[1]) < 0.9 ? [-t[2], 0, t[0]] : [1, 0, 0];
      const e = u[0] * t[0] + u[1] * t[1] + u[2] * t[2]; u = u.map((x, k) => x - t[k] * e); const m = Math.hypot(...u) || 1; u = u.map((x) => x / m);
      const w = [t[1] * u[2] - t[2] * u[1], t[2] * u[0] - t[0] * u[2], t[0] * u[1] - t[1] * u[0]];
      for (let j = 0; j <= lados; j++, v++) {
        const s = Math.sin((j / lados) * 6.28319), c = Math.cos((j / lados) * 6.28319);
        for (let k = 0; k < 3; k++) { const n = c * u[k] + s * w[k]; nor[v * 3 + k] = n; pos[v * 3 + k] = p[k] + n * p[3]; }
        inf[v * 2] = tipo; inf[v * 2 + 1] = i / 10;
        if (i && j < lados) { const x = inicio + i * (lados + 1) + j, y = x - lados - 1; ind[q++] = y; ind[q++] = y + 1; ind[q++] = x; ind[q++] = y + 1; ind[q++] = x + 1; ind[q++] = x; }
      }
    });
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(pos, 3));
  g.setAttribute('normal', new BufferAttribute(nor, 3));
  g.setAttribute('aTubo', new BufferAttribute(inf, 2));
  g.setIndex(new BufferAttribute(ind, 1));
  return g;
}
