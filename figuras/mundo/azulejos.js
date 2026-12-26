import { R, semear, tela, fbm } from './util.js';

export const AZUL = ['#0d2a6b', '#1b3f91', '#3d66b4', '#7c9cd1', '#b7c9e6'];
const L = 2048, A = 1024, CHAO = 868, LADRILHO = L / 28;
// Zona do painel usada no restauro: 4 x 5 peças, cada uma com 2 x 2 azulejos
export const PUZZLE = { colunas: 4, linhas: 5, peca: LADRILHO * 2, x: LADRILHO * 10, y: LADRILHO * 2.5 };

const paisagem = (g, n) => {
  const mancha = (x, y, r, c, a, q = 26) => {
    g.fillStyle = c;
    for (let i = 0; i < q; i++) { g.globalAlpha = a * R(0.4, 1); const t = R(6.28), d = r * Math.sqrt(R()); g.beginPath(); g.ellipse(x + Math.cos(t) * d, y + Math.sin(t) * d * 0.7, R(r * 0.12, r * 0.34), R(r * 0.07, r * 0.2), R(3), 0, 7); g.fill(); }
    g.globalAlpha = 1;
  };
  g.fillStyle = '#eceee9'; g.fillRect(0, 0, L, A);
  for (let i = 0; i < 46; i++) mancha(R(150, L - 150), R(140, 390), R(40, 110), AZUL[4], 0.18, 8);
  for (let k = 0; k < 3; k++) {
    g.fillStyle = AZUL[4 - k]; g.globalAlpha = 0.55; g.beginPath(); g.moveTo(130, A);
    for (let x = 130; x <= L - 130; x += 14) g.lineTo(x, 470 + k * 90 + 230 * (fbm(x / 260 + k * 9 + n * 3, k, 4) - 0.5));
    g.lineTo(L - 130, A); g.fill();
  }
  g.globalAlpha = 1;
  const px = n % 2 ? 360 : 1430;
  if (n % 3) {
    g.fillStyle = AZUL[3]; g.fillRect(px, 410, 260, 110);
    g.fillStyle = AZUL[2]; for (let i = 0; i < 9; i++) { g.fillRect(px + 15 + i * 27, 430, 12, 28); g.fillRect(px + 15 + i * 27, 475, 12, 28); }
    g.beginPath(); g.moveTo(px - 10, 410); g.lineTo(px + 130, 352); g.lineTo(px + 270, 410); g.fill();
  } else {
    g.fillStyle = AZUL[3]; g.fillRect(px + 90, 330, 70, 200); g.beginPath(); g.moveTo(px + 80, 330); g.lineTo(px + 125, 260); g.lineTo(px + 170, 330); g.fill();
  }
  for (const x of [240, 1800, n % 2 ? 1500 : 560]) {
    g.strokeStyle = AZUL[0];
    for (let i = 0; i < 9; i++) { g.lineWidth = R(5, 20); g.globalAlpha = 0.7; g.beginPath(); g.moveTo(x + R(-14, 14), 850); g.quadraticCurveTo(x + R(-40, 40), 560, x + R(-110, 110), R(220, 400)); g.stroke(); }
    g.globalAlpha = 1;
    for (let i = 0; i < 30; i++) mancha(x + R(-160, 160), R(170, 450), R(30, 75), AZUL[R(4) | 0], 0.42, 14);
  }
  for (let i = 0; i < 700; i++) { g.strokeStyle = AZUL[R(3) | 0]; g.globalAlpha = 0.4; g.lineWidth = R(1, 4); const x = R(140, L - 140), y = R(740, 885); g.beginPath(); g.moveTo(x, y); g.lineTo(x + R(-9, 9), y - R(8, 34)); g.stroke(); }
  g.globalAlpha = 1;
};

