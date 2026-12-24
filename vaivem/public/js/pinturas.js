// O que está pintado nas paredes dos monumentos: o painel de azulejos do Carmo e o nome do Coliseu.
const letras = (t, l, a, fundo) => [l, a, (c) => { c.fillStyle = fundo; c.fillRect(0, 0, l, a); c.fillStyle = '#27231c'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '800 58px sans-serif'; [...t].forEach((q, i) => c.fillText(q, l / 2, (a / t.length) * (i + 0.5))); }];
const PINTURAS = {
  coliseu: letras('COLISEU', 80, 512, '#f0e7c9'),
  'coliseu-do-porto': letras(['COLISEU', 'DO', 'PORTO'], 300, 200, '#e6dab4'),
  azulejos: [1024, 512, (c) => {
    c.fillStyle = '#f0f3f4'; c.fillRect(0, 0, 1024, 512); c.lineCap = 'round';
    const volta = (x, y, r, s) => { c.beginPath(); for (let i = 0; i <= 26; i++) { const a = i * 0.36, q = r * (1 - i / 30); c.lineTo(x + Math.cos(a) * q * s, y + Math.sin(a) * q); } c.stroke(); };
    c.strokeStyle = '#2f73b8'; c.lineWidth = 16; c.strokeRect(10, 10, 1004, 492); c.lineWidth = 5; c.strokeRect(34, 34, 956, 444);
    for (const [cor, larg, d] of [['#8db9df', 9, 5], ['#2b69ad', 5, 0]]) { c.strokeStyle = cor; c.lineWidth = larg; for (let i = 0; i < 17; i++) { const x = 62 + i * 56; for (const y of [70, 440]) volta(x + d, y + d, 26, i % 2 ? 1 : -1); } for (let i = 0; i < 6; i++) for (const y of [150, 215, 300, 370]) for (const s of [-1, 1]) volta(112 + i * 160 + s * 34 + d, y + d, 24, s); }
    // Figuras ao centro de cada pano, só sugeridas
    for (let i = 0; i < 5; i++) { const x = 192 + i * 160; c.fillStyle = '#5b91c8'; c.beginPath(); c.ellipse(x, 268, 26, 44, 0, 0, 7); c.fill(); c.fillStyle = '#f0f3f4'; c.beginPath(); c.ellipse(x, 262, 16, 30, 0, 0, 7); c.fill(); c.fillStyle = '#2f64a5'; c.beginPath(); c.arc(x, 246, 7, 0, 7); c.fill(); c.fillRect(x - 6, 254, 12, 30); }
  }],
};
export function pintar(T, nome) {
  const [l, a, f] = PINTURAS[nome], c = Object.assign(document.createElement('canvas'), { width: l, height: a });
  f(c.getContext('2d'));
  const t = new T.CanvasTexture(c); t.anisotropy = 4;
  return t;
}
