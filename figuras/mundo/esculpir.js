import * as THREE from 'three';

// Modelar como em barro: descreve-se a forma por distâncias e a malha sai lisa e sem costuras
const T = (a, b, c) => Math.max(a, Math.min(b, c));
export const unir = (a, b, k) => { const h = T(0, 1, 0.5 + (0.5 * (b - a)) / k); return b + (a - b) * h - k * h * (1 - h); };
export const tirar = (a, b, k) => -unir(-a, b, k);
export const bola = (p, c, r) => Math.hypot(p[0] - c[0], p[1] - c[1], p[2] - c[2]) - r;
export const ovo = (p, c, r) => { const x = (p[0] - c[0]) / r[0], y = (p[1] - c[1]) / r[1], z = (p[2] - c[2]) / r[2], k = Math.hypot(x, y, z), g = Math.hypot(x / r[0], y / r[1], z / r[2]); return g < 1e-6 ? -Math.min(...r) : (k * (k - 1)) / g; };
// Um osso: de a até b, com a grossura a mudar de ra para rb
export const osso = (p, a, b, ra, rb) => {
  const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2], ax = p[0] - a[0], ay = p[1] - a[1], az = p[2] - a[2], h = T(0, 1, (ax * bx + ay * by + az * bz) / (bx * bx + by * by + bz * bz || 1));
  return Math.hypot(ax - bx * h, ay - by * h, az - bz * h) - (ra + (rb - ra) * h);
};
export const cadeia = (p, pontos, raios, k) => { let d = 1e9; for (let i = 0; i < pontos.length - 1; i++) d = unir(d, osso(p, pontos[i], pontos[i + 1], raios[i], raios[i + 1]), k); return d; };

// f: distância. cor: ([x,y,z], normal, sombra) => [r,g,b]. passo: tamanho do cubo, em metros
export const esculpir = (f, min, max, passo, cor) => {
  const n = [0, 1, 2].map((i) => Math.ceil((max[i] - min[i]) / passo) + 1), [nx, ny, nz] = n, campo = new Float32Array(nx * ny * nz), q = [0, 0, 0];
  // Primeiro uma passagem larga: longe da superfície não vale a pena calcular ponto a ponto
  const B = 4; for (let k = 0; k < nz; k += B) for (let j = 0; j < ny; j += B) for (let i = 0; i < nx; i += B) {
    q[0] = min[0] + (i + B / 2) * passo; q[1] = min[1] + (j + B / 2) * passo; q[2] = min[2] + (k + B / 2) * passo; const c = f(q), longe = Math.abs(c) > passo * B * 1.9;
    for (let z = k; z < Math.min(nz, k + B); z++) for (let y = j; y < Math.min(ny, j + B); y++) for (let x = i; x < Math.min(nx, i + B); x++) { if (longe) { campo[(z * ny + y) * nx + x] = c; continue; } q[0] = min[0] + x * passo; q[1] = min[1] + y * passo; q[2] = min[2] + z * passo; campo[(z * ny + y) * nx + x] = f(q); }
  }
  const id = new Int32Array(nx * ny * nz).fill(-1), pos = [], faces = [], s = [1, nx, nx * ny], cantos = [0, 1, nx, nx + 1, nx * ny, nx * ny + 1, nx * ny + nx, nx * ny + nx + 1];
  const arestas = []; for (let a = 0; a < 8; a++) for (const b of [1, 2, 4]) if (!(a & b)) arestas.push([a, a | b]);
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const o = (k * ny + j) * nx + i; let m = 0; for (let c = 0; c < 8; c++) if (campo[o + cantos[c]] < 0) m |= 1 << c; if (!m || m === 255) continue;
    let x = 0, y = 0, z = 0, w = 0; for (const [a, b] of arestas) { const u = campo[o + cantos[a]], v = campo[o + cantos[b]]; if (u < 0 === v < 0) continue; const t = u / (u - v); x += (a & 1) + ((b & 1) - (a & 1)) * t; y += ((a >> 1) & 1) + (((b >> 1) & 1) - ((a >> 1) & 1)) * t; z += (a >> 2) + ((b >> 2) - (a >> 2)) * t; w++; }
    id[o] = pos.length / 3; pos.push(min[0] + (i + x / w) * passo, min[1] + (j + y / w) * passo, min[2] + (k + z / w) * passo);
  }
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const o = (k * ny + j) * nx + i, d = campo[o] < 0;
    for (let e = 0; e < 3; e++) if (d !== campo[o + s[e]] < 0) { const u = s[(e + 1) % 3], v = s[(e + 2) % 3], a = id[o], b = id[o - u], c = id[o - u - v], g = id[o - v]; if (d) faces.push(a, b, c, a, c, g); else faces.push(a, c, b, a, g, c); }
  }
  const N = pos.length / 3, nor = new Float32Array(N * 3), cores = new Float32Array(N * 3), h = passo * 0.7, p = [0, 0, 0];
  for (let i = 0; i < N; i++) {
    p[0] = pos[i * 3]; p[1] = pos[i * 3 + 1]; p[2] = pos[i * 3 + 2]; const v = [0, 0, 0]; for (let e = 0; e < 3; e++) { const g = p[e]; p[e] = g + h; v[e] = f(p); p[e] = g - h; v[e] -= f(p); p[e] = g; } const l = Math.hypot(...v) || 1; for (let e = 0; e < 3; e++) nor[i * 3 + e] = v[e] /= l;
    // Sombra dos recantos: se há matéria à frente da superfície, chega menos luz
    let s_ = 0, w = 1; for (const a of [2, 5, 11]) { const r = a * passo; s_ += Math.max(0, r - f([p[0] + v[0] * r, p[1] + v[1] * r, p[2] + v[2] * r])) / r * w; w *= 0.7; } cores.set(cor(p, v, T(0, 1, 1 - s_ * 0.62)), i * 3);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.BufferAttribute(cores, 3)); g.setIndex(faces); return g;
};
