import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { V, tela, limitar, suave, anguloCurto } from './util.js';
import { livre, vista, salaEm, Caminhos } from './mapa.js';
import { criarMateriais } from './materiais.js';
import { construir, LUA } from './cenario.js';
import { FIGURAS } from './azulejos.js';
import { dama as criarDama, materiaisLoica } from './corpo.js';
import { Som } from './som.js';
import { Restauro } from './restauro.js';
import { Controlos } from './controlos.js';
import { OBJETIVOS, DOCUMENTOS, PECAS, COTOS, FIM } from './historia.js';

const GRAVACAO = 'figuras.cap1';
const DIFICULDADES = {
  calmo: { veloz: 1.0, graca: 2.4, vela: 480, regresso: 100 },
  normal: { veloz: 1.55, graca: 1.6, vela: 330, regresso: 80 },
  terror: { veloz: 2.2, graca: 0.95, vela: 220, regresso: 60 },
};
const NOVO = () => ({ passo: 'vela', vela: 100, pecas: [], feitas3: [], feitas7: [], docs: [], cotos: [], mortes: 0, tempo: 0 });

const $ = (s) => document.querySelector(s);

export async function iniciar({ novo, opcoes, progresso, aoSair }) {
  const reduzir = matchMedia('(prefers-reduced-motion: reduce)').matches, toque = matchMedia('(pointer: coarse)').matches;
  const D = { ...(DIFICULDADES[opcoes.dificuldade] ?? DIFICULDADES.normal) };
  let S = NOVO();
  if (!novo) try { S = { ...S, ...JSON.parse(localStorage.getItem(GRAVACAO)) }; } catch { /* gravação estragada: começa de novo */ }
  const gravar = () => { try { localStorage.setItem(GRAVACAO, JSON.stringify(S)); } catch { /* sem espaço ou modo privado */ } };

  /* ---------- imagem ---------- */
  const q = opcoes.qualidade === 'auto' ? (toque ? 'baixa' : 'alta') : opcoes.qualidade;
  const caixa = $('#mundo');
  const r = new THREE.WebGLRenderer({ antialias: q === 'baixa', powerPreference: 'high-performance' });
  let escala = Math.min(devicePixelRatio, q === 'alta' ? 1.5 : 1);
  r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.toneMapping = THREE.ACESFilmicToneMapping; caixa.replaceChildren(r.domElement);
  const cena = new THREE.Scene(); cena.background = new THREE.Color('#0a1226'); cena.fog = new THREE.FogExp2('#05070e', 0.03);
  const cam = new THREE.PerspectiveCamera(66, 1, 0.05, 80); cam.rotation.order = 'YXZ'; cena.add(cam);
  const ceu = new THREE.HemisphereLight('#6d86c4', '#1a120c', 0.24); cena.add(ceu);
  const lua = new THREE.DirectionalLight('#8fb0ff', 4.2); lua.position.set(0, 0, -16).addScaledVector(LUA, 26); lua.target.position.set(0, 0, -16);
  Object.assign(lua.shadow.camera, { left: -21, right: 21, top: 13, bottom: -13, near: 1, far: 60 }); lua.castShadow = true; lua.shadow.mapSize.set(q === 'baixa' ? 1024 : 3072, q === 'baixa' ? 1024 : 2048); lua.shadow.bias = -0.0012; lua.shadow.normalBias = 0.03; lua.shadow.autoUpdate = false; cena.add(lua, lua.target);
  const luzMesa = new THREE.PointLight('#ffa04a', 9, 9, 1.6); luzMesa.position.set(-2.4, 1.35, 3.25); const luzLivros = new THREE.PointLight('#ff9238', 2.2, 5, 1.7); luzLivros.position.set(6.35, 1.35, -6.3); cena.add(luzMesa, luzLivros);

  const M = criarMateriais(); progresso(0.1, 'A abrir o palácio');
  const { paineis, panoMesh } = await construir(cena, M, q, (p) => progresso(0.1 + p * 0.7, 'A limpar os azulejos'));

  // Vela na mão
  const mao = new THREE.Group(); mao.position.set(0.3, -0.33, -0.6); cam.add(mao);
  const M_mao = { ouro: new THREE.MeshMatcapMaterial({ matcap: new THREE.CanvasTexture(tela(128, 128, (g) => { g.fillStyle = '#120a03'; g.fillRect(0, 0, 128, 128); const d = g.createRadialGradient(50, 26, 2, 60, 46, 74); d.addColorStop(0, '#ffe2a0'); d.addColorStop(0.18, '#c08a3a'); d.addColorStop(0.55, '#4a2d0e'); d.addColorStop(1, '#120a03'); g.fillStyle = d; g.fillRect(0, 0, 128, 128); })) }), cera: new THREE.MeshBasicMaterial({ color: '#ffffff', vertexColors: true }) };
  const pecaVela = (g, m, y) => { const o = new THREE.Mesh(g, m); o.position.y = y; mao.add(o); return o; };
  pecaVela(new THREE.LatheGeometry([[0, 0], [0.045, 0], [0.066, 0.008], [0.076, 0.022], [0.072, 0.023], [0.06, 0.013], [0, 0.009]].map((a) => new THREE.Vector2(...a)), 40), M_mao.ouro, 0); pecaVela(new THREE.CylinderGeometry(0.022, 0.026, 0.05, 18), M_mao.ouro, 0.03); const asa = pecaVela(new THREE.TorusGeometry(0.026, 0.006, 8, 20), M_mao.ouro, 0.015); asa.position.x = 0.095;
  const geoCera = new THREE.CylinderGeometry(0.0155, 0.0165, 0.15, 16, 8).translate(0, 0.075, 0);
  geoCera.setAttribute('color', new THREE.Float32BufferAttribute(Array.from({ length: geoCera.attributes.position.count }, (_, i) => { const k = (geoCera.attributes.position.getY(i) / 0.15) ** 2; return [0.2 + 0.75 * k, 0.12 + 0.36 * k, 0.05 + 0.1 * k]; }).flat(), 3));
  const cera = pecaVela(geoCera, M_mao.cera, 0.05);
  const texChama = new THREE.CanvasTexture(tela(64, 128, (g) => { const d = g.createRadialGradient(32, 84, 0, 32, 80, 44); d.addColorStop(0, 'rgba(255,250,225,1)'); d.addColorStop(0.35, 'rgba(255,190,90,.95)'); d.addColorStop(0.7, 'rgba(255,110,30,.35)'); d.addColorStop(1, 'rgba(255,80,10,0)'); g.fillStyle = d; g.beginPath(); g.moveTo(32, 2); g.bezierCurveTo(52, 60, 58, 90, 32, 124); g.bezierCurveTo(6, 90, 12, 60, 32, 2); g.fill(); }));
  texChama.colorSpace = THREE.SRGBColorSpace;
  const chamaDe = (h, cor = 2.4) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: texChama, color: new THREE.Color(cor, cor, cor), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false })); s.scale.set(h / 2, h, 1); return s; };
  const chama = chamaDe(0.075, 1.8); mao.add(chama);
  const chamas = [[-2.53, 1.17], [-2.4, 1.22], [-2.27, 1.17]].map(([x, y]) => [x, y, 3.25]).concat([[6.22, 1.11, -6.3], [6.35, 1.16, -6.3], [6.48, 1.11, -6.3]]).map((p) => { const c = chamaDe(0.085); c.position.set(...p); cena.add(c); return c; });
  const luzVela = new THREE.PointLight('#ffa04a', 0, 15, 1.55); luzVela.castShadow = true; luzVela.shadow.mapSize.setScalar(q === 'alta' ? 768 : 384); luzVela.shadow.bias = -0.004; luzVela.shadow.normalBias = 0.02; luzVela.shadow.camera.near = 0.12; cena.add(luzVela);
  mao.traverse((o) => { o.castShadow = false; });

  // Dama: três poses, trocadas só quando ninguém vê
  const loica = materiaisLoica();
  const poses = [
    criarDama(loica, { maos: [[-0.3, 0.8, 0.1], [0.3, 1.12, 0.22]], rosto: { z: 0.06 } }),
    criarDama(loica, { maos: [[-0.36, 0.78, 0.05], [0.26, 1.2, 0.24]], rosto: { z: 0.42, y: 0.1 } }),
    criarDama(loica, { maos: [[-0.17, 1.38, 0.5], [0.2, 1.33, 0.48]], rosto: { z: -0.28, x: 0.1 }, boca: 0.6 }),
  ];
  const corpo = new THREE.Group(); corpo.add(...poses); cena.add(corpo); const reflexo = cena.userData.espelho ? corpo.clone() : null; if (reflexo) { reflexo.traverse((o) => { o.castShadow = false; }); cena.add(reflexo); }
  const pose = (n) => { [corpo, reflexo].forEach((g) => g?.children.forEach((c, i) => { c.visible = i === n; })); };

  /* ---------- objetos ---------- */
  const objetos = new Map();
  const brilho = new THREE.CanvasTexture(tela(64, 64, (g) => { const d = g.createRadialGradient(32, 32, 0, 32, 32, 32); d.addColorStop(0, 'rgba(255,240,205,.9)'); d.addColorStop(0.08, 'rgba(255,220,160,.4)'); d.addColorStop(0.4, 'rgba(255,205,130,.1)'); d.addColorStop(1, 'rgba(255,200,120,0)'); g.fillStyle = d; g.fillRect(0, 0, 64, 64); }));
  const porObjeto = (id, malha, pos) => { const g = new THREE.Group(); malha.castShadow = true; malha.receiveShadow = true; const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: brilho, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); s.position.y = 0.05; g.add(malha, s); g.position.set(...pos); g.userData.brilho = s; cena.add(g); objetos.set(id, g); };
  const velaMesa = new THREE.Group(); for (const o of mao.children.slice(0, 4)) velaMesa.add(o.clone()); porObjeto('vela', velaMesa, [-1.45, 0.875, 3.55]);
  for (const [id, d] of Object.entries(DOCUMENTOS)) porObjeto(id, new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.006, 0.28).rotateY(id.length * 0.7), M.papel), d.pos);
  for (const [id, p] of Object.entries(COTOS)) porObjeto(id, new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.02, 0.09, 12).rotateZ(1.57).translate(0, 0.02, 0), M.cera), p);
  for (const n of [3, 7]) for (const p of PECAS[n]) { const t = new THREE.CanvasTexture(paineis[n].painel.peca(p.celula, 128)); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.016, 0.2), [M.barro, M.barro, new THREE.MeshStandardMaterial({ map: t, roughness: 0.25 }), M.barro, M.barro, M.barro]); m.rotation.y = p.celula; porObjeto(p.id, m, p.pos); }
  paineis.tapado.painel.figura = { objeto: 'pincel', criada: 1 }; paineis.tapado.painel.vazio = true; paineis.tapado.painel.desenhar();

  /* ---------- pós-produção ---------- */
  let composer = null, grao = null, bloom = null;
  if (q !== 'baixa') {
    composer = new EffectComposer(r, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: q === 'alta' ? 4 : 2 }));
    bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), 0.28, 0.6, 0.9);
    grao = new ShaderPass({ uniforms: { tDiffuse: { value: null }, t: { value: 0 }, medo: { value: 0 } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position,1.);}', fragmentShader: 'varying vec2 u;uniform sampler2D tDiffuse;uniform float t,medo;float H(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec2 d=u-.5;float k=.0016+medo*.004;vec3 c=vec3(texture2D(tDiffuse,u+d*k).r,texture2D(tDiffuse,u).g,texture2D(tDiffuse,u-d*k).b);float l=dot(c,vec3(.3,.59,.11));c=mix(c,vec3(l)*vec3(.92,.97,1.1),medo*.45);c*=1.-(.85+medo*.5)*smoothstep(.28,.95,length(d*vec2(1.15,1.)));c+=(H(u*vec2(1613.,911.)+fract(t))-.5)*(.035+medo*.03)*(.4+l);gl_FragColor=vec4(c,1.);}' });
    composer.addPass(new RenderPass(cena, cam)); composer.addPass(bloom); composer.addPass(new OutputPass()); composer.addPass(grao);
  }
  const medir = () => { const w = innerWidth, h = innerHeight; r.setPixelRatio(escala); r.setSize(w, h); cam.aspect = w / h; cam.fov = w < h ? 78 : 66; cam.updateProjectionMatrix(); if (composer) { composer.setPixelRatio(escala); composer.setSize(w, h); bloom.setSize((w * escala) / 2, (h * escala) / 2); } };
  addEventListener('resize', medir); medir();

  /* ---------- estado ---------- */
  const som = new Som(); som.volume = opcoes.volume; som.ligar();
  const ctl = new Controlos(r.domElement, toque); ctl.sens = opcoes.sensibilidade; r.toneMappingExposure = opcoes.brilho * 1.15;
  const J = { x: 0.6, z: 5.6, yaw: 0.35, pitch: -0.05, passoD: 0, bob: 0, giro: 0 };
  const DA = { ativa: false, x: 0, z: -30, graca: D.graca, mexe: false, vista: false, susto: 0, relogio: 0, espera: 0, desde: 0 };
  const rotas = new Caminhos(0.34, (x, z) => z < 0.05), restauro = new Restauro($('#restauro'), som, () => voltar());
  let fase = 'jogo', alvo = null, legendaFim = 0, medo = 0, bate = 0, t = 0, morto = 0, vivo = true;

  const legenda = (txt, s = 4.5) => { $('#legenda').textContent = txt; $('#legenda').classList.add('ver'); legendaFim = t + s; };
  const ruido = (txt, s = 2.5) => { if (opcoes.legendas && t > legendaFim - 0.2) legenda(`[${txt}]`, s); };
  const temVela = () => S.passo !== 'vela' && S.vela > 0;
  const interface_ = () => {
    $('#objetivo').textContent = OBJETIVOS[S.passo] ?? ''; const n = S.passo === 'tres' ? 3 : S.passo === 'pedacos' ? 7 : 0;
    $('#pecas').textContent = n ? `Azulejos: ${PECAS[n].filter((p) => S.pecas.includes(p.id)).length} de ${PECAS[n].length}` : ''; $('#vela').hidden = S.passo === 'vela';
  };
  const passar = (p) => { S.passo = p; interface_(); $('#objetivo').classList.remove('novo'); void $('#objetivo').offsetWidth; $('#objetivo').classList.add('novo'); gravar(); };
  const mostrar = (id) => { for (const e of ['documento', 'pausa', 'morte', 'fim']) $(`#${e}`).hidden = e !== id; $('#hud').classList.toggle('longe', !!id); };
  function voltar() { fase = 'jogo'; ctl.ativo = true; mostrar(null); ctl.prender(); som.pausar(false); }
  const parar = (f) => { fase = f; ctl.ativo = false; ctl.teclas.clear(); ctl.soltar(); };
  const pausar = () => { if (fase !== 'jogo') return; parar('pausa'); listarCaderno(); mostrar('pausa'); som.pausar(true); gravar(); $('#continuar-jogo').focus(); };

  const abrirDocumento = (id) => {
    const d = DOCUMENTOS[id]; parar('documento'); som.papel(); $('#documento h2').textContent = d.titulo;
    $('#documento-texto').replaceChildren(...d.texto.map((p) => Object.assign(document.createElement('p'), { textContent: p }))); mostrar('documento'); $('#fechar-documento').focus();
  };
  const listarCaderno = () => {
    const l = $('#caderno'); l.replaceChildren(...S.docs.map((id) => { const li = document.createElement('li'), b = document.createElement('button'); b.type = 'button'; b.textContent = DOCUMENTOS[id].titulo; b.addEventListener('click', () => { som.pausar(false); abrirDocumento(id); }); li.append(b); return li; }));
    const m = Object.entries(DOCUMENTOS).filter(([, d]) => d.memoria); $('#memorias').textContent = `Memórias encontradas: ${m.filter(([id]) => S.docs.includes(id)).length} de ${m.length}`;
  };

  const posicionarDama = (x, z) => { DA.x = x; DA.z = z; DA.graca = D.graca; DA.desde = 0; corpo.position.set(x, 0, z); };
  const ativarDama = (x = 0, z = -30) => { DA.ativa = true; DA.espera = 1.5; posicionarDama(x, z); pose(0); corpo.rotation.y = Math.atan2(J.x - x, J.z - z); corpo.visible = true; };
  const renovar = () => {
    for (const [id, g] of objetos) g.visible = id === 'vela' ? S.passo === 'vela' : DOCUMENTOS[id] ? true : COTOS[id] ? !S.cotos.includes(id) : !S.pecas.includes(id);
    for (const n of [3, 7]) { const p = paineis[n].painel, f = S[`feitas${n}`]; p.buracos = new Set(PECAS[n].filter((k) => !f.includes(k.id)).map((k) => k.celula)); if (n === 7) { const fora = ['pedacos', 'restaurar'].includes(S.passo) || S.passo === 'sete'; if (!fora && !['pano', 'porta'].includes(S.passo)) p.buracos.clear(); p.vazio = fora; } p.desenhar(); }
    const caiu = ['pano', 'porta'].includes(S.passo); panoMesh.position.y = caiu ? 0.12 : 1.25; panoMesh.scale.y = caiu ? 0.1 : 1; panoMesh.position.x = caiu ? -2.45 : -2.58; lua.shadow.needsUpdate = true;
  };

  /* ---------- acontecimentos ---------- */
  const depoisDoTres = () => {
    passar('sete'); restauro.fechar(); som.sino(); ruido('um relógio bate as duas'); renovar();
    setTimeout(() => { if (!vivo) return; som.partir(); legenda('Alguma coisa se partiu lá ao fundo.', 5); }, 2600);
  };
  const colocada = (n) => (feitas) => { S[`feitas${n}`] = feitas; gravar(); renovar(); if (n === 3 && feitas.length === 3) setTimeout(depoisDoTres, 900); };
  const nomeDito = (certo) => {
    if (!certo) { S.vela = Math.max(6, S.vela - 20); som.partir(); const p = rotas.seguinte(DA.x, DA.z); if (p && Math.hypot(DA.x - J.x, DA.z - J.z) > 5) { rotas.apontar(J.x, J.z); for (let i = 0; i < 60 && Math.hypot(DA.x - J.x, DA.z - J.z) > 4.2; i++) { const s = rotas.seguinte(DA.x, DA.z); if (!s) break; [DA.x, DA.z] = s; } corpo.position.set(DA.x, 0, DA.z); } return; }
    restauro.fechar(); DA.ativa = false; corpo.visible = false; passar('pano'); renovar(); som.caixinha(); legenda('«Leonor.» O leque fecha-se devagar. Ela voltou ao painel.', 7);
    setTimeout(() => { if (!vivo) return; som.sopro('lowpass', 500, 1, 0.5, 0.6, 0.6); legenda('Ao fundo da galeria, o pano caiu da parede.', 6); }, 7200);
  };
  const apanhar = () => {
    parar('morte'); morto = 0.0001; $('#hud').classList.add('longe'); legendaFim = 0; S.mortes++; S.vela = Math.max(S.vela, D.regresso); if (restauro.aberto) { restauro.aberto = false; restauro.espreitar = false; $('#restauro').hidden = true; } som.susto(); gravar();
    pose(2); const f = V(0, 0, -1).applyEuler(new THREE.Euler(0, cam.rotation.y, 0)); cam.rotation.x = 0; cam.rotation.z = 0; corpo.position.set(cam.position.x + f.x * 0.72, cam.position.y - 1.6, cam.position.z + f.z * 0.72); corpo.rotation.y = Math.atan2(-f.x, -f.z); corpo.visible = true;
  };
  const renascer = () => { Object.assign(J, { x: 0.6, z: 4.6, yaw: 0, pitch: 0, giro: 0 }); morto = 0; if (['sete', 'pedacos', 'restaurar'].includes(S.passo)) { if (S.passo === 'sete') { DA.ativa = false; corpo.visible = false; } else ativarDama(); } voltar(); legenda('Acordas no atelier. A vela está acesa.', 4); };
  const terminar = () => {
    parar('fim'); som.porta(); S.feito = true; S.passo = 'porta'; gravar(); mostrar('fim'); const min = Math.max(1, Math.round(S.tempo / 60));
    $('#fim-texto').replaceChildren(...FIM.map((p, i) => { const e = Object.assign(document.createElement('p'), { textContent: p }); e.style.animationDelay = `${0.6 + i * 1.7}s`; return e; }));
    const m = Object.entries(DOCUMENTOS).filter(([, d]) => d.memoria); $('#fim-resumo').textContent = `Demoraste ${min} min. Memórias: ${m.filter(([id]) => S.docs.includes(id)).length} de ${m.length}.`; $('#fim-sair').focus();
  };

  const alvos = () => {
    const l = [], add = (id, p, texto, acao, raio = 1.9) => l.push({ id, p, texto, acao, raio });
    if (S.passo === 'vela') { add('vela', objetos.get('vela').position, 'Pegar na vela', () => { som.acende(); passar('contrato'); renovar(); legenda('Primeira noite. Sozinha, como diz o contrato.'); }); return l; }
    for (const id in DOCUMENTOS) add(id, objetos.get(id).position, `Ler: ${DOCUMENTOS[id].titulo.toLowerCase()}`, () => { if (!S.docs.includes(id)) S.docs.push(id); if (id === 'contrato' && S.passo === 'contrato') passar('tres'); gravar(); abrirDocumento(id); });
    for (const id in COTOS) if (!S.cotos.includes(id)) add(id, objetos.get(id).position, 'Apanhar um coto de vela', () => { S.cotos.push(id); S.vela = Math.min(100, S.vela + 40); som.acende(); renovar(); gravar(); legenda('A chama fica mais alta.', 2.5); });
    if (S.vela < 96) add('castical', V(-2.4, 1.05, 3.25), 'Trocar a vela', () => { S.vela = 100; som.acende(); gravar(); legenda('Vela nova.', 2); }, 2.1);
    for (const n of [3, 7]) for (const p of PECAS[n]) if (!S.pecas.includes(p.id) && (n === 3 ? S.passo === 'tres' : S.passo === 'pedacos')) add(p.id, objetos.get(p.id).position, 'Apanhar o azulejo', () => {
      S.pecas.push(p.id); som.azulejo(true); renovar(); interface_(); gravar(); const falta = PECAS[n].filter((k) => !S.pecas.includes(k.id)).length;
      if (!falta) { if (n === 7) passar('restaurar'); legenda(n === 3 ? 'Já tens os três. Agora o painel.' : 'São todos. Falta voltar ao painel 7 e saber o nome dela.', 5); }
    });
    for (let n = 1; n <= 12; n++) {
      const pn = paineis[n], pos = V(pn.x, 1.35, pn.z);
      if ((n === 3 && S.passo === 'tres') || (n === 7 && ['pedacos', 'restaurar'].includes(S.passo))) {
        const tenho = PECAS[n].some((p) => S.pecas.includes(p.id));
        add(`p${n}`, pos, tenho ? `Reparar o painel ${n}` : `Ver o painel ${n}`, () => { if (!tenho) { legenda('Faltam azulejos. Procura-os primeiro.', 3); return; } abrirRestauro(n); }, 2.2);
      } else if (n === 7 && S.passo === 'sete') add('p7', pos, 'Ver o painel 7', () => { passar('pedacos'); renovar(); ativarDama(); legenda('A senhora do leque já não está no painel. Não lhe vires as costas.', 7); som.sussurro(); }, 2.4);
      else add(`p${n}`, pos, `Ver o painel ${n}`, () => legenda(FIGURAS[n].texto, 5.5), 2.2);
    }
    const pt = paineis.tapado; add('tapado', V(pt.x, 1.35, pt.z), S.passo === 'pano' || S.passo === 'porta' ? 'Ver o último painel' : 'Ver o pano', () => {
      if (S.passo === 'pano') { passar('porta'); som.chave(); legenda('O espaço vazio tem a tua altura. No prego do pano estava uma chave.', 7); } else legenda(S.passo === 'porta' ? 'O espaço vazio tem a tua altura.' : 'Está pregado com força. O contrato não fala deste painel.', 5);
    }, 2.3);
    add('porta', V(0, 1.25, -31.9), S.passo === 'porta' ? 'Descer às caves' : 'Abrir a porta', () => { if (S.passo === 'porta') terminar(); else { som.trancada(); legenda('Trancada.', 2); } }, 2);
    add('rua', V(0, 1.25, 6.95), 'Sair', () => { som.trancada(); legenda('Fecharam-na por fora.', 3); }, 1.9);
    return l;
  };
  const abrirRestauro = (n) => {
    const p = paineis[n]; parar('restauro'); legendaFim = 0; J.x = p.x - p.lado * 1.15; J.z = p.z; J.yaw = (-p.lado * Math.PI) / 2; J.pitch = -0.08; J.giro = 0; $('#hud').classList.add('longe');
    restauro.tenho = S.pecas; restauro.abrir(n, p.painel, [...S[`feitas${n}`]], { aoColocar: colocada(n), aoNome: nomeDito });
  };

  /* ---------- ciclo ---------- */
  const dir = V(0, 0, 0), aux = V(0, 0, 0), proj = V(0, 0, 0);
  const veDama = () => {
    const d = Math.hypot(DA.x - J.x, DA.z - J.z), sala = salaEm(DA.x, DA.z), alcance = temVela() ? (sala === 'galeria' ? 40 : 14) : sala === 'galeria' ? 6 : 2.2;
    if (d > alcance) return false;
    const px = -(DA.z - J.z) / d, pz = (DA.x - J.x) / d; let noEcra = false;
    for (const l of [-0.3, 0, 0.3]) for (const y of [0.25, 1, 1.65]) { proj.set(DA.x + px * l, y, DA.z + pz * l).project(cam); if (proj.z < 1 && Math.abs(proj.x) < 1 && Math.abs(proj.y) < 1) noEcra = true; }
    if (!noEcra) return false;
    return [-0.25, 0, 0.25].some((l) => vista(J.x, J.z, DA.x + px * l, DA.z + pz * l));
  };
  const atualizarDama = (dt) => {
    DA.mexe = false; if (!DA.ativa) return; DA.susto -= dt; DA.relogio -= dt; if (DA.espera > 0) { DA.espera -= dt; return; }
    const ve = veDama(), d = Math.hypot(DA.x - J.x, DA.z - J.z);
    if (ve) {
      if (!DA.vista && DA.desde > 0.5) { if (d < 3.4 && DA.susto <= 0) { som.nota(233, 0.18, 1.4, 'sawtooth'); som.nota(247, 0.18, 1.4, 'sawtooth'); DA.susto = 9; medo = Math.max(medo, 0.9); } DA.desde = 0; }
      DA.vista = true; DA.graca = Math.min(D.graca, DA.graca + dt * 0.8); return;
    }
    DA.vista = false; const refugio = J.z > 0.1; if (DA.relogio <= 0) { DA.relogio = 0.3; if (refugio) rotas.apontar(0, -15); else rotas.apontar(J.x, J.z); }
    if (!refugio && d < 1.05 && vista(J.x, J.z, DA.x, DA.z)) { if (DA.graca === D.graca || DA.aviso !== true) { som.sussurro(); ruido('respiração atrás de ti', 1.6); DA.aviso = true; } DA.graca -= dt; medo = 1; pose(2); if (DA.graca <= 0) apanhar(); }
    else {
      DA.aviso = false; const s = rotas.seguinte(DA.x, DA.z); if (s && rotas.distancia(DA.x, DA.z) > 0.3) {
        const alvoX = d < 1.6 && !refugio ? J.x : s[0], alvoZ = d < 1.6 && !refugio ? J.z : s[1], k = Math.hypot(alvoX - DA.x, alvoZ - DA.z) || 1, v = Math.min(k, D.veloz * (temVela() ? 1 : 1.35) * dt); DA.x += ((alvoX - DA.x) / k) * v; DA.z += ((alvoZ - DA.z) / k) * v; DA.mexe = true; DA.desde += v;
        if (DA.desde > 0.5) pose(d < 3.2 ? 2 : (Math.floor(DA.x * 3 + DA.z * 2) & 1)); if (d < 7) ruido(d < 3.5 ? 'loiça a raspar, muito perto' : 'loiça a raspar no chão', 1.2);
      }
    }
    if (fase === 'morte') return; corpo.position.set(DA.x, 0, DA.z); corpo.rotation.y = Math.atan2(J.x - DA.x, J.z - DA.z);
  };

  const andar = (dt) => {
    const c = ctl.ler(dt); J.yaw += c.yaw; J.pitch = limitar(J.pitch + c.pitch, -1.35, 1.35); const v = (c.correr ? 3.3 : 1.95) * dt, sn = Math.sin(J.yaw), cs = Math.cos(J.yaw), mx = (c.x * cs + c.z * sn) * v, mz = (c.z * cs - c.x * sn) * v;
    const naDama = (x, z) => DA.ativa && Math.hypot(x - DA.x, z - DA.z) < 0.5 && Math.hypot(x - DA.x, z - DA.z) < Math.hypot(J.x - DA.x, J.z - DA.z); const ox = J.x, oz = J.z;
    if (livre(J.x + mx, J.z, 0.27) && !naDama(J.x + mx, J.z)) J.x += mx; if (livre(J.x, J.z + mz, 0.27) && !naDama(J.x, J.z + mz)) J.z += mz;
    const feito = Math.hypot(J.x - ox, J.z - oz); J.passoD += feito; J.bob += feito * 4.6; if (J.passoD > (c.correr ? 1.05 : 0.74)) { J.passoD = 0; const s = salaEm(J.x, J.z); som.passo(s !== 'galeria' && s !== 'corredor', c.correr); } J.corre = c.correr && feito > 0.001;
  };
  const camara = () => {
    const b = reduzir ? 0 : 1; cam.position.set(J.x, 1.6 + Math.sin(J.bob) * 0.022 * b, J.z); cam.rotation.set(J.pitch * (1 - J.giro), J.yaw + J.giro * Math.PI * 0.94, Math.cos(J.bob / 2) * 0.004 * b); cam.updateMatrixWorld();
  };
  const luzes = (dt) => {
    const tem = temVela(), f = reduzir ? 1 : 0.9 + 0.07 * Math.sin(t * 9.1) + 0.05 * Math.sin(t * 23.7) + (medo > 0.5 ? 0.12 * Math.sin(t * 31) * medo : 0), k = S.vela < 18 ? 0.45 + (S.vela / 18) * 0.55 : 1;
    mao.visible = S.passo !== 'vela'; luzVela.intensity = suave(luzVela.intensity, tem ? 8.6 * f * k : 0, 9, dt); aux.set(0.2, -0.02, -0.38).applyMatrix4(cam.matrixWorld); luzVela.position.copy(aux);
    cera.scale.y = 0.25 + (S.vela / 100) * 0.75; chama.position.y = 0.05 + 0.15 * cera.scale.y + 0.03; chama.visible = tem; chama.scale.set(0.034 * (0.95 + f * 0.1), 0.075 * f * k, 1); mao.position.y = -0.33 + Math.sin(J.bob) * (reduzir ? 0 : 0.006);
    chamas.forEach((c, i) => { c.scale.y = 0.085 * (0.93 + 0.08 * Math.sin(t * 8 + i * 2)); }); luzMesa.intensity = 9 * (0.95 + 0.05 * Math.sin(t * 7)); $('#vela-nivel').style.transform = `scaleY(${S.vela / 100})`; $('#vela').classList.toggle('fraca', S.vela < 18);
    ceu.intensity = suave(ceu.intensity, tem || S.passo === 'vela' ? 0.36 : 0.5, 2, dt);
  };
  const procurar = () => {
    alvo = null; if (fase !== 'jogo') { $('#acao').hidden = true; return; } cam.getWorldDirection(dir); let m = 0.84;
    for (const a of alvos()) { aux.copy(a.p).sub(cam.position); const d = aux.length(); if (Math.hypot(aux.x, aux.z) > a.raio) continue; const k = aux.dot(dir) / d; if (k > m && vista(J.x, J.z, a.p.x - Math.sign(aux.x) * 0.05, a.p.z - Math.sign(aux.z) * 0.05)) { m = k; alvo = a; } }
    $('#clica').hidden = toque || ctl.preso; $('#acao').hidden = !alvo; if (alvo) { $('#acao-texto').textContent = alvo.texto; }
    for (const [, g] of objetos) { const s = g.userData.brilho, d = Math.hypot(g.position.x - J.x, g.position.z - J.z); s.scale.setScalar(0.13 + 0.03 * Math.sin(t * 3 + g.position.x)); s.material.opacity = limitar(1.1 - d / 7, 0, 0.5); }
  };
  const agir = () => { if (fase === 'jogo' && alvo) alvo.acao(); };

  const avancar = (dt) => {
    t += dt; if (t > legendaFim) $('#legenda').classList.remove('ver');
    if (fase === 'jogo' || fase === 'restauro') {
      S.tempo += dt; if (fase === 'jogo') andar(dt); J.giro = suave(J.giro, fase === 'restauro' && restauro.espreitar ? 1 : 0, 13, dt); $('#restauro').classList.toggle('espreita', restauro.espreitar || J.giro > 0.3); camara();
      if (S.passo !== 'vela' && S.vela > 0 && J.z < 0.3) { const antes = S.vela; S.vela = Math.max(0, S.vela - (dt / D.vela) * 100 * (J.corre ? 1.7 : 1)); if (antes >= 18 && S.vela < 18) legenda('A vela está quase no fim. Há mais no atelier.', 4); if (!S.vela) { som.acende(); legenda('A vela apagou-se. No escuro não a vês, e ela sabe.', 5); } }
      atualizarDama(dt); procurar();
      const d = DA.ativa ? Math.hypot(DA.x - J.x, DA.z - J.z) : 99, tens = limitar(1 - (d - 1) / 8, 0, 1); medo = suave(medo, tens * 0.75, 1.6, dt); bate -= dt; if (tens > 0.25 && bate <= 0) { som.coracao(0.25 + tens * 0.45); bate = 1.15 - tens * 0.6; }
      cam.getWorldDirection(dir); som.ouvinte(cam.position, dir); som.dama({ x: DA.x, z: DA.z }, DA.mexe && d < 16, tens); $('#restauro').style.setProperty('--sombra', limitar(1 - (d - 0.8) / 4.5, 0, 1).toFixed(2));
    } else if (fase === 'morte' && morto) { morto += dt; medo = 0.35; luzVela.position.copy(cam.position).addScaledVector(cam.getWorldDirection(dir), 0.2); luzVela.position.y += 0.18; luzVela.intensity = 1.1; if (!reduzir) cam.rotation.z = Math.sin(morto * 60) * 0.012 * Math.max(0, 1 - morto); if (morto > 1.15 && $('#morte').hidden) { mostrar('morte'); $('#outra-vez').focus(); } }
    if (fase !== 'morte') luzes(dt);
    if (reflexo) { reflexo.position.copy(corpo.position).setY(-corpo.position.y); reflexo.rotation.copy(corpo.rotation); reflexo.scale.set(1, -1, 1); reflexo.visible = corpo.visible && salaEm(DA.x, DA.z) === 'galeria' && fase !== 'morte'; }
  };

  let ultimo = 0, quadros = 0, soma = 0;
  const desenhar = () => { if (composer) { grao.uniforms.t.value = reduzir ? 0 : t; grao.uniforms.medo.value = medo; composer.render(); } else r.render(cena, cam); };
  const ciclo = (agora) => {
    if (!vivo) return; const dt = Math.min(0.05, (agora - ultimo) / 1000 || 0.016); ultimo = agora; if (fase === 'pausa' || fase === 'documento') { requestAnimationFrame(ciclo); return; }
    if (!teste?.parado) avancar(dt); desenhar();
    // Se o computador não aguentar, baixa a resolução em vez de perder fluidez
    soma += dt; if (++quadros === 90) { if (soma / 90 > 1 / 42 && escala > 0.6) { escala *= 0.85; medir(); } quadros = soma = 0; } requestAnimationFrame(ciclo);
  };

  /* ---------- ligações ---------- */
  ctl.aoClique = agir; ctl.aoPrender = (p) => { if (!p && fase === 'jogo' && !toque) pausar(); };
  ctl.aoTecla = (e) => {
    if (fase === 'jogo') { if (e.code === 'KeyE' || e.code === 'Enter') { e.preventDefault(); agir(); } else if (e.code === 'KeyP' || (e.code === 'Escape' && !ctl.preso)) pausar(); }
    else if (fase === 'restauro') { if (e.code === 'KeyR') restauro.rodar(); else if (e.code === 'Space') { e.preventDefault(); restauro.espreitar = true; } else if (e.code === 'Escape') restauro.fechar(); }
    else if (fase === 'documento' && (e.code === 'Escape' || e.code === 'KeyE')) { e.preventDefault(); voltar(); } else if (fase === 'pausa' && e.code === 'Escape') voltar();
  };
  ctl.aoLargar = (e) => { if (e.code === 'Space') { if (fase === 'restauro') e.preventDefault(); restauro.espreitar = false; } };
  const fim = new AbortController(), em = (s, ev, f) => $(s).addEventListener(ev, f, { signal: fim.signal });
  const sair = () => { gravar(); vivo = false; fim.abort(); ctl.soltar(); som.pausar(true); aoSair(); };
  em('#fechar-documento', 'click', voltar); em('#continuar-jogo', 'click', voltar); em('#sair-jogo', 'click', sair); em('#outra-vez', 'click', renascer); em('#morte-sair', 'click', sair); em('#fim-sair', 'click', sair); em('#botao-agir', 'click', agir); em('#botao-pausa', 'click', pausar); em('#acao', 'click', agir);
  em('#botao-correr', 'click', () => { ctl.correrToque = !ctl.correrToque; $('#botao-correr').setAttribute('aria-pressed', ctl.correrToque); }); ctl.ligarManipulo($('#manipulo')); $('#toque').hidden = !toque;
  document.addEventListener('visibilitychange', () => { if (document.hidden) pausar(); }, { signal: fim.signal });
  const aplicar = (o) => { Object.assign(opcoes, o); som.definirVolume(opcoes.volume); ctl.sens = opcoes.sensibilidade; r.toneMappingExposure = opcoes.brilho * 1.15; Object.assign(D, DIFICULDADES[opcoes.dificuldade]); };

  // Só existe com ?teste no endereço
  const teste = new URLSearchParams(location.search).has('teste') ? { parado: false, avancar, desenhar, S, J, DA, ctl, restauro, agir, renascer, alvos, get fase() { return fase; }, get alvo() { return alvo?.id; }, veDama, r, cam, voltar, camara, rotas, livre } : null;
  if (teste) window.__figuras = teste;

  progresso(0.86, 'A acender as velas'); renovar(); interface_(); pose(0); camara(); corpo.position.set(0, 0, -20); await r.compileAsync(cena, cam); desenhar();
  if (['pedacos', 'restaurar'].includes(S.passo)) ativarDama(); else corpo.visible = false;
  mostrar(null); ctl.ativo = true; $('#hud').hidden = false; progresso(1, ''); ctl.prender(); legenda(S.passo === 'vela' ? 'Palácio Avelar, novembro de 1987. Falta pouco para a meia-noite.' : 'A vela ficou acesa.', 6); requestAnimationFrame(ciclo);
  return { aplicar };
}
