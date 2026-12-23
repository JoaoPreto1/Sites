import { BufferGeometry, CanvasTexture, Color, ColorManagement, GLSL3, HalfFloatType, LinearFilter, LinearMipmapLinearFilter, Mesh, NoColorSpace, OrthographicCamera, PerspectiveCamera, PlaneGeometry, Raycaster, Scene, ShaderMaterial, Texture, Vector2, Vector3, WebGLRenderTarget, WebGLRenderer } from '/vendor/three.min.js';
import { ESCALA, lerFios, lerMalha, lerVasos, tubos } from './dados.js';
import { fiosDoCerebro, fiosDoTunel } from './fios.js';
import { globulos, materialLiso, materialVasos, materialVidro, tuboDeVidro } from './vidro.js';
import { curva, destom } from './luz.glsl.js';
import { cores, objeto } from './objetos.js';

ColorManagement.enabled = false; // as cores são escritas já como aparecem no ecrã
const FIM = -36; // onde a viagem acaba, dentro da veia
const PORTA = [0.3, 0.52]; // quando a veia se abre, entre 0 e 1
const VISTA = { az: 1.29, el: 0.157, d: 4.05 };
const limitar = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const suave = (v) => { v = limitar(v); return v * v * (3 - 2 * v); };
const misturar = (a, b, t) => a + (b - a) * t;
const semente = (s) => () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;

