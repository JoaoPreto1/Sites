import { LER_SOMBRA, molde } from './sombras.js';
import { letreiros } from './letreiros.js';
// Pede as casas quadrado a quadrado a um processo à parte e desenha as que estão perto do olhar.
const N = 2 ** 14;
const VERTICE = `
attribute vec4 cor; varying vec4 vCor; varying vec3 vN; varying vec2 vUv; varying float vD; varying vec3 vP;
uniform float longe;
void main() { vCor = cor; vN = normal; vUv = uv; vP = position; gl_Position = projectionMatrix * vec4(position, 1.0); vD = gl_Position.w / longe; }`;
const FRAGMENTO = `
varying vec4 vCor; varying vec3 vN; varying vec2 vUv; varying float vD; varying vec3 vP;
uniform float estacao, noite, janelas, quente, claro, denso; uniform vec3 nevoa, dirSol;
${LER_SOMBRA}
float sorte(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float linha(float x, float larg, float w) { return 1.0 - smoothstep(larg, larg + w, abs(x)); }
float caixa(vec2 p, vec2 m, vec2 s) { vec2 d = smoothstep(m + s, m - s, abs(p)); return d.x * d.y; }
// Fachadas dos edifícios modernos. Devolve a cor vista de perto; m.x diz onde há vidro, m.y quanto vidro há em média e m.z que luz fica acesa à noite
vec3 moderna(float est, vec3 c, vec3 n, vec2 cel, vec2 q, vec2 w, vec2 s, out vec3 m, out vec3 longe) {
  float r = sorte(cel), col = sorte(vec2(cel.x, 5.0)), chao = step(cel.y, 0.5);
  vec3 ceu = mix(vec3(0.30, 0.41, 0.49), vec3(0.66, 0.79, 0.87), clamp(0.35 + 0.45 * q.y + 0.4 * r + 0.25 * n.x, 0.0, 1.0)), p = c; m = vec3(0.0, 0.0, 1.0); longe = c;
  if (est < 9.5) {
    // Loja grande: painéis lisos e montras no rés do chão
    m = vec3(caixa(q - vec2(0.0, -0.07), vec2(0.46, 0.36), s) * chao * step(0.45, col), 0.12, 2.2);
    float junta = max(linha(abs(q.x) - 0.5, 0.006, w.x), linha(fract(q.y * 3.0) - 0.5, 0.02, w.y * 3.0));
    p *= (0.97 + 0.05 * sorte(vec2(cel.x, floor((q.y + cel.y) * 3.0)))) * (1.0 - 0.13 * junta); longe = c;
    p = mix(p, mix(ceu, vec3(0.93, 0.84, 0.66), 0.35) * (1.0 - 0.5 * linha(fract(q.x * 3.0) - 0.5, 0.03, w.x * 3.0)), m.x);
  }
  else if (est < 10.5) {
    // Parede de vidro: caixilhos finos e uma faixa opaca em cada andar
    m = vec3(caixa(q - vec2(0.0, 0.07), vec2(0.475, 0.41), s), 0.8, 0.55);
    vec3 v = ceu * mix(vec3(1.0), c * 1.45, 0.62); longe = mix(vec3(0.5, 0.61, 0.68), c, 0.55);
    p = mix(c * 0.62, v * (1.0 - 0.25 * linha(q.x, 0.012, w.x)), m.x);
  }
  else if (est < 11.5) {
    // Janelas em fita, de ponta a ponta
    float f = smoothstep(-0.16 - s.y, -0.16, q.y) * smoothstep(0.27 + s.y, 0.27, q.y);
    m = vec3(f * (1.0 - linha(abs(q.x) - 0.5, 0.05, w.x)), 0.42, 0.7); longe = c * 0.86;
    p *= 1.0 - 0.12 * linha(q.y + 0.47, 0.02, w.y);
    vec3 v = mix(ceu * 0.92, vec3(0.90, 0.88, 0.83), step(0.68, r) * step(0.02, q.y));
    p = mix(mix(p, c * 0.7, f), v * (1.0 - 0.3 * linha(abs(q.x) - 0.17, 0.012, w.x)), m.x);
  }
  else if (est < 12.5) {
    // Estacionamento: pisos abertos, escuros por dentro
    float a = smoothstep(-0.12 - s.y, -0.12, q.y) * smoothstep(0.42 + s.y, 0.42, q.y) * (1.0 - linha(abs(q.x) - 0.5, 0.05, w.x));
    m = vec3(a, 0.4, 0.35); longe = c * 0.72;
    p = mix(p * (1.0 - 0.1 * linha(q.y - 0.45, 0.02, w.y)), mix(vec3(0.15, 0.16, 0.17), vec3(0.32, 0.32, 0.31), smoothstep(0.3, -0.12, q.y)), a);
  }
  else if (est < 13.5) {
    // Armazém de chapa ondulada, com portões e uma fita de vidro em cima
    float porta = caixa(q - vec2(0.0, -0.09), vec2(0.27, 0.4), s) * chao * step(0.66, col), fita = caixa(q - vec2(0.0, 0.3), vec2(0.5, 0.07), s) * (1.0 - chao);
    float onda = 0.5 + 0.5 * sin(q.x * 150.8); onda = mix(onda, 0.5, smoothstep(0.012, 0.03, w.x));
    m = vec3(fita, 0.06, 0.3); longe = c * 0.95; p *= 0.88 + 0.13 * onda;
    p = mix(p, mix(vec3(0.42, 0.50, 0.57), vec3(0.74, 0.73, 0.69), step(0.83, col)) * (0.9 + 0.1 * step(0.5, fract(q.y * 9.0))), porta);
    p = mix(p, ceu, fita);
  }
  else if (est < 14.5) {
    // Prédio alto com varandas recuadas em quase todas as colunas
    float var = step(0.3, col), fundo = caixa(q - vec2(0.0, 0.03), vec2(0.44, 0.40), s) * var, jan = caixa(q - vec2(0.0, 0.02), vec2(0.2, 0.24), s) * (1.0 - var);
    float vao = caixa(q - vec2(0.06, 0.0), vec2(0.27, 0.33), s) * var, guarda = var * step(abs(q.x), 0.46) * smoothstep(-0.45 - s.y, -0.45, q.y) * smoothstep(-0.15 + s.y, -0.15, q.y);
    m = vec3(max(vao, jan) * (1.0 - guarda * 0.6), 0.3, 1.0); longe = c * 0.88;
    p = mix(p, c * 0.66 * (0.85 + 0.3 * (0.4 - q.y)), fundo);
    p = mix(p, mix(ceu * 0.85, vec3(0.89, 0.86, 0.80), step(0.7, r)) * (1.0 - 0.35 * linha(q.x - 0.06, 0.012, w.x)), max(vao, jan));
    p = mix(p, mix(c * 1.04, mix(vec3(0.62, 0.72, 0.76), c, 0.35), step(0.5, sorte(c.rg))), guarda);
    p = p * (1.0 - 0.2 * linha(q.y + 0.47, 0.02, w.y));
  }
  else {
  // Prédio com pastilha: quadradinhos de tom diferente, coluna mais escura entre janelas
  vec2 t = vec2(q.x * 12.0, q.y * 11.0), wt = w * 12.0; float fina = 1.0 - smoothstep(0.25, 0.7, max(wt.x, wt.y));
  m = vec3(caixa(q, vec2(0.23, 0.25), s), 0.24, 1.0); longe = c * 0.93;
  p *= mix(1.0, 0.90 + 0.16 * sorte(floor(t) + cel * 13.0), fina); p *= 1.0 - 0.09 * step(abs(q.y), 0.29) - 0.16 * linha(q.y + 0.48, 0.02, w.y);
  p = mix(p, vec3(0.88, 0.86, 0.81), caixa(q, vec2(0.265, 0.285), s));
  p = mix(p, mix(ceu * 0.88, vec3(0.90, 0.88, 0.82), step(0.6, r) * step(0.5 * r - 0.25, q.y)) * (1.0 - 0.4 * linha(q.x, 0.014, w.x)), m.x);
  }
  return p;
}
void main() {
  vec3 n = normalize(vN), c = vCor.rgb, brilho = vec3(0.0);
  float tipo = vCor.a * 3.0;
  float sol = max(0.0, dot(n, dirSol));
  if (sol > 0.0) sol *= 1.0 - tapado(vP + n * 0.9, 0.0025);
  if (tipo < 0.5) {
    float est = floor(vCor.a * 127.5 + 0.5), vista = 0.0;
    // Fachadas vistas em fotografias: 1 varandas em tudo, 2 sem varandas, 3 varandas e azulejo, 4 só azulejo
    if (est > 17.5) { vista = est - 17.0; est = 0.0; }
    vec2 w = fwidth(vUv), q = vec2(fract(vUv.x) - 0.5, fract(vUv.y) - 0.5), cel = floor(vUv);
    float ve = 1.0 - smoothstep(0.22, 0.6, max(w.x, w.y));
    vec2 s = max(w * 0.7, vec2(0.004));
    if (est > 8.5) {
      vec3 m, longe, perto = moderna(est, c, n, cel, q, w, s, m, longe); float tom = sorte(cel + 7.0), acesa = step(1.0 - janelas * m.z, sorte(cel)) * step(0.0, vUv.y);
      if (vUv.y < 0.0) { perto = longe = c * 0.72; m = vec3(0.0); }
      c = mix(longe, perto, ve) * (0.88 + 0.12 * smoothstep(-0.5, 2.0, vUv.y));
      brilho = mix(vec3(1.0, 0.72, 0.38), vec3(0.96, 0.93, 0.82), tom) * acesa * (0.5 + 0.4 * tom) * mix(m.y * 0.8, m.x, ve);
    } else {
    float loja = est < 0.5 ? 1.0 : 0.0, terreo = step(cel.y, 0.5) * loja, acima = step(0.0, vUv.y);
    // Janela de cada tipo: casa, prédio, armazém, igreja, serviço público, anexo, coberto, ruína, monumento
    vec2 meia = vec2(0.2, 0.29), sobre = vec2(0.055, 0.035); float baixo = 0.02, luzes = 1.0;
    if (est > 7.5) { meia = vec2(0.09, 0.2); luzes = 0.15; }
    else if (est > 6.5) { meia = vec2(0.17, 0.26); luzes = 0.0; }
    else if (est > 4.5) { meia = vec2(0.0); acima = 0.0; luzes = 0.0; }
    else if (est > 3.5) { meia = vec2(0.33, 0.27); sobre = vec2(0.03, 0.03); luzes = 0.6; }
    else if (est > 2.5) { meia = vec2(0.13, 0.25); luzes = 0.12; }
    else if (est > 1.5) { meia = vec2(0.4, 0.1); baixo = 0.28; sobre = vec2(0.01); luzes = 0.35; }
    else if (est > 0.5) { meia = vec2(0.31, 0.24); sobre = vec2(0.02, 0.02); }
    meia = mix(meia, vec2(0.27, 0.38), terreo);
    vec2 p = q - vec2(0.0, mix(baixo, -0.1, terreo));
    // Nas igrejas e nos monumentos o vão acaba em arco
    if (est > 7.5 || (est > 2.5 && est < 3.5)) meia.x *= sqrt(max(0.05, 1.0 - pow(max(0.0, (p.y - meia.y * 0.4) / (meia.y * 0.6)), 2.0)));
    float cant = caixa(p, meia + sobre, s) * acima, vid = caixa(p, meia, s) * acima;
    float travessa = 1.0 - smoothstep(0.014, 0.014 + s.x, abs(p.x));
    float r = sorte(cel), acesa = step(1.0 - janelas * luzes, r);
    vec3 vidro = mix(vec3(0.27, 0.36, 0.43), vec3(0.48, 0.60, 0.68), smoothstep(-0.3, 0.3, p.y) * 0.7 + r * 0.2);
    vidro = mix(vidro, mix(vec3(0.45, 0.24, 0.16), vec3(0.20, 0.36, 0.30), step(0.5, r)), terreo * step(0.45, r));
    vidro = mix(vidro, vec3(0.93), travessa * (1.0 - terreo) * 0.8 * loja);
    if (est > 6.5 && est < 7.5) vidro = vec3(0.16, 0.15, 0.14);
    // Estores corridos em alguns andares dos prédios
    if (est > 0.5 && est < 1.5) vidro = mix(vidro, vec3(0.88, 0.86, 0.81), step(0.62, r) * step(0.35 * r, p.y + 0.1));
    vec3 perto = mix(mix(c, vec3(0.86, 0.83, 0.77), cant), vidro, vid);
    // Laje das varandas
    if (est > 0.5 && est < 1.5) perto *= 1.0 - 0.16 * (1.0 - smoothstep(0.05, 0.05 + s.y, fract(vUv.y)));
    if (est < 4.5) perto = mix(perto, vec3(0.70, 0.67, 0.61), 1.0 - smoothstep(0.09, 0.09 + s.y, vUv.y));
    // Casas do Porto: varanda de ferro em algumas colunas e azulejo em algumas fachadas
    if (est < 0.5 && cel.y > 0.5) {
      float col = sorte(vec2(cel.x, 3.0)), casaN = floor(vUv.x / 3.0);
      if (vista < 0.5 ? col > 0.55 : (abs(vista - 2.0) < 0.5 || vista > 3.5 ? false : true)) {
        float grade = step(abs(q.x), 0.36) * step(q.y, -0.13) * step(-0.44, q.y), barra = 1.0 - smoothstep(0.02, 0.02 + w.x * 9.0, abs(fract(q.x * 9.0) - 0.5) - 0.12), corrimao = 1.0 - smoothstep(0.018, 0.018 + s.y, abs(q.y + 0.15));
        perto = mix(perto, vec3(0.70, 0.67, 0.61), step(abs(q.x), 0.38) * (1.0 - smoothstep(0.03, 0.03 + s.y, abs(q.y + 0.45))));
        perto = mix(perto, vec3(0.13, 0.17, 0.16), grade * max(corrimao, barra * 0.75) * (1.0 - smoothstep(0.06, 0.16, w.x)));
      }
      if (vista < 0.5 ? sorte(vec2(casaN, 11.0)) > 0.6 : vista > 2.5) { vec2 a = fract(vec2(vUv.x * 7.0, vUv.y * 7.0)) - 0.5; float des = smoothstep(0.05, 0.12, abs(abs(a.x) + abs(a.y) - 0.34)); perto = mix(perto, mix(c * 0.72 + vec3(0.02, 0.05, 0.10), c * 1.06, des), (1.0 - cant) * (1.0 - vid) * step(0.5, 1.0 - step(0.36, abs(q.x)) * step(q.y, -0.13)) * (1.0 - smoothstep(0.012, 0.05, w.x))); }
    }
    float cheia = meia.x * meia.y * 4.0;
    c = mix(mix(c, vec3(0.42, 0.48, 0.53), cheia * 0.75), perto, ve);
    float tom = sorte(cel + 7.0);
    brilho = mix(vec3(1.0, 0.66, 0.30), vec3(1.0, 0.86, 0.62), tom) * acesa * (0.55 + 0.45 * tom) * mix(cheia * 0.85, vid, ve);
    c *= 0.86 + 0.14 * smoothstep(-0.5, 2.0, vUv.y);
    // Do chão para baixo, muro de granito: fiadas de pedra desencontradas
    if (vUv.y < 0.0 && est < 4.5 || vUv.y < 0.0 && est > 7.5) {
      float lado = dot(vP.xz, vec2(-n.z, n.x)), fy = vP.y / 0.62, fila = floor(fy); vec2 b = vec2(lado / 1.25 + fract(fila * 0.5), fy), fb = abs(fract(b) - 0.5), wb = fwidth(vec2(lado / 1.25, fy));
      float junta = max(smoothstep(0.47 - wb.x, 0.49, fb.x), smoothstep(0.44 - wb.y, 0.48, fb.y)) * (1.0 - smoothstep(0.15, 0.5, max(wb.x, wb.y)));
      c = mix(vec3(0.66, 0.62, 0.54), vec3(0.74, 0.70, 0.62), sorte(floor(b))) * (1.0 - 0.28 * junta);
    }
    }
  } else if (tipo < 1.5) {
    float f = fwidth(vUv.x);
    c *= 1.0 - 0.13 * (1.0 - smoothstep(0.12, 0.4, f)) * smoothstep(0.1, 0.9, abs(fract(vUv.x * 1.6) - 0.5) * 2.0);
  }
  // Coberturas planas com textura
  if (tipo > 2.05 && tipo < 2.5) {
    float qual = floor(vCor.a * 25.5 + 0.5); vec2 w = fwidth(vUv); float fino = 1.0 - smoothstep(0.3, 1.1, max(w.x, w.y));
    if (qual < 18.5) {
      // Laje: placas grandes de tom desigual, com juntas
      vec2 a = vUv / vec2(6.0, 4.0), f = abs(fract(a) - 0.5); c *= 1.0 + (0.09 * sorte(floor(a)) - 0.045) * (0.35 + 0.65 * fino) - 0.16 * fino * max(smoothstep(0.485 - w.x / 6.0, 0.5, f.x), smoothstep(0.48 - w.y / 4.0, 0.5, f.y));
    } else if (qual < 19.5) {
      // Lugares marcados: uma faixa de rodagem entre duas filas, e carros em alguns
      float y = mod(vUv.y, 16.0); float d = abs(y - 8.0) - 3.2; vec2 l = vec2(vUv.x / 2.6, d); float lugar = step(0.0, d); vec2 id = vec2(floor(l.x), floor(vUv.y / 16.0) * 2.0 + step(8.0, y));
      float risco = lugar * linha(abs(fract(l.x) - 0.5) - 0.5, 0.025, w.x / 2.6), h = sorte(id + 3.0);
      c = mix(vec3(0.66, 0.66, 0.65), vec3(0.95), risco * fino);
      float carro = step(0.45, h) * lugar * step(abs(fract(l.x) - 0.5), 0.36) * step(abs(d - 2.4), 2.05); vec3 pinta = h < 0.6 ? vec3(0.90) : h < 0.72 ? vec3(0.30, 0.33, 0.37) : h < 0.82 ? vec3(0.66, 0.68, 0.70) : h < 0.92 ? vec3(0.62, 0.20, 0.18) : vec3(0.24, 0.38, 0.58);
      c = mix(c, mix(pinta, vec3(0.20, 0.25, 0.29), step(abs(d - 2.5), 1.25) * step(0.75, abs(d - 2.5)) * step(abs(fract(l.x) - 0.5), 0.3)), carro * mix(0.6, 1.0, fino));
    } else if (qual < 20.5) {
      vec2 a = vUv / vec2(1.6, 2.4), f = abs(fract(a) - 0.5); float aro = max(smoothstep(0.45 - w.x / 1.6, 0.48, f.x), smoothstep(0.46 - w.y / 2.4, 0.485, f.y)) * fino;
      c = mix(mix(c * 0.85, vec3(0.76, 0.87, 0.93), 0.3 + 0.4 * sorte(floor(a))), vec3(0.93), aro * 0.8); brilho = vec3(1.0, 0.84, 0.58) * mix(0.35, 0.7, sorte(floor(a) + 2.0)) * noite * (1.0 - aro);
    } else c *= 1.0 - 0.17 * (1.0 - smoothstep(0.15, 0.5, w.x)) * smoothstep(0.36, 0.5, abs(fract(vUv.x * 1.1) - 0.5));
    c *= 1.0 + 0.2 * step(0.9, n.y);
  }
  // Árvores: a folha caduca muda com a estação; no inverno ficam os ramos
  if (tipo > 2.5) {
    float qual = vUv.x, h = vUv.y, perto = 1.0 - smoothstep(0.4, 1.2, fwidth(vP.y));
    vec3 cel = floor(vP * 4.6); float folha = sorte(cel.xz + cel.y * 3.7);
    if (qual < 0.5) {
      if (estacao > 2.5) { c = mix(vec3(0.50, 0.43, 0.36), vec3(0.62, 0.54, 0.45), h); if (perto > 0.5 && folha < 0.6) discard; }
      else if (estacao > 1.5) { c = h < 0.3 ? vec3(0.86, 0.66, 0.24) : h < 0.62 ? vec3(0.85, 0.49, 0.20) : h < 0.82 ? vec3(0.72, 0.32, 0.18) : mix(c, vec3(0.75, 0.66, 0.28), 0.6); }
      else if (estacao < 0.5) c = h < 0.12 ? vec3(0.93, 0.72, 0.80) : h < 0.18 ? vec3(0.66, 0.55, 0.84) : mix(c, vec3(0.66, 0.83, 0.42), 0.4);
    }
    c *= 0.88 + 0.24 * mix(0.5, folha, perto);
  }
  vec3 dia = c * (0.66 * vec3(0.95, 0.99, 1.06) + mix(0.13, 0.46 * sol, claro) * mix(vec3(1.06, 1.0, 0.9), vec3(1.5, 0.95, 0.55), quente)) + brilho * 0.4 * (1.0 - noite);
  vec3 escuro = c * vec3(0.24, 0.29, 0.40) * (0.8 + 0.4 * n.y) + brilho * 0.85;
  gl_FragColor = vec4(mix(mix(dia, escuro, noite), nevoa, smoothstep(2.0 - denso * 0.75, 6.5 - denso * 2.0, vD) * (0.85 + denso * 0.07)), 1.0);
}`;