const cercadura = (g) => {
  g.fillStyle = '#dfe6ee'; g.fillRect(0, 0, L, 128); g.fillRect(0, A - 128, L, 128); g.fillRect(0, 0, 128, A); g.fillRect(L - 128, 0, 128, A);
  const voluta = (x, y, d) => {
    for (let k = 0; k < 3; k++) { g.strokeStyle = AZUL[k]; g.lineWidth = 13 - k * 4; g.beginPath(); for (let a = 0; a < 9; a += 0.15) { const q = 42 * (1 - a / 10) - k * 4; g.lineTo(x + d * Math.cos(a) * q, y + Math.sin(a) * q); } g.stroke(); }
    for (let i = 0; i < 5; i++) { g.fillStyle = AZUL[1]; g.globalAlpha = 0.5; g.beginPath(); g.ellipse(x + 62 + R(-10, 10), y + R(-16, 16), R(4, 9), R(3, 6), R(3), 0, 7); g.fill(); g.globalAlpha = 1; }
  };
  for (let x = 64; x < L; x += 128) for (const y of [64, A - 64]) voluta(x, y, ((x / 128) | 0) % 2 ? 1 : -1);
  for (let y = 192; y < A - 128; y += 128) for (const x of [64, L - 64]) voluta(x, y, ((y / 128) | 0) % 2 ? 1 : -1);
  g.strokeStyle = AZUL[0]; g.lineWidth = 8; g.strokeRect(122, 122, L - 244, A - 244); g.lineWidth = 5; g.strokeRect(6, 6, L - 12, A - 12);
};

// Contorno suave a partir de pontos, em coordenadas da figura (y para cima, a partir dos pés)
const formaDe = (X, Y) => (pts) => {
  const p = new Path2D(); p.moveTo(X(pts[0][0]), Y(pts[0][1]));
  for (let i = 1; i < pts.length; i++) { const a = pts[i], b = pts[i + 1] || a; p.quadraticCurveTo(X(a[0]), Y(a[1]), X((a[0] + b[0]) / 2), Y((a[1] + b[1]) / 2)); }
  p.closePath(); return p;
};

const HOMEM = [
  [[-6, 190], [-34, 190], [-30, 95], [-22, 20], [-48, 4], [-46, 0], [-8, 0], [-10, 90], [-4, 190]],
  [[4, 190], [34, 190], [32, 95], [26, 20], [50, 4], [46, 0], [10, 0], [10, 90], [4, 190]],
  [[-20, 410], [-58, 396], [-52, 300], [-46, 260], [-88, 120], [-60, 112], [0, 150], [60, 112], [90, 120], [46, 260], [52, 300], [58, 396], [20, 410]],
  [[42, 398], [68, 388], [92, 300], [126, 264], [120, 246], [78, 276], [46, 330]],
  [[-42, 398], [-68, 380], [-78, 290], [-50, 240], [-40, 262], [-54, 300], [-44, 350]],
  [[-26, 470], [-34, 430], [-24, 408], [24, 408], [34, 430], [26, 470]],
];
const TRICORNIO = [[-74, 474], [-30, 484], [-26, 516], [0, 524], [26, 516], [30, 484], [74, 474], [40, 464], [-40, 464]];
const DAMA = [
  [[-26, 258], [-96, 226], [-150, 150], [-164, 40], [-172, 0], [172, 0], [164, 40], [150, 150], [96, 226], [26, 258]],
  [[-18, 408], [-50, 392], [-44, 330], [-24, 256], [24, 256], [44, 330], [50, 392], [18, 408]],
  [[42, 394], [66, 384], [92, 306], [126, 268], [120, 250], [78, 274], [44, 330]],
  [[-42, 394], [-62, 376], [-74, 312], [-88, 262], [-52, 238], [-20, 246], [-44, 276], [-50, 330]],
];
const CABELO_ALTO = [[-30, 462], [-36, 430], [-22, 404], [22, 404], [36, 430], [30, 462], [34, 520], [18, 556], [-18, 556], [-34, 520]];
const TOUCA = [[-34, 470], [-40, 430], [-24, 408], [24, 408], [40, 430], [34, 470], [18, 494], [-18, 494]];
const PADRE = [[[-18, 408], [-56, 392], [-62, 200], [-84, 0], [84, 0], [62, 200], [56, 392], [18, 408]], HOMEM[3], HOMEM[4], HOMEM[5]];

