// Pede as casas quadrado a quadrado a um processo à parte e desenha as que estão perto do olhar.
const N = 2 ** 14;
const VERTICE = `
attribute vec4 cor; varying vec4 vCor; varying vec3 vN; varying vec2 vUv; varying float vD;
uniform float longe;
void main() { vCor = cor; vN = normal; vUv = uv; gl_Position = projectionMatrix * vec4(position, 1.0); vD = gl_Position.w / longe; }`;
const FRAGMENTO = `
varying vec4 vCor; varying vec3 vN; varying vec2 vUv; varying float vD;
uniform float noite; uniform vec3 nevoa;
float sorte(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float caixa(vec2 p, vec2 m, vec2 s) { vec2 d = smoothstep(m + s, m - s, abs(p)); return d.x * d.y; }
void main() {
  vec3 n = normalize(vN), c = vCor.rgb, brilho = vec3(0.0);
  float tipo = vCor.a * 3.0;
  float sol = max(0.0, dot(n, normalize(vec3(-0.6, 1.0, 0.75))));
  if (tipo < 0.5) {
    vec2 w = fwidth(vUv), q = vec2(fract(vUv.x) - 0.5, fract(vUv.y) - 0.5), cel = floor(vUv);
    float ve = 1.0 - smoothstep(0.22, 0.6, max(w.x, w.y));
    vec2 s = max(w * 0.7, vec2(0.004));
    float terreo = step(cel.y, 0.5), acima = step(0.0, vUv.y);
    vec2 meia = mix(vec2(0.2, 0.29), vec2(0.27, 0.38), terreo);
    vec2 p = q - vec2(0.0, mix(0.02, -0.1, terreo));
    float cant = caixa(p, meia + vec2(0.055, 0.035), s) * acima, vid = caixa(p, meia, s) * acima;
    float travessa = 1.0 - smoothstep(0.014, 0.014 + s.x, abs(p.x));
    float r = sorte(cel), acesa = step(0.62, r) * noite;
    vec3 vidro = mix(vec3(0.27, 0.36, 0.43), vec3(0.48, 0.60, 0.68), smoothstep(-0.3, 0.3, p.y) * 0.7 + r * 0.2);
    vidro = mix(vidro, mix(vec3(0.45, 0.24, 0.16), vec3(0.20, 0.36, 0.30), step(0.5, r)), terreo * step(0.45, r));
    vidro = mix(vidro, vec3(0.93), travessa * (1.0 - terreo) * 0.8);
    vec3 perto = mix(mix(c, vec3(0.86, 0.83, 0.77), cant), vidro, vid);
    perto = mix(perto, vec3(0.70, 0.67, 0.61), 1.0 - smoothstep(0.09, 0.09 + s.y, vUv.y));
    c = mix(mix(c, vec3(0.42, 0.48, 0.53), 0.17), perto, ve);
    brilho = vec3(1.0, 0.72, 0.36) * acesa * mix(0.2, vid, ve);
    c *= 0.86 + 0.14 * smoothstep(-0.5, 2.0, vUv.y);
  } else if (tipo < 1.5) {
    float f = fwidth(vUv.x);
    c *= 1.0 - 0.13 * (1.0 - smoothstep(0.12, 0.4, f)) * smoothstep(0.1, 0.9, abs(fract(vUv.x * 1.6) - 0.5) * 2.0);
  }
  vec3 dia = c * (0.66 * vec3(0.95, 0.99, 1.06) + 0.46 * sol * vec3(1.06, 1.0, 0.9));
  vec3 escuro = c * vec3(0.24, 0.29, 0.40) * (0.8 + 0.4 * n.y) + brilho * 0.85;
  gl_FragColor = vec4(mix(mix(dia, escuro, noite), nevoa, smoothstep(2.0, 6.5, vD) * 0.85), 1.0);
}`;

export function casas(T, mapa, cena, { ox, oy, s }, { noite, nevoa, movel }) {
  const material = new T.ShaderMaterial({ vertexShader: VERTICE, fragmentShader: FRAGMENTO, side: T.DoubleSide, uniforms: { noite: { value: noite ? 1 : 0 }, nevoa: { value: new T.Vector3() }, longe: { value: 1000 } } });
  const processo = new Worker('/vendor/casas.worker.js');
  const quadrados = new Map(), maximo = movel ? 6 : 14, grupo = new T.Group();
  cena.add(grupo);
  const pintar = (n, h) => { material.uniforms.noite.value = n ? 1 : 0; material.uniforms.nevoa.value.set(...[1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)); };
  pintar(noite, nevoa);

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
      processo.postMessage({ chave, x, y, url: url.replace('{z}', 14).replace('{x}', x).replace('{y}', y), origem: [ox, oy, s], limite: movel ? 900 : 2600 });
    }
    // Larga da memória os quadrados que já ficaram para trás
    const velhos = [...quadrados].sort((a, b) => b[1].usado - a[1].usado).slice(maximo + 4);
    for (const [k, q] of velhos) { if (q.malha) { grupo.remove(q.malha); q.malha.geometry.dispose(); } quadrados.delete(k); }
  }
  let espera = 0;
  mapa.on('move', () => { if (!espera) espera = setTimeout(() => { espera = 0; escolher(); }, 350); });
  escolher();
  return { pintar, antes(m) {
    grupo.visible = mapa.getZoom() >= 14;
    // Distância da câmara ao centro do ecrã, para a névoa começar mais longe do que isso
    const c = mapa.getCenter(), x = (c.lng + 180) / 360, y = (1 - Math.asinh(Math.tan((c.lat * Math.PI) / 180)) / Math.PI) / 2;
    material.uniforms.longe.value = m[3] * x + m[7] * y + m[15];
  }, quantos: () => [...quadrados.values()].filter((q) => q.malha).length };
}
