// Ferramentas para levantar peças em metros, usadas pelas estátuas e pelas fontes.
export function montagem(T) {
  const mat = (cor, extra = {}) => new T.MeshLambertMaterial({ color: cor, ...extra });
  const peca = (g, m, pai) => { const o = new T.Mesh(g, m); pai.add(o); return o; };
  // Barra entre dois pontos, para vigas, pilares e treliças
  const barra = (a, b, larg, alt, m, pai) => {
    const va = new T.Vector3(...a), vb = new T.Vector3(...b), d = va.distanceTo(vb);
    const o = peca(new T.BoxGeometry(larg, alt, d), m, pai);
    o.position.copy(va).add(vb).multiplyScalar(0.5);
    o.quaternion.setFromRotationMatrix(new T.Matrix4().lookAt(vb, va, Math.abs(vb.y - va.y) > d * 0.95 ? new T.Vector3(0, 0, 1) : new T.Vector3(0, 1, 0)));
    return o;
  };
  // Junta todas as peças do mesmo material numa só: menos trabalho para a placa gráfica
  const juntar = (g) => {
    const por = new Map(), fora = [];
    g.updateMatrixWorld(true);
    g.traverse((o) => { if (o.isMesh) { por.has(o.material) ? por.get(o.material).push(o) : por.set(o.material, [o]); fora.push(o.geometry); } });
    g.clear();
    for (const [m, l] of por) {
      const gs = l.map((o) => (o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()).applyMatrix4(o.matrixWorld)), n = gs.reduce((t, x) => t + x.attributes.position.count, 0) * 3;
      const p = new Float32Array(n), q = new Float32Array(n); let i = 0;
      for (const x of gs) { p.set(x.attributes.position.array, i); q.set(x.attributes.normal.array, i); i += x.attributes.position.array.length; x.dispose(); }
      const t = new T.BufferGeometry(); t.setAttribute('position', new T.BufferAttribute(p, 3)); t.setAttribute('normal', new T.BufferAttribute(q, 3));
      g.add(new T.Mesh(t, m));
    }
    fora.forEach((x) => x.dispose());
  };
  return { mat, peca, barra, juntar };
}
