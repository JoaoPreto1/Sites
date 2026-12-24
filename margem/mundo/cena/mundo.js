import { CALMO, M, Q, THREE, TOQUE, aCada, cam, cena, centrar, ceuFotografado, instancias, luzGeral, malha, modelo, terreno, textura } from '../motor/base.js';
import { ajustes } from '../motor/pos.js';
import { corpo, irPara } from '../motor/corpo.js';
import { agua } from '../motor/agua.js';
import { floresta, relva } from '../motor/plantas.js';
import { lerp, limitar, rng, ruido } from '../motor/ruido.js';
import { continuo, nota, som, sopro } from '../motor/som.js';
import { abrir, dizer, fichaAberta, h, mapaDeAlturas } from '../motor/painel.js';
import { api } from '../api.js';
import { CAIS, CUBO, ILHEUS, PEDRAS, REDONDA, TERRACO, Y, altura, margem } from './lago.js';
import { dentroDe, fazerPavilhoes } from './pavilhoes.js';
import { pendurar, vistaDe } from './obras.js';
import { fazerAviao, frota } from './papel.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const NOMES = { galeria: 'Galeria', redonda: 'Sala redonda', cubo: 'Cubo de vidro', terracos: 'Terraços' };

export async function montar(dados) {
  const sol = V(-0.5, 0.2, 0.84).normalize();
  const [ceu, erva, folhas, jac, fir, cadeira, vaso, paredes, livro, pav] = await Promise.all([
    ceuFotografado(2, 0.6003, sol),
    textura('/mundo/t/leafy_grass_d.webp', { cor: true }), textura('/mundo/t/forest_ground_04_d.webp', { cor: true }),
    modelo('jacaranda_tree'), modelo('fir_sapling'), modelo('mid_century_lounge_chair'), modelo('ceramic_vase_01'),
    api('/paredes').then((r) => r.paredes).catch(() => dados.salas), api('/livro').then((r) => r.mensagens).catch(() => []),
    fazerPavilhoes(),
  ]);
  cena.background = ceu.fundo;
  cena.environment = ceu.luz;
  const ambiente = new THREE.HemisphereLight('#fff1dc', '#c9a87a', 1.3);
  cena.add(ambiente);

  // ── Terra e água
  const mt = new THREE.MeshStandardMaterial({ roughness: 0.95 });
  mt.onBeforeCompile = (q) => {
    Object.assign(q.uniforms, { tA: { value: erva }, tB: { value: folhas } });
    q.vertexShader = q.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz;');
    q.fragmentShader = q.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;uniform sampler2D tA,tB;').replace('#include <map_fragment>', 'vec3 a=texture2D(tA,vW.xz/3.).rgb*vec3(.8,.95,.5),b=texture2D(tB,vW.xz/3.5).rgb*.8;float n=texture2D(tA,vW.zx/47.).g/.2;diffuseColor.rgb=mix(b,a,clamp(n-.45,0.,1.))*(.6+.4*n);if(vW.y<.1)diffuseColor.rgb*=.5;');
  };
  malha(cena, terreno(1500, TOQUE ? 300 : 460, 1.7, altura), mt).castShadow = false;
  const plano = (w, d) => { const g = new THREE.PlaneGeometry(w, d); g.rotateX(-Math.PI / 2); return g; };
  const lago = agua(plano(230, 190), { y: 0, cor: '#0d2a26', sol, corSol: '#ffd9a0', escala: 3.2, onda: 0.04, dist: 0.02 });
  // o chão encerado da galeria reflete as paredes
  if (!TOQUE) agua(plano(35.8, 16.8), { y: Y + 0.006, z: 1, cor: '#000', sol, corSol: '#000', escala: 0.5, onda: 0.005, dist: 0.012, velocidade: 0, alfa: true, perto: 14 }).malha.renderOrder = 2;

  // ── Árvores
  jac.traverse((o) => {
    if (!o.isMesh || !/leaves/.test(o.material.name)) return;
    const m = o.material;
    m.color.setRGB(2.1, 2, 1.05);
    m.alphaTest = 0.12;
    m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\n#if NUM_DIR_LIGHTS>0\nreflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.,.95,.35)*directionalLights[0].color*.11;\n#endif'); };
  });
  const J = centrar(jac);
  let maior = null; let mx = 0;
  for (const c of fir.children) { const t = new THREE.Box3().setFromObject(c).getSize(V(0, 0, 0)).y; if (t > mx) { mx = t; maior = c; } }
  const F = new THREE.Group();
  const mc = maior.clone(true);
  mc.position.set(0, 0, 0);
  F.add(mc);
  F.updateMatrixWorld(true);
  const r = rng(8); const troncos = []; const jl = []; const verdes = []; const douradas = [];
  for (const [x, z, a] of ILHEUS) {
    malha(cena, new THREE.SphereGeometry(3.3, 48, 24), mt, x, -0.12, z).scale.y = 0.17;
    jl.push([x, 0.38, z, a, r() * 6, 1]);
  }
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * 6.283 + r() * 0.15; let d = 56;
    while (margem(Math.cos(a) * d, Math.sin(a) * d) < 4 + r() * 5) d += 1;
    const x = Math.cos(a) * d; const z = Math.sin(a) * d;
    if (Math.hypot(x - 8, z - 60) < 9) continue;
    if (i % 2) jl.push([x, altura(x, z) - 0.1, z, 8 + r() * 5, r() * 6, 1]);
    else for (let k = 0; k < 3; k++) { const X = x + r() * 9 - 4; const Z = z + r() * 9 - 4; if (margem(X, Z) > 2) verdes.push([X, altura(X, Z) - 0.4, Z, 3 + r() * 2.4, r() * 6, 1]); }
  }
  const muitas = TOQUE ? 9000 : 24000;
  for (let i = 0; i < 160000 && verdes.length + douradas.length < muitas; i++) {
    const x = (r() - 0.5) * 1300; const z = (r() - 0.5) * 1300; const d = margem(x, z);
    if (d < 10 + ruido(x * 0.03, z * 0.03) * 14 || Math.hypot(x - 8, z - 62) < 14) continue;
    (ruido(x * 0.012 + 3, z * 0.012) > 0.64 ? douradas : verdes).push([x, altura(x, z) - 0.4, z, 6.5 + r() * 6.5, r() * 6, 0.6 + r() * 0.7]);
  }
  const matas = [
    floresta(J, jl, { alturaModelo: J.userData.tam.y, perto: TOQUE ? 3 : 15, raio: TOQUE ? 26 : 90, tam: 1024, corte: 0.3 }),
    floresta(F, verdes, { alturaModelo: 1, perto: TOQUE ? 4 : 14, raio: 26, tam: TOQUE ? 512 : 1024, cor: '#b7c58a', zona: 220 }),
    floresta(F, douradas, { alturaModelo: 1, perto: 2, raio: 16, tam: 512, cor: '#f0bd62', zona: 220 }),
  ];
  cena.add(...matas);
  for (const l of [jl, verdes, douradas]) for (const a of l) if (Math.hypot(a[0], a[2]) < 125) troncos.push([a[0], a[2], a[3] > 6 ? 0.45 : 0.25]);
  const juncos = [];
  for (let i = 0; i < 200000 * lerp(0.3, 1, Q.detalhe); i++) {
    const a = r() * 6.283; const d = 56 + r() * 36; const x = Math.cos(a) * d * 1.12; const z = Math.sin(a) * d * 0.9; const m = margem(x, z);
    if (m < -0.8 || m > 15 || Math.abs(x - 8) < 1.6 && z > 40) continue;
    juncos.push([x, altura(x, z) - 0.03, z, m < 1.2 ? 0.7 + r() * 0.5 : 0.3, 2.2]);
  }
  for (const [x, z] of ILHEUS) for (let i = 0; i < 2600 * lerp(0.4, 1, Q.detalhe); i++) { const a = r() * 6.283; const d = Math.sqrt(r()) * 3.1; juncos.push([x + Math.cos(a) * d, 0.561 * Math.sqrt(1 - (d / 3.3) ** 2) - 0.15, z + Math.sin(a) * d, d > 2.7 ? 0.55 : 0.2, 2]); }
  cena.add(relva(juncos, ['#4d6b24', '#8a9a3e', '#c0a85a', '#5f7a2c'], { larg: 0.012 }));

  // ── Quadros e mobília
  const { salas, telas } = await pendurar(paredes, dados.sites, pav);
  const { aco, madeira, pedra } = pav.mats;
  const C = centrar(cadeira);
  const alto = pav.degraus[4];
  cena.add(instancias(C, [M(7.6, Y, 4, 2.6), M(9.6, Y, 3.7, 3.5), M(TERRACO.x - 1.3, alto.y, alto.z - 0.2, 0.25), M(TERRACO.x + 1.3, alto.y, alto.z - 0.2, -0.25)]));
  cena.add(instancias(centrar(vaso), [M(12, Y, -1.4, 0, 2), M(REDONDA.x, 0.8, REDONDA.z, 1, 3.4)]));
  const obst = [[7.6, 4, 0.6], [9.6, 3.7, 0.6], [12, -1.4, 0.3], [TERRACO.x - 1.3, alto.z - 0.2, 0.6], [TERRACO.x + 1.3, alto.z - 0.2, 0.6], [REDONDA.x, REDONDA.z, 0.5], [CAIS.x - 1.9, CAIS.z - 1.4, 0.5], [PEDRAS.x - 1.7, PEDRAS.z - 0.9, 0.7]];

  // peças do cubo: disco, chave e luz que respira
  const peca = (x, z) => { const [X, Z] = pav.noCubo(x, z); pav.cx(X, Y + 0.45, Z, 0.5, 0.9, 0.5, pedra, CUBO.giro); obst.push([X, Z, 0.45]); const g = new THREE.Group(); g.position.set(X, Y + 0.9, Z); g.rotation.y = CUBO.giro; cena.add(g); return g; };
  const junto = (slug) => peca(...[[-1.7, -3.1], [3.1, -2.6], [2.75, 3.1]][Math.max(0, paredes.cubo.indexOf(slug))]);
  const vinil = junto('rotacao'); const chave = junto('arriba'); const bolha = junto('folego');
  const disco = new THREE.Group();
  disco.position.y = 0.5; disco.rotation.x = 1.25; vinil.add(disco);
  const prato = new THREE.Group(); disco.add(prato);
  const preto = new THREE.MeshPhysicalMaterial({ color: '#100f0f', roughness: 0.32, clearcoat: 0.6 });
  malha(prato, new THREE.CylinderGeometry(0.42, 0.42, 0.012, 64), preto);
  for (const q of [0.38, 0.32, 0.26, 0.2]) malha(prato, new THREE.TorusGeometry(q, 0.0035, 6, 64), preto, 0, 0.007, 0, 0, Math.PI / 2);
  malha(prato, new THREE.CylinderGeometry(0.14, 0.14, 0.016, 40), new THREE.MeshStandardMaterial({ color: '#e0572b' }));
  malha(prato, new THREE.BoxGeometry(0.16, 0.02, 0.03), new THREE.MeshStandardMaterial({ color: '#f6ecd6' }), 0.03, 0.001, 0.05);
  malha(vinil, new THREE.CylinderGeometry(0.012, 0.012, 0.5, 8), aco, 0, 0.25, -0.03);
  const latao = new THREE.MeshStandardMaterial({ color: '#c99a4e', metalness: 0.9, roughness: 0.28 });
  const ch = new THREE.Group(); ch.position.y = 0.55; chave.add(ch);
  malha(ch, new THREE.TorusGeometry(0.11, 0.024, 14, 36), latao, 0, 0.2);
  malha(ch, new THREE.CylinderGeometry(0.022, 0.022, 0.44, 12), latao, 0, -0.13);
  for (const [y, w] of [[-0.31, 0.13], [-0.24, 0.09]]) malha(ch, new THREE.BoxGeometry(w, 0.045, 0.03), latao, w / 2, y);
  malha(chave, new THREE.CylinderGeometry(0.006, 0.006, 0.24, 6), aco, 0, 0.1);
  const vida = malha(bolha, new THREE.SphereGeometry(0.2, 40, 28), new THREE.MeshStandardMaterial({ color: '#b48fe0', emissive: '#a06be8', emissiveIntensity: 1.2, roughness: 0.2 }), 0, 0.36);

  // ── Cais: atril com o livro aberto
  {
    const g = new THREE.Group();
    g.position.set(CAIS.x - 1.9, 0.32, CAIS.z - 1.4);
    g.rotation.y = 0.35;
    cena.add(g);
    malha(g, new THREE.BoxGeometry(0.5, 1, 0.3), madeira, 0, 0.5);
    const t = new THREE.Group(); t.position.set(0, 1.06, 0); t.rotation.x = 0.42; g.add(t);
    malha(t, new THREE.BoxGeometry(0.78, 0.04, 0.54), madeira);
    const folha = new THREE.MeshStandardMaterial({ color: '#f4eedf', roughness: 0.9 });
    const riscos = new THREE.MeshStandardMaterial({ color: '#6c7f92' });
    for (const s of [-1, 1]) { malha(t, new THREE.BoxGeometry(0.33, 0.03, 0.42), folha, s * 0.166, 0.04, 0, 0, 0, s * 0.07); for (let i = 0; i < 7; i++) malha(t, new THREE.BoxGeometry(0.24 - (i % 3) * 0.04, 0.002, 0.004), riscos, s * 0.166, 0.0565, -0.15 + i * 0.045, 0, 0, s * 0.07).castShadow = false; }
    pav.cx(CAIS.x + 2.1, 0.72, CAIS.z + 0.6, 0.5, 0.08, 2.4, madeira); for (const z of [-0.8, 0.8]) pav.cx(CAIS.x + 2.1, 0.5, CAIS.z + 0.6 + z, 0.4, 0.4, 0.08, aco);
    obst.push([CAIS.x + 2.1, CAIS.z + 0.6, 0.5], [CAIS.x + 2.1, CAIS.z - 0.2, 0.5], [CAIS.x + 2.1, CAIS.z + 1.4, 0.5]);
  }
  const { barcos, lancar } = frota(CAIS);
  for (const m of livro) lancar(m);

  // ── Monte de pedras e a que voa
  const seixo = new THREE.MeshStandardMaterial({ color: '#8d8a80', roughness: 0.75 });
  const sg = new THREE.SphereGeometry(1, 14, 10);
  for (let i = 0; i < 26; i++) { const k = Math.floor(i / 9); const a = i * 2.4; const d = (0.42 - k * 0.12) * Math.sqrt((i % 9) / 9 + 0.1); const o = malha(cena, sg, seixo, PEDRAS.x - 1.7 + Math.cos(a) * d, 0.37 + k * 0.075, PEDRAS.z - 0.9 + Math.sin(a) * d, a); o.scale.set(0.13 + r() * 0.05, 0.045, 0.1 + r() * 0.03); }
  const pedraVoa = malha(cena, sg, seixo); pedraVoa.scale.set(0.11, 0.035, 0.09); pedraVoa.visible = false;
  let lance = null;
  const atirar = () => {
    if (lance) return undefined;
    const saltos = 3 + Math.floor(Math.random() * 4);
    const a = -0.95 + Math.random() * 0.25; const d = [Math.cos(a), Math.sin(a)];
    let x = PEDRAS.x + 2; let z = PEDRAS.z - 1.8; let L = 8.5; const arcos = [];
    arcos.push({ x, z, X: x + d[0] * 7, Z: z + d[1] * 7, y: 1.4, dur: 0.5, h: 0.15 });
    x += d[0] * 7; z += d[1] * 7;
    for (let i = 0; i < saltos; i++) { arcos.push({ x, z, X: x + d[0] * L, Z: z + d[1] * L, y: 0, dur: 0.22 + L * 0.035, h: L * 0.11 }); x += d[0] * L; z += d[1] * L; L *= 0.68; }
    lance = { arcos, i: 0, t: 0, saltos };
    pedraVoa.visible = true;
    sopro({ freq: 900, ate: 2200, dura: 0.25, volume: 0.14 });
    return 'Atirar outra';
  };

  // ── Folhas a cair
  const nf = TOQUE ? 160 : 360;
  const folhaG = new THREE.PlaneGeometry(0.11, 0.07);
  const fl = new THREE.InstancedMesh(folhaG, new THREE.MeshStandardMaterial({ color: '#d9b64a', side: THREE.DoubleSide, roughness: 0.8 }), nf);
  fl.frustumCulled = false; fl.castShadow = false;
  cena.add(fl);
  const nova = (p, forte) => { const a = Math.random() * 6.283; const d = Math.sqrt(Math.random()) * 3.6; Object.assign(p, { x: ILHEUS[0][0] + Math.cos(a) * d, y: 4 + Math.random() * 3.8, z: ILHEUS[0][1] + Math.sin(a) * d, v: 0.45 + Math.random() * 0.5, f: Math.random() * 6, vida: 14 + Math.random() * 16, espera: forte ? Math.random() * 0.8 : Math.random() * 60 }); return p; };
  const fs = Array.from({ length: nf }, () => nova({}, false));
  let abana = 0;

  // ── Andorinhas
  const asa = new THREE.BufferGeometry();
  asa.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, -0.16, 0.5, 0.06, 0.12, 0, 0, 0.1, 0, 0, -0.16, 0, 0, 0.1, -0.5, 0.06, 0.12, 0, 0, 0.02, 0.05, 0, 0.32, -0.05, 0, 0.32], 3));
  const aves = new THREE.InstancedMesh(asa, new THREE.MeshBasicMaterial({ color: '#1b2026', side: THREE.DoubleSide }), 14);
  aves.frustumCulled = false;
  cena.add(aves);
  const bando = Array.from({ length: 14 }, () => ({ R: 14 + r() * 34, a: r() * 6.283, y: 8 + r() * 12, v: 0.16 + r() * 0.12, cx: (r() - 0.5) * 40, cz: (r() - 0.5) * 30 }));

  const criatura = fazerAviao();
  cena.add(criatura);
  pav.fechar();

  // ── Luz
  const luz = luzGeral(sol, '#ffd6a0', 5.2, TOQUE ? 30 : 46, { bias: -0.0003, normal: 0.04 });
  const lampadas = [[-7, 3.9, 1.4, 1], [5, 3.9, 1.4, 1], [REDONDA.x - 1.5, 3.4, REDONDA.z, 0.8], [CUBO.x, 4.7, CUBO.z, 0.9]].map(([x, y, z, k]) => { const l = new THREE.PointLight('#ffc98a', 0, 17, 1.6); l.position.set(x, y, z); l.userData.k = k; cena.add(l); return l; });
  Object.assign(ajustes, { dens: 0.0016, altura: 26, base: 0, exposicao: 1.22, sat: 1.2, contraste: 1.05, brilho: 0.12, limiar: 2, aoRaio: 0.9, vinheta: 0.3 });
  const NEB = [new THREE.Color('#f3d9b4'), new THREE.Color('#33415f')]; const TOM = [V(1.1, 1, 0.87), V(0.74, 0.86, 1.18)];
  ajustes.neblina.copy(NEB[0]);
  ajustes.corSol.set('#ffcf94');
  ajustes.dirSol.copy(sol);
  cam.near = 0.12;
  cam.far = 3000;

  // ── Onde se pode andar
  const pisoEm = (x, z, y) => { let a = -99; for (const q of pav.chaos) if (q.h > a && q.h <= y + 0.9 && dentroDe(q, x, z)) a = q.h; return a; };
  const naIlha = (x, z) => ILHEUS.some(([a, b]) => Math.hypot(x - a, z - b) < 2.6);
  const chao = (x, z, y = 0) => Math.max(pisoEm(x, z, y), margem(x, z) > 0 ? altura(x, z) : naIlha(x, z) ? 0.43 : 0.02);
  const naParede = (x, z, y, folga) => {
    for (const q of pav.muros) if (y < q.y1 - 0.1 && y + 1.2 > q.y0 && dentroDe(q, x, z, folga)) return true;
    const a = x - REDONDA.x; const b = z - REDONDA.z; const d = Math.hypot(a, b);
    if (y < 4 && d > 6 - folga && d < 6.5 + folga) { const t = (Math.atan2(a, b) + Math.PI * 2) % (Math.PI * 2); if (t > 3.34 || t < 0.52) return true; }
    if (y < 4) for (const { l } of Object.values(salas).flat()) { if (l.pe === undefined && !l.solto) continue; if (Math.abs(l.p.x - x) > 2 || Math.abs(l.p.z - z) > 2 || y > l.p.y + 1) continue; if (dentroDe({ x: l.p.x, z: l.p.z, w: l.w / 2, d: 0.08, c: Math.cos(l.a), s: Math.sin(l.a) }, x, z, folga)) return true; }
    return false;
  };
  const impede = (x, z, y = 0) => {
    if (Math.hypot(x, z) > 104 || margem(x, z) > 20) return true;
    if (margem(x, z) < 0 && !naIlha(x, z) && pisoEm(x, z, y + 0.4) < -9) return true;
    if (naParede(x, z, y, 0.3)) return true;
    if (y < 3.5 && obst.some((o) => Math.hypot(x - o[0], z - o[1]) < o[2])) return true;
    return troncos.some((t) => Math.abs(t[0] - x) < 1 && Math.hypot(t[0] - x, t[1] - z) < t[2]);
  };
  const pouso = (x, z) => {
    if (!impede(x, z, 0)) return { x, z };
    for (let d = 0.5; d < 90; d += 0.5) for (let a = 0; a < 14; a++) { const p = { x: x + Math.cos(a * 0.449) * d, z: z + Math.sin(a * 0.449) * d }; if (!impede(p.x, p.z, 0)) return p; }
    return { x: 7.6, z: 54 };
  };
  const teto = (x, z, y) => { for (const q of pav.tetos) if (y < q.baixo && dentroDe(q, x, z)) return q.baixo - 0.45; return 60; };

  // ── Som: água, vento e pássaros
  let sVento; let sAgua;
  som.ambiente = () => { sVento = continuo({ freq: 380, q: 0.5, volume: 0.03, ondula: 0.4, ritmo: 0.06 }); sAgua = continuo({ tipo: 'bandpass', freq: 620, q: 0.9, volume: 0.03, ondula: 0.5, ritmo: 0.31 }); };
  corpo.aoPassar = (f) => { const terra = margem(corpo.pos.x, corpo.pos.z) > 0 || naIlha(corpo.pos.x, corpo.pos.z); const redonda = dentroDe({ redondo: 8.6, x: REDONDA.x, z: REDONDA.z }, corpo.pos.x, corpo.pos.z); if (terra) sopro({ freq: 1300, ate: 600, dura: 0.13, volume: 0.12 * f }); else { nota({ freq: redonda ? 210 : 130, ate: 70, dura: 0.09, tipo: 'triangle', volume: 0.12 * f }); sopro({ freq: 1700, dura: 0.03, volume: 0.09 * f }); } };
  const pingo = (x, z, forte = 1) => { lago.onda(x, z); nota({ freq: 520 + Math.random() * 260, ate: 1150, dura: 0.12, volume: 0.12 * forte }); sopro({ freq: 1500, dura: 0.12, volume: 0.09 * forte }); };

  // ── Cada quadro
  const atual = { galeria: -1, redonda: -1, cubo: -1, terracos: -1 }; const vistas = new Set(); const zonas = {};
  let toca = false; let alvoNoite = 0; let noite = 0; let batida = 0; let compasso = 0;
  const mostrar = (sala, i) => {
    const l = salas[sala];
    atual[sala] = (i + l.length) % l.length;
    vistas.add(l[atual[sala]].s.slug);
    pintarZona(sala);
    irPara(vistaDe(l[atual[sala]]));
  };
  function pintarZona(sala) {
    const el = zonas[sala];
    if (!el?.isConnected) return;
    const l = salas[sala]; const i = atual[sala];
    const o = l[i]?.s;
    el.closest('.info')?.classList.toggle('so-obra', Boolean(o));
    el.replaceChildren(
      ...(o ? [h('div', { class: 'obra', 'aria-live': 'polite' }, h('h3', {}, o.nome), h('p', {}, o.frase), h('p', { class: 'obra__quando' }, `${o.quando}, quadro ${i + 1} de ${l.length}`), h('a', { href: o.url, target: '_blank', rel: 'noopener' }, 'Abrir o projeto'))] : []),
      h('ul', { class: 'obras' }, l.map((q, k) => h('li', {}, h('button', { type: 'button', 'aria-pressed': String(k === i), onclick: () => mostrar(sala, k) }, q.s.nome)))),
    );
  }
  const sala = (id, extra) => ({
    zona(el) { zonas[id] = el; pintarZona(id); },
    acoes: { seguinte() { mostrar(id, atual[id] + 1); } },
    aoFechar() { atual[id] = -1; zonas[id]?.closest('.info')?.classList.remove('so-obra'); },
    ...extra,
  });

  // ── Livro de visitas
  const zonaLivro = (el) => {
    const inicio = Date.now();
    const erro = h('p', { class: 'erro', role: 'alert' });
    const f = h('form', { class: 'form', novalidate: true },
      h('label', {}, 'Nome', h('input', { name: 'nome', required: true, maxlength: 40, autocomplete: 'given-name' })),
      h('label', {}, 'Mensagem', h('textarea', { name: 'texto', rows: 2, maxlength: 180, required: true })),
      h('input', { class: 'mel', name: 'website', tabindex: '-1', autocomplete: 'off', 'aria-hidden': 'true' }),
      erro, h('button', { type: 'submit' }, 'Largar o barco'));
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      const b = f.querySelector('[type=submit]');
      b.disabled = true;
      erro.textContent = '';
      const d = Object.fromEntries(new FormData(f));
      try {
        await api('/livro', { method: 'POST', body: { ...d, startedAt: inicio } });
        const n = lancar({ nome: d.nome, texto: d.texto }, true);
        pingo(n.x, n.z);
        f.replaceWith(h('p', { class: 'feito', role: 'status' }, 'Lá vai ele. Os outros visitantes vão vê-lo depois de eu ler a mensagem.'));
      } catch (x) { erro.textContent = x.detalhes?.[0]?.message ?? x.message; b.disabled = false; }
    });
    el.append(f, h('ul', { class: 'mensagens' }, livro.slice(0, 4).map((m) => h('li', {}, m.texto, ' ', h('small', {}, m.nome)))));
  };

  // ── A cada imagem
  const mtx = new THREE.Matrix4(); let sx = 1e9; let sz = 1e9; const e = new THREE.Euler(); const qt = new THREE.Quaternion(); const um = V(1, 1, 1); const pv = V(0, 0, 0); let pio = 3;
  const sombra = (x, z) => { sx = x; sz = z; luz.userData.seguir(x, 1, z); };
  aCada((dt, t) => {
    const onde = corpo.viagem || corpo.parado ? cam.position : corpo.pos;
    let trocou = false;
    for (const m of matas) trocou = m.userData.atualizar(onde.x, onde.z) || trocou;
    if (trocou || Math.hypot(onde.x - sx, onde.z - sz) > 7) sombra(onde.x, onde.z);

    noite += (alvoNoite - noite) * Math.min(1, dt * (CALMO ? 20 : 0.9));
    luz.intensity = lerp(5.2, 0.12, noite);
    ambiente.intensity = lerp(1.3, 0.34, noite);
    cena.environmentIntensity = lerp(0.8, 0.13, noite);
    cena.backgroundIntensity = lerp(2.1, 0.28, noite);
    lago.m.uniforms.corSol.value.set('#ffd9a0').multiplyScalar(1 - noite);
    ajustes.neblina.copy(NEB[0]).lerp(NEB[1], noite).multiplyScalar(lerp(1, 0.35, noite));
    ajustes.corSol.set('#ffcf94').lerp(NEB[1], noite).multiplyScalar(lerp(1, 0.4, noite));
    ajustes.tom.lerpVectors(TOM[0], TOM[1], noite);
    ajustes.exposicao = lerp(1.22, 1.55, noite);
    for (const l of lampadas) l.intensity = 46 * noite * l.userData.k;
    const brilho = lerp(0.5, 0.62, noite);
    for (const l of Object.values(salas)) for (const o of l) o.m.emissiveIntensity = brilho;

    prato.rotation.y -= dt * (toca ? 3.5 : 0.25);
    ch.rotation.y += dt * 0.5;
    const c = t % 10; const res = c < 4 ? c / 4 : 1 - (c - 4) / 6; const rs = res * res * (3 - 2 * res);
    vida.scale.setScalar(0.72 + rs * 0.5);
    vida.material.emissiveIntensity = 0.5 + rs * 1.6;
    if (toca) { compasso -= dt; if (compasso < 0) { compasso += 0.3; const i = batida++; if (i % 4 === 0) nota({ freq: [98, 87.3, 73.4, 82.4][(i >> 3) % 4], dura: 0.55, tipo: 'triangle', volume: 0.2 }); const mel = [392, 0, 466, 523, 0, 466, 392, 0, 349, 0, 392, 466, 0, 392, 349, 294][i % 16]; if (mel) nota({ freq: mel, dura: 0.5, volume: 0.07 }); if (i % 2) sopro({ freq: 6000, dura: 0.03, volume: 0.03 }); } }

    if (lance) {
      const a = lance.arcos[lance.i]; lance.t += (CALMO ? dt * 8 : dt) / a.dur; const k = Math.min(1, lance.t);
      pedraVoa.position.set(lerp(a.x, a.X, k), lerp(a.y, 0, k) + Math.sin(k * Math.PI) * a.h + 0.02, lerp(a.z, a.Z, k));
      pedraVoa.rotation.y += dt * 25;
      if (k >= 1) { lance.i++; lance.t = 0; pingo(a.X, a.Z, 1 - lance.i * 0.1); if (lance.i >= lance.arcos.length) { dizer(`${lance.saltos} ricochetes.${lance.saltos === 6 ? ' Melhor é impossível.' : ''}`); lance = null; pedraVoa.visible = false; } }
    }

    abana = Math.max(0, abana - dt * 0.7);
    for (let i = 0; i < nf; i++) {
      const p = fs[i];
      if (p.espera > 0) { p.espera -= dt; fl.setMatrixAt(i, mtx.makeScale(0, 0, 0)); continue; }
      const base = Math.hypot(p.x - ILHEUS[0][0], p.z - ILHEUS[0][1]) < 2.6 ? 0.46 : dentroDe({ x: 0, z: 1, w: 18, d: 8.5, c: 1, s: 0 }, p.x, p.z) ? Y + 0.03 : 0.03;
      const cai = p.y > base;
      if (cai) { p.y = Math.max(base, p.y - p.v * dt); p.x += (0.35 + Math.sin(t * 1.4 + p.f) * 0.55) * dt; p.z += (Math.cos(t * 1.1 + p.f) * 0.5 - 0.2) * dt; } else { p.vida -= dt; if (base < 0.1) { p.x += 0.05 * dt; p.z -= 0.03 * dt; } if (p.vida < 0) nova(p, false); }
      e.set(cai ? Math.sin(t * 2.3 + p.f) * 1.2 - 1.57 : -1.57, p.f, cai ? Math.cos(t * 1.9 + p.f) * 0.8 : 0, 'YXZ');
      fl.setMatrixAt(i, mtx.compose(pv.set(p.x, p.y, p.z), qt.setFromEuler(e), um));
    }
    fl.instanceMatrix.needsUpdate = true;
    bando.forEach((b, i) => { const a = b.a + t * b.v; const x = b.cx + Math.cos(a) * b.R; const z = b.cz + Math.sin(a * 1.3) * b.R * 0.7; e.set(0, -Math.atan2(Math.cos(a * 1.3) * 1.3 * 0.7, -Math.sin(a)) - Math.PI / 2, Math.sin(t * 9 + i) * 0.25 + 0.3 * Math.sin(a * 2), 'YXZ'); aves.setMatrixAt(i, mtx.compose(pv.set(x, b.y + Math.sin(a * 2.7) * 3, z), qt.setFromEuler(e), um)); });
    aves.instanceMatrix.needsUpdate = true;
    aves.visible = noite < 0.7;
    if (som.ligado) {
      sVento?.volume(0.02 + limitar(cam.position.y / 40, 0, 1) * 0.06 + (corpo.modo === 'voar' ? corpo.vel.length() * 0.004 : 0));
      sAgua?.volume(0.035 * limitar(1 - cam.position.y / 18, 0, 1));
      pio -= dt;
      if (pio < 0) { pio = 2 + Math.random() * 6; const f = noite > 0.5 ? 640 : 2600 + Math.random() * 1500; for (let i = 0; i < 2 + Math.random() * 3; i++) nota({ freq: f, ate: noite > 0.5 ? 480 : f * 1.25, dura: noite > 0.5 ? 0.4 : 0.08, volume: 0.025, quando: i * (noite > 0.5 ? 0.6 : 0.13) }); }
    }
  });

  const plAgua = new THREE.Plane(V(0, 1, 0), 0);
  const onde = () => { const p = corpo.parado || corpo.viagem ? cam.position : corpo.pos; const [, id] = [[{ x: 0, z: 1, w: 18, d: 8.5, c: 1, s: 0 }, 'galeria'], [{ redondo: 8.6, x: REDONDA.x, z: REDONDA.z }, 'redonda'], [{ x: CUBO.x, z: CUBO.z, w: 5.5, d: 5.5, c: Math.cos(CUBO.giro), s: Math.sin(CUBO.giro) }, 'cubo'], [{ x: TERRACO.x, z: -34.5, w: 7.5, d: 8.5, c: 1, s: 0 }, 'terracos']].find(([q]) => dentroDe(q, p.x, p.z)) ?? []; return id ? NOMES[id] : margem(p.x, p.z) > 0 ? 'Margem' : 'Lago'; };
  const tel = () => innerWidth < innerHeight;

  return {
    fov: 62, alcance: 7, ver: 150, chao, impede, pouso, teto, bate: (x, z, y) => naParede(x, z, y - 0.4, 0.35),
    andar: { olhos: 1.68, vel: 3.9, corrida: 2, salto: 4, gravidade: 10, degrau: 0.45, raio: 0.35, passada: 0.8 },
    voar: { vel: 11, min: 0.9, teto: 42, raio: 125, centro: { x: 0, z: 0 }, atras: 3.6, acima: 0.95 },
    criatura,
    partida: { andar: { x: 7.7, z: 55.4, para: V(1.5, 2.6, 20) } },
    pontos: {
      galeria: sala('galeria', { pino: V(-3, 5.4, 3), alcance: 11, vista: () => ({ de: V(tel() ? -11 : -12.6, Y + 1.7, 4.3), para: V(tel() ? -5 : -0.9, 2.1, tel() ? -2.6 : -1.7) }), acoes: { seguinte() { mostrar('galeria', atual.galeria + 1); }, luz() { alvoNoite = alvoNoite ? 0 : 1; nota({ freq: 300, ate: 180, dura: 0.08, tipo: 'square', volume: 0.05 }); return alvoNoite ? 'Voltar à tarde' : 'Fazer anoitecer'; } } }),
      redonda: sala('redonda', { pino: V(REDONDA.x, 4.9, REDONDA.z), alcance: 8, vista: { de: V(REDONDA.x + 6.6, Y + 1.7, REDONDA.z + 1.6), para: V(REDONDA.x - 1.5, 2, REDONDA.z - 0.6) } }),
      cubo: sala('cubo', { pino: V(CUBO.x, 6.2, CUBO.z), alcance: 7.5, vista: () => { const [x, z] = pav.noCubo(tel() ? -5.6 : -4, tel() ? 0.6 : 2.4); const [a, b] = pav.noCubo(tel() ? 2.5 : 2, tel() ? -0.4 : -0.6); return { de: V(x, Y + 1.75, z), para: V(a, 2.2, b) }; }, acoes: { seguinte() { mostrar('cubo', atual.cubo + 1); }, girar() { toca = !toca; if (toca && !som.ligado) dizer('Liga o som, em baixo, para ouvires o disco.'); return toca ? 'Parar o disco' : 'Pôr o disco a tocar'; } } }),
      terracos: sala('terracos', { pino: V(TERRACO.x, alto.y + 3.9, alto.z), alcance: 10, vista: { de: V(TERRACO.x + 2, 2.9, TERRACO.z + 6.5), para: V(TERRACO.x + 2.6, 2.2, TERRACO.z - 6) } }),
      cais: { pino: V(CAIS.x - 1.9, 2.3, CAIS.z - 1.4), alcance: 4.5, vista: () => (tel() ? { de: V(CAIS.x - 1, 2.5, CAIS.z + 1.6), para: V(CAIS.x - 2.6, 0.7, CAIS.z - 4) } : { de: V(CAIS.x + 0.3, 2.5, CAIS.z + 1.7), para: V(CAIS.x - 0.8, 0.8, CAIS.z - 4) }), zona: zonaLivro },
      pedras: { pino: V(PEDRAS.x - 1.7, 1.3, PEDRAS.z - 0.9), alcance: 3.4, vista: { de: V(PEDRAS.x - 1.6, 2.1, PEDRAS.z + 2.2), para: V(PEDRAS.x + 4.6, 0.3, PEDRAS.z - 8) }, acoes: { atirar } },
      arvore: { pino: V(ILHEUS[0][0], 9.2, ILHEUS[0][1]), alcance: 5, vista: () => ({ de: V(tel() ? -8.4 : -5.2, 2.3, tel() ? 28 : 25.5), para: V(tel() ? -9.3 : -6.4, 4.2, 12.5) }), acoes: { abanar() { abana = 1; for (const p of fs) nova(p, true); sopro({ freq: 2400, ate: 900, dura: 1.3, volume: 0.22 }); return 'Abanar outra vez'; } } },
    },
    distancia: (d) => `${Math.round(d)} m`,
    medidas: (m) => (m === 'voar' ? [['Altura', `${Math.max(0, Math.round(corpo.pos.y))} m`], ['Velocidade', `${Math.round(corpo.vel.length() * 3.6)} km/h`], ['Barcos', String(barcos.length)]] : [['Sala', onde()], ['Luz', alvoNoite ? 'noite' : 'fim da tarde'], ['Quadros vistos', `${vistas.size} de ${telas.length}`]]),
    mapa: {
      tam: 190, cx: 0, cz: 4, visto: '#e39a6f',
      desenhar(x, n, X, Z, k) {
        const a = new THREE.Color('#a9b56a').convertLinearToSRGB(); const b = new THREE.Color('#d8cf94').convertLinearToSRGB(); const w = new THREE.Color('#17443c').convertLinearToSRGB();
        mapaDeAlturas(x, n, this, (c, y) => (y < 0.1 ? c.copy(w) : c.copy(a).lerp(b, limitar(y / 9, 0, 1))), (p, q) => (margem(p, q) < 0 ? 0 : altura(p, q)), 0.6);
        x.strokeStyle = x.fillStyle = '#f7efdd'; x.lineWidth = 3.5;
        for (const q of pav.chaos) { if (q.h > 2) continue; x.save(); x.translate(X(q.x), Z(q.z)); if (q.redondo) { x.beginPath(); x.arc(0, 0, q.redondo * k, 0, 7); x.fill(); } else { x.rotate(-Math.atan2(q.s, q.c)); x.fillRect(-q.w * k, -Math.max(1.4, q.d) * k, q.w * 2 * k, Math.max(1.4, q.d) * 2 * k); } x.restore(); }
        x.fillStyle = '#7f9a3e';
        for (const [p, q] of ILHEUS) { x.beginPath(); x.arc(X(p), Z(q), 3.6 * k, 0, 7); x.fill(); }
      },
    },
    tocar(raio) {
      const [q] = raio.intersectObjects(telas, false);
      const [b] = raio.intersectObjects(barcos.map((x) => x.o), false);
      const p = raio.ray.intersectPlane(plAgua, V(0, 0, 0));
      const dq = q?.distance ?? Infinity; const db = b?.distance ?? Infinity;
      if (dq < 60 && dq < db) { const { sala: id, i } = q.object.userData.obra; if (fichaAberta() !== id) abrir(id, { viajar: false }); mostrar(id, i); return; }
      if (db < 90) { const { m } = b.object.userData.barco; dizer(`«${m.texto}» ${m.nome}`); return; }
      if (p && margem(p.x, p.z) < 0 && p.distanceTo(cam.position) < 80 && pisoEm(p.x, p.z, 1) < -9) pingo(p.x, p.z);
    },
  };
}
