import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

export { THREE };

export const TOQUE = matchMedia('(pointer: coarse)').matches;
export const CALMO = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Três níveis de imagem. Sem escolha guardada, o telemóvel começa no leve.
const pedido = new URLSearchParams(location.search).get('q');
const guardar = (k, v) => { try { localStorage.setItem(k, v); } catch { /* sem armazenamento */ } };
const ler = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
export const NIVEIS = ['leve', 'media', 'alta'];
export const nivel = NIVEIS.includes(pedido) ? pedido : NIVEIS.includes(ler('mundo.nivel')) ? ler('mundo.nivel') : TOQUE ? 'leve' : 'alta';
export const mudarNivel = (n) => { guardar('mundo.nivel', n); location.reload(); };
export const Q = {
  leve: { dpr: 1.5, pixeis: 1.1e6, msaa: 2, sombra: 1024, ao: false, reflexo: 0.4, detalhe: 0.35, desfoque: false },
  media: { dpr: 1.5, pixeis: 2.1e6, msaa: 4, sombra: 2048, ao: false, reflexo: 0.5, detalhe: 0.65, desfoque: true },
  alta: { dpr: 2, pixeis: 3.7e6, msaa: 4, sombra: 4096, ao: true, reflexo: 0.6, detalhe: 1, desfoque: true },
}[nivel];

export const cena = new THREE.Scene();
export const cam = new THREE.PerspectiveCamera(60, 1, 0.12, 4000);
cam.layers.enable(1);
export const tempo = { t: 0, dt: 0 };
export let renderer;

// Funções que correm a cada imagem
const tarefas = [];
export const aCada = (f) => tarefas.push(f);
export const correrTarefas = () => { for (const f of tarefas) f(tempo.dt, tempo.t); };

export function iniciar(canvas) {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.info.autoReset = false;
  return renderer;
}

// ── Ficheiros
export const progresso = { feito: 0, total: 0, avisar: () => {} };
function contar(p) {
  progresso.total++;
  return p.then((v) => {
    progresso.feito++;
    progresso.avisar(progresso.feito / progresso.total);
    return v;
  });
}

const gltf = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
export async function modelo(nome) {
  const g = await contar(gltf.loadAsync(`/mundo/m/${nome}.glb`));
  g.scene.updateMatrixWorld(true);
  g.scene.traverse((o) => {
    if (!o.isMesh) return;
    o.castShadow = o.receiveShadow = true;
    for (const m of [o.material].flat()) {
      if (m.map) m.map.anisotropy = 4;
      if (m.transparent) { m.transparent = false; m.alphaTest = 0.4; }
      if (m.alphaTest) { m.side = THREE.DoubleSide; m.shadowSide = THREE.DoubleSide; }
    }
  });
  return g.scene;
}

