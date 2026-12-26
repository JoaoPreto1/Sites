// Plantas em metros. O norte é -z. Cada nível tem a sua e só uma está em uso de cada vez.
const CASA_SALAS = {
  atelier: { x0: -4, x1: 4, z0: 0.3, z1: 7, alto: 3.5 },
  galeria: { x0: -2.6, x1: 2.6, z0: -32, z1: 0, alto: 5.2 },
  biblioteca: { x0: 3, x1: 10.6, z0: -9.8, z1: -2, alto: 4.2 },
  corredor: { x0: 7, x1: 9, z0: -17.8, z1: -10.2, alto: 2.7 },
  musica: { x0: 3, x1: 10.6, z0: -28, z1: -18.2, alto: 4.4 },
  jantar: { x0: 11, x1: 19, z0: -12, z1: -2, alto: 4 },
  quarto: { x0: 11, x1: 19, z0: -22, z1: -12.4, alto: 3.5 },
  espelhos: { x0: 11, x1: 19, z0: -32, z1: -22.4, alto: 4.2 },
  estufa: { x0: 19.4, x1: 29, z0: -12, z1: -2, alto: 4.6 },
  rouparia: { x0: 19.4, x1: 29, z0: -22, z1: -12.4, alto: 3.2 },
  arquivo: { x0: 19.4, x1: 29, z0: -32, z1: -22.4, alto: 3.6 },
};
// eixo: direção em que se atravessa
const CASA_PORTAS = [
  { x0: -0.8, x1: 0.8, z0: 0, z1: 0.3, eixo: 'z', alto: 2.4 },
  { x0: 2.6, x1: 3, z0: -6.7, z1: -5.3, eixo: 'x', alto: 2.5 },
  { x0: 2.6, x1: 3, z0: -22.7, z1: -21.3, eixo: 'x', alto: 2.5 },
  { x0: 7.3, x1: 8.7, z0: -10.2, z1: -9.8, eixo: 'z', alto: 2.4 },
  { x0: 7.3, x1: 8.7, z0: -18.2, z1: -17.8, eixo: 'z', alto: 2.4 },
  { x0: 10.6, x1: 11, z0: -6.7, z1: -5.4, eixo: 'x', alto: 2.4 },
  { x0: 10.6, x1: 11, z0: -24.7, z1: -23.3, eixo: 'x', alto: 2.4 },
  { x0: 14, x1: 15.4, z0: -12.4, z1: -12, eixo: 'z', alto: 2.4 },
  { x0: 14, x1: 15.4, z0: -22.4, z1: -22, eixo: 'z', alto: 2.4 },
  { x0: 19, x1: 19.4, z0: -6.3, z1: -4.9, eixo: 'x', alto: 2.4 },
  { x0: 23.5, x1: 24.9, z0: -12.4, z1: -12, eixo: 'z', alto: 2.4 },
  { x0: 23.5, x1: 24.9, z0: -22.4, z1: -22, eixo: 'z', alto: 2.4 },
  { x0: 19, x1: 19.4, z0: -27.9, z1: -26.5, eixo: 'x', alto: 2.4 },
];

export const obstaculos = [];
export const obstaculo = (x0, x1, z0, z1, alto = true) => obstaculos.push({ x0, x1, z0, z1, alto });

// Portas que começam trancadas e a chave que as abre
const CASA_TRANCADAS = [
  { id: 'quarto', chave: 'bronze', x: 14.7, z: -12.2, x0: 14, x1: 15.4, z0: -12.35, z1: -12.05, eixo: 'z' },
  { id: 'espelhosN', chave: 'prata', x: 14.7, z: -22.2, x0: 14, x1: 15.4, z0: -22.35, z1: -22.05, eixo: 'z' },
  { id: 'espelhosO', chave: 'prata', x: 10.8, z: -24, x0: 10.65, x1: 10.95, z0: -24.7, z1: -23.3, eixo: 'x' },
  { id: 'espelhosE', chave: 'prata', x: 19.2, z: -27.2, x0: 19.05, x1: 19.35, z0: -27.9, z1: -26.5, eixo: 'x' },
  { id: 'arquivo', chave: 'ferro', x: 24.2, z: -22.2, x0: 23.5, x1: 24.9, z0: -22.35, z1: -22.05, eixo: 'z' },
];
export const CASA = { salas: CASA_SALAS, portas: CASA_PORTAS, trancadas: CASA_TRANCADAS, limites: [-4.2, -32.4, 97, 113] };
export let SALAS = CASA.salas, PORTAS = CASA.portas, TRANCADAS = CASA.trancadas;
let [X0, Z0, NX, NZ] = CASA.limites;
export const definirMapa = (m) => { SALAS = m.salas; PORTAS = m.portas; TRANCADAS = m.trancadas ?? []; [X0, Z0, NX, NZ] = m.limites; obstaculos.length = 0; };
export const trancar = (t) => { t.bloco = { x0: t.x0, x1: t.x1, z0: t.z0, z1: t.z1, alto: true }; obstaculos.push(t.bloco); };
export const destrancar = (t) => { const i = obstaculos.indexOf(t.bloco); if (i >= 0) obstaculos.splice(i, 1); };

