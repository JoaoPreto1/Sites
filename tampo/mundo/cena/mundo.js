import { CALMO, M, Q, THREE, TOQUE, aCada, cam, caixa, cena, ceuFotografado, centrar, luzGeral, malha, modelo, renderer, tempo, textura } from '../motor/base.js';
import { ajustes, desenhar } from '../motor/pos.js';
import { corpo } from '../motor/corpo.js';
import { limitar, lerp, rng, ss } from '../motor/ruido.js';
import { continuo, nota, som, sopro } from '../motor/som.js';
import { abrir, dizer, h } from '../motor/painel.js';
import { fazerJoaninha } from './joaninha.js';
import { medirMesa } from './relevo.js';
import { api } from '../api.js';

// 1 unidade = 1 cm
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const L = 190; const P = 95;
const ECRAS = [['vaivem', 'Vaivém'], ['sinapse', 'Sinapse'], ['zenite', 'Zénite'], ['cadeira-vazia', 'Cadeira Vazia'], ['arriba', 'Arriba'], ['roque', 'Roque']];

export async function montar(dados) {
  const sol = V(-0.78, 0.56, 0.16).normalize();
  const nomes = ['classic_laptop', 'chess_set', 'Camera_01', 'desk_lamp_arm_01', 'book_encyclopedia_set_01', 'digital_wrist_watch', 'portable_cassette_player', 'stationery_supplies', 'rubber_duck_toy', 'potted_plant_04', 'round_spectacles', 'measuring_tape_01', 'tea_set_01', 'office_notepads'];
  const [ceu, mapa, normal, rug, escolha, ...mods] = await Promise.all([
    ceuFotografado(6, 0.5215, sol),
    textura('/mundo/t/wood_table_worn_d.webp', { cor: true }), textura('/mundo/t/wood_table_worn_n.webp'), textura('/mundo/t/wood_table_worn_a.webp'),
    api('/ecra').then((r) => r.ecra).catch(() => 'vaivem'),
    ...nomes.map(modelo),
  ]);
  const m = Object.fromEntries(nomes.map((n, i) => [n, mods[i]]));
  cena.background = ceu.fundo;
  cena.environment = ceu.luz;
  cena.backgroundBlurriness = TOQUE ? 0.06 : 0.12;

  // ── A mesa
  for (const t of [mapa, normal, rug]) t.repeat.set(2.2, 1.1);
  const madeira = new THREE.MeshStandardMaterial({ map: mapa, normalMap: normal, roughnessMap: rug, roughness: 1, normalScale: new THREE.Vector2(1.4, 1.4) });
  madeira.color.setRGB(1.25, 1.12, 1);
  const mesa = caixa(cena, 0, -2, 0, L, 4, P, madeira);

  const por = (o, x, z, ry, f = 1, y = 0) => {
    const g = centrar(o);
    g.scale.setScalar(100 * f);
    g.position.set(x, y, z);
    g.rotation.y = ry;
    cena.add(g);
    return g;
  };
  const pc = por(m.classic_laptop, -4, -17, 0.12, 0.72);
  const xadrez = por(m.chess_set, -52, 6, 0.5, 0.8);
  const maquina = por(m.Camera_01, 38, 14, -0.75);
  const lampada = por(m.desk_lamp_arm_01, 62, -30, -2.3, 0.85);
  const livros = por(m.book_encyclopedia_set_01, -52, -37, 0, 0.95);
  const relogio = por(m.digital_wrist_watch, 11, 22, 0.95);
  const leitor = por(m.portable_cassette_player, 37, -16, -0.35, 1.15);
  const pato = por(m.rubber_duck_toy, 27, -27, -0.4, 0.62);
  const vaso = por(m.potted_plant_04, -84, -30, 0.4);
  const oculos = por(m.round_spectacles, 22, 8, 2.9);
  por(m.measuring_tape_01, 70, 18, 0.6);
  {
    let i = 0;
    for (const o of m.stationery_supplies.children.slice()) {
      const alto = new THREE.Box3().setFromObject(o).getSize(V(0, 0, 0)).y > 0.05;
      const g = centrar(o);
      g.scale.setScalar(100);
      if (alto) g.position.set(52, 0, -6);
      else { g.position.set(-14 + i * 7.5, 0, 31 - (i % 3) * 3.4); g.rotation.y = 0.5 + i * 0.75; i++; }
      cena.add(g);
    }
  }
  {
    const g = new THREE.Group();
    const partes = [];
    m.tea_set_01.traverse((o) => { if (/cup_small_01|saucer_circular_04/.test(o.name) && !partes.includes(o.parent)) partes.push(o); });
    for (const o of partes) { o.position.x = 0; o.position.z = 0; if (/cup/.test(o.name)) o.position.y = 0.006; g.add(o); }
    g.scale.setScalar(90);
    g.position.set(60, 0, 31);
    g.rotation.y = 0.8;
    cena.add(g);
    malha(g, new THREE.CircleGeometry(0.042, 40), new THREE.MeshStandardMaterial({ color: '#2a1206', roughness: 0.08 }), 0, 0.06, 0, 0, -Math.PI / 2).castShadow = false;
  }
  const blocos = m.office_notepads.children.slice();
  const bloco = por(blocos.find((q) => /yellow_sheet/.test(q.name)), 27, 5.5, 0.2, 0.8, 0.35);
  por(blocos.find((q) => /sticky_stack/.test(q.name)), -64, 35, -0.4, 0.8);

  // ── O ecrã do computador
  const imagens = new Map();
  const ecraMat = new THREE.MeshBasicMaterial({ color: '#d8d8d8' });
  // cola uma imagem na frente de um vidro, seja qual for a escala do modelo
  const colar = (raiz, nome, mat, eixo, margem) => {
    let v;
    raiz.traverse((o) => { if (o.isMesh && o.material.name === nome) v = o; });
    v.geometry.computeBoundingBox();
    const b = v.geometry.boundingBox; const c = b.getCenter(V(0, 0, 0)); const t = b.getSize(V(0, 0, 0));
    const p = malha(v, new THREE.PlaneGeometry(t.x * margem, (eixo === 'y' ? t.z : t.y) * margem), mat, c.x, c.y, c.z);
    p.position[eixo] = b.max[eixo] + t.x * 0.004;
    if (eixo === 'y') p.rotation.x = -Math.PI / 2;
    p.castShadow = p.receiveShadow = false;
    return p;
  };
  colar(m.classic_laptop, 'classic_laptop_screen', ecraMat, 'z', 0.93);
  let noEcra = Math.max(0, ECRAS.findIndex((e) => e[0] === escolha));
  let etiqueta = null;
  const mostrar = async (i) => {
    noEcra = i;
    const [slug, nome] = ECRAS[i];
    if (!imagens.has(slug)) { const t = await textura(`/img/sites/${slug}-960.webp`, { cor: true }); t.repeat.set(1, 1); imagens.set(slug, t); }
    ecraMat.map = imagens.get(slug);
    ecraMat.needsUpdate = true;
    if (etiqueta) etiqueta.textContent = `No ecrã: ${nome}`;
  };
  await mostrar(noEcra);

  // ── O mostrador do relógio, com a hora certa
  const hora = (() => {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 160;
    const x = c.getContext('2d');
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    colar(m.digital_wrist_watch, 'digital_wrist_watch_glass', new THREE.MeshBasicMaterial({ map: t }), 'y', 0.66);
    let antes = '';
    return {
      conta: 0,
      pintar() {
        const d = new Date();
        const resta = Math.max(0, Math.ceil((this.conta - performance.now()) / 1000));
        const s = resta ? `00:${String(resta).padStart(2, '0')}` : `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
        const b = resta ? 'RESPIRA' : new Intl.DateTimeFormat('pt-PT', { weekday: 'short', day: 'numeric' }).format(d).toUpperCase();
        if (s + b === antes) return resta;
        antes = s + b;
        x.fillStyle = '#a9b596'; x.fillRect(0, 0, 256, 160);
        x.fillStyle = '#1b2118'; x.textAlign = 'center';
        x.font = '700 88px ui-monospace, Consolas, monospace'; x.fillText(s, 128, 126);
        x.font = '700 30px ui-monospace, Consolas, monospace'; x.fillText(b, 128, 42);
        t.needsUpdate = true;
        return resta;
      },
    };
  })();

  // ── Tabuleiro: a abertura Italiana, até ao roque
  const casa = (q) => [0.203 - 0.058 * (q.charCodeAt(0) - 97), -0.203 + 0.058 * (Number(q[1]) - 1)];
  const pecas = new Map();
  const dono = m.chess_set;
  // o modelo traz rei e dama trocados
  for (const cor of ['white', 'black']) {
    const r = dono.getObjectByName(`piece_king_${cor}`); const d = dono.getObjectByName(`piece_queen_${cor}`);
    [r.position.x, d.position.x] = [d.position.x, r.position.x];
  }
  dono.traverse((o) => {
    if (!/^piece_/.test(o.name)) return;
    const col = Math.round((0.203 - o.position.x) / 0.058); const lin = Math.round((o.position.z + 0.203) / 0.058);
    pecas.set(String.fromCharCode(97 + col) + (lin + 1), o);
  });
  const inicio = [...pecas].map(([q, o]) => [q, o]);
  const LANCES = [['1. e4', 'e2e4'], ['1... e5', 'e7e5'], ['2. Cf3', 'g1f3'], ['2... Cc6', 'b8c6'], ['3. Bc4', 'f1c4'], ['3... Bc5', 'f8c5'], ['4. O-O', 'e1g1', 'h1f1'], ['4... Cf6', 'g8f6'], ['5. d3', 'd2d3']];
  let lance = 0; const aAndar = []; let quadroLance = null;
  const mexer = (de, para) => {
    const o = pecas.get(de);
    pecas.delete(de);
    pecas.set(para, o);
    const [x, z] = casa(para);
    aAndar.push({ o, de: o.position.clone(), x, z, t: 0 });
  };
  const jogar = () => {
    if (aAndar.length) return undefined;
    if (lance >= LANCES.length) {
      lance = 0;
      pecas.clear();
      for (const [q, o] of inicio) { pecas.set(q, o); const [x, z] = casa(q); if (Math.hypot(o.position.x - x, o.position.z - z) > 0.01) aAndar.push({ o, de: o.position.clone(), x, z, t: 0 }); }
      quadroLance.textContent = 'Peças arrumadas';
      return 'Jogar o lance seguinte';
    }
    const [nome, ...mov] = LANCES[lance++];
    for (const q of mov) mexer(q.slice(0, 2), q.slice(2));
    quadroLance.textContent = nome === '4. O-O' ? '4. O-O, o roque: o rei esconde-se atrás da torre' : nome;
    return lance >= LANCES.length ? 'Arrumar as peças' : 'Jogar o lance seguinte';
  };

  // ── Luz da janela, com caixilho e folhas a fazer sombra
  {
    const g = new THREE.Group();
    g.position.copy(V(-8, 0, 2).addScaledVector(sol, 170));
    g.lookAt(-8, 0, 2);
    const mt = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, colorWrite: false, depthWrite: false });
    const b = (x, y, w, a) => malha(g, new THREE.PlaneGeometry(w, a), mt, x, y, 0);
    for (const x of [-57, 0, 57]) b(x, 0, 5, 150);
    for (const y of [-44, 0, 44]) b(0, y, 130, 4);
    b(-110, 0, 100, 220); b(110, 0, 100, 220); b(0, 86, 130, 80); b(0, -86, 130, 80);
    const r = rng(12); const lf = new THREE.CircleGeometry(1, 8);
    const folhas = new THREE.InstancedMesh(lf, mt, 70);
    for (let i = 0; i < 70; i++) folhas.setMatrixAt(i, M(-52 + r() * r() * 62, 40 - r() * r() * 70, r() * 8, 0, V(1.6 + r() * 1.6, 4 + r() * 4, 1), 0, r() * 6));
    folhas.castShadow = true;
    g.add(folhas);
    cena.add(g);
  }
  const luz = luzGeral(sol, '#ffd9a2', 7.5, 92, { bias: -0.0002, normal: 0.04, suave: TOQUE ? 2 : 4 });
  luz.userData.seguir(-4, 0, 2);
  const foco = new THREE.SpotLight('#ffc27a', 9000, 140, 0.8, 0.7, 1.8);
  foco.position.set(44, 44, -14);
  foco.target.position.set(26, 0, 6);
  cena.add(foco, foco.target);
  let vidro = null;
  lampada.traverse((o) => { if (o.isMesh && /light/.test(o.material.name)) { vidro = o.material; vidro.emissive = new THREE.Color('#ffc27a'); } });

  // ── Migalhas para apanhar e pó no ar
  const r = rng(6);
  const migalhas = [];
  const mig = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshStandardMaterial({ color: '#c79a5c', roughness: 1 }), 240);
  mig.castShadow = mig.receiveShadow = true;
  mig.frustumCulled = false;
  cena.add(mig);
  const po = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 6, 5), new THREE.MeshBasicMaterial({ color: '#fff1d0', transparent: true, opacity: 0.5, depthWrite: false }), TOQUE ? 160 : 420);
  po.frustumCulled = false;
  const poP = Array.from({ length: po.count }, () => [(r() - 0.5) * 130, 1 + r() * 42, (r() - 0.4) * 80, 0.025 + r() * 0.05, r() * 6]);
  cena.add(po);

  const criatura = fazerJoaninha();
  cena.add(criatura);

  cena.updateMatrixWorld(true);
  const rel = medirMesa(L, P, [lampada, vaso, criatura, mig, po]);
  for (let i = 0; i < 240; i++) {
    const x = (r() - 0.5) * 120; const z = (r() - 0.2) * 60; const s = V(0.04 + r() ** 4 * 0.32, 0.04 + r() ** 4 * 0.22, 0.05 + r() ** 4 * 0.25);
    const y = rel.real(x, z);
    mig.setMatrixAt(i, M(x, y + 0.05, z, r() * 6, s));
    if (s.x + s.z > 0.2 && y < 0.6) migalhas.push([x, z, i]);
  }
  const nMig = migalhas.length; let comidas = 0;

  Object.assign(ajustes, { dens: 0.0007, altura: 60, base: 0, exposicao: 0.92, sat: 1.06, contraste: 1.06, brilho: 0.14, limiar: 2.2, aoRaio: 3, vinheta: 0.42, abertura: 3.2, focoMin: 2 });
  ajustes.neblina.set('#e8cfa8');
  ajustes.corSol.set('#ffdca0');
  ajustes.dirSol.copy(sol);
  cam.near = 0.1;
  cam.far = 1200;

  // ── Onde se pode andar
  const LAMP = [lampada.position.x, lampada.position.z]; const VASO = [vaso.position.x, vaso.position.z];
  const dentro = (x, z) => Math.abs(x) < L / 2 && Math.abs(z) < P / 2;
  const chao = (x, z, y = 0) => {
    if (!dentro(x, z)) return y > -2 && Math.abs(x) < L / 2 + 1.5 && Math.abs(z) < P / 2 + 1.5 ? 0 : -30;
    const a = rel.altura(x, z);
    return Math.hypot(x - VASO[0], z - VASO[1]) < 9 ? Math.max(a, 14) : a;
  };
  const impede = (x, z) => Math.abs(x) > L / 2 - 1 || Math.abs(z) > P / 2 - 1 || Math.hypot(x - LAMP[0], z - LAMP[1]) < 7.5 || Math.hypot(x - VASO[0], z - VASO[1]) < 9;
  const pouso = (x, z) => {
    if (!impede(x, z)) return { x, z };
    const a = limitar(x, -L / 2 + 2, L / 2 - 2); const b = limitar(z, -P / 2 + 2, P / 2 - 2);
    for (let d = 0; d < 60; d += 1.5) for (let k = 0; k < 12; k++) { const p = { x: a + Math.cos(k * 0.524) * d, z: b + Math.sin(k * 0.524) * d }; if (!impede(p.x, p.z)) return p; }
    return { x: -19, z: 33 };
  };

  // ── Música da cassete: baixo, acordes e uma melodia curta, em ciclo
  let musica = null;
  const TEMPO = 0.27;
  const BAIXO = [110, 0, 0, 110, 87.3, 0, 0, 87.3, 130.8, 0, 0, 130.8, 98, 0, 98, 0];
  const MEL = [659, 0, 587, 523, 0, 440, 0, 523, 659, 0, 784, 659, 587, 0, 494, 0, 659, 0, 587, 523, 0, 440, 523, 587, 523, 0, 392, 0, 494, 523, 587, 0];
  const tocarMusica = (dt) => {
    musica.t -= dt;
    if (musica.t > 0) return;
    musica.t += TEMPO;
    const i = musica.i++;
    if (BAIXO[i % 16]) nota({ freq: BAIXO[i % 16], dura: 0.34, tipo: 'triangle', volume: 0.2 });
    if (MEL[i % 32]) nota({ freq: MEL[i % 32], dura: 0.3, tipo: 'square', volume: 0.028 });
    sopro({ freq: i % 4 === 2 ? 1900 : 7000, dura: i % 4 === 2 ? 0.1 : 0.035, volume: i % 4 === 2 ? 0.13 : 0.05, q: 0.8 });
    musica.batida = 1;
  };
  const pararMusica = () => { musica = null; pato.scale.setScalar(62); pato.position.y = 0; };

  som.ambiente = () => {
    continuo({ freq: 220, q: 0.4, volume: 0.03, ondula: 0.3, ritmo: 0.05 });
    zumbido = continuo({ tipo: 'bandpass', freq: 190, q: 9, volume: 0, ondula: 0.06, ritmo: 7 });
  };
  let zumbido = null;
  corpo.aoPassar = (f) => sopro({ freq: 3200, ate: 1500, dura: 0.035, volume: 0.07 * f, q: 1.5 });

  // ── A cada imagem
  let noite = 0; let alvoNoite = 0; let respira = false; let clarao = 0; let salto = 0; let relogioT = 0; let resp = 0;
  const fora = V(0, 0, 0); const mtx = new THREE.Matrix4();
  aCada((dt, t) => {
    noite += (alvoNoite - noite) * Math.min(1, dt * 1.6);
    if (respira) resp += dt; else resp = 0;
    const ciclo = resp % 10;
    const fol = respira ? (ciclo < 4 ? ss(ciclo, 0, 4) : 1 - ss(ciclo, 4, 10)) : 0.62;
    const livre = corpo.modo === 'voar' && !corpo.parado && !corpo.viagem;
    ajustes.abertura += ((livre ? 0.002 : 3.2) - ajustes.abertura) * Math.min(1, dt * (livre ? 9 : 3));
    luz.intensity = lerp(7.5, 0.4, noite);
    luz.color.set('#ffd9a2').lerp(fora2.set('#8fb0ff'), noite);
    cena.environmentIntensity = lerp(0.75, 0.17, noite);
    cena.backgroundIntensity = lerp(0.8, 0.09, noite);
    const lamp = lerp(0.35, 1, noite) * lerp(0.12, 1.45, fol);
    foco.intensity = 26000 * lamp;
    if (vidro) vidro.emissiveIntensity = 6 * lamp;
    clarao = Math.max(0, clarao - dt * 3.2);
    ajustes.exposicao = lerp(0.92, 1.6, noite) + clarao * clarao * 5;
    ajustes.dens = lerp(0.0007, 0, noite);
    ecraMat.color.setScalar(lerp(0.85, 0.62, noite));

    for (let i = aAndar.length - 1; i >= 0; i--) {
      const a = aAndar[i];
      a.t = Math.min(1, a.t + (CALMO ? 1 : dt * 1.5));
      const k = ss(a.t, 0, 1);
      a.o.position.set(lerp(a.de.x, a.x, k), a.de.y + Math.sin(k * Math.PI) * 0.055, lerp(a.de.z, a.z, k));
      luz.shadow.needsUpdate = true;
      if (a.t >= 1) { aAndar.splice(i, 1); nota({ freq: 240, ate: 130, dura: 0.09, tipo: 'triangle', volume: 0.3 }); sopro({ freq: 900, dura: 0.05, volume: 0.2 }); }
    }
    if (musica) {
      tocarMusica(dt);
      musica.batida = Math.max(0, musica.batida - dt * 4);
      if (!CALMO) {
        const b = musica.batida;
        pato.scale.set(62 * (1 + b * 0.05), 62 * (1 - b * 0.09), 62 * (1 + b * 0.05));
        pato.rotation.y = -0.4 + Math.sin(musica.i * 0.8) * 0.25;
        leitor.scale.setScalar(115 * (1 + b * 0.012));
        luz.shadow.needsUpdate = !TOQUE;
      }
    }
    if (salto > 0) { salto = Math.max(0, salto - dt * 1.7); pato.position.y = Math.sin(salto * Math.PI) * 5; luz.shadow.needsUpdate = true; }
    relogioT -= dt;
    if (relogioT < 0) {
      relogioT = 0.25;
      const resta = hora.pintar();
      if (hora.conta && !resta) { hora.conta = 0; for (let i = 0; i < 3; i++) nota({ freq: 2100, dura: 0.09, tipo: 'square', volume: 0.05, quando: i * 0.16 }); dizer('Trinta segundos. Foi uma série.'); }
    }
    if (corpo.modo === 'andar' && corpo.noChao && corpo.pos.y < 1.2) {
      for (let i = migalhas.length - 1; i >= 0; i--) {
        const g = migalhas[i];
        if (Math.hypot(g[0] - corpo.pos.x, g[1] - corpo.pos.z) > 1.3) continue;
        migalhas.splice(i, 1);
        mig.setMatrixAt(g[2], mtx.makeScale(0, 0, 0));
        mig.instanceMatrix.needsUpdate = true;
        comidas++;
        nota({ freq: 700 + comidas * 22, ate: 1100 + comidas * 22, dura: 0.09, volume: 0.08 });
        if (comidas === 1) dizer(`Apanhaste uma migalha. Há mais ${nMig - 1} na mesa.`);
        if (!migalhas.length) dizer('A mesa está limpa. O formigueiro agradece.');
      }
    }
    zumbido?.volume(corpo.modo === 'voar' && !corpo.parado && !corpo.viagem ? 0.05 + corpo.vel.length() * 0.0012 : 0);
    poP.forEach((p, i) => po.setMatrixAt(i, mtx.makeScale(p[3], p[3], p[3]).setPosition(p[0] + Math.sin(t * 0.13 + p[4]) * 5, p[1] + Math.sin(t * 0.21 + p[4] * 3) * 2.4, p[2] + Math.cos(t * 0.1 + p[4]) * 5)));
    po.instanceMatrix.needsUpdate = true;
  });
  const fora2 = new THREE.Color();
  void fora;

  // ── A máquina tira uma fotografia verdadeira da mesa, vista da objetiva
  const frente = V(Math.sin(maquina.rotation.y), 0, Math.cos(maquina.rotation.y));
  let zonaFoto = null;
  const disparar = () => {
    sopro({ freq: 2600, dura: 0.04, volume: 0.35 });
    sopro({ freq: 1500, dura: 0.06, volume: 0.25 });
    requestAnimationFrame(() => {
      const p = cam.position.clone(); const q = cam.quaternion.clone(); const f = cam.fov;
      cam.position.copy(maquina.position).addScaledVector(frente, 9).setY(6.5);
      cam.lookAt(-20, 5.5, 2);
      cam.fov = 52;
      cam.updateProjectionMatrix();
      cam.updateMatrixWorld();
      const e = ajustes.exposicao;
      ajustes.exposicao = lerp(0.92, 1.6, noite);
      desenhar(5);
      const c = document.createElement('canvas');
      c.width = 960; c.height = 640;
      const de = renderer.domElement;
      const s = Math.min(de.width / 3, de.height / 2);
      c.getContext('2d').drawImage(de, (de.width - s * 3) / 2, (de.height - s * 2) / 2, s * 3, s * 2, 0, 0, 960, 640);
      ajustes.exposicao = e;
      cam.position.copy(p);
      cam.quaternion.copy(q);
      cam.fov = f;
      cam.updateProjectionMatrix();
      cam.updateMatrixWorld();
      desenhar(5);
      if (!CALMO) clarao = 1;
      const url = c.toDataURL('image/jpeg', 0.88);
      zonaFoto?.replaceChildren(h('img', { src: url, alt: 'A mesa vista da objetiva da máquina', width: 960, height: 640 }), h('a', { href: url, download: 'tampo.jpg' }, 'Guardar a fotografia'));
    });
    return 'Disparar outra vez';
  };

  const bilhete = (el) => {
    const inicioF = Date.now();
    const erro = h('p', { class: 'erro', role: 'alert' });
    const f = h('form', { class: 'form', novalidate: true },
      h('label', {}, 'Nome', h('input', { name: 'nome', required: true, maxlength: 60, autocomplete: 'given-name' })),
      h('label', {}, 'Email, se quiseres resposta', h('input', { name: 'email', type: 'email', autocomplete: 'email' })),
      h('label', {}, 'Bilhete', h('textarea', { name: 'texto', rows: 3, maxlength: 600, required: true })),
      h('input', { class: 'mel', name: 'website', tabindex: '-1', autocomplete: 'off', 'aria-hidden': 'true' }),
      erro, h('button', { type: 'submit' }, 'Deixar o bilhete'));
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      const b = f.querySelector('[type=submit]');
      b.disabled = true;
      erro.textContent = '';
      try {
        await api('/bilhetes', { method: 'POST', body: { ...Object.fromEntries(new FormData(f)), startedAt: inicioF } });
        f.replaceWith(h('p', { class: 'feito', role: 'status' }, 'Está na gaveta. Obrigado.'));
        sopro({ freq: 1800, ate: 500, dura: 0.3, volume: 0.2 });
      } catch (x) { erro.textContent = x.detalhes?.[0]?.message ?? x.message; b.disabled = false; }
    });
    el.append(f);
  };

  const objetos = [[pc, 'computador'], [xadrez, 'tabuleiro'], [maquina, 'maquina'], [leitor, 'leitor'], [relogio, 'relogio'], [lampada, 'candeeiro'], [livros, 'enciclopedia'], [bloco, 'bloco']];
  const virar = (o, x, y, z) => o.localToWorld(V(x / o.scale.x, y / o.scale.y, z / o.scale.z));
  void oculos; void mesa; void Q; void tempo;

  return {
    fov: 58, alcance: 13, ver: 190, chao, impede, pouso,
    andar: { olhos: 2.2, vel: 13, corrida: 2.1, salto: 24, gravidade: 62, degrau: 0.8, raio: 0.5, passada: 2.4, trepa: 10 },
    voar: { vel: 42, min: 1.6, teto: 58, raio: 108, centro: { x: 0, z: 0 }, atras: 7.2, acima: 2.1 },
    criatura,
    partida: { andar: { x: -19, z: 33, para: V(1, 8.2, -8) } },
    pontos: {
      computador: {
        pino: V(-4, 31, -31), alcance: 24, vista: { de: V(-1, 17, 23), para: V(4, 12.5, -24) },
        zona(el) { etiqueta = h('p', { class: 'feito' }, `No ecrã: ${ECRAS[noEcra][1]}`); el.append(etiqueta); },
        acoes: { trocar() { nota({ freq: 900, dura: 0.05, tipo: 'square', volume: 0.04 }); mostrar((noEcra + 1) % ECRAS.length); } },
      },
      tabuleiro: {
        pino: V(-52, 10, 6), alcance: 24, vista: { de: V(-28, 14, 36), para: V(-45, 0.5, 6) },
        zona(el) { quadroLance = h('p', { class: 'feito', role: 'status' }, lance ? LANCES[lance - 1][0] : 'As brancas começam'); el.append(quadroLance); },
        acoes: { jogar },
      },
      maquina: { pino: V(38, 10, 14), vista: { de: maquina.position.clone().addScaledVector(frente, 24).add(V(4, 9, 6)), para: V(43, 3.5, 13) }, zona(el) { zonaFoto = h('div', { class: 'fotografia' }); el.append(zonaFoto); }, acoes: { disparar } },
      leitor: {
        pino: V(37, 13, -16), vista: { de: V(26, 9, 9), para: V(41, 5, -18) },
        acoes: { tocar() { if (musica) { pararMusica(); return 'Carregar no play'; } musica = { t: 0, i: 0, batida: 0 }; if (!som.ligado) dizer('Liga o som, em baixo, para ouvires a cassete.'); return 'Parar a cassete'; } },
      },
      relogio: { pino: V(11, 3, 22), alcance: 9, vista: { de: V(16.2, 7.5, 25.7), para: V(12, 0.4, 20.6) }, acoes: { cronometro() { hora.conta = performance.now() + 30000; hora.pintar(); nota({ freq: 1700, dura: 0.07, tipo: 'square', volume: 0.05 }); } } },
      candeeiro: {
        pino: V(50, 40, -24), alcance: 18, vista: { de: V(2, 17, 44), para: V(50, 23, -20) },
        acoes: { respirar() { respira = !respira; return respira ? 'Parar de respirar' : 'Respirar com a luz'; }, noite() { alvoNoite = alvoNoite ? 0 : 1; return alvoNoite ? 'Voltar à tarde' : 'Fazer noite'; } },
        zona(el) { void el; },
      },
      enciclopedia: { pino: V(-52, 29, -37), alcance: 22, vista: { de: V(-39, 17, 2), para: V(-41, 9.5, -37) }, zona(el) { el.append(h('ul', { class: 'volumes' }, dados.sites.map((s) => h('li', {}, h('a', { href: s.url, target: '_blank', rel: 'noopener' }, h('b', {}, s.nome), h('span', {}, s.frase)))))); } },
      bloco: { pino: V(27, 2.5, 6), alcance: 10, vista: { de: V(18, 21, 29), para: V(33, 0, 5) }, zona: bilhete },
    },
    distancia: (d) => `${Math.round(d)} cm`,
    medidas: (modo) => [modo === 'voar' ? ['Altura', `${Math.max(0, Math.round(corpo.pos.y))} cm`] : ['Olhos a', `${Math.max(0, cam.position.y).toFixed(1).replace('.', ',')} cm`], ['Migalhas', `${comidas} de ${nMig}`], ['Luz', alvoNoite ? 'noite' : 'fim da tarde']],
    mapa: {
      tam: 190, cx: 0, cz: 0, visto: '#f4c94f',
      desenhar(x, n, X, Z, e) {
        x.fillStyle = '#4a2716'; x.fillRect(0, 0, n, n);
        x.fillStyle = '#8a4a28'; x.fillRect(0, Z(-P / 2), n, P * e);
        for (const [a, b, w, d, g, c] of [[-4, -14, 46, 34, 0.12, '#c9c1a8'], [-52, 6, 44, 44, 0.5, '#e9e6e0'], [38, 14, 14, 8, -0.75, '#1c1a1a'], [-52, -37, 40, 13, 0, '#c65a30'], [37, -16, 18, 8, -0.35, '#5d7d78'], [27, 5, 20, 26, 0.2, '#e6c84e'], [27, -27, 8, 8, 0, '#f08a24'], [60, 31, 13, 13, 0, '#f4f0e6'], [62, -30, 12, 12, 0, '#d8492a'], [-84, -30, 13, 13, 0, '#6f8f4a'], [11, 22, 3, 18, 0.95, '#d8cfae']]) {
          x.save(); x.translate(X(a), Z(b)); x.rotate(-g); x.fillStyle = c; x.fillRect((-w / 2) * e, (-d / 2) * e, w * e, d * e); x.restore();
        }
      },
    },
    tocar(raio) {
      if (raio.intersectObject(pato, true).length) { if (!salto) salto = 1; nota({ freq: 620, ate: 300, dura: 0.16, tipo: 'sawtooth', volume: 0.07 }); return; }
      let melhor = null;
      for (const [o, id] of objetos) { const [t] = raio.intersectObject(o, true); if (t && (!melhor || t.distance < melhor.d)) melhor = { d: t.distance, id }; }
      if (melhor && melhor.d < 120) abrir(melhor.id);
    },
    virar,
  };
}
