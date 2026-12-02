// Desenha um tecido num canvas: a cor de base, a trama e o padrão (risca, xadrez, espinha, tweed).
// Serve o pano 3D da página inicial, a lupa dos tecidos e o casaco do desenhador.

const rgba = (hex, a) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
};

// Aleatório com semente, para o mesmo tecido sair sempre igual
function seeded(seed) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}
const seedOf = (text) => [...text].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

export function paintFabric(canvas, fabric, size = 1024) {
  canvas.width = canvas.height = size;
  const g = canvas.getContext('2d');
  const rnd = seeded(seedOf(fabric.slug));
  const k = size / 1024;
  g.fillStyle = fabric.base;
  g.fillRect(0, 0, size, size);

  // Trama: fios claros na horizontal, sombra nos verticais
  for (let y = 0; y < size; y += 3 * k) {
    g.fillStyle = `rgba(255,255,255,${0.015 + rnd() * 0.035})`;
    g.fillRect(0, y, size, Math.max(1, k));
  }
  for (let x = 0; x < size; x += 3 * k) {
    g.fillStyle = `rgba(0,0,0,${0.04 + rnd() * 0.06})`;
    g.fillRect(x, 0, Math.max(1, k), size);
  }
  // Sarja: diagonais muito ténues, como em quase todas as lãs
  g.strokeStyle = 'rgba(255,255,255,0.025)';
  g.lineWidth = 1.2 * k;
  for (let d = -size; d < size; d += 7 * k) {
    g.beginPath();
    g.moveTo(d, size);
    g.lineTo(d + size, 0);
    g.stroke();
  }

  const line = fabric.line;
  if (fabric.pattern === 'risca') {
    // Risca de giz: traços curtos e irregulares, como giz sobre lã
    for (let x = 40 * k; x < size; x += 86 * k) {
      for (let y = 0; y < size; y += 4 * k) {
        g.fillStyle = rgba(line, 0.35 + rnd() * 0.3);
        g.fillRect(x + rnd() * k, y, 1.4 * k, 2.4 * k);
      }
    }
  } else if (fabric.pattern === 'xadrez') {
    // Príncipe de Gales: grupos de linhas finas, um quadriculado miúdo e uma linha por cima
    const step = 256 * k;
    for (let o = 0; o < size; o += step) {
      for (const [d, a, w] of [[0, 0.5, 2], [8, 0.4, 2], [16, 0.5, 2], [128, 0.32, 3]]) {
        g.fillStyle = rgba(line, a);
        g.fillRect(o + d * k, 0, w * k, size);
        g.fillRect(0, o + d * k, size, w * k);
      }
      for (let x = 0; x < 80 * k; x += 6 * k) {
        for (let y = 0; y < 80 * k; y += 6 * k) {
          if (((x + y) / (6 * k)) % 2 < 1) continue;
          g.fillStyle = rgba(line, 0.18);
          g.fillRect(o + 40 * k + x, o + 40 * k + y, 3 * k, 3 * k);
          g.fillRect(o + 168 * k + x, o + 168 * k + y, 3 * k, 3 * k);
        }
      }
    }
  } else if (fabric.pattern === 'espinha') {
    // Espinha de peixe: colunas de diagonais que mudam de sentido
    const col = 26 * k;
    g.lineWidth = 2 * k;
    for (let x = 0, i = 0; x < size; x += col, i++) {
      g.save();
      g.beginPath();
      g.rect(x, 0, col, size);
      g.clip();
      for (let y = -col; y < size + col; y += 6 * k) {
        g.strokeStyle = rgba(line, 0.32 + rnd() * 0.15);
        g.beginPath();
        g.moveTo(x, y);
        g.lineTo(x + col, i % 2 ? y + col : y - col);
        g.stroke();
      }
      g.restore();
      g.fillStyle = 'rgba(0,0,0,0.18)';
      g.fillRect(x, 0, k, size);
    }
  } else if (fabric.pattern === 'tweed') {
    // Tweed: fios de várias cores misturados, com pintas soltas
    const flecks = [line, '#3d3226', '#a08a6a', '#7c4a2a', '#4f5b4a'];
    for (let i = 0; i < 60000 * k * k; i++) {
      g.fillStyle = rgba(flecks[Math.floor(rnd() * flecks.length)], 0.25 + rnd() * 0.35);
      const x = rnd() * size;
      const y = rnd() * size;
      if (rnd() > 0.5) g.fillRect(x, y, (2 + rnd() * 4) * k, k);
      else g.fillRect(x, y, k, (2 + rnd() * 4) * k);
    }
    for (let i = 0; i < 900 * k * k; i++) {
      g.fillStyle = rgba(['#c9a46a', '#6d86a3', '#b5603a'][i % 3], 0.6);
      g.fillRect(rnd() * size, rnd() * size, 2 * k, 2 * k);
    }
  } else {
    // Liso: só um ligeiro mesclado
    for (let i = 0; i < 9000 * k * k; i++) {
      g.fillStyle = rgba(line, 0.12 + rnd() * 0.12);
      g.fillRect(rnd() * size, rnd() * size, (1 + rnd() * 3) * k, k);
    }
  }
  return canvas;
}

// Fita métrica: amarelo-ouro com traços a cada centímetro e números de 5 em 5
export function paintTape(canvas, { length = 2048, height = 64, from = 0 } = {}) {
  canvas.width = length;
  canvas.height = height;
  const g = canvas.getContext('2d');
  g.fillStyle = '#e7c16e';
  g.fillRect(0, 0, length, height);
  g.fillStyle = '#1d1a12';
  g.font = `600 ${Math.round(height * 0.3)}px Inter, Arial, sans-serif`;
  for (let i = 0; i < length; i += 16) {
    const cm = i / 16;
    g.fillRect(i, 0, 2, height * (cm % 10 === 0 ? 0.56 : cm % 5 === 0 ? 0.42 : 0.26));
    g.fillRect(i + 8, 0, 1, height * 0.14);
    if (cm % 5 === 0) g.fillText(String(from + cm), i + 4, height * 0.88);
  }
  return canvas;
}
