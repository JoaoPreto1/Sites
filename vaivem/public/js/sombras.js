// Sombras do sol: um retrato da cidade visto do lado do sol diz que pontos ficam tapados.
const EMPACOTAR = 'vec4 emp(float z) { z = clamp(z, 0., .9999) * 255.; float a = floor(z); float b = floor((z - a) * 255.); return vec4(a / 255., b / 255., 0., 1.); }';
export const LER_SOMBRA = `
uniform sampler2D retrato; uniform mat4 mSol; uniform float forca, passoS;
float tapado(vec3 p, float folga) {
  if (forca < .01) return 0.;
  vec3 q = (mSol * vec4(p, 1.)).xyz * .5 + .5;
  if (q.x < .01 || q.x > .99 || q.y < .01 || q.y > .99 || q.z > 1.) return 0.;
  float s = 0.;
#ifdef LEVE
  // No telemóvel chegam quatro leituras
  for (int i = 0; i < 2; i++) for (int j = 0; j < 2; j++) { vec2 t = textureLod(retrato, q.xy + (vec2(float(i), float(j)) - .5) * 1.5 * passoS, 0.).rg; s += step(t.r + t.g / 255., q.z - folga); }
  s *= 2.25;
#else
  for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) { vec2 t = textureLod(retrato, q.xy + vec2(float(i), float(j)) * passoS, 0.).rg; s += step(t.r + t.g / 255., q.z - folga); }
#endif
  vec2 b = smoothstep(.5, .4, abs(q.xy - .5));
  return s / 9. * b.x * b.y;
}`;

