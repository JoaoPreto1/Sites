import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { V, tela, limitar, suave, anguloCurto } from './util.js';
import { livre, vista, salaEm, Caminhos, TRANCADAS, destrancar, SALAS } from './mapa.js';
import { criarMateriais } from './materiais.js';
import { construir, LUA, ESPELHOS } from './cenario.js';
import { FIGURAS } from './azulejos.js';
import { criarInimigos } from './inimigos.js';
import { ESCONDERIJOS, esconder } from './esconderijos.js';
import { maoDaVela, maoLivre, materialPele } from './maos.js';
import { Ambiente } from './ambiente.js';
import { missoes, planta } from './missoes.js';
import { Painel, PUZZLE } from './azulejos.js';
import { Som } from './som.js';
import { Restauro } from './restauro.js';
import { Enigma } from './enigmas.js';
import { Controlos } from './controlos.js';
import {  DOCUMENTOS, PECAS, COTOS, NOME_CERTO, SOSSEGO, MELODIA, FIM } from './historia.js';

const GRAVACAO = 'figuras.cap1.v3', PAINEIS = [3, 2, 5, 7], SENHORAS = [2, 5, 7];
const DIFICULDADES = {
  calmo: { meigos: true, veloz: 0.95, graca: 3, vela: 600, regresso: 100, apagao: [45, 80] },
  normal: { veloz: 1.6, graca: 1.5, vela: 420, regresso: 100, apagao: [18, 34] },
  terror: { veloz: 2, graca: 1, vela: 240, regresso: 70, apagao: [14, 28], todas: true },
};
const NOVO = () => ({ passo: 'vela', vela: 100, pecas: [], feitas: { 2: [], 3: [], 5: [], 7: [] }, nomes: [], chaves: [], abertas: [], docs: [], cotos: [], vistos: [], mortes: 0, tempo: 0, ...esconder() });

const $ = (s) => document.querySelector(s);