// objeto: desenhado junto à mão direita, em (122, 256)
const OBJETOS = {
  bengala: [[[118, 300], [126, 300], [124, 0], [118, 0]]],
  bordao: [[[116, 420], [126, 420], [128, 0], [118, 0]]],
  gaiola: [[[88, 236], [160, 236], [166, 130], [82, 130]], [[104, 236], [124, 268], [144, 236]]],
  jarro: [[[104, 250], [142, 250], [134, 222], [156, 180], [138, 130], [108, 130], [90, 180], [112, 222]]],
  rosa: [[[118, 200], [124, 200], [126, 300], [120, 300]], [[104, 312], [112, 336], [130, 340], [146, 324], [138, 302], [118, 298]]],
  livro: [[[84, 300], [146, 306], [150, 232], [88, 226]]],
  leque: [[[118, 252], [52, 318], [74, 356], [122, 372], [170, 356], [192, 318], [126, 252]]],
  boneca: [[[108, 250], [136, 250], [150, 180], [94, 180]], [[112, 276], [132, 276], [134, 252], [110, 252]]],
  alaude: [[[40, 220], [90, 200], [112, 240], [84, 290], [44, 280]], [[98, 256], [176, 330], [184, 320], [108, 240]]],
  espingarda: [[[112, 60], [126, 60], [134, 440], [126, 440]]],
  colher: [[[118, 240], [126, 240], [130, 360], [122, 360]], [[112, 356], [110, 392], [126, 404], [142, 392], [140, 356]]],
  pincel: [[[118, 240], [124, 240], [152, 330], [146, 332]], [[144, 328], [154, 326], [164, 364], [150, 350]]],
};

export const FIGURAS = [
  null,
  { nome: 'Fernão', m: 1, objeto: 'bengala', texto: 'O fidalgo da bengala. O verniz do rosto está gasto, como se muita gente lhe tivesse tocado.' },
  { nome: 'D. Constança', objeto: 'gaiola', texto: 'Uma senhora com uma gaiola na mão. A gaiola está vazia.' },
  { nome: 'Joaquina', criada: 1, objeto: 'jarro', texto: 'A criada do jarro. Está virada para a porta, não para quem a pintou.' },
  { nome: 'Baltasar', m: 1, venda: 1, objeto: 'bordao', texto: 'Um homem vendado, com um bordão. Tem a cabeça inclinada. Está a ouvir.' },
  { nome: 'D. Mariana', objeto: 'rosa', texto: 'Uma senhora com uma rosa. As pétalas do chão foram pintadas depois.' },
  { nome: 'Padre Inácio', padre: 1, objeto: 'livro', texto: 'Um padre com o livro fechado. Tem o dedo a marcar uma página.' },
  { nome: 'D. Leonor', objeto: 'leque', texto: 'Uma senhora com um leque aberto. É a única que olha a direito para ti.' },
  { nome: 'Rosa', crianca: 1, objeto: 'boneca', texto: 'Uma criança com uma boneca. A boneca tem a cara mais acabada do que ela.' },
  { nome: 'Luís', m: 1, objeto: 'alaude', texto: 'Um músico com um alaúde. Faltam-lhe as cordas.' },
  { nome: 'Tomé', m: 1, objeto: 'espingarda', texto: 'Um caçador. Não há caça nenhuma no painel.' },
  { nome: 'Benta', criada: 1, objeto: 'colher', texto: 'Uma cozinheira com uma colher de pau. Tem a boca aberta.' },
  { nome: 'Gaspar Teles', m: 1, objeto: 'pincel', texto: 'O mestre pintor, com o pincel na mão. A assinatura continua para fora do azulejo.' },
];

