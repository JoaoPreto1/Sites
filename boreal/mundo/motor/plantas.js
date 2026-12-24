import { THREE, M, cam, renderer } from './base.js';
import { rng } from './ruido.js';

// ── Relva em lâminas
function lamina(larg, seg, curva) {
  const v = []; const n = []; const ix = [];
  for (let i = 0; i <= seg; i++) {
    const t = i / seg;
    const w = larg * (1 - t * t * 0.96);
    const z = curva * t * t;
    const y = t * (1 - 0.18 * t * curva);
    v.push(-w, y, z, w, y, z);
    n.push(-0.35, 0.8, -0.3, 0.35, 0.8, -0.3);
    if (i < seg) { const a = i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3));
  g.setIndex(ix);
  return g;
}

export const vento = { value: 0 };
function materialFolha() {
  const m = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.62 });
  m.onBeforeCompile = (s) => {
    s.uniforms.uT = vento;
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nvarying float vT;uniform float uT;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvT=position.y;{vec4 b=instanceMatrix[3];float f=sin(uT*1.6+b.x*.35+b.z*.22)+.5*sin(uT*3.1+b.x*1.3);transformed.x+=f*.05*position.y*position.y;}');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying float vT;')
      .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb*=mix(.28,1.18,smoothstep(0.,.9,vT));')
      .replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal=normalize(vNormal);')
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
#if NUM_DIR_LIGHTS>0
reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.1,1.25,.45)*directLight.color*.22*pow(saturate(dot(-geometryViewDir,directionalLights[0].direction)),3.)*vT;
#endif`);
  };
  return m;
}

// lista: [x, y, z, altura, largura]. Fica partida em zonas para só se desenhar a que se vê.
export function relva(lista, cores, { larg = 0.012, curva = 0.35, seg = 3, zona = 30 } = {}) {
  const geo = lamina(larg, seg, curva);
  const mat = materialFolha();
  const cs = cores.map((x) => new THREE.Color(x));
  const r = rng(11);
  const zonas = new Map();
  for (const a of lista) {
    const k = `${Math.floor(a[0] / zona)},${Math.floor(a[2] / zona)}`;
    if (!zonas.has(k)) zonas.set(k, []);
    zonas.get(k).push(a);
  }
  const g = new THREE.Group();
  const m = new THREE.Matrix4(); const q = new THREE.Quaternion(); const e = new THREE.Euler();
  const p = new THREE.Vector3(); const s = new THREE.Vector3(); const c = new THREE.Color();
  for (const l of zonas.values()) {
    const im = new THREE.InstancedMesh(geo, mat, l.length);
    l.forEach((a, i) => {
      const h = a[3] * (0.6 + r() * 0.7);
      e.set((r() - 0.5) * 0.5, r() * 6.283, (r() - 0.5) * 0.5, 'YXZ');
      m.compose(p.set(a[0], a[1], a[2]), q.setFromEuler(e), s.set(a[4] ?? 1, h, h * (0.6 + r())));
      im.setMatrixAt(i, m);
      const f = r() * (cs.length - 1);
      const j = Math.floor(f);
      im.setColorAt(i, c.copy(cs[j]).lerp(cs[j + 1] ?? cs[j], f - j).multiplyScalar(0.8 + r() * 0.4));
    });
    im.computeBoundingSphere();
    im.receiveShadow = true;
    im.layers.set(1);
    g.add(im);
  }
  return g;
}

// ── Árvores: a sério ao perto, fotografia da própria árvore ao longe
export function fotografar(obj, tam = 512) {
  const b = new THREE.Box3().setFromObject(obj);
  const c = b.getCenter(new THREE.Vector3());
  const s = b.getSize(new THREE.Vector3());
  const L = Math.max(s.x, s.z);
  const sc = new THREE.Scene();
  const copia = obj.clone(true);
  copia.traverse((o) => {
    if (!o.isMesh) return;
    const m = o.material;
    o.material = new THREE.MeshStandardMaterial({ map: m.map, roughness: 1, alphaTest: m.alphaTest ? 0.3 : 0, side: THREE.DoubleSide, color: m.color });
    if (m.userData.foto) o.material.onBeforeCompile = m.userData.foto;
  });
  const l = new THREE.DirectionalLight('#fff', 3);
  l.position.set(c.x - s.y * 1.2, b.max.y + s.y * 1.5, c.z + s.y * 1.3);
  l.target.position.copy(c);
  sc.add(copia, l, l.target, new THREE.HemisphereLight('#dfe8ff', '#4a5a30', 1.5));
  const k = new THREE.OrthographicCamera(-L / 2, L / 2, s.y / 2, -s.y / 2, 0.01, L * 6);
  k.position.set(c.x, c.y, c.z + L * 2);
  k.lookAt(c);
  const rt = new THREE.WebGLRenderTarget(tam, tam, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, samples: 4, type: THREE.HalfFloatType });
  const cor = renderer.getClearColor(new THREE.Color());
  const alfa = renderer.getClearAlpha();
  renderer.setClearColor('#16210c', 0);
  renderer.setRenderTarget(rt);
  renderer.clear();
  renderer.render(sc, k);
  renderer.setRenderTarget(null);
  renderer.setClearColor(cor, alfa);
  rt.texture.anisotropy = 4;
  return { t: rt.texture, prop: L / s.y };
}

