import { THREE, CALMO, malha } from '../motor/base.js';
import { rng } from '../motor/ruido.js';

// Uma coruja-das-neves vista de trás, que é como se vê quando se voa com ela
function penas(w, h, riscas, semente) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const x = c.getContext('2d');
  const r = rng(semente);
  x.fillStyle = '#eef0f2';
  x.fillRect(0, 0, w, h);
  for (let j = h + 20; j > -20; j -= 15) {
    for (let i = -10; i < w + 20; i += 17) {
      const a = i + (j % 30 ? 8 : 0) + (r() - 0.5) * 5;
      const g = 226 + r() * 26;
      x.fillStyle = `rgb(${g},${g + 1},${g + 3})`;
      x.strokeStyle = 'rgba(120,130,145,.32)';
      x.beginPath(); x.ellipse(a, j, 11, 15, 0, 0, 7); x.fill(); x.stroke();
      if (r() < riscas) { x.strokeStyle = 'rgba(62,58,60,.75)'; x.lineWidth = 3.2; x.beginPath(); x.arc(a, j + 1, 8, 0.5, 2.6); x.stroke(); x.lineWidth = 1; }
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

function asa(raiz, ponta, comp, dedos) {
  // contorno com as penas da ponta abertas
  const s = new THREE.Shape();
  s.moveTo(0, -raiz * 0.42);
  s.quadraticCurveTo(comp * 0.5, -raiz * 0.62, comp, -ponta * 0.35);
  if (dedos) {
    for (let i = 0; i < 6; i++) {
      const k = i / 5;
      const px = comp + 0.2 - k * k * 0.3; const py = -ponta * 0.35 + k * ponta * 1.1;
      s.lineTo(px, py);
      s.lineTo(comp - 0.06 - k * 0.12, py + ponta * 0.13);
    }
  } else s.lineTo(comp, ponta * 0.75);
  const n = 7;
  for (let i = 0; i <= n; i++) { const k = 1 - i / n; s.lineTo(comp * k * 0.9, raiz * (0.58 + 0.1 * (1 - k)) - (i % 2) * 0.025); }
  const g = new THREE.ShapeGeometry(s, 10);
  const p = g.attributes.position; const uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i); const y = p.getY(i);
    uv.setXY(i, x * 2.1, y * 2.1);
    p.setXYZ(i, x, 0.06 * Math.sin((x / comp) * 2.6) - y * y * 0.35, y);
  }
  g.computeVertexNormals();
  return g;
}

export function fazerCoruja() {
  const g = new THREE.Group();
  const dorso = penas(256, 256, 0.35, 3);
  const asaT = penas(256, 256, 0.55, 9);
  const m = new THREE.MeshStandardMaterial({ map: dorso, roughness: 0.95 });
  const ma = new THREE.MeshStandardMaterial({ map: asaT, roughness: 0.95, side: THREE.DoubleSide });
  const corpo = malha(g, new THREE.SphereGeometry(0.15, 28, 20), m, 0, 0, 0);
  corpo.scale.set(1, 0.85, 2.3);
  const cabeca = malha(g, new THREE.SphereGeometry(0.135, 26, 18), new THREE.MeshStandardMaterial({ map: penas(256, 256, 0.06, 5), roughness: 0.95 }), 0, 0.045, -0.36);
  cabeca.scale.set(1, 0.85, 0.9);
  const cauda = new THREE.Shape();
  cauda.moveTo(-0.06, 0);
  for (let i = 0; i <= 8; i++) { const a = -0.5 + i / 8; cauda.lineTo(a * 0.52, 0.42 - a * a * 0.25 - (i % 2) * 0.02); }
  cauda.lineTo(0.06, 0);
  const cg = new THREE.ShapeGeometry(cauda);
  cg.rotateX(Math.PI / 2);
  malha(g, cg, ma, 0, 0.0, 0.27, 0, -0.08);
  const asas = [1, -1].map((s) => {
    const ombro = new THREE.Group();
    ombro.position.set(s * 0.12, 0.06, -0.12);
    ombro.scale.x = s;
    malha(ombro, asa(0.36, 0.34, 0.46, false), ma, 0, 0, 0);
    const mao = new THREE.Group();
    mao.position.set(0.45, 0.02, 0);
    malha(mao, asa(0.34, 0.3, 0.42, true), ma, 0, 0, 0);
    ombro.add(mao);
    g.add(ombro);
    return { ombro, mao, s };
  });
  let fase = 0; let amp = 0;
  g.userData.bater = (dt, v, sobe) => {
    // bate as asas a subir ou a arrancar; em frente plana
    const quer = CALMO ? 0 : sobe > 0 ? 1 : v < 0.35 ? 0.75 : 0.22;
    amp += (quer - amp) * Math.min(1, dt * 3);
    fase += dt * (3.4 + amp * 4.4);
    const a = Math.sin(fase) * amp;
    const b = Math.sin(fase - 0.9) * amp;
    for (const q of asas) { q.ombro.rotation.z = q.s * (0.1 + a * 0.62); q.mao.rotation.z = -0.08 + b * 0.55; }
  };
  g.scale.setScalar(1.3);
  return g;
}
