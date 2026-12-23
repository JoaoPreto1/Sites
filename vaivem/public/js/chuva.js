// Chuva a cair à volta de quem olha. A quantidade vem da observação do aeroporto.
export function chuva(T, camada, mapa, { movel, calmo }) {
  const N = movel ? 1600 : 5200, p = new Float32Array(N * 2 * 4);
  for (let i = 0; i < N; i++) { const a = [Math.random(), Math.random(), Math.random()]; p.set([...a, 0, ...a, 1], i * 8); }
  const g = new T.BufferGeometry();
  g.setAttribute('gota', new T.BufferAttribute(p, 4)); g.setAttribute('position', new T.BufferAttribute(new Float32Array(N * 2 * 3), 3));
  const m = new T.LineSegments(g, new T.ShaderMaterial({
    transparent: true, depthTest: false, depthWrite: false, uniforms: { meio: { value: new T.Vector3() }, lado: { value: 400 }, tempo: { value: 0 }, vento: { value: new T.Vector2() }, cor: { value: new T.Vector3() }, tom: { value: 0.4 } },
    vertexShader: `attribute vec4 gota; uniform vec3 meio; uniform float lado, tempo; uniform vec2 vento; varying float vF;
      void main() { float alto = lado * .7, y = fract(gota.y - tempo * (.85 + gota.x * .3)); vec3 q = vec3(fract(gota.x - meio.x / lado) - .5, y, fract(gota.z - meio.z / lado) - .5) * vec3(lado, alto, lado);
        float t = gota.w * alto * .075; q.y -= t; q.xz -= vento * (q.y - alto * .5); vF = 1. - gota.w * .85; gl_Position = projectionMatrix * vec4(q + meio, 1.); }`,
    fragmentShader: 'uniform vec3 cor; uniform float tom; varying float vF; void main() { gl_FragColor = vec4(cor, tom * vF); }',
  }));
  m.frustumCulled = false; m.visible = false; m.renderOrder = 5; camada.cima.add(m);
  let relogio;
  const u = m.material.uniforms;
  camada.cada.push((mpp) => {
    if (!m.visible) return;
    const c = mapa.getCenter(), [x, z] = camada.xz(c.toArray());
    u.lado.value = Math.max(90, mpp * Math.max(innerWidth, innerHeight) * 1.25);
    u.meio.value.set(x, (mapa.queryTerrainElevation(c) ?? 0) - 5, z);
    if (calmo.matches) return;
    u.tempo.value = (performance.now() / 1000 * 1.1) % 1000;
    clearTimeout(relogio);
    if (!document.hidden) relogio = setTimeout(() => mapa.triggerRepaint(), movel ? 45 : 30);
  });
  return (nivel, escuro, vento, de) => {
    m.visible = nivel > 0;
    g.setDrawRange(0, Math.round(N * [0, 0.35, 0.7, 1][nivel]) * 2);
    u.cor.value.set(...(escuro ? [0.72, 0.8, 0.9] : [0.88, 0.92, 0.96])); u.tom.value = escuro ? 0.5 : 0.75;
    // O vento diz de onde vem; a chuva cai inclinada para o lado contrário
    const k = Math.min(0.6, vento / 70), a = ((de ?? 0) * Math.PI) / 180;
    u.vento.value.set(-Math.sin(a) * k, Math.cos(a) * k);
    mapa.triggerRepaint();
  };
}