/** Forma vazia para preparar desenhos na placa gráfica: com posições e normais, para o desenho servir às formas a sério. */
export const molde = (T) => { const g = new T.BufferGeometry(); for (const k of ['position', 'normal']) g.setAttribute(k, new T.BufferAttribute(new Float32Array(3), 3)); return g; };
export function sombras(T, mapa, camada, cena, { movel }) {
  const { camara, lnglat, mpp } = camada, LADO = movel ? 1024 : 2048, N = movel ? 64 : 88;
  const alvo = new T.WebGLRenderTarget(LADO, LADO, { minFilter: T.NearestFilter, magFilter: T.NearestFilter, generateMipmaps: false });
  const uniformes = { retrato: { value: alvo.texture }, mSol: { value: new T.Matrix4() }, forca: { value: 0 }, passoS: { value: 1.2 / LADO } };
  const material = new T.ShaderMaterial({ side: T.DoubleSide, vertexShader: 'void main() { gl_Position = projectionMatrix * modelMatrix * vec4(position, 1.); }', fragmentShader: `${EMPACOTAR} void main() { gl_FragColor = emp(gl_FragCoord.z); }` });
  // O chão que recebe a sombra acompanha o relevo; puxado um pouco para a frente para não se perder nele
  const g = new T.BufferGeometry(), pos = new Float32Array(N * N * 3), ind = [];
  for (let i = 0; i < N - 1; i++) for (let j = 0; j < N - 1; j++) { const a = i * N + j; ind.push(a, a + 1, a + N, a + 1, a + N + 1, a + N); }
  g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setIndex(ind);
  const chao = new T.Mesh(g, new T.ShaderMaterial({
    transparent: true, depthWrite: false, side: T.DoubleSide, defines: movel ? { LEVE: 1 } : {}, uniforms: { ...uniformes, tinta: { value: new T.Vector3(0.07, 0.11, 0.24) } },
    vertexShader: 'varying vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * vec4(position, 1.); vec4 c = projectionMatrix * vec4(position + vec3(0., 6., 0.), 1.); gl_Position.z = c.z / c.w * gl_Position.w; }',
    fragmentShader: `varying vec3 vP; uniform vec3 tinta; ${LER_SOMBRA} void main() { float s = tapado(vP, .004); if (s < .02) discard; gl_FragColor = vec4(tinta, s * forca * .5); }`,
  }));
  chao.frustumCulled = false; chao.visible = false;
  const palco = new T.Scene(); palco.add(chao);
  let dir = null, feito = null, velho = true, relvado = null, leve = false, pedida = 0;
  mapa.on('idle', () => { velho = true; });

  function montar(c, raio) {
    // Eixos vistos do sol
    const d = dir, u = new T.Vector3(d.z, 0, -d.x).normalize(), v = new T.Vector3().crossVectors(d, u), alto = Math.max(raio * d.y + 140, 200), fundo = raio * 1.6 + 500;
    const passo = (2 * raio) / LADO, cx = Math.round(u.dot(c) / passo) * passo, cy = Math.round(v.dot(c) / passo) * passo, cz = d.dot(c);
    uniformes.mSol.value.set(u.x / raio, u.y / raio, u.z / raio, -cx / raio, v.x / alto, v.y / alto, v.z / alto, -cy / alto, -d.x / fundo, -d.y / fundo, -d.z / fundo, cz / fundo, 0, 0, 0, 1);
  }
  return {
    uniformes,
    preparar(r3) { const o = new T.Mesh(molde(T), material), s = new T.Scene(); s.add(o); return Promise.all([r3.compileAsync(palco, camara), r3.compileAsync(s, camara)]); },
    leve(v) { leve = v; uniformes.forca.value = leve ? 0 : pedida; velho = true; },
    sol(d, forca) { dir = d; pedida = d ? forca : 0; uniformes.forca.value = leve ? 0 : pedida; velho = true; feito = null; },
    velho() { velho = true; },
    /** Antes de desenhar: refaz o retrato só quando a vista, as casas ou o sol mudaram. */
    retratar(r3) {
      const ha = uniformes.forca.value > 0.01 && mapa.getZoom() >= 14.2;
      chao.visible = ha;
      if (!ha) return;
      const [x, z] = camada.xz(mapa.getCenter().toArray()), raio = Math.max(320, Math.min(movel ? 900 : 1500, mpp() * 620));
      const mexeu = !feito || Math.hypot(feito.x - x, feito.z - z) > feito.raio * 0.12 || Math.abs(feito.raio / raio - 1) > 0.15;
      if (!mexeu && !velho) return;
      // No telemóvel, com o mapa a mexer, a sombra que já há serve até se sair dela
      if (movel && feito && mapa.isMoving() && Math.hypot(feito.x - x, feito.z - z) < feito.raio * 0.6 && feito.raio / raio < 1.8 && raio / feito.raio < 1.8) { velho ||= mexeu; return; }
      if (!mexeu && feito && performance.now() - feito.quando < 400) return;
      velho = false; feito = { x, z, raio, quando: performance.now() };
      const h = mapa.queryTerrainElevation([...lnglat(x, z)]) ?? 0;
      montar(new T.Vector3(x, h, z), raio);
      for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const k = (i * N + j) * 3, a = x + ((i / (N - 1)) * 2 - 1) * raio, b = z + ((j / (N - 1)) * 2 - 1) * raio; pos[k] = a; pos[k + 1] = (mapa.queryTerrainElevation(lnglat(a, b)) ?? h); pos[k + 2] = b; }
      g.attributes.position.needsUpdate = true;
      const guardada = camara.projectionMatrix.clone(), vistos = cena.children.map((o) => o.visible);
      cena.children.forEach((o) => { o.visible = o.visible && !!o.userData.sombra; });
      camara.projectionMatrix.copy(uniformes.mSol.value);
      cena.overrideMaterial = material;
      const antes = relvado; relvado = r3.getRenderTarget();
      r3.setRenderTarget(alvo); r3.setClearColor(0xffffff, 1); r3.clear();
      r3.render(cena, camara);
      r3.setRenderTarget(relvado); relvado = antes;
      cena.overrideMaterial = null;
      cena.children.forEach((o, i) => { o.visible = vistos[i]; });
      camara.projectionMatrix.copy(guardada);
    },
    desenhar(r3) { if (chao.visible) r3.render(palco, camara); },
  };
}
