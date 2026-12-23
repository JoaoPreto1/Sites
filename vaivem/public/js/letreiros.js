// Nomes dos shoppings, supermercados e outros edifícios grandes, numa placa na parede.
// Os letreiros de cada quadrado do mapa vão todos numa só imagem e numa só malha.
export function letreiros(T) {
  const noite = { value: 0 };
  const fazer = (lista) => {
    const L = 512, H = 64, n = lista.length, tela = document.createElement('canvas'), pos = [], uv = [], ind = [];
    tela.width = L; tela.height = H * n;
    const g = tela.getContext('2d'); g.textBaseline = 'middle'; g.textAlign = 'center';
    lista.forEach((l, i) => {
      g.font = '600 40px "Instrument Sans", Arial, sans-serif';
      const w = Math.min(L - 4, g.measureText(l.t).width + 44), y = i * H;
      g.fillStyle = l.m; g.fillRect(0, y, L, H); g.fillStyle = '#ffffff'; g.fillText(l.t, w / 2, y + H / 2 + 2, w - 24);
      const alt = Math.min(l.alt, (l.larg * H) / w), m = (alt * w) / H / 2, e = [l.n[1], -l.n[0]], b = pos.length / 3;
      for (const [a, c] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { pos.push(l.x + e[0] * m * a, l.y + (alt / 2) * c, l.z + e[1] * m * a); uv.push(((a + 1) / 2) * (w / L), 1 - (i + (1 - c) / 2) / n); }
      ind.push(b, b + 1, b + 2, b, b + 2, b + 3);
    });
    const textura = new T.CanvasTexture(tela); textura.anisotropy = 4;
    const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); geo.setIndex(ind); geo.computeBoundingSphere();
    const o = new T.Mesh(geo, new T.ShaderMaterial({ side: T.DoubleSide, uniforms: { folha: { value: textura }, noite }, vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * vec4(position, 1.); }', fragmentShader: 'uniform sampler2D folha; uniform float noite; varying vec2 vUv; void main() { vec3 c = texture2D(folha, vUv).rgb; gl_FragColor = vec4(c * mix(.96, 1.08, noite), 1.); }' }));
    o.userData.largar = () => { geo.dispose(); textura.dispose(); o.material.dispose(); };
    return o;
  };
  return { fazer, noite };
}
