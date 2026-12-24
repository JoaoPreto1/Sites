import { CALMO, M, Q, THREE, TOQUE, aCada, cam, cena, centrar, malha, material, modelo, tempo, terreno, textura, triplanar, luzGeral } from '../motor/base.js';
import { limitar, lerp, rng, ruido, ss } from '../motor/ruido.js';
import { agua } from '../motor/agua.js';
import { floresta } from '../motor/plantas.js';
import { ajustes } from '../motor/pos.js';
import { corpo } from '../motor/corpo.js';
import { continuo, nota, som, sopro } from '../motor/som.js';
import { dizer, h, mapaDeAlturas } from '../motor/painel.js';
import { ceu, fazerCeu } from './ceu.js';
import { fazerCoruja } from './coruja.js';
import { fazerCabana, luzQuente } from './cabana.js';
import { fogo, fumo, nevar, rajadas } from './particulas.js';
import { CABANA, FOGO, LAGO, altura, lago, rasto, trilho } from './vale.js';
import { pintarLanternas } from './lanternas.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const PERTO = { x: 0, z: 6, meio: 48 };

export async function montar() {
  const lua = V(0.55, 0.5, 0.5).normalize();
  fazerCeu();
  cena.add(new THREE.HemisphereLight('#5f9fae', '#1c2c4a', 1.15));

  // ── Neve: um pano fino onde se anda e outro, largo, até às montanhas
  const [snow, rocha, abetos, cova, cepo, lanterna, machado] = await Promise.all([
    material('snow_02'), textura('/mundo/t/rock_face_d.webp', { cor: true }), modelo('fir_sapling'), modelo('stone_fire_pit'), modelo('tree_stump_01'), modelo('wooden_lantern_01'), modelo('wooden_axe'),
  ]);
  snow.color.setRGB(1.1, 1.12, 1.18);
  triplanar(snow, 3.2, '{diffuseColor.rgb=mix(vec3(.80,.85,.93),diffuseColor.rgb,.16);float n=normalize(vG).y+(vr(vW.xz*.05)-.5)*.3+(vr(vW.xz*.4)-.5)*.12;float r=(1.-smoothstep(.56,.72,n))*smoothstep(14.,40.,vW.y);diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(tK,vec2(vW.x+vW.z,vW.y)/26.).rgb*.55,r);}', { tK: { value: rocha } });
  const longe = malha(cena, terreno(5200, TOQUE ? 260 : 400, 2.2, (x, z) => {
    const dentro = PERTO.meio - 3 - Math.max(Math.abs(x - PERTO.x), Math.abs(z - PERTO.z));
    return altura(x, z) - ss(dentro, 0, 3) * 1.2;
  }), snow);
  longe.castShadow = false;
  const n = TOQUE ? 220 : 384;
  const pg = new THREE.PlaneGeometry(PERTO.meio * 2, PERTO.meio * 2, n, n);
  pg.rotateX(-Math.PI / 2);
  pg.translate(PERTO.x, 0, PERTO.z);
  const pp = pg.attributes.position;
  for (let i = 0; i < pp.count; i++) pp.setY(i, altura(pp.getX(i), pp.getZ(i)));
  pg.computeVertexNormals();
  malha(cena, pg, snow);

  const lg = new THREE.PlaneGeometry(130, 100);
  lg.rotateX(-Math.PI / 2);
  const gelo = agua(lg, {
    x: LAGO.x, y: LAGO.y, z: LAGO.z, cor: '#0a2230', sol: lua, corSol: '#9fc4d8', escala: 5, onda: 0.012, dist: 0.02, velocidade: 0,
    // riscos e bolhas presos no gelo
    fundo: 'float q1=1.-smoothstep(0.,.011,abs(vn(w.xz*vec2(.09,.13)+vn(w.xz*1.3)*.09)-.5)),q2=1.-smoothstep(0.,.016,abs(vn(w.zx*vec2(.31,.2)+vn(w.xz*2.)*.1+9.)-.5));c0+=vec3(.10,.17,.2)*(q1*.8+q2*.35)*exp(-d*.018);c0+=vec3(.05,.08,.1)*smoothstep(.62,.9,fb(w.xz*.12+4.));',
  });

  // ── Floresta, com neve nos ramos
  const coberta = (q) => {
    q.fragmentShader = q.fragmentShader.replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n{vec3 Nw=normalize((vec4(normal,0.)*viewMatrix).xyz);diffuseColor.rgb=mix(diffuseColor.rgb*.8,vec3(.86,.9,.96),smoothstep(-.35,.4,Nw.y)*.94);}');
  };
  abetos.traverse((o) => { if (o.isMesh) { o.material.onBeforeCompile = coberta; o.material.userData.foto = coberta; } });
  const abeto = centrar(abetos);
  const r = rng(14);
  const lista = [[-17, -2, 9], [-15, 13, 8], [-19, 6, 11], [-13, -9, 10], [7, -3, 7], [15, 19, 10], [16, 5, 8.5], [-10, 20, 7.5], [20, 17, 12], [-22, 16, 12], [-7, 28, 8], [11, 26, 6.5], [24, 8, 9], [-26, 0, 12]].map(([x, z, a]) => [x, altura(x, z) - 0.3, z, a, r() * 6, 1]);
  const total = Math.round(9000 * lerp(0.45, 1, Q.detalhe));
  for (let i = 0; i < 60000 && lista.length < total; i++) {
    const x = (r() - 0.5) * 900; const z = (r() - 0.5) * 900 - 30; const y = altura(x, z);
    if (lago(x, z) < 7 || y > 95 || Math.hypot(x, z - 10) < 30 || ruido(x * 0.018, z * 0.018) < 0.36) continue;
    if (rasto.some((p, i) => Math.hypot(p[0] - x, p[1] - z) < (i < 26 ? 4.5 : 1.6))) continue;
    lista.push([x, y - 0.3, z, 6 + r() * 9, r() * 6, 0.7 + r() * 0.5]);
  }
  const mata = floresta(abeto, lista, { alturaModelo: abeto.userData.tam.y, perto: { leve: 14, media: 34, alta: 64 }[Q.ao ? 'alta' : Q.desfoque ? 'media' : 'leve'], raio: TOQUE ? 26 : 48, tam: 1024, cor: '#e9f1fb' });
  cena.add(mata);
  // para não atravessar troncos
  const celas = new Map();
  for (const a of lista) { const k = `${Math.floor(a[0] / 6)},${Math.floor(a[2] / 6)}`; (celas.get(k) ?? celas.set(k, []).get(k)).push(a); }

  const casa = await fazerCabana(snow);
  const bafo = fumo(casa.chamine);

  // ── Fogueira
  const fy = altura(FOGO.x, FOGO.z);
  const fp = centrar(cova);
  fp.scale.setScalar(1.5 / fp.userData.tam.x);
  fp.position.set(FOGO.x, fy - 0.04, FOGO.z);
  cena.add(fp);
  const lume = fogo(FOGO.x, fy + 0.16, FOGO.z);
  const luzLume = luzQuente(FOGO.x, fy + 0.95, FOGO.z, 70, 26, { cor: '#ff8a36', sombra: true });
  const st = centrar(cepo);
  const cepos = [[4.6, 9], [2.2, 11.9], [0.6, 8.6]];
  for (const [x, z] of cepos) {
    const s = st.clone(true);
    s.scale.setScalar(0.75 / st.userData.tam.x);
    s.position.set(x, altura(x, z) - 0.05, z);
    s.rotation.y = x * 3;
    cena.add(s);
  }
  const mc = centrar(machado);
  mc.scale.setScalar(0.75 / Math.max(...mc.userData.tam.toArray()));
  mc.position.set(4.9, altura(4.6, 9) + 0.36, 9.05);
  mc.rotation.set(0.2, 0.8, 0.35);
  cena.add(mc);

  // ── Lanternas do trilho
  const lt = centrar(lanterna);
  lt.scale.setScalar(0.42 / lt.userData.tam.y);
  const brasa = new THREE.MeshBasicMaterial({ color: new THREE.Color(8, 4.6, 1.7) });
  const bola = new THREE.SphereGeometry(0.06, 10, 8);
  for (const z of [13, 17.5, 22, 27, 32]) {
    const x = trilho(z) + (z % 9 > 4 ? -1.25 : 1.25); const y = altura(x, z);
    const s = lt.clone(true);
    s.position.set(x, y - 0.02, z);
    cena.add(s);
    malha(cena, bola, brasa, x, y + 0.18, z).castShadow = false;
    if (z < (TOQUE ? 18 : 28)) luzQuente(x, y + 0.32, z, 3.6, 6);
  }

  // ── Telescópio
  const TEL = { x: 7.6, z: 1.6 };
  {
    const latao = new THREE.MeshStandardMaterial({ color: '#b98a4a', metalness: 0.75, roughness: 0.35, emissive: '#2a1a08' });
    const g = new THREE.Group();
    g.position.set(TEL.x, altura(TEL.x, TEL.z), TEL.z);
    g.scale.setScalar(1.15);
    g.rotation.y = 0.9;
    cena.add(g);
    for (let i = 0; i < 3; i++) { const a = i * 2.09; malha(g, new THREE.CylinderGeometry(0.03, 0.035, 1.45, 8), casa.troncos, Math.cos(a) * 0.26, 0.6, Math.sin(a) * 0.26, -a, 0, 0.36); }
    const t = new THREE.Group();
    t.position.set(0, 1.34, 0);
    t.rotation.x = -0.95;
    g.add(t);
    malha(t, new THREE.CylinderGeometry(0.1, 0.1, 1.15, 28), latao, 0, 0.15);
    malha(t, new THREE.CylinderGeometry(0.115, 0.115, 0.2, 28), latao, 0, 0.75);
    malha(t, new THREE.CylinderGeometry(0.045, 0.045, 0.3, 16), latao, 0, -0.55);
    malha(g, new THREE.SphereGeometry(0.09, 14, 10), latao, 0, 1.22);
    if (!TOQUE) luzQuente(9.6, altura(9.6, 3.6) + 0.5, 3.4, 5, 7);
  }

  // ── Pegadas: as da raposa e as de quem anda
  const pata = (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const x = c.getContext('2d');
    x.fillStyle = 'rgba(4,12,26,.95)';
    x.filter = 'blur(2px)';
    x.beginPath(); x.ellipse(32, 41, 12, 10, 0, 0, 7); x.fill();
    for (const [a, b] of [[17, 25], [27, 15], [37, 15], [47, 25]]) { x.beginPath(); x.ellipse(a, b, 5, 8, 0, 0, 7); x.fill(); }
    return new THREE.CanvasTexture(c);
  })();
  const bota = (() => {
    const c = document.createElement('canvas');
    c.width = 48; c.height = 96;
    const x = c.getContext('2d');
    x.filter = 'blur(3px)';
    x.fillStyle = 'rgba(4,12,26,.9)';
    x.beginPath(); x.ellipse(24, 30, 14, 22, 0, 0, 7); x.fill();
    x.beginPath(); x.ellipse(24, 74, 11, 14, 0, 0, 7); x.fill();
    return new THREE.CanvasTexture(c);
  })();
  const chaoMarca = (tex, larg, comp, quantas) => {
    const g = new THREE.PlaneGeometry(larg, comp);
    g.rotateX(-Math.PI / 2);
    const im = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0.95, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8 }), quantas);
    im.count = 0;
    im.frustumCulled = false;
    im.layers.set(1);
    cena.add(im);
    return im;
  };
  const assentar = (x, z, giro) => {
    const e = 0.15;
    const nrm = V(altura(x - e, z) - altura(x + e, z), 2 * e, altura(x, z - e) - altura(x, z + e)).normalize();
    const q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), nrm).multiply(new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), giro));
    return new THREE.Matrix4().compose(V(x, altura(x, z) + 0.022, z), q, V(1, 1, 1));
  };
  const raposa = chaoMarca(pata, 0.27, 0.31, rasto.length);
  rasto.forEach(([x, z], i) => {
    const [a, b] = rasto[Math.min(rasto.length - 1, i + 1)]; const [c, d] = rasto[Math.max(0, i - 1)];
    const g = Math.atan2(-(a - c), -(b - d));
    const l = i % 2 ? 0.05 : -0.05;
    raposa.setMatrixAt(i, assentar(x + Math.cos(g) * l, z - Math.sin(g) * l, g));
  });
  raposa.count = rasto.length;
  const minhas = chaoMarca(bota, 0.17, 0.36, 180);
  let k = 0; let pe = 1;

  // os olhos da raposa, que espreita do fim do rasto e foge se chegares perto
  const fim = rasto.at(-1);
  const olhos = new THREE.Group();
  for (const s of [-1, 1]) { const o = malha(olhos, new THREE.SphereGeometry(0.022, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 3, 1.1) }), s * 0.055, 0, 0); o.castShadow = false; }
  olhos.position.set(fim[0] + 3, altura(fim[0] + 3, fim[1] - 1.5) + 0.42, fim[1] - 1.5);
  olhos.lookAt(fim[0] - 6, 1.6, fim[1] + 3);
  cena.add(olhos);

  nevar();
  const cair = rajadas();
  const luar = luzGeral(lua, '#b4cdee', 1.5, TOQUE ? 30 : 46);
  Object.assign(ajustes, { dens: 0.0008, altura: 120, base: 0, exposicao: 1.75, sat: 1.08, contraste: 1.06, brilho: 0.26, limiar: 0.95, aoRaio: 0.9, vinheta: 0.4 });
  ajustes.neblina.setRGB(0.035, 0.095, 0.115);
  ajustes.corSol.setRGB(0.06, 0.12, 0.15);
  ajustes.dirSol.copy(lua);
  cam.near = 0.12;
  cam.far = 6000;

  const criatura = fazerCoruja();
  cena.add(criatura);

  // ── Física: chão, cabana e troncos
  const naCabana = (x, z, folga) => { const l = casa.aLocal(x, z); return Math.abs(l.x) < casa.W / 2 + folga && Math.abs(l.z) < casa.D / 2 + folga; };
  const chao = (x, z, y = 0) => {
    let a = Math.max(altura(x, z), lago(x, z) < 6 ? LAGO.y : -9);
    const l = casa.aLocal(x, z);
    if (Math.abs(l.x) < casa.W * 0.4 && l.z > casa.D / 2 && l.z < casa.D / 2 + 1.8) a = Math.max(a, 1.25);
    // por cima do telhado, para quem voa
    if (y > 3 && naCabana(x, z, 0.8)) a = Math.max(a, 1.05 + 5.5 - Math.abs(l.z) * 0.9);
    return a;
  };
  const impede = (x, z) => {
    if (Math.hypot(x, z + 10) > 118) return true;
    if (naCabana(x, z, 0.55)) return true;
    if (Math.hypot(x - FOGO.x, z - FOGO.z) < 1.15 || Math.hypot(x - TEL.x, z - TEL.z) < 0.6) return true;
    if (cepos.some((c) => Math.hypot(x - c[0], z - c[1]) < 0.6)) return true;
    const a = Math.floor(x / 6); const b = Math.floor(z / 6);
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (const t of celas.get(`${a + i},${b + j}`) ?? []) if (Math.hypot(t[0] - x, t[2] - z) < 0.45) return true;
    return false;
  };
  const pouso = (x, z) => {
    if (!impede(x, z)) return { x, z };
    for (let d = 0.6; d < 160; d += 0.6) for (let a = 0; a < 12; a++) { const p = { x: x + Math.cos(a * 0.524) * d, z: z + Math.sin(a * 0.524) * d }; if (!impede(p.x, p.z)) return p; }
    return { x: 0, z: 20 };
  };

  // ── Som
  let sLume; let sVento;
  som.ambiente = () => {
    sVento = continuo({ freq: 340, q: 0.6, volume: 0.06, ondula: 0.45, ritmo: 0.07 });
    continuo({ tipo: 'bandpass', freq: 1500, q: 3, volume: 0.006, ondula: 0.3, ritmo: 0.11 });
    sLume = continuo({ tipo: 'bandpass', freq: 700, q: 0.5, volume: 0 });
  };
  corpo.aoPassar = (f) => {
    const g = lago(corpo.pos.x, corpo.pos.z) < 1;
    sopro({ freq: g ? 2600 : 1100, ate: g ? 900 : 420, dura: g ? 0.07 : 0.17, volume: 0.16 * f, q: 0.8 });
    if (g || corpo.pos.y > altura(corpo.pos.x, corpo.pos.z) + 0.1) return;
    pe = -pe;
    const s = corpo.giro;
    minhas.setMatrixAt(k++ % 180, assentar(corpo.pos.x + Math.cos(s) * 0.13 * pe, corpo.pos.z - Math.sin(s) * 0.13 * pe, Math.atan2(-corpo.vel.x, -corpo.vel.z)));
    minhas.count = Math.min(180, k);
    minhas.instanceMatrix.needsUpdate = true;
  };
  const baterGelo = (x, z) => {
    gelo.onda(x, z);
    nota({ freq: 3400, ate: 190, dura: 0.5, volume: 0.16 });
    nota({ freq: 2300, ate: 120, dura: 0.85, volume: 0.1, quando: 0.05 });
    nota({ freq: 1500, ate: 90, dura: 1.3, volume: 0.05, quando: 0.22 });
    sopro({ freq: 3000, dura: 0.05, volume: 0.2 });
  };

  // ── Tarefas de cada imagem
  let lenha = 0; let estala = 0; let sombraX = 1e9; let sombraZ = 1e9; let zoom = 0; let alvoZoom = 0; const fovBase = 62;
  const sombras = () => { luar.userData.seguir(corpo.pos.x, 2, corpo.pos.z); };
  aCada((dt) => {
    const onde = corpo.viagem || corpo.parado ? cam.position : corpo.pos;
    const trocou = mata.userData.atualizar(onde.x, onde.z);
    if (trocou || Math.hypot(onde.x - sombraX, onde.z - sombraZ) > 9) { sombraX = onde.x; sombraZ = onde.z; luar.userData.seguir(onde.x, 2, onde.z); }
    lenha = Math.max(0, lenha - dt / 26);
    const f = 0.55 + lenha * 1.1;
    lume.forca.value += (f - lume.forca.value) * Math.min(1, dt * 2);
    luzLume.intensity = 95 * lume.forca.value * (CALMO ? 1 : 0.86 + 0.2 * ruido(tempo.t * 5, 1) + 0.08 * Math.sin(tempo.t * 13));
    bafo.visible = casa.acesa;
    if (som.ligado) {
      const d = Math.hypot(cam.position.x - FOGO.x, cam.position.z - FOGO.z);
      sLume?.volume(0.09 * limitar(1 - d / 22, 0, 1) * lume.forca.value);
      sVento?.volume(0.05 + limitar(cam.position.y / 60, 0, 1) * 0.07 + corpo.vel.length() * 0.002);
      estala -= dt;
      if (estala < 0) { estala = 0.1 + Math.random() * 0.6; sopro({ freq: 1800 + Math.random() * 2500, q: 4, dura: 0.03, volume: 0.22 * limitar(1 - d / 16, 0, 1) }); }
    }
    const de = Math.hypot(onde.x - olhos.position.x, onde.z - olhos.position.z);
    olhos.visible = de > 9 && Math.sin(tempo.t * 0.9) > -0.93;
    if (Math.abs(alvoZoom - zoom) > 0.001) { zoom += (alvoZoom - zoom) * Math.min(1, dt * 3); cam.fov = lerp(fovBase, 17, zoom); ajustes.vinheta = lerp(0.4, 2.6, zoom); cam.updateProjectionMatrix(); }
  });
  sombras();

  const luz = await pintarLanternas({ altura, lago, lanterna: lt });

  const vf = (x, z, alto, para) => ({ de: V(x, altura(x, z) + alto, z), para });
  const deslizador = (texto, min, max, valor, passo, f) => {
    const i = h('input', { type: 'range', min, max, step: passo, value: valor });
    i.addEventListener('input', () => f(Number(i.value)));
    return h('label', { class: 'desliza' }, texto, i);
  };

  return {
    fov: fovBase, alcance: 5.5, ver: 160, chao, impede, pouso,
    andar: { olhos: 1.68, vel: 4.4, corrida: 1.9, salto: 4.2, gravidade: 10, degrau: 0.45, raio: 0.4, passada: 0.78 },
    voar: { vel: 13, min: 1.3, teto: 90, raio: 260, centro: { x: 0, z: -20 }, atras: 2.9, acima: 1.35 },
    criatura,
    partida: { andar: { x: trilho(27) + 1.7, z: 27, para: V(-1.2, 5.2, 4) } },
    pontos: {
      cabana: { pino: V(CABANA.x + 0.8, 5.9, CABANA.z + 1), alcance: 8, vista: { de: V(casa.porta.x + 3.4, 2.9, casa.porta.z + 3.6), para: V(CABANA.x + 1.4, 3.1, CABANA.z) }, acoes: { luzes() { casa.acender(!casa.acesa); nota({ freq: 300, ate: 180, dura: 0.08, tipo: 'square', volume: 0.05 }); return casa.acesa ? 'Apagar as luzes' : 'Acender as luzes'; } } },
      fogueira: { pino: V(FOGO.x, fy + 1.9, FOGO.z), vista: vf(5.2, 13.6, 1.35, V(FOGO.x + 0.9, fy + 0.75, FOGO.z)), acoes: { lenha() { lenha = 1; sopro({ freq: 500, ate: 2200, dura: 0.9, volume: 0.25 }); } } },
      aurora: {
        pino: V(TEL.x, altura(TEL.x, TEL.z) + 2.3, TEL.z), vista: vf(9.5, 6, 1.7, V(10, 6.8, -14)),
        zona: (el) => el.append(deslizador('Vento solar', 0.3, 2.4, ceu.alvoVento, 0.05, (v) => { ceu.alvoVento = v; })),
        acoes: { espreitar() { alvoZoom = alvoZoom ? 0 : 1; return alvoZoom ? 'Deixar de espreitar' : 'Espreitar pelo telescópio'; } },
        aoFechar() { alvoZoom = 0; },
      },
      pegadas: { pino: V(rasto[6][0], altura(...rasto[6]) + 0.9, rasto[6][1]), vista: vf(rasto[3][0] - 0.3, rasto[3][1] + 0.9, 1.45, V(rasto[13][0], altura(...rasto[13]) + 0.1, rasto[13][1])), acoes: { async rasto() { const { irPara } = await import('../motor/corpo.js'); irPara(vf(rasto[56][0], rasto[56][1] + 0.7, 1.15, olhos.position.clone())); dizer('O rasto acaba nas árvores. Há alguém a olhar para ti.'); } } },
      lago: { pino: V(8, 1.3, -20), alcance: 16, vista: vf(4, -13.5, 1.9, V(11.5, 0.6, -36)), acoes: { bater() { baterGelo(6 + Math.random() * 6, -19 - Math.random() * 6); if (!som.ligado) dizer('Liga o som para ouvir o gelo.'); } } },
      floresta: { pino: V(16, altura(16, 5) + 5.5, 5), alcance: 6, vista: vf(10.6, 11.4, 1.6, V(16.5, 5.4, 4)), acoes: { sacudir() { cair(16, altura(16, 5) + 3.6, 5); sopro({ freq: 700, ate: 250, dura: 0.9, volume: 0.25 }); } } },
      noite: {
        pino: V(-1.5, altura(-1.5, 36) + 2.2, 36), vista: vf(-1, 38, 1.7, V(-3.5, 14.5, 12)),
        acoes: { acelerar() { const v = ceu.alvoGiro > 0.01; ceu.alvoGiro = v ? 0.0006 : 0.02; return v ? 'Acelerar a noite' : 'Voltar ao normal'; } },
        aoFechar() { ceu.alvoGiro = CALMO ? 0 : 0.0006; },
      },
      lanternas: { pino: luz.pino, alcance: 7, vista: luz.vista, zona: luz.zona },
    },
    distancia: (d) => (d >= 1000 ? `${(d / 1000).toFixed(1).replace('.', ',')} km` : `${Math.round(d)} m`),
    medidas: (m) => (m === 'voar' ? [['Altura', `${Math.max(0, Math.round(corpo.pos.y - Math.max(0, altura(corpo.pos.x, corpo.pos.z))))} m`], ['Velocidade', `${Math.round(corpo.vel.length() * 3.6)} km/h`], ['Lume', lume.forca.value > 0.9 ? 'forte' : 'brando']] : [['Lanternas', String(luz.quantas())], ['Céu', ceu.vento > 1.5 ? 'agitado' : ceu.vento < 0.6 ? 'calmo' : 'com aurora'], ['Lume', lume.forca.value > 0.9 ? 'forte' : 'brando']]),
    mapa: {
      tam: 230, cx: 0, cz: -20, visto: '#8ff0bd',
      desenhar(x, q, X, Z, e) {
        const a = new THREE.Color('#4f7f8f').convertLinearToSRGB(); const b = new THREE.Color('#dcebf2').convertLinearToSRGB(); const w = new THREE.Color('#173a55').convertLinearToSRGB();
        mapaDeAlturas(x, q, this, (c, y) => (y < 0.02 ? c.copy(w) : c.copy(a).lerp(b, limitar(y / 4, 0.25, 1))), altura);
        x.fillStyle = 'rgba(20,52,58,.55)';
        for (const t of lista) if (Math.abs(t[0]) < 115 && Math.abs(t[2] + 20) < 115) { x.beginPath(); x.arc(X(t[0]), Z(t[2]), 2, 0, 7); x.fill(); }
        x.fillStyle = '#ffb35c';
        x.save(); x.translate(X(CABANA.x), Z(CABANA.z)); x.rotate(-CABANA.giro); x.fillRect(-4 * e, -3.2 * e, 8 * e, 6.4 * e); x.restore();
      },
    },
    tocar(raio) {
      const p = raio.ray.intersectPlane(new THREE.Plane(V(0, 1, 0), -LAGO.y), V(0, 0, 0));
      if (p && lago(p.x, p.z) < 0 && p.distanceTo(cam.position) < 90) baterGelo(p.x, p.z);
    },
  };
}
void M;
