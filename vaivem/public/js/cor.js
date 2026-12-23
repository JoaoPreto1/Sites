// Letra preta ou branca em cima de uma cor de linha: a que se lê melhor.
export function tinta(cor) {
  const n = parseInt(cor.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => { const x = v / 255; return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2] > 0.179 ? '#000000' : '#ffffff';
}