// `zona` é { id, ponto } quando a página abre já dentro de um projeto
export async function criarCena({ canvas, modo, zona, leve, calma }) {
  const [malha, ramos, dadosFios] = await Promise.all([lerMalha(leve ? 5 : 6), lerVasos(), lerFios()]);
  const pausa = () => new Promise((r) => setTimeout(r));
  await pausa();
  const ren = new WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  ren.autoClear = false;
  const estado = { modo, viagem: zona ? 1 : 0, troca: null, foco: null, az: VISTA.az, el: VISTA.el, giro: 0, giroEl: 0, rato: [0, 0], ratoS: [0, 0], tempo: 0, vivo: true };

  // ---------- cenas
  const camara = new PerspectiveCamera(28, 1, 0.02, 90), plana = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const aceso = new Array(9).fill(0);
  const cenas = { fios: { cerebro: new Scene(), veia: new Scene() }, vidro: { cerebro: new Scene(), veia: new Scene() } };
  const fios = fiosDoCerebro(dadosFios, { leve, aceso });
  cenas.fios.cerebro.add(fios);

  const vidro = materialVidro(ESCALA);
  for (const g of malha.geometrias) { const m = new Mesh(g, vidro); m.frustumCulled = false; m.layers.set(1); cenas.vidro.cerebro.add(m); }
  const vasos = new Mesh(tubos(ramos, leve ? 5 : 7), materialVasos(false));
  vasos.frustumCulled = false;
  cenas.vidro.cerebro.add(vasos);
  await pausa();

  const letras = document.createElement('canvas'), texLetras = new CanvasTexture(letras);
  texLetras.colorSpace = NoColorSpace; texLetras.minFilter = LinearFilter; texLetras.generateMipmaps = false;
  const quadro = (frag, uniforms) => { const m = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ glslVersion: GLSL3, uniforms, depthTest: false, depthWrite: false, vertexShader: 'out vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: frag })); m.frustumCulled = false; const s = new Scene(); s.add(m); return { s, u: uniforms }; };
  const fundo = quadro('in vec2 u; uniform sampler2D t; out vec4 cor; void main(){ cor=vec4(texture(t,u).rgb,1.); }', { t: { value: texLetras } });

  // ---------- veias
  const tunelFios = fiosDoTunel(semente(9), FIM, leve);
  cenas.fios.veia.add(tunelFios);
  const tubo = tuboDeVidro(FIM, leve); tubo.layers.set(1);
  const cel = globulos(semente(3), FIM, leve); cel.layers.set(2);
  const r = semente(21), fora = Array.from({ length: 13 }, (_, i) => {
    const pontos = [], a = (i / 13) * 6.28 + r(), v = (r() - 0.5) * 0.16, d = 3.5 + r() * 2.2, g = 0.12 + r() * 0.5;
    for (let z = 14; z > FIM - 16; z -= 0.7) pontos.push([Math.cos(a + z * v) * d, Math.sin(a + z * v) * d, z, g * (1 + 0.1 * Math.sin(z * 1.7 + i))]);
    return { tipo: i % 3 === 0 ? 1 : 0, pontos };
  });
  const vasosFora = new Mesh(tubos(fora, 14), materialVasos(true)); vasosFora.frustumCulled = false;
  cenas.vidro.veia.add(vasosFora, tubo, cel);
  await pausa();

  // ---------- o projeto, no fim da veia: o ecrã e a ponte
  const vazio = new Texture();
  const uEcra = { a: { value: vazio }, b: { value: vazio }, m: { value: 0 }, uTom: { value: 0 }, uCurva: { value: 0.07 } };
  const ecra = new Mesh(new PlaneGeometry(1, 1, 40, 1), new ShaderMaterial({ glslVersion: GLSL3, uniforms: uEcra, side: 2,
    vertexShader: 'uniform float uCurva; out vec2 u; void main(){ u=uv; vec3 p=position; p.z+=uCurva*p.x*p.x*4.; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }',
    fragmentShader: `in vec2 u; uniform sampler2D a,b; uniform float m,uTom; out vec4 cor; ${destom} void main(){ float k=smoothstep(u.x-.12,u.x+.02,m*1.14-.02); vec3 c=mix(texture(a,u).rgb,texture(b,u).rgb,k); cor=vec4(uTom>.5?destom(c):c,1.); }` }));
  const arco = new Mesh(new BufferGeometry(), materialLiso(new Color(1, 1, 1)));
  for (const m of [ecra, arco]) { m.layers.set(2); m.frustumCulled = false; }
  const texturas = new Map();
  const imagem = (nome) => {
    if (!texturas.has(nome)) texturas.set(nome, new Promise((ok, mal) => { const i = new Image(); i.onload = () => { const t = new Texture(i); t.colorSpace = NoColorSpace; t.anisotropy = 8; t.needsUpdate = true; ok(t); }; i.onerror = mal; i.src = `/img/${nome}-${leve ? 960 : 1300}.webp`; }));
    return texturas.get(nome);
  };

  // ---------- junta duas imagens: na troca de modo por uma linha, na viagem por um círculo
  const junta = quadro(`in vec2 u; uniform sampler2D a,b; uniform float uTomA,uTomB,uTipo,uK,uRacio,uTempo; uniform vec2 uCentro; out vec4 cor;
    vec3 tom(vec3 c,float k){ return k>.5?1.-exp(-c*1.35):c; }
    void main(){
      vec3 A=tom(texture(a,u).rgb,uTomA); if(uTipo<.5){ cor=vec4(A,1.); return; }
      vec3 B=tom(texture(b,u).rgb,uTomB); float m; float fio;
      if(uTipo<1.5){ float x=u.x+.018*sin(u.y*9.+uTempo*5.)+.008*sin(u.y*23.-uTempo*8.); float d=uK*1.08-.04-x; m=smoothstep(-.0012,.0012,d); fio=exp(-abs(d)*130.); cor=vec4(mix(A,B,m)+vec3(1.,.85,.6)*fio*step(.001,uK)*step(uK,.999),1.); }
      else { vec2 p=(u-uCentro)*vec2(uRacio,1.); float a=atan(p.y,p.x); float R=uK*(1.+.05*sin(a*3.+uTempo*2.)+.03*sin(a*7.-uTempo*3.)); float d=R-length(p); m=smoothstep(-.03,.03,d); fio=exp(-abs(d)*22.)*smoothstep(0.,.06,uK); cor=vec4(mix(A,B,m)+mix(vec3(1.,.55,.15),vec3(1.),uTomA<.5?1.:0.)*fio*.55,1.); }
    }`, { a: { value: null }, b: { value: null }, uTomA: { value: 0 }, uTomB: { value: 0 }, uTipo: { value: 0 }, uK: { value: 0 }, uRacio: { value: 1 }, uTempo: { value: 0 }, uCentro: { value: new Vector2(0.5, 0.5) } });
  const alvo = () => new WebGLRenderTarget(4, 4, { type: HalfFloatType, samples: 4 });
  const alvos = [alvo(), alvo()], opaco = new WebGLRenderTarget(4, 4, { samples: leve ? 0 : 4, generateMipmaps: true, minFilter: LinearMipmapLinearFilter });

  // ---------- medidas
  let W = 1, H = 1, escala = 1, palco = null, lugarEcra = null;
  function desenharLetras() {
    const k = Math.min(1.5, devicePixelRatio || 1);
    letras.width = Math.max(1, Math.round(W * k)); letras.height = Math.max(1, Math.round(H * k));
    const c = letras.getContext('2d'); c.scale(k, k); c.fillStyle = '#ffc21a'; c.fillRect(0, 0, W, H);
    const nome = document.querySelector('.nome');
    if (nome) {
      const antes = nome.style.display; nome.style.display = 'block';
      const e = getComputedStyle(nome), t = parseFloat(e.fontSize);
      c.fillStyle = '#3a0820'; c.textBaseline = 'middle'; c.font = `900 extra-condensed ${t}px ${e.fontFamily}`; c.letterSpacing = e.letterSpacing;
      for (const s of nome.children) { const q = s.getBoundingClientRect(); c.fillText(s.textContent, q.left, q.top + q.height * 0.52); }
      nome.style.display = antes;
    }
    texLetras.dispose(); texLetras.needsUpdate = true;
  }
  function medir() {
    W = innerWidth; H = canvas.clientHeight || innerHeight;
    const pr = Math.min(devicePixelRatio || 1, leve ? 1.75 : 2) * escala, w = Math.round(W * pr), h = Math.round(H * pr);
    ren.setPixelRatio(1); ren.setSize(w, h, false);
    for (const a of alvos) a.setSize(w, h);
    opaco.setSize(w, h);
    for (const m of [vidro, tubo.material]) m.uniforms.uTam.value.set(w, h);
    junta.u.uRacio.value = W / H;
    cel.material.uniforms.uEstreito.value = W < 761 || document.querySelector('.sobre') ? 1 : 0;
    const p = document.getElementById('palco')?.getBoundingClientRect(); if (p?.height) palco = { x: p.left + p.width / 2, y: p.top + p.height / 2, h: p.height };
    // quanto mais píxeis, mais finos os fios ficam: a luz sobe para o desenho parecer o mesmo
    fios.material.uniforms.uLuz.value = (6.4e-5 * (palco?.h ?? H) * pr * 24000) / fios.geometry.instanceCount;
    tunelFios.material.uniforms.uLuz.value = ((2.7e-4 * H * pr) * 9700) / tunelFios.geometry.instanceCount;
    if (document.querySelector('.nome') || !letras.width || letras.width === 300) desenharLetras();
    colocarProjeto();
  }
  // o ecrã 3D fica exatamente por cima da imagem que está na página
  function colocarProjeto() {
    const q = document.getElementById('ecra')?.getBoundingClientRect();
    if (!q?.width) { if (document.querySelector('.projeto')) lugarEcra = null; return; }
    const d = 3, k = (2 * d * Math.tan((58 * Math.PI) / 360)) / H;
    lugarEcra = { x: (q.left + q.width / 2 - W / 2) * k, y: -(q.top + scrollY + q.height / 2 - H / 2) * k, w: q.width * k, h: q.height * k, d };
  }

  // ---------- câmaras
  const v = new Vector3(), alvoOlhar = new Vector3(), porta = new Vector3(0.44, -0.4, 0.3), lado = { az: 0.95, el: 0 };
  const corObjeto = { fios: new Color(), vidro: new Color() };
  function abrirEm({ id, ponto }) {
    porta.set(...ponto); const l = porta.length();
    lado.az = Math.atan2(ponto[0], ponto[2]); lado.el = limitar(Math.asin(ponto[1] / l) * 0.6, -0.35, 0.6);
    tunelFios.material.uniforms.uFase.value = id * 0.8;
    arco.geometry = objeto(id) ?? arco.geometry;
    if (cores[id]) { corObjeto.fios.setRGB(...cores[id][0]); corObjeto.vidro.setRGB(...cores[id][1]); }
  }
  function camaraCerebro(p) {
    const e = suave(p / PORTA[1]), pl = palco ?? { x: W / 2, y: H * 0.53, h: H * 0.86 };
    const azPorta = lado.az, d = Math.exp(misturar(Math.log(VISTA.d), Math.log(0.42), e));
    const balanco = calma ? 0 : Math.sin(estado.tempo * 0.22) * 0.13 * (1 - e);
    let az = estado.az + balanco; az = misturar(az, az + Math.atan2(Math.sin(azPorta - az), Math.cos(azPorta - az)), e);
    const el = misturar(estado.el, lado.el, e), f0 = 2 * Math.atan((1.02 * H) / pl.h / VISTA.d);
    alvoOlhar.set(0, -0.1, 0).lerp(porta, suave(p / PORTA[1] * 1.25));
    camara.fov = (misturar(f0, 0.9, e) * 180) / Math.PI; camara.aspect = W / H; camara.updateProjectionMatrix();
    camara.projectionMatrix.elements[8] = -((pl.x / W) * 2 - 1) * (1 - e); camara.projectionMatrix.elements[9] = ((pl.y / H) * 2 - 1) * (1 - e);
    camara.projectionMatrixInverse.copy(camara.projectionMatrix).invert();
    camara.position.set(Math.sin(az) * Math.cos(el) * d, Math.sin(el) * d, Math.cos(az) * Math.cos(el) * d).add(alvoOlhar);
    camara.up.set(0, 1, 0); camara.lookAt(alvoOlhar); camara.updateMatrixWorld();
  }
  function olharVeia(z, mexe) {
    const [x, y] = curva(z), [X, Y] = curva(z - 3.5);
    camara.fov = 58; camara.aspect = W / H; camara.updateProjectionMatrix();
    camara.projectionMatrix.elements[9] = (-2 * Math.max(0, scrollY)) / H; // no telemóvel a página desliza e a cena vai com ela
    camara.projectionMatrixInverse.copy(camara.projectionMatrix).invert();
    camara.position.set(x + estado.ratoS[0] * 0.1 * mexe, y - estado.ratoS[1] * 0.07 * mexe, z);
    camara.up.set(0, 1, 0); camara.lookAt(X, Y, z - 3.5); camara.updateMatrixWorld();
  }
  function camaraVeia(p) {
    if (lugarEcra) { // o projeto está preso ao sítio onde a câmara vai parar
      olharVeia(FIM, 0);
      const { x, y, w, h, d } = lugarEcra;
      ecra.position.set(x, y, -d).applyMatrix4(camara.matrixWorld); ecra.quaternion.copy(camara.quaternion); ecra.scale.set(w, h, w);
      const s = (w * 1.16) / 3.4;
      arco.position.set(x, y - h / 2 - 0.875 * s, -d + 0.14 * s).applyMatrix4(camara.matrixWorld); arco.quaternion.copy(camara.quaternion); arco.scale.setScalar(s);
    }
    ecra.visible = arco.visible = Boolean(lugarEcra);
    const q = limitar((p - PORTA[0]) / (1 - PORTA[0]));
    olharVeia(misturar(5, FIM, 1 - (1 - q) ** 2.4), 1);
  }

  // ---------- desenhar
  function desenhar(m, onde, p, destino) {
    if (onde === 'cerebro') camaraCerebro(p); else camaraVeia(p);
    const cena = cenas[m][onde];
    if (onde === 'veia') { cena.add(ecra, arco); uEcra.uTom.value = arco.material.uniforms.uTom.value = m === 'fios' ? 1 : 0; arco.material.uniforms.uCor.value = corObjeto[m]; }
    if (m === 'vidro') {
      const mat = onde === 'cerebro' ? vidro : tubo.material;
      mat.uniforms.uAtras.value = null;
      camara.layers.set(0);
      ren.setRenderTarget(opaco); ren.setClearColor(0xffc21a, 1); ren.clear();
      if (onde === 'cerebro' && p < 0.2) ren.render(fundo.s, plana);
      ren.render(cena, camara);
      mat.uniforms.uAtras.value = opaco.texture;
    }
    ren.setRenderTarget(destino); ren.setClearColor(m === 'fios' ? 0 : 0xffc21a, 1); ren.clear();
    if (m === 'vidro' && onde === 'cerebro' && p < 0.2) ren.render(fundo.s, plana);
    if (m === 'fios' && onde === 'veia') { camara.layers.set(0); ren.render(cena, camara); camara.layers.set(2); ren.render(cena, camara); }
    else { camara.layers.enable(0); camara.layers.enable(1); camara.layers.enable(2); ren.render(cena, camara); }
  }
  const projetar = (p) => { v.copy(p).project(camara); return [(v.x + 1) / 2, (v.y + 1) / 2, v.z]; };
  function pintar() {
    const p = estado.viagem, u = junta.u, t = estado.tempo;
    for (const m of [fios.material, tunelFios.material, vasos.material, vasosFora.material, cel.material]) m.uniforms.uTempo.value = t;
    fios.material.uniforms.uAlgum.value = Math.max(...aceso);
    u.uTempo.value = t; u.uTipo.value = 0;
    const onde = p < (PORTA[0] + PORTA[1]) / 2 ? 'cerebro' : 'veia';
    if (estado.troca) {
      desenhar(estado.troca.de, onde, p, alvos[0]); desenhar(estado.troca.para, onde, p, alvos[1]);
      u.uTomA.value = estado.troca.de === 'fios' ? 1 : 0; u.uTomB.value = 1 - u.uTomA.value; u.uTipo.value = 1; u.uK.value = estado.troca.k;
    } else {
      const tom = estado.modo === 'fios' ? 1 : 0; u.uTomA.value = u.uTomB.value = tom;
      if (p > PORTA[0] && p < PORTA[1]) {
        desenhar(estado.modo, 'veia', p, alvos[1]); desenhar(estado.modo, 'cerebro', p, alvos[0]);
        const c = projetar(porta); u.uCentro.value.set(c[0], c[1]); u.uTipo.value = 2;
        u.uK.value = ((p - PORTA[0]) / (PORTA[1] - PORTA[0])) ** 2 * 1.25 * Math.max(1, W / H);
      } else desenhar(estado.modo, onde, p, alvos[0]);
    }
    u.a.value = alvos[0].texture; u.b.value = alvos[1].texture;
    ren.setRenderTarget(null); ren.render(junta.s, plana);
  }

  // ---------- animação
  let antes = 0, lentos = 0, contados = 0, pedido = 0, aoPintar = null;
  const animacoes = new Set();
  const animar = (ms, f) => new Promise((fim) => { if (calma || ms <= 0) { f(1); return fim(); } animacoes.add({ t: 0, ms, f, fim }); });
  function ciclo(agora) {
    pedido = estado.vivo ? requestAnimationFrame(ciclo) : 0;
    const bruto = agora - antes, dt = Math.min(50, bruto); antes = agora;
    if (!calma) estado.tempo += dt / 1000;
    for (const a of [...animacoes]) { a.t += dt; const k = Math.min(1, a.t / a.ms); a.f(k); if (k === 1) { animacoes.delete(a); a.fim(); } }
    for (let i = 0; i < 9; i++) aceso[i] += ((estado.foco === i ? 1 : 0) - aceso[i]) * (1 - Math.exp(-dt / 130));
    vidro.uniforms.uCheio.value = Math.max(...aceso);
    if (!estado.agarrado) { estado.az += estado.giro * dt; estado.giro *= Math.exp(-dt / 420); }
    for (let k = 0; k < 2; k++) estado.ratoS[k] += (estado.rato[k] - estado.ratoS[k]) * (1 - Math.exp(-dt / 260));
    pintar();
    aoPintar?.();
    // se o aparelho não aguentar, baixa a nitidez
    if (bruto < 200 && document.visibilityState === 'visible') { contados++; if (bruto > 27) lentos++; if (contados === 50) { if (lentos > 28 && escala > 0.55) { escala *= 0.8; medir(); } contados = lentos = 0; } }
  }
  const ligar = () => { if (!pedido && estado.vivo) { antes = performance.now(); pedido = requestAnimationFrame(ciclo); } };
  document.addEventListener('visibilitychange', () => { if (document.hidden) { cancelAnimationFrame(pedido); pedido = 0; } else ligar(); });
  addEventListener('resize', medir);

  // ---------- rato e dedo
  const raio = new Raycaster(), toques = malha.toque.map(({ geometria, zonas }) => ({ m: new Mesh(geometria, new ShaderMaterial({ side: 2 })), zonas }));
  function zonaEm(x, y) {
    if (estado.viagem > 0) return null;
    camaraCerebro(0); raio.setFromCamera(v.set((x / W) * 2 - 1, -(y / H) * 2 + 1, 0), camara);
    let melhor = null;
    for (const { m, zonas } of toques) { const [q] = raio.intersectObject(m); if (q && (!melhor || q.distance < melhor.d)) melhor = { d: q.distance, z: zonas[q.face.a * 4 + 1] }; }
    return melhor?.z ?? null;
  }

  const api = {
    get modo() { return estado.modo; },
    set aoPintar(f) { aoPintar = f; },
    medir,
    zonaEm,
    focar(zona, ponto) { estado.foco = zona; if (ponto) vidro.uniforms.uFoco.value.set(...ponto); },
    rato(x, y) { estado.rato = [(x / W) * 2 - 1, (y / H) * 2 - 1]; },
    agarrar(sim) { estado.agarrado = sim; if (sim) estado.giro = 0; },
    rodar(dx, dy, dt) { const k = 3.4 / W; estado.az -= dx * k * 1.4; estado.giro = (-dx * k * 1.4) / Math.max(8, dt); estado.el = limitar(estado.el + dy * k, -0.5, 0.9); },
    virarPara(ponto) { const fim = Math.atan2(ponto[0], ponto[2]) * 0.55 + 0.55, de = estado.az, el = estado.el, dif = Math.atan2(Math.sin(fim - de), Math.cos(fim - de)); return animar(700, (k) => { estado.az = de + dif * suave(k); estado.el = misturar(el, VISTA.el, suave(k)); }); },
    // onde um ponto do cérebro cai no ecrã; `frente` diz se está virado para nós
    noEcra(ponto) { v.set(...ponto); const n = v.clone().normalize(), c = camara.position.clone().sub(v).normalize(); const [x, y] = projetar(v.set(...ponto)); return { x: x * W, y: (1 - y) * H, frente: n.dot(c) > -0.15 }; },
    trocar(novo, passo) { if (estado.troca || novo === estado.modo) return Promise.resolve(); estado.troca = { de: estado.modo, para: novo, k: 0 }; return animar(1150, (k) => { estado.troca.k = suave(k); passo?.(estado.troca.k); }).then(() => { estado.modo = novo; estado.troca = null; }); },
    mostrar: async (nome, ja) => { const t = await imagem(nome); if (ja) { uEcra.a.value = t; uEcra.m.value = 0; return; } uEcra.b.value = t; await animar(520, (k) => (uEcra.m.value = suave(k))); uEcra.a.value = t; uEcra.m.value = 0; },
    // zona: para onde ir; sem zona, volta ao cérebro
    viajar(zona, meio) { const de = estado.viagem, ate = zona ? 1 : 0; if (zona) abrirEm(zona); let feito = false; return animar((ate ? 4600 : 2500) * Math.abs(ate - de), (k) => { const e = ate ? k : suave(k); estado.viagem = misturar(de, ate, e); if (!feito && k > 0.12) { feito = true; meio?.(); } }); },
    parar() { estado.vivo = false; cancelAnimationFrame(pedido); },
  };
  if (zona) abrirEm(zona);
  medir();
  estado.troca = { de: 'fios', para: 'vidro', k: 0.5 }; pintar(); estado.troca = null; // prepara os dois modos antes de aparecer
  await pausa();
  pintar(); ligar();
  return api;
}
