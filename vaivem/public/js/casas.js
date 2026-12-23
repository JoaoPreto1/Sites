import { LER_SOMBRA } from '/js/sombras.js';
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
float caixa(vec2 p, vec2 m, vec2 s) { vec2 d = smoothstep(m + s, m - s, abs(p)); return d.x * d.y; }
void main() {
  vec3 n = normalize(vN), c = vCor.rgb, brilho = vec3(0.0);
  float tipo = vCor.a * 3.0;
  float sol = max(0.0, dot(n, dirSol));
  if (sol > 0.0) sol *= 1.0 - tapado(vP + n * 0.9, 0.0025);
  if (tipo < 0.5) {
    float est = floor(vCor.a * 51.0 + 0.5);
    vec2 w = fwidth(vUv), q = vec2(fract(vUv.x) - 0.5, fract(vUv.y) - 0.5), cel = floor(vUv);
    float ve = 1.0 - smoothstep(0.22, 0.6, max(w.x, w.y));
    vec2 s = max(w * 0.7, vec2(0.004));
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
      if (col > 0.55) {
        float grade = step(abs(q.x), 0.36) * step(q.y, -0.13) * step(-0.44, q.y), barra = 1.0 - smoothstep(0.02, 0.02 + w.x * 9.0, abs(fract(q.x * 9.0) - 0.5) - 0.12), corrimao = 1.0 - smoothstep(0.018, 0.018 + s.y, abs(q.y + 0.15));
        perto = mix(perto, vec3(0.70, 0.67, 0.61), step(abs(q.x), 0.38) * (1.0 - smoothstep(0.03, 0.03 + s.y, abs(q.y + 0.45))));
        perto = mix(perto, vec3(0.13, 0.17, 0.16), grade * max(corrimao, barra * 0.75) * (1.0 - smoothstep(0.06, 0.16, w.x)));
      }
      if (sorte(vec2(casaN, 11.0)) > 0.6) { vec2 a = fract(vec2(vUv.x * 7.0, vUv.y * 7.0)) - 0.5; float des = smoothstep(0.05, 0.12, abs(abs(a.x) + abs(a.y) - 0.34)); perto = mix(perto, mix(c * 0.72 + vec3(0.02, 0.05, 0.10), c * 1.06, des), (1.0 - cant) * (1.0 - vid) * step(0.5, 1.0 - step(0.36, abs(q.x)) * step(q.y, -0.13)) * (1.0 - smoothstep(0.012, 0.05, w.x))); }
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
  } else if (tipo < 1.5) {
    float f = fwidth(vUv.x);
    c *= 1.0 - 0.13 * (1.0 - smoothstep(0.12, 0.4, f)) * smoothstep(0.1, 0.9, abs(fract(vUv.x * 1.6) - 0.5) * 2.0);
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

export function casas(T, mapa, cena, { ox, oy, s }, { luz, nevoa, movel, sombra }) {
  const material = new T.ShaderMaterial({ vertexShader: VERTICE, fragmentShader: FRAGMENTO, side: T.DoubleSide, uniforms: { ...sombra.uniformes, estacao: { value: 1 }, noite: { value: 0 }, janelas: { value: 0 }, quente: { value: 0 }, claro: { value: 1 }, denso: { value: 0 }, dirSol: { value: new T.Vector3(-0.6, 1, 0.75).normalize() }, nevoa: { value: new T.Vector3() }, longe: { value: 1000 } } });
  const processo = new Worker('/vendor/casas.worker.js?v=19');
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
  acesos.renderOrder = 5; acesos.userData.reflete = true; cena.add(acesos);
  const acender = (l) => {
    const n = l.length / 3, pos = new Float32Array(n * 24), canto = new Float32Array(n * 16), qual = new Float32Array(n * 8), ind = new Uint32Array(n * 12);
    for (let i = 0; i < n; i++) for (let q = 0; q < 2; q++) CANTOS.forEach(([a, b], k) => { const v = i * 8 + q * 4 + k; pos.set(q ? [l[i * 3], l[i * 3 + 1] + 4.95, l[i * 3 + 2]] : [l[i * 3] + a * 8, l[i * 3 + 1] + 0.45, l[i * 3 + 2] + b * 8], v * 3); canto.set([a, b], v * 2); qual[v] = q; if (!k) ind.set([v, v + 1, v + 2, v, v + 2, v + 3], (i * 2 + q) * 6); });
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('canto', new T.BufferAttribute(canto, 2)); g.setAttribute('qual', new T.BufferAttribute(qual, 1)); g.setIndex(new T.BufferAttribute(ind, 1)); g.computeBoundingSphere();
    const o = new T.Mesh(g, luzes); o.renderOrder = 5; acesos.add(o); return o;
  };
  const quadrados = new Map(), maximo = movel ? 6 : 14, grupo = new T.Group();
  grupo.userData.sombra = true;
  cena.add(grupo);
  const pintar = (l, h, dir) => { const u = material.uniforms; u.noite.value = l.k; luzes.uniforms.noite.value = Math.max(0, Math.min(1, (l.k - 0.45) / 0.4)); u.janelas.value = l.janelas; u.quente.value = l.quente; u.claro.value = l.sol; u.denso.value = l.nevoeiro; u.dirSol.value.copy(dir); material.uniforms.nevoa.value.set(...[1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)); };
  pintar(luz.e, nevoa, luz.dir);

  processo.onmessage = ({ data: d }) => {
    const q = quadrados.get(d.chave);
    if (!q) return;
    if (d.erro || !d.ind.length) { if (d.erro) quadrados.delete(d.chave); return; }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.BufferAttribute(d.pos, 3));
    g.setAttribute('normal', new T.BufferAttribute(d.nor, 4, true));
    g.setAttribute('cor', new T.BufferAttribute(d.cor, 4, true));
    g.setAttribute('uv', new T.BufferAttribute(d.uv, 2));
    g.setIndex(new T.BufferAttribute(d.ind, 1));
    g.computeBoundingSphere();
    q.malha = new T.Mesh(g, material);
    grupo.add(q.malha);
    q.rua = d.rua; q.vias = d.estradas;
    if (d.lampadas.length) q.luzes = acender(d.lampadas);
    sombra.velho();
    mapa.triggerRepaint();
  };

  let agora = 0;
  function escolher() {
    if (mapa.getZoom() < 14) return;
    const c = mapa.getCenter(), rad = (mapa.getBearing() * Math.PI) / 180, frente = Math.sin((mapa.getPitch() * Math.PI) / 180) * 0.75;
    const cx = ((c.lng + 180) / 360) * N + Math.sin(rad) * frente, cy = ((1 - Math.asinh(Math.tan((c.lat * Math.PI) / 180)) / Math.PI) / 2) * N - Math.cos(rad) * frente;
    const lista = [];
    for (let x = Math.floor(cx) - 3; x <= cx + 3; x++) for (let y = Math.floor(cy) - 3; y <= cy + 3; y++) lista.push([Math.hypot(x + 0.5 - cx, y + 0.5 - cy), x, y]);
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
    for (const [k, q] of velhos) { if (q.malha) { grupo.remove(q.malha); q.malha.geometry.dispose(); } if (q.luzes) { acesos.remove(q.luzes); q.luzes.geometry.dispose(); } quadrados.delete(k); }
  }
  let espera = 0;
  mapa.on('move', () => { if (!espera) espera = setTimeout(() => { espera = 0; escolher(); }, 350); });
  escolher();
  let vezes = 1;
  return { pintar, ruas: () => [...quadrados.values()].filter((q) => q.rua?.length).map((q) => q.rua), vias: () => [...quadrados.values()].filter((q) => q.vias?.length).map((q) => q.vias), estacao(v) { material.uniforms.estacao.value = v; }, longe(v) { vezes = v; }, candeeiros(v) { verLuzes = v; }, antes(m) {
    grupo.visible = mapa.getZoom() >= 14;
    acesos.visible = grupo.visible && verLuzes && luzes.uniforms.noite.value > 0; luzes.uniforms.ecra.value = mapa.getCanvas().clientHeight / mapa.getCanvas().clientWidth;
    // Distância da câmara ao centro do ecrã, para a névoa começar mais longe do que isso
    const c = mapa.getCenter(), x = (c.lng + 180) / 360, y = (1 - Math.asinh(Math.tan((c.lat * Math.PI) / 180)) / Math.PI) / 2;
    material.uniforms.longe.value = (m[3] * x + m[7] * y + m[15]) * vezes;
  }, quantos: () => [...quadrados.values()].filter((q) => q.malha).length };
}