const imagens = new THREE.TextureLoader();
export async function textura(url, { repetir = 1, cor = false } = {}) {
  const t = await contar(imagens.loadAsync(url));
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.setScalar(repetir);
  t.anisotropy = TOQUE ? 4 : 12;
  if (cor) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export async function material(nome, opcoes = {}) {
  const [map, normalMap] = await Promise.all([textura(`/mundo/t/${nome}_d.webp`, { cor: true }), textura(`/mundo/t/${nome}_n.webp`)]);
  return new THREE.MeshStandardMaterial({ map, normalMap, roughness: 0.85, ...opcoes });
}

// O céu vem em webp com a luz comprimida. Aqui volta a ter a gama toda, já rodado
// para o sol da fotografia ficar onde está a luz da cena.
export async function ceuFotografado(maximo, uSol, dir) {
  const im = await contar(createImageBitmap(await (await fetch('/mundo/ceu.webp')).blob()));
  const curva = new Float32Array(256).map((_, i) => (i / 255) ** 2.2 * maximo);
  const rodar = ((Math.atan2(dir.z, dir.x) / (2 * Math.PI) + 0.5 - uSol) % 1 + 1) % 1;
  const fazer = (w, h) => {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const x = c.getContext('2d', { willReadFrequently: true });
    const d = Math.round(rodar * w);
    x.drawImage(im, d, 0, w, h);
    x.drawImage(im, d - w, 0, w, h);
    const s = x.getImageData(0, 0, w, h).data;
    const o = new Uint16Array(w * h * 4);
    const meio = curva.map ? Array.from(curva, (v) => THREE.DataUtils.toHalfFloat(v)) : [];
    const um = THREE.DataUtils.toHalfFloat(1);
    for (let j = 0; j < h; j++) {
      for (let i = 0; i < w; i++) {
        const a = (j * w + i) * 4;
        const b = ((h - 1 - j) * w + i) * 4;
        o[b] = meio[s[a]];
        o[b + 1] = meio[s[a + 1]];
        o[b + 2] = meio[s[a + 2]];
        o[b + 3] = um;
      }
    }
    const t = new THREE.DataTexture(o, w, h, THREE.RGBAFormat, THREE.HalfFloatType);
    t.mapping = THREE.EquirectangularReflectionMapping;
    t.magFilter = t.minFilter = THREE.LinearFilter;
    t.wrapS = THREE.RepeatWrapping;
    t.needsUpdate = true;
    return t;
  };
  return { fundo: fazer(im.width, im.height), luz: fazer(512, 256) };
}

// ── Objetos
export function M(x, y, z, ry = 0, s = 1, rx = 0, rz = 0) {
  return new THREE.Matrix4().compose(
    new THREE.Vector3(x, y, z),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')),
    typeof s === 'number' ? new THREE.Vector3(s, s, s) : s,
  );
}

// Põe a base do modelo no chão e o meio na origem
export function centrar(o) {
  const b = new THREE.Box3().setFromObject(o);
  const c = b.getCenter(new THREE.Vector3());
  o.position.x -= c.x;
  o.position.z -= c.z;
  o.position.y -= b.min.y;
  const g = new THREE.Group();
  g.add(o);
  g.userData.tam = b.getSize(new THREE.Vector3());
  return g;
}

export function instancias(raiz, matrizes, { sombra = true, folga = 0 } = {}) {
  const g = new THREE.Group();
  raiz.updateMatrixWorld(true);
  raiz.traverse((o) => {
    if (!o.isMesh) return;
    const im = new THREE.InstancedMesh(o.geometry, o.material, matrizes.length + folga);
    const t = new THREE.Matrix4();
    matrizes.forEach((m, i) => im.setMatrixAt(i, t.multiplyMatrices(m, o.matrixWorld)));
    im.count = matrizes.length;
    im.userData.local = o.matrixWorld.clone();
    im.castShadow = sombra;
    im.receiveShadow = true;
    im.frustumCulled = false;
    g.add(im);
  });
  return g;
}

export function malha(pai, geo, mat, x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0) {
  const o = new THREE.Mesh(geo, mat);
  o.position.set(x, y, z);
  o.rotation.set(rx, ry, rz, 'YXZ');
  o.castShadow = o.receiveShadow = true;
  pai.add(o);
  return o;
}
export const caixa = (pai, x, y, z, w, h, d, mat, ry = 0, rx = 0, rz = 0) => malha(pai, new THREE.BoxGeometry(w, h, d), mat, x, y, z, ry, rx, rz);

// Luz do sol ou da lua. A sombra só se volta a desenhar quando é preciso.
export function luzGeral(dir, cor, intensidade, raio, { bias = -0.0004, normal = 0.05, suave = 2.5, tam = Q.sombra } = {}) {
  const l = new THREE.DirectionalLight(cor, intensidade);
  l.castShadow = true;
  const c = l.shadow.camera;
  c.left = c.bottom = -raio;
  c.right = c.top = raio;
  c.near = 0.1;
  c.far = raio * 7;
  l.shadow.mapSize.setScalar(tam);
  l.shadow.bias = bias;
  l.shadow.normalBias = normal;
  l.shadow.radius = suave;
  l.shadow.autoUpdate = false;
  const passo = (raio * 2) / tam;
  const eixo = new THREE.Matrix4().lookAt(dir, new THREE.Vector3(), new THREE.Vector3(0, 1, 0));
  const volta = eixo.clone().invert();
  const v = new THREE.Vector3();
  // acompanha quem anda, em passos certos para a sombra não tremer
  l.userData.seguir = (x, y, z) => {
    v.set(x, y, z).applyMatrix4(volta);
    v.x = Math.round(v.x / passo) * passo;
    v.y = Math.round(v.y / passo) * passo;
    v.applyMatrix4(eixo);
    l.target.position.copy(v);
    l.position.copy(v).addScaledVector(dir, raio * 3);
    l.target.updateMatrixWorld();
    l.shadow.needsUpdate = true;
  };
  l.userData.seguir(0, 0, 0);
  cena.add(l, l.target);
  return l;
}

// Textura projetada pelos eixos do mundo, para o que não tem UV
export function triplanar(m, escala, extra = '', uniformes = {}) {
  const e = escala.toFixed(3);
  const comum = `varying vec3 vW,vG;
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vr(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}`;
  m.onBeforeCompile = (q) => {
    Object.assign(q.uniforms, uniformes);
    q.vertexShader = q.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vW,vG;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
{vec4 wp=vec4(position,1.);vec3 nn=normal;
#ifdef USE_INSTANCING
wp=instanceMatrix*wp;nn=mat3(instanceMatrix)*nn;
#endif
vW=(modelMatrix*wp).xyz;vG=mat3(modelMatrix)*nn;}`);
    q.fragmentShader = q.fragmentShader
      .replace('#include <common>', `#include <common>\n${comum}\n${Object.keys(uniformes).map((k) => `uniform ${uniformes[k].tipo ?? 'sampler2D'} ${k};`).join('')}`)
      .replace('#include <map_fragment>', `vec3 ag=pow(abs(normalize(vG)),vec3(5.));ag/=ag.x+ag.y+ag.z;vec2 ux=vW.zy/${e},uy=vW.xz/${e},uz=vW.xy/${e};float nm=1.;diffuseColor*=texture2D(map,ux)*ag.x+texture2D(map,uy)*ag.y+texture2D(map,uz)*ag.z;${extra}`)
      .replace('#include <normal_fragment_maps>', `{vec3 a=texture2D(normalMap,ux).xyz*2.-1.,b=texture2D(normalMap,uy).xyz*2.-1.,c=texture2D(normalMap,uz).xyz*2.-1.;vec3 N0=normalize(vG);N0+=(vec3(0,a.y,a.x)*ag.x+vec3(b.x,0,-b.y)*ag.y+vec3(c.x,c.y,0)*ag.z)*.85*nm;normal=normalize((viewMatrix*vec4(N0,0.)).xyz)*(gl_FrontFacing||${m.side === THREE.DoubleSide ? 'false' : 'true'}?1.:-1.);}`);
  };
  m.customProgramCacheKey = () => `tri${e}${extra.length}${m.side}`;
  return m;
}

// Chão feito de pontos mais juntos perto do meio
export function terreno(tam, seg, expoente, altura) {
  const g = new THREE.PlaneGeometry(tam, tam, seg, seg);
  g.rotateX(-Math.PI / 2);
  const p = g.attributes.position;
  const f = (q) => Math.sign(q) * (Math.abs(q) / (tam / 2)) ** expoente * (tam / 2);
  for (let i = 0; i < p.count; i++) {
    const x = f(p.getX(i));
    const z = f(p.getZ(i));
    p.setXYZ(i, x, altura(x, z), z);
  }
  g.computeVertexNormals();
  g.computeBoundingSphere();
  return g;
}

export function libertar(o) {
  o.traverse((q) => { q.geometry?.dispose(); });
  o.removeFromParent();
}