const pecasDaFigura = (f) => {
  const corpo = f.padre ? PADRE : f.m ? HOMEM : DAMA;
  const cabeca = f.padre ? [] : f.m ? [TRICORNIO] : [f.criada || f.crianca ? TOUCA : CABELO_ALTO];
  return [...corpo, ...cabeca, ...OBJETOS[f.objeto]];
};

const pintarFigura = (g, f, vazio) => {
  const s = f.crianca ? 0.92 : 1.26, x = L / 2, X = (a) => x + a * s, Y = (a) => CHAO - a * s, forma = formaDe(X, Y);
  const pecas = pecasDaFigura(f).map(forma);
  if (vazio) {
    g.save(); g.fillStyle = '#f6f5ec'; g.shadowColor = '#fff'; g.shadowBlur = 14;
    for (const p of pecas) g.fill(p);
    g.beginPath(); g.ellipse(X(0), Y(438), 22 * s, 30 * s, 0, 0, 7); g.fill(); g.restore();
    // Um resto de contorno, como tinta que ficou agarrada ao vidrado
    g.save(); g.globalAlpha = 0.55; g.strokeStyle = AZUL[1]; g.lineWidth = 5; g.setLineDash([46, 16, 14, 12]); for (const p of pecas.slice(0, f.m ? 5 : 2)) g.stroke(p); g.restore(); return;
  }
  for (const p of pecas) {
    g.fillStyle = '#d3deeb'; g.fill(p); g.save(); g.clip(p);
    for (let i = 0; i < 40; i++) { g.strokeStyle = AZUL[R(4) | 0]; g.globalAlpha = R(0.2, 0.6); g.lineWidth = R(3, 14) * s; const q = R(-1, 1), t = R(0, 500); g.beginPath(); g.moveTo(X(q * 40), Y(t + 130)); g.quadraticCurveTo(X(q * 70 + R(-14, 14)), Y(t + 50), X(q * (f.m ? 90 : 150)), Y(t - 60)); g.stroke(); }
    g.globalAlpha = 0.45; g.fillStyle = AZUL[0]; g.fillRect(X(-200), Y(570), 186 * s, 600 * s); g.restore();
    g.globalAlpha = 0.9; g.strokeStyle = AZUL[0]; g.lineWidth = R(2.4, 4.2) * s; g.stroke(p);
  }
  g.globalAlpha = 1; g.fillStyle = '#f0f3f4'; g.beginPath(); g.ellipse(X(1), Y(440), 20 * s, 28 * s, 0, 0, 7); g.fill();
  g.strokeStyle = AZUL[1]; g.lineWidth = 2.5; g.stroke();
  g.fillStyle = AZUL[0]; g.strokeStyle = AZUL[0];
  if (f.venda) { g.fillRect(X(-20), Y(454), 42 * s, 13 * s); }
  else for (const q of [-1, 1]) { g.beginPath(); g.ellipse(X(q * 8 + 1), Y(446), 4.4 * s, 2.8 * s, 0, 0, 7); g.fill(); g.lineWidth = 2; g.beginPath(); g.moveTo(X(q * 13 + 1), Y(455)); g.lineTo(X(q * 4 + 1), Y(454)); g.stroke(); }
  g.lineWidth = 2.4; g.beginPath(); g.moveTo(X(1), Y(446)); g.lineTo(X(5), Y(434)); g.lineTo(X(0), Y(432)); g.stroke();
  g.fillRect(X(-5), Y(424), 11 * s, 3 * s);
  if (f.objeto === 'leque') { g.lineWidth = 3; for (let i = 0; i < 9; i++) { const a = 0.55 + (i / 8) * 2.04; g.beginPath(); g.moveTo(X(122), Y(254)); g.lineTo(X(122 + Math.cos(a) * 96), Y(254 + Math.sin(a) * 112)); g.stroke(); } }
  if (f.objeto === 'gaiola') { g.lineWidth = 3; for (let i = 1; i < 7; i++) { g.beginPath(); g.moveTo(X(88 + i * 11), Y(234)); g.lineTo(X(84 + i * 12), Y(132)); g.stroke(); } }
};

