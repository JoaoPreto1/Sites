import { M, THREE, cena, malha, material, triplanar } from '../motor/base.js';
import { CAIS, CAMINHOS, CUBO, PEDRAS, REDONDA, TERRACO, Y } from './lago.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);

// Tudo o que é parede, laje ou tábua sai da mesma caixa, repetida. Fica um desenho por material.
export async function fazerPavilhoes() {
  const [betao, reboco, soalho, pedra, teto] = await Promise.all(['concrete_wall_008', 'white_plaster_02', 'plank_flooring_04', 'large_sandstone_blocks', 'wood_plank_wall'].map((n) => material(n)));
  triplanar(betao, 3.2); betao.color.setScalar(1.45);
  triplanar(reboco, 2.6); reboco.color.setRGB(1.3, 1.22, 1.08);
  triplanar(soalho, 2.2); soalho.color.setScalar(1.25);
  triplanar(pedra, 3); pedra.color.setRGB(1.3, 1.2, 1.02);
  triplanar(teto, 2.6); teto.color.setRGB(3.6, 2.9, 2);
  const aco = new THREE.MeshStandardMaterial({ color: '#2a2723', metalness: 0.8, roughness: 0.4 });
  const madeira = new THREE.MeshStandardMaterial({ color: '#8a5e36', roughness: 0.55 });
  const vidro = new THREE.MeshPhysicalMaterial({ color: '#dfeee8', transparent: true, opacity: 0.13, roughness: 0.02, envMapIntensity: 2, side: THREE.DoubleSide, depthWrite: false });

  const pilhas = new Map(); const chaos = []; const muros = []; const tetos = [];
  const cx = (x, y, z, w, h, d, m, ry = 0) => { (pilhas.get(m) ?? pilhas.set(m, []).get(m)).push(M(x, y, z, ry, V(w, h, d))); };
  const ret = (x, z, w, d, ry = 0) => ({ x, z, w: w / 2, d: d / 2, c: Math.cos(ry), s: Math.sin(ry) });
  const chao = (x, z, w, d, h, ry) => chaos.push({ ...ret(x, z, w, d, ry), h });
  const muro = (x, y, z, w, h, d, m, ry = 0) => { cx(x, y, z, w, h, d, m, ry); muros.push({ ...ret(x, z, w, d, ry), y0: y - h / 2, y1: y + h / 2 }); };
  const cobre = (x, z, w, d, baixo, cima, ry) => { tetos.push({ ...ret(x, z, w, d, ry), baixo, cima }); chaos.push({ ...ret(x, z, w, d, ry), h: cima }); };

  // ── Galeria
  cx(0, Y - 0.24, 1, 36, 0.48, 17, soalho); chao(0, 1, 36, 17, Y);
  cx(0, 4.75, 0.2, 38, 0.34, 15.5, betao); cx(0, 4.55, 0.2, 37.4, 0.06, 15, teto); cobre(0, 0.2, 38, 15.5, 4.5, 4.92);
  muro(-1, 2.5, -2.6, 25, 4.15, 0.34, reboco); muro(12.8, 2.5, -5, 0.34, 4.15, 5, betao); muro(-16.2, 2.5, -1.8, 0.34, 4.15, 8.6, betao);
  for (let i = 0; i < 7; i++) for (const z of [6.6, -6.6]) cx(-16.5 + i * 5.5, 2.5, z, 0.09, 4.15, 0.09, aco);
  for (let i = 0; i < 6; i++) if (i !== 2 && i !== 3) muro(-13.75 + i * 5.5, 2.5, -6.6, 5.4, 4.1, 0.02, vidro);
  for (let i = 0; i < 70; i++) cx(-13 + i * 0.36, 4.42, 6.9, 0.05, 0.26, 1.6, madeira);
  cx(-3, Y + 0.42, 3, 3.4, 0.1, 0.62, madeira); for (const x of [-4.3, -1.7]) cx(x, Y + 0.19, 3, 0.1, 0.38, 0.5, aco);
  muros.push({ ...ret(-3, 3, 3.4, 0.62), y0: 0, y1: 0.9 });

  // ── Passadiços
  for (const [a, b] of CAMINHOS) {
    const dx = b[0] - a[0]; const dz = b[1] - a[1]; const L = Math.hypot(dx, dz); const n = Math.round(L / 0.62); const ry = -Math.atan2(dz, dx);
    for (let i = 0; i < n; i++) { const t = (i + 0.5) / n; cx(a[0] + dx * t, 0.25, a[1] + dz * t, 0.57, 0.12, 2, madeira2(), ry); }
    for (let i = 0; i <= L / 4; i++) { const t = (i * 4 + 1) / L; if (t < 1) for (const s of [-0.85, 0.85]) cx(a[0] + dx * t + (dz / L) * s, -0.4, a[1] + dz * t - (dx / L) * s, 0.12, 1.3, 0.12, aco, ry); }
    chao(a[0] + dx / 2, a[1] + dz / 2, L + 0.6, 2, 0.31, ry);
  }
  function madeira2() { return soalho; }

  // ── Sala redonda, com o céu ao meio
  {
    const g = new THREE.Group();
    g.position.set(REDONDA.x, 0, REDONDA.z);
    cena.add(g);
    malha(g, new THREE.CylinderGeometry(8.6, 8.6, 0.46, 72), pedra, 0, 0.19);
    const an = new THREE.Shape(); an.absarc(0, 0, 9, 0, Math.PI * 2, false);
    const fu = new THREE.Path(); fu.absarc(0, 0, 2.7, 0, Math.PI * 2, true); an.holes.push(fu);
    const ag = new THREE.ExtrudeGeometry(an, { depth: 0.32, bevelEnabled: false, curveSegments: 72 });
    ag.rotateX(-Math.PI / 2);
    malha(g, ag, betao, 0, 4.1);
    const parede = (r) => new THREE.CylinderGeometry(r, r, 3.7, 96, 1, true, 3.37, 3.4);
    const dentro = reboco.clone(); dentro.side = THREE.BackSide; triplanar(dentro, 2.6);
    malha(g, parede(6.2), dentro, 0, 2.27);
    malha(g, parede(6.45), reboco, 0, 2.27);
    for (const a of [3.37, 6.77]) malha(g, new THREE.BoxGeometry(0.04, 3.7, 0.27), reboco, Math.sin(a) * 6.32, 2.27, Math.cos(a) * 6.32, a);
    const pg = new THREE.CylinderGeometry(0.06, 0.06, 3.7, 10);
    for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; if (Math.abs(a - 5.9) < 0.3) continue; malha(g, pg, aco, Math.cos(a) * 8.2, 2.27, Math.sin(a) * 8.2); }
    malha(g, new THREE.CylinderGeometry(2.1, 2.1, 0.4, 60), pedra, 0, 0.6);
  }
  chaos.push({ redondo: 8.6, x: REDONDA.x, z: REDONDA.z, h: Y }, { redondo: 2.1, x: REDONDA.x, z: REDONDA.z, h: 0.8 }, { redondo: 9, x: REDONDA.x, z: REDONDA.z, h: 4.42 });
  tetos.push({ redondo: 9, furo: 2.7, x: REDONDA.x, z: REDONDA.z, baixo: 4.05, cima: 4.42 });

  // ── Cubo de vidro
  const c = Math.cos(CUBO.giro); const s = Math.sin(CUBO.giro);
  const noCubo = (x, z) => [CUBO.x + x * c + z * s, CUBO.z - x * s + z * c];
  const cc = (x, y, z, w, h, d, m, f = cx) => { const [a, b] = noCubo(x, z); f(a, y, b, w, h, d, m, CUBO.giro); };
  cc(0, Y - 0.24, 0, 11, 0.48, 11, pedra); chao(CUBO.x, CUBO.z, 11, 11, Y, CUBO.giro);
  cc(0, 5.6, 0, 10.8, 0.3, 10.8, betao); cobre(CUBO.x, CUBO.z, 10.8, 10.8, 5.4, 5.75, CUBO.giro);
  cc(0, 2.95, 4.7, 9.4, 5, 0.03, vidro, muro); cc(0, 2.95, -4.7, 9.4, 5, 0.03, vidro, muro);
  cc(4.7, 2.95, 3.1, 0.03, 5, 3.2, vidro, muro); cc(4.7, 2.95, -3.1, 0.03, 5, 3.2, vidro, muro);
  cc(-4.7, 2.95, 3.1, 0.03, 5, 3.2, vidro, muro); cc(-4.7, 2.95, -3.1, 0.03, 5, 3.2, vidro, muro);
  for (const x of [-4.7, 4.7]) for (const z of [-4.7, -1.5, 1.5, 4.7]) cc(x, 2.95, z, 0.1, 5.1, 0.1, aco);

  // ── Terraços: cinco degraus e uma sombra
  const T = TERRACO; const degraus = [];
  for (let i = 0; i < 5; i++) {
    const topo = Y + i * T.degrau; const z0 = T.z - i * T.fundo; const fim = T.z - 5 * T.fundo;
    cx(T.x, topo / 2 - 0.1 + i * 0.002, (z0 + fim) / 2, T.larg - i * 0.01, topo + 0.2, z0 - fim, i % 2 ? reboco : pedra);
    chao(T.x, (z0 + fim) / 2, T.larg, z0 - fim, topo);
    degraus.push({ y: topo, z: z0 - T.fundo / 2 });
  }
  const alto = degraus[4];
  cx(T.x, alto.y + 3, alto.z - 0.1, 7, 0.16, 4, teto); cobre(T.x, alto.z - 0.1, 7, 4, alto.y + 2.9, alto.y + 3.1);
  for (const x of [-3.3, 3.3]) for (const z of [-1.8, 1.7]) cx(T.x + x, alto.y + 1.5, alto.z + z, 0.09, 3, 0.09, aco);

  // ── Cais do livro e plataforma das pedras
  cx(CAIS.x, 0.22, CAIS.z, 5.6, 0.2, 5.6, soalho); chao(CAIS.x, CAIS.z, 5.6, 5.6, 0.33);
  malha(cena, new THREE.CylinderGeometry(2.9, 2.9, 0.22, 56), soalho, PEDRAS.x, 0.22, PEDRAS.z); chaos.push({ redondo: 2.9, x: PEDRAS.x, z: PEDRAS.z, h: 0.33 });

  return {
    cx, chaos, muros, tetos, degraus, noCubo, mats: { aco, madeira, pedra, betao, reboco, soalho },
    fechar() {
      const caixa = new THREE.BoxGeometry(1, 1, 1);
      for (const [m, l] of pilhas) {
        const im = new THREE.InstancedMesh(caixa, m, l.length);
        l.forEach((t, i) => im.setMatrixAt(i, t));
        im.castShadow = m !== vidro;
        im.receiveShadow = m !== vidro;
        im.frustumCulled = false;
        cena.add(im);
      }
    },
  };
}
export const dentroDe = (q, x, z, folga = 0) => {
  const a = x - q.x; const b = z - q.z;
  if (q.redondo) { const d = Math.hypot(a, b); return d < q.redondo + folga && d > (q.furo ?? -1); }
  return Math.abs(a * q.c - b * q.s) < q.w + folga && Math.abs(a * q.s + b * q.c) < q.d + folga;
};