export async function iniciar({ novo, opcoes, progresso, aoSair }) {
  const reduzir = matchMedia('(prefers-reduced-motion: reduce)').matches, toque = matchMedia('(pointer: coarse)').matches;
  const D = { ...(DIFICULDADES[opcoes.dificuldade] ?? DIFICULDADES.normal) };
  let S = NOVO();
  if (!novo) try { S = { ...S, ...JSON.parse(localStorage.getItem(GRAVACAO)) }; } catch { /* gravação estragada: começa de novo */ }
  S.ajuda = !!D.meigos;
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
  const lua = new THREE.DirectionalLight('#8fb0ff', 4.2); lua.position.set(12.5, 0, -16).addScaledVector(LUA, 32); lua.target.position.set(12.5, 0, -16);
  Object.assign(lua.shadow.camera, { left: -21, right: 21, top: 13, bottom: -13, near: 1, far: 70 }); lua.castShadow = true; lua.shadow.mapSize.set(q === 'baixa' ? 1024 : 3072, q === 'baixa' ? 1024 : 2048); lua.shadow.bias = -0.0012; lua.shadow.normalBias = 0.03; lua.shadow.autoUpdate = false; cena.add(lua, lua.target);
  const luzMesa = new THREE.PointLight('#ffa04a', 9, 9, 1.6); luzMesa.position.set(-2.4, 1.35, 3.25); const luzLivros = new THREE.PointLight('#ff9238', 2.2, 5, 1.7); luzLivros.position.set(6.35, 1.35, -6.3); cena.add(luzMesa, luzLivros);
  const luzJantar = new THREE.PointLight('#ff8a30', 5, 8, 1.6); luzJantar.position.set(15, 1.45, -6.6); const luzQuarto = new THREE.PointLight('#ff7a3a', 4.5, 7, 1.6); luzQuarto.position.set(15.8, 1.1, -16.5); if (q !== 'baixa') cena.add(luzJantar, luzQuarto);
  const luzArquivo = new THREE.PointLight('#ff8a38', 4, 7, 1.6); luzArquivo.position.set(28.1, 1.25, -23.75); const luzRoupa = new THREE.PointLight('#ff9040', 3.6, 7.5, 1.6); luzRoupa.position.set(20, 1.3, -16.3); if (q !== 'baixa') cena.add(luzArquivo, luzRoupa);

  const M = criarMateriais(); progresso(0.1, 'A abrir o palácio');
  const { paineis, panoMesh, portas } = await construir(cena, M, q, (p) => progresso(0.1 + p * 0.7, 'A limpar os azulejos'));

  // Espelhos verdadeiros, só ligados quando se está nessa sala
  let aRefletir = false; const espelhos = []; if (q !== 'baixa') for (const [x, z, v, lado] of ESPELHOS) { const m = new Reflector(new THREE.PlaneGeometry(1.44, 2.14), { textureWidth: 512, textureHeight: 760, color: '#8a9099', clipBias: 0.003, multisample: 0 }); m.position.set(x + (v ? lado * 0.066 : 0), 1.27, z + (v ? 0 : lado * 0.066)); m.rotation.y = v ? lado * Math.PI / 2 : lado > 0 ? 0 : Math.PI; m.visible = false; m.userData.f = V(v ? lado : 0, 0, v ? 0 : lado); const refletir = m.onBeforeRender; m.onBeforeRender = (...a) => { if (aRefletir) return; aRefletir = true; refletir.call(m, ...a); aRefletir = false; }; cena.add(m); espelhos.push(m); }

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
  // As mãos: a direita segura o castiçal, a esquerda só aparece para apanhar coisas
  const M_pele = materialPele(), maoDir = new THREE.Mesh(maoDaVela(), M_pele), maoEsq = new THREE.Mesh(maoLivre(), M_pele); mao.add(maoDir); maoEsq.visible = false; cam.add(maoEsq); let alcance = 0;
  const esticar = () => { alcance = 1; };
  const chamas = [[-2.53, 1.17], [-2.4, 1.22], [-2.27, 1.17]].map(([x, y]) => [x, y, 3.25]).concat([[6.22, 1.11, -6.3], [6.35, 1.16, -6.3], [6.48, 1.11, -6.3], [15, 0.98, -6.45], [15, 0.94, -6.75], [15.98, 0.7, -16.45], [28.1, 1.0, -23.75], [20, 1.04, -16.3]]).map((p) => { const c = chamaDe(0.085); c.position.set(...p); cena.add(c); return c; });
  const velaFixa = () => { for (const [x, y, z] of [[28.1, 0.82, -23.75], [20, 0.86, -16.3]]) { const o = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.14, 14).translate(0, 0.07, 0), M.cera); o.position.set(x, y, z); cena.add(o); } };
  const luzVela = new THREE.PointLight('#ffa04a', 0, 15, 1.55); luzVela.castShadow = true; luzVela.shadow.mapSize.setScalar(q === 'alta' ? 768 : 384); luzVela.shadow.bias = -0.004; luzVela.shadow.normalBias = 0.02; luzVela.shadow.camera.near = 0.12; cena.add(luzVela);
  mao.traverse((o) => { o.castShadow = false; }); velaFixa();

  const { damas, cobertos, garras } = criarInimigos(cena, M, !!cena.userData.espelho), todos = [...Object.values(damas), ...cobertos];
  garras.visible = false; garras.scale.setScalar(0.55); cam.add(garras);
  // Um vulto negro que só se vê durante o relâmpago
  const vulto = damas[7].corpo.children[1].clone(), negro = new THREE.MeshBasicMaterial({ color: '#010103' }); vulto.traverse((o) => { if (o.isMesh) { o.material = negro; o.castShadow = false; } }); vulto.visible = false; cena.add(vulto);

  /* ---------- objetos ---------- */
  const objetos = new Map();
  const brilho = new THREE.CanvasTexture(tela(64, 64, (g) => { const d = g.createRadialGradient(32, 32, 0, 32, 32, 32); d.addColorStop(0, 'rgba(255,240,205,.9)'); d.addColorStop(0.08, 'rgba(255,220,160,.4)'); d.addColorStop(0.4, 'rgba(255,205,130,.1)'); d.addColorStop(1, 'rgba(255,200,120,0)'); g.fillStyle = d; g.fillRect(0, 0, 64, 64); }));
  const porObjeto = (id, malha, pos) => { const g = new THREE.Group(); malha.castShadow = true; malha.receiveShadow = true; const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: brilho, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); s.position.y = 0.05; g.add(malha, s); g.position.set(...pos); g.userData.brilho = s; cena.add(g); objetos.set(id, g); };
  const velaMesa = new THREE.Group(); for (const o of mao.children.slice(0, 4)) velaMesa.add(o.clone()); porObjeto('vela', velaMesa, [-1.45, 0.875, 3.55]);
  for (const [id, d] of Object.entries(DOCUMENTOS)) porObjeto(id, new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.006, 0.28).rotateY(id.length * 0.7), M.papel), d.pos);
  for (const [id, p] of Object.entries(COTOS)) porObjeto(id, new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.02, 0.09, 12).rotateZ(1.57).translate(0, 0.02, 0), M.cera), p);
  for (const n of PAINEIS) for (const p of PECAS[n].filter((k) => k.pos)) { const t = new THREE.CanvasTexture(paineis[n].painel.peca(p.celula, 128)); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.016, 0.2), [M.barro, M.barro, new THREE.MeshStandardMaterial({ map: t, roughness: 0.25 }), M.barro, M.barro, M.barro]); m.rotation.y = p.celula; porObjeto(p.id, m, p.pos); }
  const ferroChave = () => { const g = new THREE.Group(), a = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.007, 8, 20), M.ouro), b = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.012, 0.012), M.ouro), c = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.012, 0.035), M.ouro); a.rotation.x = 1.57; b.position.x = 0.08; c.position.set(0.12, 0, 0.02); g.add(a, b, c); return g; };
  porObjeto('chaveCaves', ferroChave(), [-2.0, 0.885, 3.3]);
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
  const ambiente = new Ambiente(cena, { lua, ceu, som, qualidade: q, reduzir, vulto });
  const ctl = new Controlos(r.domElement, toque); ctl.sens = opcoes.sensibilidade; r.toneMappingExposure = opcoes.brilho * 1.15;
  const J = { x: 0.6, z: 5.6, yaw: 0.35, pitch: -0.05, passoD: 0, bob: 0, giro: 0 };
  const rotas = new Caminhos(0.34, (x, z) => z < 0.05), restauro = new Restauro($('#restauro'), som, () => voltar()), enigma = new Enigma($('#restauro'), som, () => voltar());
  const mesa = () => (restauro.aberto ? restauro : enigma.aberto ? enigma : null), espreita = () => !!mesa()?.espreitar;
  let fase = 'jogo', alvo = null, legendaFim = 0, medo = 0, bate = 0, t = 0, morto = 0, vivo = true, apagao = 0, proxApagao = 30, relogio = 0, atacante = null, fimApagao = null, semVela = 6, estalo = 0, procura = null;

  const legenda = (txt, s = 4.5) => { $('#legenda').textContent = txt; $('#legenda').classList.add('ver'); legendaFim = t + s; };
  const ruido = (txt, s = 2.5) => { if (opcoes.legendas && t > legendaFim - 0.2) legenda(`[${txt}]`, s); };
  const temVela = () => S.passo !== 'vela' && S.vela > 0;
  const interface_ = () => {
    const atual = missoes(S).find((m) => !m.feita); $('#objetivo').textContent = atual?.titulo ?? ''; $('#pecas').textContent = atual?.dica ?? ''; $('#vela').hidden = S.passo === 'vela';
  };
  const passar = (p) => { S.passo = p; interface_(); $('#objetivo').classList.remove('novo'); void $('#objetivo').offsetWidth; $('#objetivo').classList.add('novo'); gravar(); respirar(4); };
  // Uns segundos de sossego quando a missão muda, para dar tempo de a ler
  const respirar = (s) => { for (const e of todos) if (e.ativa) e.espera = Math.max(e.espera, s); proxApagao = Math.max(proxApagao, s + 6); };
  const mostrar = (id) => { for (const e of ['documento', 'pausa', 'morte', 'fim']) $(`#${e}`).hidden = e !== id; $('#hud').classList.toggle('longe', !!id); };
  function voltar() { fase = 'jogo'; ctl.ativo = true; mostrar(null); ctl.prender(); som.pausar(false); }
  const parar = (f) => { fase = f; ctl.ativo = false; ctl.teclas.clear(); ctl.soltar(); };
  const pausar = () => { if (fase !== 'jogo') return; parar('pausa'); $('#legenda').classList.remove('ver'); legendaFim = 0; listarCaderno(); mostrar('pausa'); som.pausar(true); gravar(); $('#continuar-jogo').focus(); };

  const abrirDocumento = (id) => {
    const d = DOCUMENTOS[id]; parar('documento'); som.papel(); $('#documento h2').textContent = d.titulo;
    $('#documento-texto').replaceChildren(...d.texto.map((p) => Object.assign(document.createElement('p'), { textContent: p }))); mostrar('documento'); $('#fechar-documento').focus();
  };
  const listarCaderno = () => {
    const lista = missoes(S), agora = lista.findIndex((m) => !m.feita); $('#missoes').replaceChildren(...lista.map((m, i) => { const li = document.createElement('li'); li.className = m.feita ? 'feita' : i === agora ? 'agora' : ''; li.append(Object.assign(document.createElement('strong'), { textContent: m.titulo })); if (m.feita) li.append(Object.assign(document.createElement('span'), { className: 'so-leitor', textContent: ' (feita)' })); else if (i === agora) li.append(Object.assign(document.createElement('p'), { textContent: m.dica })); if (i === agora && m.pistas?.length) { const u = document.createElement('ul'); u.className = 'pistas'; u.append(...m.pistas.map((p) => Object.assign(document.createElement('li'), { textContent: p }))); li.append(u); } return li; }));
    planta($('#planta'), J, S, lista[agora]);
    const l = $('#caderno'); l.replaceChildren(...S.docs.map((id) => { const li = document.createElement('li'), b = document.createElement('button'); b.type = 'button'; b.textContent = DOCUMENTOS[id].titulo; b.addEventListener('click', () => { som.pausar(false); abrirDocumento(id); }); li.append(b); return li; }));
    const m = Object.entries(DOCUMENTOS).filter(([, d]) => d.memoria); $('#memorias').textContent = `Memórias encontradas: ${m.filter(([id]) => S.docs.includes(id)).length} de ${m.length}.${S.chaves.length ? ` Chaves no bolso: ${S.chaves.join(' e ')}.` : ''}`;
  };

  const ganhar = (n, id) => {
    S.pecas.push(id); som.azulejo(true); renovar(); if (n === 3 && S.passo === 'contrato') passar('tres'); else { interface_(); gravar(); }
    const falta = PECAS[n].filter((k) => !S.pecas.includes(k.id)).length; legenda(`Azulejo do painel ${n}. ${falta ? `Falta${falta > 1 ? 'm' : ''} ${falta}. ` : 'Já os tens todos. '}Leva-o ao painel ${n}, na parede ${paineis[n].lado < 0 ? 'esquerda' : 'direita'} da galeria.`, 5);
  };
  // Procurar demora um instante, e nesse instante não se anda
  const NADAS = ['Nada. Só pó.', 'Nada. Alguém procurou aqui antes de ti.', 'Está vazio. E morno.', 'Nada. Os teus dedos vêm pretos.', 'Só cacos, e nenhum é teu.'];
  const encontrar = (k) => {
    S.vistos.push(k); const id = Object.keys(S.onde).find((i) => S.onde[i] === k), surpresa = S.surpresas[k];
    if (id) { ganhar(PAINEIS.find((n) => PECAS[n].some((p) => p.id === id)), id); return; }
    gravar(); if (surpresa === 'coto') { S.vela = Math.min(100, S.vela + 35); som.acende(); legenda('Um coto de vela. A chama fica mais alta.', 3); }
    else if (surpresa === 'susto') { medo = 1; apagao = Math.max(apagao, 1.1); som.apaga(); const a = J.yaw + Math.PI; som.bafo(J.x - Math.sin(a) * 1.2, J.z - Math.cos(a) * 1.2); setTimeout(() => { if (vivo && fase === 'jogo') { som.avistada(0.9); legenda('Uma mão fria agarrou a tua. Já largou.', 4); } }, 700); }
    else legenda(NADAS[S.vistos.length % NADAS.length], 3);
  };

  const fugaFinal = () => ['chave', 'porta'].includes(S.passo);
  // Põe em cena quem deve andar à solta neste momento da história
  const soltar = (repor = false) => {
    for (const n of SENHORAS) { const e = damas[n], solta = S.passo === 'damas' && !S.nomes.includes(n) && (D.todas ? n !== 7 || S.nomes.length > 0 || S.abertas.includes('quarto') : n === SENHORAS.find((k) => !S.nomes.includes(k))); if (!solta) e.adormecer(); else if (!e.ativa || repor) e.acordar(...e.casa, 4); }
    cobertos.forEach((e, i) => { if (S.passo === 'vela' || (fugaFinal() && i > 6)) { e.adormecer(); return; } e.zona = fugaFinal() ? 'galeria' : e.zonaInicial ??= e.zona; e.veloz = fugaFinal() ? 0.95 : 0.75; if (!e.ativa || repor) { if (fugaFinal()) e.acordar(i % 2 ? 1.5 : -1.4, -4.5 - i * 3.4, 1); else e.acordar(...e.casa, 0.5); e.olharPara(J.x, J.z); } });
  };
  const abrirPorta = (id, animar) => { const p = portas[id], tr = TRANCADAS.find((k) => k.id === id); destrancar(tr); if (tr.eixo === 'z') { p.position.set(tr.x - 0.68, 1.2, tr.z - 0.75); p.rotation.y = Math.PI / 2; } else { p.position.set(tr.x + 0.8, 1.2, tr.z - 0.68); p.rotation.y = Math.PI / 2; } if (animar) { rotas.refazer(); lua.shadow.needsUpdate = true; } };
  const renovar = () => {
    for (const [id, g] of objetos) g.visible = id === 'vela' ? S.passo === 'vela' : id === 'chaveCaves' ? S.passo === 'chave' : DOCUMENTOS[id] ? true : COTOS[id] ? !S.cotos.includes(id) : !S.pecas.includes(id);
    for (const n of PAINEIS) { const p = paineis[n].painel, f = S.feitas[n]; p.buracos = new Set(PECAS[n].filter((k) => !f.includes(k.id)).map((k) => k.celula)); p.vazio = n !== 3 && S.passo === 'damas' && !S.nomes.includes(n); p.desenhar(); }
    const caiu = ['pano', 'chave', 'porta'].includes(S.passo); panoMesh.position.y = caiu ? 0.12 : 1.25; panoMesh.scale.y = caiu ? 0.1 : 1; panoMesh.position.x = caiu ? -2.45 : -2.58; lua.shadow.needsUpdate = true;
  };

  /* ---------- acontecimentos ---------- */
  const depoisDoTres = () => {
    passar('damas'); restauro.fechar(); som.sino(); ruido('um relógio bate as duas'); renovar(); soltar();
    setTimeout(() => { if (!vivo) return; som.partir(); legenda('Alguma coisa se partiu. Há três lugares vazios na parede. Carrega em Tab para veres as missões com calma.', 8); }, 3000);
  };
  const colocada = (n) => (feitas) => { S.feitas[n] = feitas; gravar(); renovar(); if (n === 3 && feitas.length === 3) setTimeout(depoisDoTres, 900); };
  // Traz uma figura para perto, mas nunca para dentro do campo de visão
  const chamar = (e, min, max) => { rotas.apontar(J.x, J.z); const p = rotas.sitio(min, max, (x, z) => !vista(J.x, J.z, x, z) && (!e.zona || salaEm(x, z) === e.zona) && !todos.some((o) => o !== e && o.ativa && Math.hypot(o.x - x, o.z - z) < 0.9)); if (p) { const de = { x: e.x, z: e.z }; e.por(...p); e.espera = Math.max(e.espera, 4); som.passos(de, { x: e.x, z: e.z }, 7, 1.3); e.olharPara(J.x, J.z); e.graca = D.graca; } return !!p; };
  const nomeDito = (n) => (nome) => {
    if (nome !== NOME_CERTO[n]) { S.vela = Math.max(6, S.vela - 20); som.partir(); if (damas[n].ativa) chamar(damas[n], 10, 20); respirar(3); return false; }
    S.nomes.push(n); restauro.fechar(); som.caixinha([...MELODIA, 'mi'], 0.42); legenda(SOSSEGO[n], 7);
    if (S.nomes.length === 3) { passar('pano'); setTimeout(() => { if (!vivo) return; som.lencol(); legenda('Ao fundo da galeria, o pano caiu da parede.', 6); }, 7200); } else { gravar(); interface_(); }
    renovar(); soltar(); return true;
  };
  let cena1 = null; const retrato = new Painel(0, 1024); retrato.figura = { objeto: 'pincel', criada: 1 }; let retratoPronto = null;
  const uma = (nome, f) => { if (!cena1.feito.has(nome)) { cena1.feito.add(nome); f(); } };
  // A cena de quando és apanhado: volta-te, silêncio, investida, queda, e ficas em azulejo
  const L_ = 1.0, H = 1.17, Q = 2.0, E_ = 2.75;
  const encenar = (dt) => {
    const e = atacante, m = (morto += dt), c = cena1, s01 = (a, b) => { const k = limitar((m - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };
    const cai = s01(Q, E_ - 0.1), forca = reduzir ? 0 : m > H && m < Q ? 1 - (m - H) * 0.55 : 0, yaw = c.yaw + c.giro * s01(0, 0.3);
    if (m > 0.42) uma('t1', () => som.estala(1)); if (m > 0.66) uma('t2', () => som.estala(1.2)); if (m > 0.84) uma('t3', () => som.estala(1.4)); if (m > L_) uma('grito', () => { e.pose(2); som.grito(); som.susto(); garras.visible = true; }); if (m > Q) uma('queda', () => som.arrastada());
    // A cabeça tomba aos solavancos, a boca abre, e só depois vem a investida
    const degraus = (m > 0.42) * 0.3 + (m > 0.66) * 0.3 + (m > 0.84) * 0.35; e.expressao(m < L_ ? s01(0.3, 0.95) * 0.6 : 0.94 + Math.sin(m * 29) * 0.08 * forca, m < L_ ? degraus : Math.sin(m * 41) * 0.22 * forca, m < L_ ? 0 : -0.1);
    const perto = e.painel === 5 ? 0.62 : 0.54, inv = limitar((m - L_) / (H - L_), 0, 1), dist = m < H ? c.D0 + (perto - c.D0) * inv * inv : perto + Math.sin(m * 33) * 0.018 * forca + cai * 0.75;
    cam.position.set(c.x - Math.sin(c.alvoYaw) * cai * 0.35, 1.6 - cai * 1.33, c.z - Math.cos(c.alvoYaw) * cai * 0.35);
    cam.rotation.set(c.pitch * (1 - s01(0, 0.3)) + cai * 0.72 + Math.sin(m * 61) * 0.018 * forca, yaw + Math.sin(m * 53) * 0.02 * forca, (reduzir ? 0.15 : 1.1) * cai + Math.sin(m * 47) * 0.045 * forca);
    const alto = e.alturaCara(), sobe = m < L_ ? Math.min(0, 1.56 - alto) : (e.pano ? 1.6 : 1.635) - alto; e.corpo.position.set(c.x - Math.sin(c.alvoYaw) * dist, sobe * (1 - cai) + cai * Math.min(0, sobe), c.z - Math.cos(c.alvoYaw) * dist); e.corpo.rotation.y = c.alvoYaw;
    const vem = s01(L_, H + 0.06), sai = s01(Q, Q + 0.35); garras.children.forEach((g) => { const lado = g.userData.q; g.position.set(lado * ((1 - vem + sai) * 0.42 - 0.03), -(1 - vem + sai) * 0.28 + Math.sin(m * 37 + lado) * 0.006 * forca, (1 - vem) * 0.16); g.rotation.z = lado * (1 - vem) * -0.5; }); if (sai >= 1) garras.visible = false;
    cam.fov = (innerWidth < innerHeight ? 78 : 66) + (reduzir ? 0 : 17 * vem * (1 - cai)); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    cam.getWorldDirection(dir); luzVela.position.copy(cam.position).addScaledVector(dir, m < L_ ? 0.16 : 0.05); luzVela.position.y -= m < L_ ? 0.32 : 0.2 * (1 - cai); luzVela.intensity = m < 0.28 ? 0.2 : m < L_ ? 3.4 : (e.pano ? 1.1 : 0.7) + cai * 0.9; medo = m > L_ ? 0.8 : 0.3; mao.visible = m < 0.3; if (chama.visible && m > 0.3) chama.visible = false;
    const escuro = 1 - 0.9 * Math.max(0, 1 - Math.abs(m - 0.24) / 0.1) - 0.85 * (reduzir ? 0 : Math.max(0, 1 - Math.abs(m - 1.62) / 0.09)); r.toneMappingExposure = opcoes.brilho * 1.15 * Math.max(0.02, escuro) * (1 - s01(Q + 0.35, E_));
    if (m > E_) {
      uma('parede', () => { retratoPronto ??= retrato.inteira(1024); mostrar('morte'); $('#morte').classList.remove('escrito'); const g = $('#azulejada').getContext('2d'); g.fillStyle = '#05070d'; g.fillRect(0, 0, 1024, 512); c.ordem = Array.from({ length: 98 }, (_, i) => i).sort(() => Math.random() - 0.5); c.postos = 0; });
      const alvoN = Math.min(98, Math.floor((m - E_) / 1.5 * 98)), g = $('#azulejada').getContext('2d'), l = 1024 / 14; while (c.postos < alvoN) { const i = c.ordem[c.postos++], x = i % 14, y = (i / 14) | 0; g.drawImage(retratoPronto, x * l, y * l, l, l, x * l, y * l, l, l); if (c.postos % 5 === 0) som.azulejo(false); }
      if (m > E_ + 1.7) uma('texto', () => { $('#morte').classList.add('escrito'); som.sino(); $('#outra-vez').focus(); });
    }
  };
  const saltarCena = () => { if (fase !== 'morte' || !cena1 || cena1.feito.has('texto')) return; if (S.mortes > 1 && morto > 0.2 || morto > Q) morto = Math.max(morto, E_ + 1.6); };
  const apanhar = (e) => {
    parar('morte'); atacante = e; morto = 0.0001; apagao = 0; $('#hud').classList.add('longe'); legendaFim = 0; S.mortes++; S.vela = Math.max(S.vela, D.regresso); const m = mesa(); if (m) { m.aberto = false; m.espreitar = false; $('#restauro').hidden = true; } gravar();
    for (const o of todos) if (o !== e) o.corpo.visible = false; ambiente.vulto.visible = false; $('#legenda').classList.remove('ver');
    // A câmara vira-se à força para quem te apanhou
    const alvoYaw = Math.atan2(-(e.x - J.x), -(e.z - J.z)); let D0 = 1.75; while (D0 > 0.85 && !livre(J.x - Math.sin(alvoYaw) * D0, J.z - Math.cos(alvoYaw) * D0, 0.2)) D0 -= 0.1;
    cena1 = { yaw: cam.rotation.y, giro: anguloCurto(alvoYaw - cam.rotation.y), pitch: cam.rotation.x, D0, alvoYaw, x: cam.position.x, z: cam.position.z, feito: new Set() }; e.pose(1); som.silencio(1.02); som.estala(1);
  };
  const tocar = (e) => { S.vela = Math.max(0, S.vela - 25); som.lencol(); medo = 1; apagao = 0.5; legenda('O lençol fecha-se à tua volta e cai vazio. Levou-te um quarto da vela.', 5); if (!chamar(e, 9, 60)) { e.por(...e.casa); e.espera = 12; } e.graca = D.graca; gravar(); };
  const renascer = () => { Object.assign(J, { x: 0.6, z: 4.6, yaw: 0, pitch: 0, giro: 0 }); morto = 0; atacante = null; cena1 = null; garras.visible = false; medir(); soltar(true); respirar(8); proxApagao = D.apagao[1]; voltar(); legenda('Acordas no atelier. Aqui elas não entram. Carrega em Tab para veres as missões.', 6); };
  const terminar = () => {
    parar('fim'); som.porta(); S.feito = true; S.passo = 'porta'; gravar(); mostrar('fim'); const min = Math.max(1, Math.round(S.tempo / 60));
    $('#fim-texto').replaceChildren(...FIM.map((p, i) => { const e = Object.assign(document.createElement('p'), { textContent: p }); e.style.animationDelay = `${0.6 + i * 1.7}s`; return e; }));
    const m = Object.entries(DOCUMENTOS).filter(([, d]) => d.memoria); $('#fim-resumo').textContent = `Demoraste ${min} min. Memórias: ${m.filter(([id]) => S.docs.includes(id)).length} de ${m.length}.`; $('#fim-sair').focus();
  };

  const alvos = () => {
    const l = [], add = (id, p, texto, acao, raio = 1.9) => l.push({ id, p, texto, acao, raio });
    if (S.passo === 'vela') { add('vela', objetos.get('vela').position, 'Pegar na vela', () => { som.acende(); passar('contrato'); renovar(); soltar(); legenda('Primeira noite. Sozinha, como diz o contrato.'); }); return l; }
    if (S.passo !== 'contrato') for (const k in ESCONDERIJOS) if (!S.vistos.includes(k)) { const e = ESCONDERIJOS[k]; add(k, V(...e.pos), e.acao, () => { procura = { k, falta: 1.1 }; esticar(); som.revirar(); }, 1.6); }
    for (const id in DOCUMENTOS) add(id, objetos.get(id).position, `Ler: ${DOCUMENTOS[id].titulo.toLowerCase()}`, () => { if (!S.docs.includes(id)) S.docs.push(id); if (id === 'contrato' && S.passo === 'contrato') passar('tres'); gravar(); abrirDocumento(id); });
    for (const id in COTOS) if (!S.cotos.includes(id)) add(id, objetos.get(id).position, 'Apanhar um coto de vela', () => { S.cotos.push(id); S.vela = Math.min(100, S.vela + 35); som.acende(); renovar(); gravar(); legenda('A chama fica mais alta.', 2.5); });
    if (S.vela < 96) add('castical', V(-2.4, 1.05, 3.25), 'Trocar a vela', () => { S.vela = 100; som.acende(); gravar(); legenda('Vela nova.', 2); }, 2.1);
    for (const n of PAINEIS) for (const p of PECAS[n]) if (!S.pecas.includes(p.id)) if (p.pos) add(p.id, objetos.get(p.id).position, 'Apanhar o azulejo', () => { esticar(); ganhar(n, p.id); });
    for (let n = 1; n <= 12; n++) {
      const pn = paineis[n], pos = V(pn.x, 1.35, pn.z), senhora = SENHORAS.includes(n), falta = n === 3 ? ['contrato', 'tres'].includes(S.passo) : senhora && ['contrato', 'tres', 'damas'].includes(S.passo) && !S.nomes.includes(n);
      if (falta) { const tenho = PECAS[n].some((p) => S.pecas.includes(p.id)), porPor = PECAS[n].some((p) => S.pecas.includes(p.id) && !S.feitas[n].includes(p.id)); add(`p${n}`, pos, porPor ? `Colocar os azulejos no painel ${n}` : tenho ? `Reparar o painel ${n}` : `Ver o painel ${n}`, () => { if (!tenho) { legenda('Faltam azulejos. Estão escondidos pela casa. Carrega em Tab para veres as pistas.', 4); return; } abrirRestauro(n); }, 2.2); }
      else add(`p${n}`, pos, `Ver o painel ${n}`, () => legenda(FIGURAS[n].texto, 5.5), 2.2);
    }
    // Portas trancadas, relógio, caixa de música e cravo
    for (const tr of TRANCADAS) if (!S.abertas.includes(tr.id)) {
      const z = tr.eixo === 'z', p = V(z ? tr.x : tr.x + Math.sign(J.x - tr.x) * 0.3, 1.25, z ? tr.z + Math.sign(J.z - tr.z) * 0.3 : tr.z), tem = S.chaves.includes(tr.chave);
      add(tr.id, p, tem ? `Abrir com a chave de ${tr.chave}` : 'Abrir a porta', () => { if (!tem) { som.trancada(); legenda(tr.chave === 'bronze' ? 'Trancada. Há um desenho de criança colado na madeira.' : tr.chave === 'ferro' ? 'Trancada. Na chapa de ferro lê-se: arquivo.' : 'Trancada. A fechadura é de prata.', 4); return; } S.abertas.push(tr.id); abrirPorta(tr.id, true); som.porta(); gravar(); soltar(); legenda(tr.id === 'quarto' ? 'Cheira a pó e a rosas. Atrás de ti, na galeria, abriu-se um leque.' : tr.id === 'arquivo' ? 'Papéis até ao teto. Lá ao fundo, alguém vira uma página.' : 'Uma sala de espelhos. Não te vês em nenhum deles.', 6); }, 1.7);
    }
    if (!S.chaves.includes('bronze')) add('relogio', V(18.45, 1.6, -4), 'Mexer no relógio', () => { parar('restauro'); $('#hud').classList.add('longe'); legendaFim = 0; enigma.relogio(() => { S.chaves.push('bronze'); gravar(); som.sino(); som.chave(); legenda('A caixa abre-se. Lá dentro há uma chave de bronze.', 5); }); }, 2);
    if (!S.chaves.includes('ferro')) add('torneiras', V(24.2, 0.86, -5.98), 'Mexer nas torneiras', () => { parar('restauro'); $('#hud').classList.add('longe'); legendaFim = 0; enigma.torneiras(() => { S.chaves.push('ferro'); gravar(); som.chave(); legenda('A água desce devagar. No fundo está uma chave de ferro, presa a uma madeixa de cabelo.', 6); }); }, 2);
    add('caixinha', V(15.8, 0.7, -16.95), 'Dar corda à caixa de música', () => { som.caixinha(MELODIA); legenda(`A caixa toca devagar: ${MELODIA.join(', ')}.`, 7); }, 1.8);
    if (!S.chaves.includes('prata')) add('cravo', V(7.1, 0.95, -24.55), 'Tocar o cravo', () => { parar('restauro'); $('#hud').classList.add('longe'); legendaFim = 0; enigma.cravo(() => { S.chaves.push('prata'); gravar(); som.chave(); legenda('Abre-se uma gaveta por baixo das teclas. Tem uma chave de prata.', 5); }, () => { const e = cobertos.find((k) => k.zona === 'musica' && !k.vista); if (e) som.bafo(e.x, e.z); som.vozes(); }); }, 2.1);
    if (S.passo === 'chave') add('chaveCaves', objetos.get('chaveCaves').position, 'Pegar na chave', () => { som.chave(); passar('porta'); renovar(); legenda('A porta fica ao fundo da galeria. Eles estão todos lá.', 6); }, 2);
    const pt = paineis.tapado; add('tapado', V(pt.x, 1.35, pt.z), ['pano', 'chave', 'porta'].includes(S.passo) ? 'Ver o último painel' : 'Ver o pano', () => {
      if (S.passo === 'pano') { passar('chave'); renovar(); apagao = 0.9; som.apaga(); soltar(true); cobertos.forEach((e) => { if (Math.hypot(e.x - J.x, e.z - J.z) < 4) e.por(e.x, -14); }); legenda('O espaço vazio tem a tua altura. Alguém riscou por baixo: «a chave está onde dormes».', 8); } else legenda(fugaFinal() ? 'O espaço vazio tem a tua altura.' : 'Está pregado com força. O contrato não fala deste painel.', 5);
    }, 2.3);
    add('porta', V(0, 1.25, -31.9), S.passo === 'porta' ? 'Descer às caves' : 'Abrir a porta', () => { if (S.passo === 'porta') terminar(); else { som.trancada(); legenda('Trancada. É a porta das caves.', 3); } }, 2);
    add('rua', V(0, 1.25, 6.95), 'Sair', () => { som.trancada(); legenda('Fecharam-na por fora.', 3); }, 1.9);
    return l;
  };
  const abrirRestauro = (n) => {
    const p = paineis[n]; parar('restauro'); legendaFim = 0; J.x = p.x - p.lado * 1.15; J.z = p.z; J.yaw = (-p.lado * Math.PI) / 2; J.pitch = -0.08; J.giro = 0; $('#hud').classList.add('longe');
    restauro.tenho = S.pecas; restauro.abrir(n, p.painel, [...S.feitas[n]], { aoColocar: colocada(n), aoNome: nomeDito(n), podeNome: S.passo === 'damas' });
  };

  /* ---------- ciclo ---------- */
  const dir = V(0, 0, 0), aux = V(0, 0, 0), proj = V(0, 0, 0);
  const veFigura = (e) => {
    if (apagao > 0) return false; const d = Math.hypot(e.x - J.x, e.z - J.z), sala = salaEm(e.x, e.z), longe = temVela() ? (sala === 'galeria' ? 24 : 9) : sala === 'galeria' ? 6 : 2.2;
    if (d > (e.tipo === 'mariana' ? Math.min(longe, 6.5) : longe)) return false;
    const px = -(e.z - J.z) / (d || 1), pz = (e.x - J.x) / (d || 1); let noEcra = false;
    for (const l of [-0.45, 0, 0.45]) for (const y of [0.1, 0.9, 1.8]) { proj.set(e.x + px * l, y, e.z + pz * l).project(cam); if (proj.z < 1 && Math.abs(proj.x) < 0.94 && Math.abs(proj.y) < 1.03) noEcra = true; }
    return noEcra && [-0.35, 0, 0.35].some((l) => vista(J.x, J.z, e.x + px * l, e.z + pz * l));
  };
  const atualizarFigura = (e, dt, fator) => {
    e.mexe = false; if (!e.ativa) return; e.susto -= dt; if (e.espera > 0) { e.espera -= dt; return; }
    const d = Math.hypot(e.x - J.x, e.z - J.z), mortal = !e.pano || fugaFinal() || !D.meigos, refugio = J.z > 0.1;
    if (veFigura(e)) {
      if (!e.vista && e.desde > 0.5) { if (d < 4 && e.susto <= 0) { som.avistada(e.pano ? 0.6 : 1); e.susto = 12; medo = Math.max(medo, 0.9); } e.desde = 0; }
      e.vista = true; e.graca = Math.min(D.graca, e.graca + dt * 0.8);
      // Se ficares a olhar muito tempo, a chama treme e ela muda de sítio. Assim nunca tapa uma porta para sempre
      if (d < 5) { e.olhada += dt; if (e.olhada > 5 && !apagao) { e.olhada = 0; apagao = 1.3; som.apaga(); if (!chamar(e, 11, 26) && !chamar(e, 9, 60)) { som.passos({ x: e.x, z: e.z }, { x: e.casa[0], z: e.casa[1] }, 7, 1.3); e.por(...e.casa); e.espera = 8; } } } return;
    }
    e.vista = false;
    if (e.pano && salaEm(J.x, J.z) !== e.zona) { e.fora += dt; if (e.fora > 5) { e.fora = 0; e.olharPara(J.x, J.z); e.pose(Math.random() < 0.5 ? 0 : 1); const c = SALAS[e.zona]; if (Math.hypot((c.x0 + c.x1) / 2 - J.x, (c.z0 + c.z1) / 2 - J.z) > 7) { const x = c.x0 + 1 + Math.random() * (c.x1 - c.x0 - 2), z = c.z0 + 1 + Math.random() * (c.z1 - c.z0 - 2); if (rotas.livreAqui(x, z) && !vista(J.x, J.z, x, z)) { e.por(x, z); e.olharPara(J.x, J.z); } } } return; } e.fora = 0;
    if (!refugio && d < 1.15 && vista(J.x, J.z, e.x, e.z)) {
      if (!e.aviso) { const lado = anguloCurto(Math.atan2(-(e.x - J.x), -(e.z - J.z)) - J.yaw); som.bafo(e.x, e.z); legenda(Math.abs(lado) > 2.2 ? 'Está mesmo atrás de ti. Vira-te!' : lado > 0 ? 'Está à tua esquerda. Olha!' : 'Está à tua direita. Olha!', 1.8); e.aviso = true; e.pose(2); if (!S.avisado) { S.avisado = true; e.graca = Math.max(e.graca, 3); } } e.graca -= dt; medo = 1; if (e.graca <= 0) { if (mortal) { apanhar(e); return; } tocar(e); }
    } else {
      e.aviso = false; const s = rotas.seguinte(e.x, e.z);
      if (s && rotas.distancia(e.x, e.z) > 0.3) {
        const perto = d < 1.6 && !refugio, ax = perto ? J.x : s[0], az = perto ? J.z : s[1], k = Math.hypot(ax - e.x, az - e.z) || 1, v = Math.min(k, D.veloz * e.veloz * fator * (!e.pano && rotas.distancia(e.x, e.z) > 12 ? 1.5 : 1) * (temVela() ? 1 : 1.35) * dt), nx = e.x + ((ax - e.x) / k) * v, nz = e.z + ((az - e.z) / k) * v;
        const tapada = todos.some((o) => o !== e && o.ativa && o.pano === e.pano && Math.hypot(o.x - nx, o.z - nz) < 0.75 && Math.hypot(o.x - nx, o.z - nz) < Math.hypot(o.x - e.x, o.z - e.z)), foraDaZona = e.pano && salaEm(nx, nz) !== e.zona;
        if (!tapada && !foraDaZona) { e.x = nx; e.z = nz; e.mexe = true; e.desde += v; if (e.desde > 0.5) e.pose(d < 3.4 ? 2 : d < 9 ? 1 : (Math.floor(e.x * 3 + e.z * 2) & 1)); }
      }
    }
    e.corpo.position.set(e.x, 0, e.z); e.olharPara(J.x, J.z);
  };
  const atualizarFiguras = (dt) => {
    if ((relogio -= dt) <= 0) { relogio = 0.3; if (J.z > 0.1) rotas.apontar(0, -13); else rotas.apontar(J.x, J.z); }
    // Enquanto as olhas o corpo não se mexe. A cabeça, sim: tomba devagar e a boca vai abrindo
    estalo -= dt; for (const e of todos) if (e.ativa) {
      const d = Math.hypot(e.x - J.x, e.z - J.z), k = limitar(e.olhada / 5, 0, 1), alvoBoca = e.vista && !apagao ? 0.08 + k * 0.85 : d < 4 ? 0.75 : 0.05; e.boca = suave(e.boca ?? 0, alvoBoca, 3, dt); const treme = !reduzir && k > 0.75 ? Math.sin(t * 43) * 0.03 : 0;
      e.expressao(e.boca, (e.painel === 5 ? -1 : 1) * k * k * 0.7 + treme, -k * 0.12); if (k > 0.25 && e.vista && estalo <= 0) { estalo = 1.25 - k * 0.8; som.estala(0.35 + k * 0.6); }
    }
    // Só uma das senhoras vem a toda a velocidade. As outras rondam
    let caca = null, m = 1e9; for (const n of SENHORAS) if (damas[n].ativa) { const d = rotas.distancia(damas[n].x, damas[n].z); if (d < m) { m = d; caca = damas[n]; } }
    for (const e of todos) { atualizarFigura(e, dt, e.pano || e === caca ? 1 : 0.55); if (fase === 'morte') return; }
    if (apagao > 0) { apagao -= dt; if (apagao <= 0) { apagao = 0; const e = todos.find((o) => veFigura(o) && Math.hypot(o.x - J.x, o.z - J.z) < 6); if (e) { som.avistada(0.8); medo = 1; } } }
    // De vez em quando a chama apaga-se por um instante e quem estava à tua frente fica mais perto
    // Sem vela, andam à tua volta
    if (!temVela() && S.passo !== 'vela' && J.z < 0 && (semVela -= dt) <= 0) { semVela = 3.5 + Math.random() * 4; const a = Math.random() * 6.28, b = a + 1 + Math.random(); som.passos({ x: J.x + Math.cos(a) * 5, z: J.z + Math.sin(a) * 5 }, { x: J.x + Math.cos(b) * 2.2, z: J.z + Math.sin(b) * 2.2 }, 6, 1.6); ruido('passos à tua volta', 1.6); }
    if (fase === 'jogo' && temVela() && (proxApagao -= dt) <= 0) {
      const e = todos.filter((o) => o.ativa && o.vista && Math.hypot(o.x - J.x, o.z - J.z) > 3.6 && Math.hypot(o.x - J.x, o.z - J.z) < 12)[0];
      if (!e) proxApagao = 1; else { proxApagao = D.apagao[0] + Math.random() * (D.apagao[1] - D.apagao[0]); apagao = 1.7; som.apaga(); const de = { x: e.x, z: e.z }; rotas.apontar(J.x, J.z); for (let i = 0; i < 30 && Math.hypot(e.x - J.x, e.z - J.z) > 2.7; i++) { const s = rotas.seguinte(e.x, e.z); if (!s || (e.pano && salaEm(...s) !== e.zona) || i > 14) break; [e.x, e.z] = s; } e.corpo.position.set(e.x, 0, e.z); e.olharPara(J.x, J.z); e.pose(2); e.espera = 1.9; som.passos(de, { x: e.x, z: e.z }, 9, 1.35); som.bafo(e.x, e.z, 1.42); ruido('passos a correr no escuro', 1.6); }
    }
  };

  const andar = (dt) => {
    const c = ctl.ler(dt); J.vira = c.yaw / dt; J.yaw += c.yaw; J.pitch = limitar(J.pitch + c.pitch, -1.35, 1.35); const v = (procura ? 0 : c.correr ? 3.3 : 1.95) * dt, sn = Math.sin(J.yaw), cs = Math.cos(J.yaw), mx = (c.x * cs + c.z * sn) * v, mz = (c.z * cs - c.x * sn) * v;
    const naDama = (x, z) => todos.some((e) => e.ativa && Math.hypot(x - e.x, z - e.z) < 0.5 && Math.hypot(x - e.x, z - e.z) < Math.hypot(J.x - e.x, J.z - e.z)); const ox = J.x, oz = J.z;
    if (livre(J.x + mx, J.z, 0.27) && !naDama(J.x + mx, J.z)) J.x += mx; if (livre(J.x, J.z + mz, 0.27) && !naDama(J.x, J.z + mz)) J.z += mz;
    const feito = Math.hypot(J.x - ox, J.z - oz); J.passoD += feito; J.bob += feito * 4.6; if (J.passoD > (c.correr ? 1.05 : 0.74)) { J.passoD = 0; const s = salaEm(J.x, J.z); som.passo(!['galeria', 'corredor', 'estufa'].includes(s), c.correr); } J.corre = c.correr && feito > 0.001;
  };
  const camara = () => {
    const b = reduzir ? 0 : 1; cam.position.set(J.x, 1.6 + Math.sin(J.bob) * 0.022 * b, J.z); cam.rotation.set(J.pitch * (1 - J.giro), J.yaw + J.giro * Math.PI * 0.94, Math.cos(J.bob / 2) * 0.004 * b); cam.updateMatrixWorld();
  };
  const luzes = (dt) => {
    const tem = temVela() && !apagao, f = reduzir ? 1 : 0.9 + 0.07 * Math.sin(t * 9.1) + 0.05 * Math.sin(t * 23.7) + (medo > 0.5 ? 0.12 * Math.sin(t * 31) * medo : 0), k = S.vela < 18 ? 0.45 + (S.vela / 18) * 0.55 : 1;
    // Junto a uma parede a chama baixa, para não encandear
    let frente = 0.4; while (frente < 1.8 && livre(J.x - Math.sin(J.yaw) * frente, J.z - Math.cos(J.yaw) * frente, 0.05)) frente += 0.1; const junto = limitar(((frente - 0.3) / 1.5) ** 1.5, 0.07, 1);
    mao.visible = S.passo !== 'vela'; luzVela.intensity = suave(luzVela.intensity, tem ? 9.4 * f * k * junto : 0, apagao ? 40 : 9, dt); aux.set(0.2, -0.02, -0.38).applyMatrix4(cam.matrixWorld); luzVela.position.copy(aux);
    cera.scale.y = 0.25 + (S.vela / 100) * 0.75; chama.position.y = 0.05 + 0.15 * cera.scale.y + 0.03; chama.visible = tem; chama.scale.set(0.034 * (0.95 + f * 0.1), 0.075 * f * k, 1); mao.position.y = -0.305 + Math.sin(J.bob) * (reduzir ? 0 : 0.006); mao.position.x = (innerWidth < innerHeight ? 0.06 : 0.265) + Math.cos(J.bob / 2) * (reduzir ? 0 : 0.005); mao.rotation.z = suave(mao.rotation.z, limitar(-(J.vira ?? 0) * 0.05, -0.14, 0.14), 6, dt);
    // Sem chama, a mão quase desaparece no escuro. Com medo, treme
    const claro = tem ? 0.86 * f * (0.55 + 0.45 * k) : 0.07; M_pele.color.setScalar(claro); M_mao.ouro.color.setScalar(claro); M_mao.cera.color.setScalar(claro); if (!reduzir && medo > 0.45) { mao.position.x += Math.sin(t * 47) * 0.0016 * medo; mao.position.y += Math.sin(t * 39) * 0.0016 * medo; }
    alcance = Math.max(0, alcance - dt / 1.1); const es = Math.sin(Math.min(1, (1 - alcance) * 1.15) * Math.PI); maoEsq.visible = alcance > 0 && S.passo !== 'vela'; maoEsq.position.set((innerWidth < innerHeight ? -0.1 : -0.17) + es * 0.05, -0.46 + es * 0.24, -0.26 - es * 0.2); maoEsq.rotation.set(0.35 - es * 0.25, -0.3, procura ? Math.sin(t * 13) * 0.09 : 0);
    chamas.forEach((c, i) => { c.scale.y = 0.085 * (0.93 + 0.08 * Math.sin(t * 8 + i * 2)); }); luzMesa.intensity = 9 * (0.95 + 0.05 * Math.sin(t * 7)); $('#vela-nivel').style.transform = `scaleY(${S.vela / 100})`; $('#vela').classList.toggle('fraca', S.vela < 18);
    r.toneMappingExposure = opcoes.brilho * 1.15 * (apagao ? 0.025 : 1); ambiente.atualizar(dt, J, cam, luzVela.position, luzVela.intensity / 9, fase === 'jogo' && J.z < 0 && !apagao);
    if (som.chuva) som.chuva.gain.value = salaEm(J.x, J.z) === 'galeria' ? 0.05 : 0.018;
    ceu.intensity = suave(ceu.intensity, tem || S.passo === 'vela' ? 0.36 : 0.5, 2, dt);
  };
  // Os buracos para os quais já tens a peça brilham na parede
  const brilhos = PAINEIS.flatMap((n) => PECAS[n].map((p) => { const { width: w, height: h } = paineis[n].mesh.geometry.parameters, l = (PUZZLE.peca / 2048) * w, m = new THREE.Mesh(new THREE.PlaneGeometry(l, l), new THREE.MeshBasicMaterial({ color: '#ffb35c', transparent: true, depthWrite: false })); m.position.set(((PUZZLE.x + ((p.celula % 4) + 0.5) * PUZZLE.peca) / 2048 - 0.5) * w, (0.5 - (PUZZLE.y + (Math.floor(p.celula / 4) + 0.5) * PUZZLE.peca) / 1024) * h, 0.02); paineis[n].mesh.add(m); return { m, n, id: p.id }; }));
  const procurar = () => {
    for (const b of brilhos) { b.m.visible = S.pecas.includes(b.id) && !S.feitas[b.n].includes(b.id) && fase !== 'morte'; b.m.material.opacity = apagao ? 0 : 0.3 + 0.16 * Math.sin(t * 3); }
    alvo = null; if (fase !== 'jogo') { $('#acao').hidden = true; return; } cam.getWorldDirection(dir); let m = 0.84;
    for (const a of alvos()) { aux.copy(a.p).sub(cam.position); const d = aux.length(); if (Math.hypot(aux.x, aux.z) > a.raio) continue; const k = aux.dot(dir) / d; if (k > m && vista(J.x, J.z, a.p.x - Math.sign(aux.x) * 0.05, a.p.z - Math.sign(aux.z) * 0.05)) { m = k; alvo = a; } }
    $('#clica').hidden = toque || ctl.preso; $('#acao').hidden = !alvo; if (alvo) { $('#acao-texto').textContent = alvo.texto; }
    for (const [, g] of objetos) { const s = g.userData.brilho, d = Math.hypot(g.position.x - J.x, g.position.z - J.z); s.scale.setScalar(0.13 + 0.03 * Math.sin(t * 3 + g.position.x)); s.material.opacity = limitar(1.1 - d / 7, 0, 0.5); }
  };
  const agir = () => { if (fase === 'jogo' && alvo && !procura) alvo.acao(); };

  const avancar = (dt) => {
    t += dt; if (t > legendaFim) $('#legenda').classList.remove('ver');
    if (fase === 'jogo' || fase === 'restauro') {
      S.tempo += dt; if (procura) { if (fase !== 'jogo') procura = null; else if ((procura.falta -= dt) <= 0) { const { k } = procura; procura = null; encontrar(k); } } if (fase === 'jogo') andar(dt); J.giro = suave(J.giro, fase === 'restauro' && espreita() ? 1 : 0, 13, dt); $('#restauro').classList.toggle('espreita', espreita() || J.giro > 0.3); camara();
      if (S.passo !== 'vela' && S.vela > 0 && J.z < 0.3) { const antes = S.vela; S.vela = Math.max(0, S.vela - (dt / D.vela) * 100 * (J.corre ? 1.7 : 1)); if (antes >= 18 && S.vela < 18) legenda('A vela está quase no fim. Há mais no atelier.', 4); if (!S.vela) { som.apaga(); legenda('A vela apagou-se. No escuro não as vês, e elas sabem.', 5); } }
      atualizarFiguras(dt); if (fase === 'morte') return; procurar();
      let e = null, d = 99, som1 = null, ds = 16; for (const o of todos) if (o.ativa) { const k = Math.hypot(o.x - J.x, o.z - J.z), w = o.pano && !fugaFinal() ? k * 1.5 : k; if (w < d && (!o.pano || o.zona === salaEm(J.x, J.z))) { d = w; e = o; } if (o.mexe && k < ds) { ds = k; som1 = o; } }
      if (J.z > 0.1) d = 99; if (som1 && ds < 7) ruido(som1.pano ? 'um pano a arrastar no chão' : ds < 3.5 ? 'loiça a raspar, muito perto' : 'loiça a raspar no chão', 1.2);
      const tens = limitar(1 - (d - 1) / 8, 0, 1); medo = suave(medo, tens * 0.75, 1.6, dt); bate -= dt; if (tens > 0.25 && bate <= 0) { som.coracao(0.3 + tens * 0.5); bate = 1.15 - tens * 0.6; }
      cam.getWorldDirection(dir); som.ouvinte(cam.position, dir); som.figura(som1 ?? { x: J.x, z: J.z }, !!som1, som1?.pano); som.perigo(tens, J.z > 0.1); $('#restauro').style.setProperty('--sombra', limitar(1 - (d - 0.8) / 4.5, 0, 1).toFixed(2));
    } else if (fase === 'morte' && morto) encenar(dt);
    if (fase !== 'morte') luzes(dt);
    const noEspelho = salaEm(J.x, J.z) === 'espelhos'; if (noEspelho || espelhos[0]?.userData.ligado) { const l = espelhos.map((m) => [m, Math.hypot(m.position.x - J.x, m.position.z - J.z), (J.x - m.position.x) * m.userData.f.x + (J.z - m.position.z) * m.userData.f.z]).filter(([, d, k]) => d < 7 && k > 0).sort((a, b) => a[1] - b[1]).slice(0, 4).map(([m]) => m); for (const m of espelhos) m.visible = noEspelho && l.includes(m); espelhos[0].userData.ligado = noEspelho; }
    for (const e of todos) e.refletir(salaEm(e.x, e.z) === 'galeria' && fase !== 'morte');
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
  ctl.aoClique = agir; r.domElement.addEventListener('pointerdown', saltarCena); addEventListener('keydown', (e) => { if (['Enter', 'Space', 'KeyE', 'Escape'].includes(e.code) && fase === 'morte' && !cena1?.feito.has('texto')) { e.preventDefault(); saltarCena(); } }); ctl.aoPrender = (p) => { if (!p && fase === 'jogo' && !toque) pausar(); };
  ctl.aoTecla = (e) => {
    if (fase === 'jogo') { if (e.code === 'KeyE' || e.code === 'Enter') { e.preventDefault(); agir(); } else if (e.code === 'KeyP' || e.code === 'Tab' || (e.code === 'Escape' && !ctl.preso)) { e.preventDefault(); pausar(); } }
    else if (fase === 'restauro') { if (e.code === 'KeyR' && restauro.aberto) restauro.rodar(); else if (e.code === 'Space') { e.preventDefault(); if (mesa()) mesa().espreitar = true; } else if (e.code === 'Escape') mesa()?.fechar(); }
    else if (fase === 'documento' && (e.code === 'Escape' || e.code === 'KeyE')) { e.preventDefault(); voltar(); } else if (fase === 'pausa' && (e.code === 'Escape' || e.code === 'KeyP')) voltar();
  };
  ctl.aoLargar = (e) => { if (e.code === 'Space') { if (fase === 'restauro') e.preventDefault(); restauro.espreitar = enigma.espreitar = false; } };
  const fim = new AbortController(), em = (s, ev, f) => $(s).addEventListener(ev, f, { signal: fim.signal });
  const sair = () => { gravar(); vivo = false; fim.abort(); ctl.soltar(); som.pausar(true); aoSair(); };
  em('#fechar-documento', 'click', voltar); em('#continuar-jogo', 'click', voltar); em('#sair-jogo', 'click', sair); em('#outra-vez', 'click', renascer); em('#morte-sair', 'click', sair); em('#fim-sair', 'click', sair); em('#botao-agir', 'click', agir); em('#botao-pausa', 'click', pausar); em('#acao', 'click', agir);
  em('#botao-correr', 'click', () => { ctl.correrToque = !ctl.correrToque; $('#botao-correr').setAttribute('aria-pressed', ctl.correrToque); }); ctl.ligarManipulo($('#manipulo')); $('#toque').hidden = !toque;
  document.addEventListener('visibilitychange', () => { if (document.hidden) pausar(); }, { signal: fim.signal });
  const aplicar = (o) => { Object.assign(opcoes, o); som.definirVolume(opcoes.volume); ctl.sens = opcoes.sensibilidade; r.toneMappingExposure = opcoes.brilho * 1.15; const n = DIFICULDADES[opcoes.dificuldade]; if (n) Object.assign(D, { meigos: false, todas: false }, n); S.ajuda = !!D.meigos; };

  // Só existe com ?teste no endereço
  const teste = new URLSearchParams(location.search).has('teste') ? { parado: false, cena, luzVela, mao, avancar, desenhar, S, J, damas, cobertos, todos, ctl, restauro, enigma, soltar, renovar, abrirPorta, apanhar, chamar, encenar, ambiente, garras, som, procurar, get morto() { return morto; }, set apagao(v) { apagao = v; }, get apagao() { return apagao; }, set proxApagao(v) { proxApagao = v; }, agir, renascer, alvos, get fase() { return fase; }, get alvo() { return alvo?.id; }, veFigura, r, cam, voltar, camara, rotas, livre } : null;
  if (teste) window.__figuras = teste;

  progresso(0.86, 'A acender as velas'); renovar(); interface_(); camara(); for (const id of S.abertas) abrirPorta(id); rotas.refazer();
  // Compila tudo com as figuras à vista, para não haver soluços quando a primeira aparece
  for (const e of todos) { e.corpo.visible = true; e.por(...e.casa); } garras.visible = vulto.visible = true; retratoPronto = retrato.inteira(1024); await r.compileAsync(cena, cam); desenhar(); for (const e of todos) e.adormecer(); garras.visible = vulto.visible = false; soltar(true); proxApagao = D.apagao[0];
  mostrar(null); ctl.ativo = true; $('#hud').hidden = false; progresso(1, ''); ctl.prender(); legenda(S.passo === 'vela' ? 'Palácio Avelar, novembro de 1987. Falta pouco para a meia-noite.' : 'A vela ficou acesa.', 6); requestAnimationFrame(ciclo);
  return { aplicar };
}