export function casas(T, mapa, cena, { ox, oy, s }, { luz, nevoa, movel, sombra, plano = false }) {
  const material = new T.ShaderMaterial({ vertexShader: VERTICE, fragmentShader: FRAGMENTO, side: T.DoubleSide, defines: movel ? { LEVE: 1 } : {}, uniforms: { ...sombra.uniformes, estacao: { value: 1 }, noite: { value: 0 }, janelas: { value: 0 }, quente: { value: 0 }, claro: { value: 1 }, denso: { value: 0 }, dirSol: { value: new T.Vector3(-0.6, 1, 0.75).normalize() }, nevoa: { value: new T.Vector3() }, longe: { value: 1000 } } });
  const processo = new Worker('/vendor/casas.worker.js?v=32');
  // De noite, cada candeeiro é uma mancha quente no chão e um ponto de luz em cima
  const luzes = new T.ShaderMaterial({
    transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide, uniforms: { noite: { value: 0 }, longe: material.uniforms.longe, denso: material.uniforms.denso, ecra: { value: 1 } },
    vertexShader: `attribute vec2 canto; attribute float qual; uniform float longe, ecra; varying vec2 vC; varying float vQ, vD;
      void main() { vC = canto; vQ = qual; vec4 p = projectionMatrix * vec4(position, 1.0); vD = p.w / longe; if (qual > 0.5) { p.xy += canto * vec2(ecra, 1.0) * max(p.w * 0.006, 1.5); } p.z -= (qual > 0.5 ? 0.0009 : 0.0005) * p.w; gl_Position = p; }`,
    fragmentShader: `uniform float noite, denso; varying vec2 vC; varying float vQ, vD;
      void main() { float d = 1.0 - min(1.0, length(vC)); float f = vQ > 0.5 ? d * d : d * 0.42; f *= noite * (1.0 - smoothstep(1.6, 4.2 - denso, vD)); if (f < 0.004) discard; gl_FragColor = vec4(mix(vec3(1.0, 0.66, 0.3), vec3(1.0, 0.86, 0.6), vQ * d) * f, 1.0); }`,
  });
  const CANTOS = [[-1, -1], [1, -1], [1, 1], [-1, 1]], acesos = new T.Group();
  let verLuzes = true;
  acesos.renderOrder = 5; acesos.userData.reflete = acesos.userData.enfeite = true; cena.add(acesos);
  const acender = (l) => {
    const n = l.length / 3, pos = new Float32Array(n * 24), canto = new Float32Array(n * 16), qual = new Float32Array(n * 8), ind = new Uint32Array(n * 12);
    for (let i = 0; i < n; i++) for (let q = 0; q < 2; q++) CANTOS.forEach(([a, b], k) => { const v = i * 8 + q * 4 + k; pos.set(q ? [l[i * 3], l[i * 3 + 1] + 4.95, l[i * 3 + 2]] : [l[i * 3] + a * 8, l[i * 3 + 1] + 0.45, l[i * 3 + 2] + b * 8], v * 3); canto.set([a, b], v * 2); qual[v] = q; if (!k) ind.set([v, v + 1, v + 2, v, v + 2, v + 3], (i * 2 + q) * 6); });
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('canto', new T.BufferAttribute(canto, 2)); g.setAttribute('qual', new T.BufferAttribute(qual, 1)); g.setIndex(new T.BufferAttribute(ind, 1)); g.computeBoundingSphere();
    const o = new T.Mesh(g, luzes); o.renderOrder = 5; acesos.add(o); return o;
  };
  // Uma amostra escondida, para o desenho das casas ficar pronto antes de chegarem as primeiras
  // Tem de levar posições e normais, como as casas: sem elas a placa gráfica preparava outro desenho e parava tudo na primeira casa
  const amostra = new T.Mesh(molde(T), material); amostra.visible = false; cena.add(amostra);
  const nomes = letreiros(T);
  const quadrados = new Map(), maximo = movel ? 6 : 14, grupo = new T.Group();
  grupo.userData.sombra = true;
  cena.add(grupo);
  const pintar = (l, h, dir) => { const u = material.uniforms; u.noite.value = nomes.noite.value = l.k; luzes.uniforms.noite.value = Math.max(0, Math.min(1, (l.k - 0.45) / 0.4)); u.janelas.value = l.janelas; u.quente.value = l.quente; u.claro.value = l.sol; u.denso.value = l.nevoeiro; u.dirSol.value.copy(dir); material.uniforms.nevoa.value.set(...[1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)); };
  pintar(luz.e, nevoa, luz.dir);

  // As zonas guardadas chegam todas ao mesmo tempo: entram uma a uma, e nunca com o dedo a arrastar o mapa
  const porEntrar = [];
  let aEntrar = 0;
  const entrar = () => {
    aEntrar = 0;
    if (!porEntrar.length) return;
    if (movel && mapa.isMoving() && performance.now() - porEntrar[0].chegou < 2500) return void (aEntrar = setTimeout(entrar, 120));
    por(porEntrar.shift().d);
    if (porEntrar.length) aEntrar = setTimeout(entrar, movel ? 140 : 16);
  };
  processo.onmessage = ({ data: d }) => { porEntrar.push({ d, chegou: performance.now() }); aEntrar ||= setTimeout(entrar, 0); };
  function por(d) {
    const q = quadrados.get(d.chave);
    if (!q) return;
    if (d.erro || !d.ind.length) { if (d.erro) quadrados.delete(d.chave); return; }
    // Os 16 pedaços partilham os mesmos números; cada um só desenha a sua parte
    const partes = { position: new T.BufferAttribute(d.pos, 3), normal: new T.BufferAttribute(d.nor, 4, true), cor: new T.BufferAttribute(d.cor, 4, true), uv: new T.BufferAttribute(d.uv, 2) }, indice = new T.BufferAttribute(d.ind, 1);
    q.malha = new T.Group();
    for (const [inicio, conta, x, y, z, raio] of d.pedacos) {
      const g = new T.BufferGeometry();
      for (const k in partes) g.setAttribute(k, partes[k]);
      g.setIndex(indice); g.setDrawRange(inicio, conta); g.boundingSphere = new T.Sphere(new T.Vector3(x, y, z), raio);
      q.malha.add(new T.Mesh(g, material));
    }
    grupo.add(q.malha);
    q.rua = d.rua; q.vias = d.estradas;
    if (d.placas?.length) { q.placas = nomes.fazer(d.placas); cena.add(q.placas); }
    if (d.lampadas.length) q.luzes = acender(d.lampadas);
    sombra.velho();
    mapa.triggerRepaint();
  }

  let agora = 0;
  let parado = plano;
  function escolher() {
    if (parado || mapa.getZoom() < 14) return;
    const c = mapa.getCenter(), rad = (mapa.getBearing() * Math.PI) / 180, frente = Math.sin((mapa.getPitch() * Math.PI) / 180) * 0.75;
    const cx = ((c.lng + 180) / 360) * N + Math.sin(rad) * frente, cy = ((1 - Math.asinh(Math.tan((c.lat * Math.PI) / 180)) / Math.PI) / 2) * N - Math.cos(rad) * frente;
    // Os que estão à vista na parte de baixo do ecrã vão primeiro: são os que se veem de perto
    const lista = [], perto = new Set(), { clientWidth: L, clientHeight: A } = mapa.getContainer();
    for (const v of [1, 0.8, 0.6, 0.45]) for (const u of [0, 0.5, 1]) { const p = mapa.unproject([u * L, v * A]); perto.add(`${Math.floor(((p.lng + 180) / 360) * N)}/${Math.floor(((1 - Math.asinh(Math.tan((p.lat * Math.PI) / 180)) / Math.PI) / 2) * N)}`); }
    for (let x = Math.floor(cx) - 3; x <= cx + 3; x++) for (let y = Math.floor(cy) - 3; y <= cy + 3; y++) lista.push([Math.hypot(x + 0.5 - cx, y + 0.5 - cy) - (perto.has(`${x}/${y}`) ? 9 : 0), x, y]);
    lista.sort((a, b) => a[0] - b[0]);
    const url = mapa.getSource('omt').tiles?.[0];
    if (!url) return;
    agora++;
    for (const [, x, y] of lista.slice(0, maximo)) {
      const chave = `${x}/${y}`;
      if (quadrados.has(chave)) { quadrados.get(chave).usado = agora; continue; }
      quadrados.set(chave, { usado: agora });
      processo.postMessage({ chave, x, y, url: url.replace('{z}', 14).replace('{x}', x).replace('{y}', y), origem: [ox, oy, s], limite: movel ? 900 : 2600, detalhe: !movel });
    }
    // Larga da memória os quadrados que já ficaram para trás
    const velhos = [...quadrados].sort((a, b) => b[1].usado - a[1].usado).slice(maximo + 4);
    for (const [k, q] of velhos) { if (q.malha) { grupo.remove(q.malha); q.malha.children.forEach((o) => o.geometry.dispose()); } if (q.placas) { cena.remove(q.placas); q.placas.userData.largar(); } if (q.luzes) { acesos.remove(q.luzes); q.luzes.geometry.dispose(); } quadrados.delete(k); }
  }
  let espera = 0;
  mapa.on('move', () => { if (!espera) espera = setTimeout(() => { espera = 0; escolher(); }, 350); });
  escolher();
  let vezes = 1;
  return { pintar, plano(v) { parado = v; for (const q of quadrados.values()) if (q.placas) q.placas.visible = !v; escolher(); }, ruas: () => [...quadrados.values()].filter((q) => q.rua?.length).map((q) => q.rua), vias: () => [...quadrados.values()].filter((q) => q.vias?.length).map((q) => q.vias), estacao(v) { material.uniforms.estacao.value = v; }, longe(v) { vezes = v; }, candeeiros(v) { verLuzes = v; }, antes(m) {
    grupo.visible = !parado && mapa.getZoom() >= 14;
    acesos.visible = grupo.visible && verLuzes && luzes.uniforms.noite.value > 0; luzes.uniforms.ecra.value = mapa.getCanvas().clientHeight / mapa.getCanvas().clientWidth;
    // Distância da câmara ao centro do ecrã, para a névoa começar mais longe do que isso
    const c = mapa.getCenter(), x = (c.lng + 180) / 360, y = (1 - Math.asinh(Math.tan((c.lat * Math.PI) / 180)) / Math.PI) / 2;
    material.uniforms.longe.value = (m[3] * x + m[7] * y + m[15]) * vezes;
  }, alcance: () => material.uniforms.longe.value, quantos: () => [...quadrados.values()].filter((q) => q.malha).length };
}