function cartoes(prop, mat, n) {
  const v = []; const no = []; const u = []; const ix = [];
  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI) / 3;
    const cx = (Math.cos(a) * prop) / 2;
    const cz = (Math.sin(a) * prop) / 2;
    const o = i * 4;
    v.push(-cx, 0, -cz, cx, 0, cz, cx, 1, cz, -cx, 1, -cz);
    no.push(-cx, 0.5, -cz, cx, 0.5, cz, cx * 0.4, 1, cz * 0.4, -cx * 0.4, 1, -cz * 0.4);
    u.push(0, 0, 1, 0, 1, 1, 0, 1);
    ix.push(o, o + 1, o + 2, o, o + 2, o + 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(no, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2));
  g.setIndex(ix);
  return new THREE.InstancedMesh(g, mat, n);
}

// lista: [x, y, z, altura, rotação, tom]. perto: quantas árvores a sério ao mesmo tempo.
export function floresta(modelo, lista, { alturaModelo, perto = 40, raio = 46, corte = 0.2, cor = '#fff', tam = 512, zona = 160 } = {}) {
  const foto = fotografar(modelo, tam);
  const mat = new THREE.MeshStandardMaterial({ map: foto.t, alphaTest: corte, side: THREE.DoubleSide, roughness: 0.95, color: cor });
  mat.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader
      .replace('#include <map_fragment>', '#include <map_fragment>\ndiffuseColor.rgb/=max(diffuseColor.a,.2);')
      .replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal=normalize(vNormal);')
      .replace('#include <opaque_fragment>', 'diffuseColor.a=1.;\n#include <opaque_fragment>');
  };
  const grupo = new THREE.Group();
  const zonas = new Map();
  for (const a of lista) {
    const k = `${Math.floor(a[0] / zona)},${Math.floor(a[2] / zona)}`;
    if (!zonas.has(k)) zonas.set(k, []);
    zonas.get(k).push(a);
  }
  const arv = [];
  const c = new THREE.Color();
  for (const l of zonas.values()) {
    const im = cartoes(foto.prop, mat, l.length);
    l.forEach((a, i) => {
      const mtx = M(a[0], a[1], a[2], a[4], a[3]);
      im.setMatrixAt(i, mtx);
      im.setColorAt(i, c.setScalar(a[5] ?? 1));
      arv.push({ x: a[0], z: a[2], im, i, longe: mtx, perto: M(a[0], a[1], a[2], a[4], a[3] / alturaModelo), h: a[3], real: false });
    });
    im.castShadow = true;
    im.receiveShadow = true;
    im.computeBoundingSphere();
    grupo.add(im);
  }
  const reais = [];
  modelo.updateMatrixWorld(true);
  modelo.traverse((o) => {
    if (!o.isMesh) return;
    const im = new THREE.InstancedMesh(o.geometry, o.material, perto);
    im.count = 0;
    im.castShadow = im.receiveShadow = true;
    im.frustumCulled = false;
    im.userData.local = o.matrixWorld.clone();
    reais.push(im);
    grupo.add(im);
  });
  const nada = new THREE.Matrix4().makeScale(0, 0, 0);
  const t = new THREE.Matrix4();
  let px = Infinity; let pz = Infinity;
  // troca as que ficaram perto; devolve se mudou alguma coisa
  grupo.userData.atualizar = (x = cam.position.x, z = cam.position.z, passoMin = 5) => {
    if (Math.hypot(x - px, z - pz) < passoMin) return false;
    px = x; pz = z;
    const l = [];
    for (const a of arv) { a.d = Math.hypot(a.x - x, a.z - z); if (a.d < raio) l.push(a); }
    l.sort((a, b) => a.d - b.d);
    const novos = new Set(l.slice(0, perto));
    const mexidas = new Set();
    for (const a of arv) {
      const r = novos.has(a);
      if (r === a.real) continue;
      a.real = r;
      a.im.setMatrixAt(a.i, r ? nada : a.longe);
      mexidas.add(a.im);
    }
    for (const im of mexidas) im.instanceMatrix.needsUpdate = true;
    for (const im of reais) {
      let k = 0;
      for (const a of novos) im.setMatrixAt(k++, t.multiplyMatrices(a.perto, im.userData.local));
      im.count = k;
      im.instanceMatrix.needsUpdate = true;
    }
    return true;
  };
  grupo.userData.arvores = arv;
  return grupo;
}
