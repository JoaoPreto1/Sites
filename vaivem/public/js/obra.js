// Abre um monumento já construído: os números vêm como diferenças, eixo a eixo e byte a byte (ver scripts/monumentos.mjs).
/** @returns uma peça por material, com os vértices em metros do mapa */
export function abrirObra({ c, passo, malhas }, dados) {
  const b = new Uint8Array(dados), pecas = [];
  let i = 0;
  const ler = (para, n, eixos, largura, acaba) => {
    for (let e = 0; e < eixos; e++) {
      let u = 0;
      for (let k = 0; k < n; k++) { let d = b[i + k]; for (let l = 1; l < largura; l++) d |= b[i + l * n + k] << (8 * l); u = (u + d) | 0; para[k * eixos + e] = acaba(u, e); }
      i += n * largura;
    }
    return para;
  };
  for (const [cor, n, m, comUv] of malhas) {
    const pos = ler(new Float32Array(n * 3), n, 3, 2, (u, e) => ((u << 16) >> 16) * passo + c[e]), nor = ler(new Int8Array(n * 3), n, 3, 1, (u) => u);
    const ind = n > 65535 ? ler(new Uint32Array(m), m, 1, 4, (u) => u) : ler(new Uint16Array(m), m, 1, 2, (u) => u);
    let uv;
    if (comUv) { uv = new Float32Array(b.slice(i, i + n * 8).buffer); i += n * 8; }
    pecas.push({ cor, pos, nor, ind, uv });
  }
  return pecas;
}