export const salaEm = (x, z) => Object.keys(SALAS).find((k) => { const s = SALAS[k]; return x >= s.x0 && x <= s.x1 && z >= s.z0 && z <= s.z1; }) ?? null;

const dentro = (x, z, r) => {
  for (const k in SALAS) { const s = SALAS[k]; if (x >= s.x0 + r && x <= s.x1 - r && z >= s.z0 + r && z <= s.z1 - r) return true; }
  for (const p of PORTAS) {
    const a = r + 0.02;
    if (p.eixo === 'z' ? x >= p.x0 + r && x <= p.x1 - r && z >= p.z0 - a && z <= p.z1 + a : z >= p.z0 + r && z <= p.z1 - r && x >= p.x0 - a && x <= p.x1 + a) return true;
  }
  return false;
};
export const livre = (x, z, r) => {
  if (!dentro(x, z, r)) return false;
  for (const o of obstaculos) if (x > o.x0 - r && x < o.x1 + r && z > o.z0 - r && z < o.z1 + r) return false;
  return true;
};
export const vista = (ax, az, bx, bz) => {
  const d = Math.hypot(bx - ax, bz - az), n = Math.ceil(d / 0.08);
  for (let i = 1; i < n; i++) {
    const x = ax + ((bx - ax) * i) / n, z = az + ((bz - az) * i) / n;
    if (!dentro(x, z, 0)) return false;
    for (const o of obstaculos) if (o.alto && x > o.x0 && x < o.x1 && z > o.z0 && z < o.z1) return false;
  }
  return true;
};

// Campo de distâncias até um alvo. Quem persegue só tem de descer.
const C = 0.35;
export class Caminhos {
  static get NX() { return NX; }
  constructor(raio, podeEntrar = () => true) {
    this.ok = new Uint8Array(NX * NZ); this.d = new Uint16Array(NX * NZ); this.fila = new Int32Array(NX * NZ); this.raio = raio; this.pode = podeEntrar; this.refazer();
  }
  refazer() {
    const { raio, pode: podeEntrar } = this;
    for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const [x, z] = this.centro(i, j); this.ok[j * NX + i] = livre(x, z, raio) && podeEntrar(x, z) ? 1 : 0; }
  }
  centro(i, j) { return [X0 + (i + 0.5) * C, Z0 + (j + 0.5) * C]; }
  celula(x, z) {
    const ci = Math.floor((x - X0) / C), cj = Math.floor((z - Z0) / C);
    let melhor = -1, md = 1e9;
    for (let r = 0; r <= 4 && melhor < 0; r++) for (let j = cj - r; j <= cj + r; j++) for (let i = ci - r; i <= ci + r; i++) {
      if (i < 0 || j < 0 || i >= NX || j >= NZ || !this.ok[j * NX + i]) continue;
      const [a, b] = this.centro(i, j), q = Math.hypot(a - x, b - z); if (q < md) { md = q; melhor = j * NX + i; }
    }
    return melhor;
  }
  apontar(x, z) {
    this.d.fill(65535); const s = this.celula(x, z); if (s < 0) return;
    let a = 0, b = 0; this.fila[b++] = s; this.d[s] = 0;
    while (a < b) { const c = this.fila[a++], i = c % NX, v = this.d[c] + 1; for (const n of [i > 0 ? c - 1 : -1, i < NX - 1 ? c + 1 : -1, c - NX, c + NX]) if (n >= 0 && n < NX * NZ && this.ok[n] && this.d[n] === 65535) { this.d[n] = v; this.fila[b++] = n; } }
  }
  seguinte(x, z) {
    const s = this.celula(x, z); if (s < 0) return null;
    let m = s; const i = s % NX, j = (s / NX) | 0;
    for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) {
      const p = i + a, q = j + b; if (p < 0 || q < 0 || p >= NX || q >= NZ) continue;
      const n = q * NX + p; if (!this.ok[n] || (a && b && (!this.ok[j * NX + p] || !this.ok[q * NX + i]))) continue;
      if (this.d[n] < this.d[m]) m = n;
    }
    return this.centro(m % NX, (m / NX) | 0);
  }
  // Um sítio livre a uma certa distância a pé do alvo atual
  sitio(min, max, serve) {
    const l = []; for (let c = 0; c < NX * NZ; c++) if (this.ok[c] && this.d[c] !== 65535 && this.d[c] * C >= min && this.d[c] * C <= max) { const p = this.centro(c % NX, (c / NX) | 0); if (serve(...p)) l.push(p); }
    return l.length ? l[Math.floor(Math.random() * l.length)] : null;
  }
  livreAqui(x, z) { const i = Math.floor((x - X0) / C), j = Math.floor((z - Z0) / C); return !!this.ok[j * NX + i]; }
  distancia(x, z) { const s = this.celula(x, z); return s < 0 ? Infinity : this.d[s] * C; }
}
