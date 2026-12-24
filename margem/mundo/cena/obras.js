import { THREE, TOQUE, cena, malha, textura } from '../motor/base.js';
import { CUBO, REDONDA, TERRACO, Y } from './lago.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);

// Onde fica cada quadro: meio, para onde está virado, largura
function lugares(sala, pav) {
  if (sala === 'galeria') return Array.from({ length: 6 }, (_, i) => ({ p: V(-10.9 + i * 3.95, 2.42, -2.38), a: 0, w: 2.8 }));
  if (sala === 'redonda') return [3.92, 4.69, 5.45, 6.22].map((t) => ({ p: V(REDONDA.x + Math.sin(t) * 6, 2.35, REDONDA.z + Math.cos(t) * 6), a: t + Math.PI, w: 2.7 }));
  if (sala === 'cubo') return [[0.6, -3.7, 0], [3.5, 0, -Math.PI / 2], [0.6, 3.7, Math.PI]].map(([x, z, a]) => { const [X, Z] = pav.noCubo(x, z); return { p: V(X, 2.7, Z), a: a + CUBO.giro, w: 3, solto: true }; });
  return pav.degraus.flatMap(({ y, z }) => [-1, 1].map((l) => ({ p: V(TERRACO.x + l * 5, y + 1.42, z - 0.1), a: -l * 0.72, w: 2.3, pe: y })));
}

function etiqueta(nome, sub) {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 176;
  const x = c.getContext('2d');
  x.fillStyle = '#f6f0e2'; x.fillRect(0, 0, 512, 176);
  x.fillStyle = '#2b2219'; x.font = '500 62px Newsreader, Georgia, serif'; x.fillText(nome, 28, 78, 456);
  x.fillStyle = '#6d5f4e'; x.font = '500 31px Schibsted, Arial, sans-serif'; x.fillText(sub, 28, 132, 456);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

export async function pendurar(paredes, sites, pav) {
  const salas = {}; const telas = [];
  const { aco } = pav.mats;
  await document.fonts?.ready;
  const eixo = V(0, 0, 0);
  await Promise.all(Object.entries(paredes).map(async ([sala, slugs]) => {
    const ls = lugares(sala, pav);
    salas[sala] = await Promise.all(slugs.map(async (slug, i) => {
      const s = sites.find((q) => q.slug === slug);
      const t = await textura(`/img/sites/${slug}-${TOQUE ? 480 : 960}.webp`, { cor: true });
      t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
      const l = ls[i]; const h = (l.w * 10) / 16;
      const g = new THREE.Group();
      g.position.copy(l.p);
      g.rotation.y = l.a;
      cena.add(g);
      const m = new THREE.MeshStandardMaterial({ map: t, color: '#8a8a8a', roughness: 0.6, envMapIntensity: 0.5, emissiveMap: t, emissive: '#fff', emissiveIntensity: 0.3 });
      malha(g, new THREE.BoxGeometry(l.w + 0.14, h + 0.14, 0.07), aco, 0, 0, 0);
      const q = malha(g, new THREE.PlaneGeometry(l.w, h), m, 0, 0, 0.04);
      q.castShadow = false;
      q.userData.obra = { sala, i };
      const e = malha(g, new THREE.PlaneGeometry(0.62, 0.213), new THREE.MeshStandardMaterial({ map: etiqueta(s.nome, s.quando), roughness: 0.8 }), -l.w / 2 + 0.31, -h / 2 - (l.solto ? 0.2 : 0.28), 0.045);
      e.castShadow = false;
      if (l.pe !== undefined) for (const x of [-l.w / 2 + 0.2, l.w / 2 - 0.2]) malha(g, new THREE.BoxGeometry(0.06, l.p.y - l.pe, 0.06), aco, x, -(l.p.y - l.pe) / 2, -0.04);
      if (l.solto) for (const x of [-1.2, 1.2]) malha(g, new THREE.CylinderGeometry(0.008, 0.008, 2, 6), aco, x, h / 2 + 1, 0);
      telas.push(q);
      return { s, m, l };
    }));
  }));
  void eixo; void Y;
  return { salas, telas };
}

// De onde se vê um quadro. No computador fica um pouco à esquerda, porque a ficha abre à direita.
export function vistaDe({ l }) {
  const alto = innerWidth < innerHeight;
  const n = V(Math.sin(l.a), 0, Math.cos(l.a));
  const dir = V(n.z, 0, -n.x);
  const d = alto ? l.w * 1.45 : l.w * 1.02;
  const lado = alto ? 0 : l.w * 0.3;
  return { de: l.p.clone().addScaledVector(n, d).addScaledVector(dir, lado), para: l.p.clone().addScaledVector(dir, lado).setY(l.p.y - 0.05) };
}
