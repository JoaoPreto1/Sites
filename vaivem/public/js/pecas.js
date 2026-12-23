// Bocados 3D que os autocarros e os metros partilham.
import { tinta } from './cor.js';

/** Junta caixas [x, y, z, largura, altura, fundo, cor] numa só forma. */
export function solido(T, partes) {
  const p = [], n = [], c = [];
  for (const [x, y, z, lx, ly, lz, cor = [1, 1, 1]] of partes) {
    const g = new T.BoxGeometry(lx, ly, lz).toNonIndexed().translate(x, y, z);
    p.push(...g.attributes.position.array); n.push(...g.attributes.normal.array);
    for (let i = 0; i < g.attributes.position.count; i++) c.push(...cor);
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3));
  return g;
}

/** Placas com o número da linha, sempre viradas para nós. */
export function placas(T, camada, mapa, linhas, MAX, redonda = false, CW = 100) {
  const COL = Math.floor(1000 / CW), LIN = Math.ceil(linhas.length / COL), CH = 60, tela = Object.assign(document.createElement('canvas'), { width: COL * CW, height: LIN * CH }), pincel = tela.getContext('2d');
  pincel.font = '700 34px "Instrument Sans", "Segoe UI", sans-serif'; pincel.textAlign = 'center'; pincel.textBaseline = 'middle';
  linhas.forEach((l, i) => {
    l.i = i;
    const x = (i % COL) * CW, y = Math.floor(i / COL) * CH;
    pincel.beginPath(); redonda ? pincel.arc(x + CW / 2, y + CH / 2, CH / 2 - 4, 0, 7) : pincel.roundRect(x + 5, y + 5, CW - 10, CH - 10, 15);
    pincel.fillStyle = l.cor; pincel.fill(); pincel.lineWidth = 5; pincel.strokeStyle = '#fff'; pincel.stroke();
    pincel.fillStyle = tinta(l.cor); pincel.fillText(l.nome, x + CW / 2, y + CH / 2 + 2, CW - 22);
  });
  const g = new T.InstancedBufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute([-0.5, 0, 0, 0.5, 0, 0, 0.5, 1, 0, -0.5, 0, 0, 0.5, 1, 0, -0.5, 1, 0], 3));
  const sitio = new T.InstancedBufferAttribute(new Float32Array(MAX * 3), 3), qual = new T.InstancedBufferAttribute(new Float32Array(MAX * 2), 2);
  sitio.setUsage(T.DynamicDrawUsage); qual.setUsage(T.DynamicDrawUsage);
  g.setAttribute('sitio', sitio); g.setAttribute('qual', qual);
  const textura = new T.CanvasTexture(tela); textura.anisotropy = 4;
  const malha = new T.Mesh(g, new T.ShaderMaterial({
    transparent: true, depthTest: false, depthWrite: false, uniforms: { tela: { value: textura }, ecra: { value: new T.Vector2(1, 1) }, tam: { value: 1 } },
    vertexShader: `attribute vec3 sitio; attribute vec2 qual; uniform vec2 ecra; uniform float tam; varying vec2 vUv;
      void main() { float k = floor(qual.x + .5); vUv = vec2((mod(k, ${COL}.) + position.x + .5) / ${COL}., 1. - (floor(k / ${COL}.) + 1. - position.y) / ${LIN}.); vec4 c = projectionMatrix * vec4(sitio, 1.); c.xy += (position.xy * vec2(${(CW * 0.4).toFixed(1)}, 24.) * tam * qual.y + vec2(0., 4.)) / ecra * 2. * c.w; gl_Position = c; }`,
    fragmentShader: 'uniform sampler2D tela; varying vec2 vUv; void main() { vec4 c = texture2D(tela, vUv); if (c.a < .05) discard; gl_FragColor = c; }',
  }));
  malha.frustumCulled = false; malha.renderOrder = 20; camada.cima.add(malha);
  return {
    por(n, x, y, z, i, tamanho) { sitio.setXYZ(n, x, y, z); qual.setXY(n, i, tamanho); },
    fim(n, mpp) { const c = mapa.getCanvas(); g.instanceCount = n; sitio.needsUpdate = qual.needsUpdate = true; malha.material.uniforms.ecra.value.set(c.clientWidth, c.clientHeight); malha.material.uniforms.tam.value = Math.max(0.72, Math.min(1.1, 1.2 - mpp * 0.06)); },
  };
}

/** Onde fica a distância s num traçado { p, s }; para lá das pontas segue em frente. */
export function em(t, s) {
  let a = 1, b = t.s.length - 1;
  while (a < b) { const m = (a + b) >> 1; t.s[m] < s ? (a = m + 1) : (b = m); }
  const k = (s - t.s[a - 1]) / (t.s[a] - t.s[a - 1] || 1), p = t.p[a - 1], q = t.p[a];
  return [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k, a];
}

/** O veículo debaixo do dedo, contando com a placa. */
export function tocado(T, mapa, camara, p, lista) {
  const { clientWidth: w, clientHeight: h } = mapa.getCanvas(), v = new T.Vector3();
  let melhor = null, m = 28;
  for (const b of lista) if (b.k >= 0) for (const [y, sobe] of [[b.topo, 15], [b.y + 1, 0]]) {
    v.set(b.px, y, b.pz).applyMatrix4(camara.projectionMatrix);
    if (Math.abs(v.x) > 1.1 || Math.abs(v.y) > 1.1) continue;
    const d = Math.hypot(((v.x + 1) / 2) * w - p.x, ((1 - v.y) / 2) * h - sobe - p.y);
    if (d < m) { m = d; melhor = b.id; }
  }
  tocado.d = m;
  return melhor;
}
