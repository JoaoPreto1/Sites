import { THREE, malha, tempo } from '../motor/base.js';

export function fazerJoaninha() {
  const fora = new THREE.Group();
  const g = new THREE.Group();
  g.scale.setScalar(1.15);
  fora.add(g);
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const verm = new THREE.MeshPhysicalMaterial({ color: '#c3210f', roughness: 0.2, clearcoat: 1 });
  const preto = new THREE.MeshPhysicalMaterial({ color: '#0c0b0b', roughness: 0.25, clearcoat: 1 });
  const creme = new THREE.MeshStandardMaterial({ color: '#efe9dc' });
  const veu = new THREE.MeshPhysicalMaterial({ color: '#efe8d4', transparent: true, opacity: 0.4, roughness: 0.15, side: THREE.DoubleSide, depthWrite: false });
  const casca = new THREE.SphereGeometry(0.52, 40, 24, Math.PI / 2, Math.PI, 0, Math.PI / 2);
  const asas = [];
  const cascas = [];
  for (const s of [1, -1]) {
    const q = new THREE.Group();
    const e = malha(q, casca, verm);
    e.scale.set(1.02, 1.02, 1.34);
    if (s > 0) e.rotation.y = Math.PI;
    for (const [a, f] of [[0.55, 0.62], [1.35, 0.75], [2.35, 0.62], [1.8, 1.2]]) {
      const n = V(-Math.sin(f) * Math.sin(a) * s * -1, Math.cos(f), -Math.sin(f) * Math.cos(a));
      if (s < 0) n.x = -Math.abs(n.x); else n.x = Math.abs(n.x);
      const d = malha(q, new THREE.SphereGeometry(0.085, 16, 10), preto, n.x * 0.53, n.y * 0.53, n.z * 0.697);
      d.scale.set(1, 0.35, 1);
      d.quaternion.setFromUnitVectors(V(0, 1, 0), n);
    }
    q.position.set(s * 0.08, 0.06, 0.02);
    q.rotation.set(0.12, -s * 0.3, -s * 0.24, 'YXZ');
    g.add(q);
    cascas.push([q, s]);
    const w = new THREE.Shape();
    w.moveTo(0, 0);
    w.bezierCurveTo(0.5, 0.35, 1.35, 0.4, 1.5, 0.1);
    w.bezierCurveTo(1.45, -0.25, 0.6, -0.3, 0, 0);
    const eixo = new THREE.Group();
    eixo.position.set(s * 0.12, 0.2, -0.05);
    g.add(eixo);
    const a = malha(eixo, new THREE.ShapeGeometry(w, 24), veu, 0, 0, 0, 0, -Math.PI / 2 + 0.1, 0);
    a.castShadow = false;
    a.scale.x = s;
    asas.push([eixo, s]);
  }
  malha(g, new THREE.SphereGeometry(0.4, 28, 20), preto, 0, 0, 0.02).scale.set(0.95, 0.55, 1.25);
  malha(g, new THREE.SphereGeometry(0.3, 24, 18), preto, 0, 0.08, -0.5).scale.set(1.15, 0.75, 0.7);
  malha(g, new THREE.SphereGeometry(0.17, 20, 14), preto, 0, 0.04, -0.72);
  for (const s of [1, -1]) {
    malha(g, new THREE.SphereGeometry(0.075, 12, 8), creme, s * 0.22, 0.2, -0.58).scale.y = 0.6;
    malha(g, new THREE.CylinderGeometry(0.012, 0.012, 0.3, 6), preto, s * 0.12, 0.12, -0.95, s * -0.5, -1.2);
    for (const z of [-0.35, 0, 0.3]) malha(g, new THREE.CylinderGeometry(0.022, 0.018, 0.42, 6), preto, s * 0.42, -0.18, z, 0, 0, s * 0.9);
  }
  g.traverse((o) => { o.receiveShadow = false; o.castShadow = false; });
  fora.userData.bater = (dt, v, sobe) => {
    const t = tempo.t * 58;
    for (const [e, s] of asas) { e.rotation.z = s * (0.25 + Math.sin(t) * 0.75); e.rotation.y = s * (0.25 - v * 0.2); }
    for (const [q, s] of cascas) q.rotation.set(0.12, -s * (0.45 + sobe * 0.1), -s * 0.42, 'YXZ');
    g.rotation.z = Math.sin(tempo.t * 3.1) * 0.06;
    g.position.y = Math.sin(tempo.t * 7) * 0.05;
  };
  return fora;
}