const juntas = (g) => {
  for (let i = 0; i < 28; i++) for (let j = 0; j < 14; j++) {
    const x = i * LADRILHO, y = j * LADRILHO;
    g.fillStyle = `rgba(${R() < 0.5 ? '20,30,60' : '255,250,225'},${R(0.09)})`; g.fillRect(x, y, LADRILHO, LADRILHO);
    if (R() < 0.045) { g.strokeStyle = '#3a3a44'; g.lineWidth = 1.8; g.beginPath(); g.moveTo(x + R(LADRILHO), y); g.lineTo(x + R(LADRILHO), y + LADRILHO / 2); g.lineTo(x + R(LADRILHO), y + LADRILHO); g.stroke(); }
  }
  g.strokeStyle = 'rgba(60,60,70,.55)'; g.lineWidth = 2.6; g.beginPath();
  for (let i = 0; i <= 28; i++) { g.moveTo(i * LADRILHO, 0); g.lineTo(i * LADRILHO, A); }
  for (let j = 0; j <= 14; j++) { g.moveTo(0, j * LADRILHO); g.lineTo(L, j * LADRILHO); }
  g.stroke();
};

const buraco = (g, x, y, t) => {
  g.save(); g.fillStyle = '#7a6b54'; g.fillRect(x, y, t, t); g.beginPath(); g.rect(x, y, t, t); g.clip();
  for (let i = 0; i < 40; i++) { g.fillStyle = R() < 0.5 ? 'rgba(40,30,20,.3)' : 'rgba(190,175,145,.3)'; g.fillRect(x + R(t), y + R(t), R(3, 16), R(2, 7)); }
  g.strokeStyle = 'rgba(20,14,8,.8)'; g.lineWidth = 7; g.strokeRect(x, y, t, t); g.restore();
};

export class Painel {
  constructor(n, largura = 1280) {
    this.n = n; this.figura = FIGURAS[n]; this.buracos = new Set(); this.vazio = false;
    this.canvas = document.createElement('canvas'); this.canvas.width = largura; this.canvas.height = largura / 2;
    this.desenhar();
  }
  // Imagem completa, sem falhas, para o restauro
  inteira(largura, vazio = false) {
    return tela(largura, largura / 2, (g) => {
      g.scale(largura / L, largura / L); g.lineCap = 'round'; semear(1000 + this.n * 77);
      paisagem(g, this.n); if (this.figura) pintarFigura(g, this.figura, vazio); semear(500 + this.n); cercadura(g); juntas(g);
    });
  }
  desenhar() {
    const g = this.canvas.getContext('2d'), w = this.canvas.width;
    const chave = this.vazio ? 'cv' : 'cc';
    this[chave] ??= this.inteira(w, this.vazio);
    g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(this[chave], 0, 0); g.scale(w / L, w / L); semear(33 + this.n);
    for (const i of this.buracos) buraco(g, PUZZLE.x + (i % PUZZLE.colunas) * PUZZLE.peca, PUZZLE.y + Math.floor(i / PUZZLE.colunas) * PUZZLE.peca, PUZZLE.peca);
    if (this.textura) this.textura.needsUpdate = true;
  }
  // Recorte de uma peça, para as mãos da Inês
  peca(i, lado = 180) {
    this.grande ??= this.inteira(L);
    return tela(lado, lado, (g) => g.drawImage(this.grande, PUZZLE.x + (i % PUZZLE.colunas) * PUZZLE.peca, PUZZLE.y + Math.floor(i / PUZZLE.colunas) * PUZZLE.peca, PUZZLE.peca, PUZZLE.peca, 0, 0, lado, lado));
  }
}
