import { CanvasTexture, ColorManagement, GLSL3, HalfFloatType, LinearFilter, LinearMipmapLinearFilter, Mesh, NoColorSpace, OrthographicCamera, PerspectiveCamera, PlaneGeometry, Quaternion, Raycaster, Scene, ShaderMaterial, Texture, Vector2, Vector3, WebGLRenderTarget, WebGLRenderer } from '/vendor/three.min.js';
import { ESCALA, lerFios, lerMalha, lerVasos, tubos } from './dados.js';
import { fiosDoCerebro, fiosDoTunel } from './fios.js';
import { globulos, materialVasos, materialVidro, tuboDeVidro } from './vidro.js';
import { curva, destom } from './luz.glsl.js';
import { tons } from './tons.js';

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

  // ---------- a galeria, no fim da veia: um ecrã por projeto do tema, em roda à volta de quem vê
  const vazio = new Texture(), formaEcra = new PlaneGeometry(1, 1, 40, 1);
  const galeria = { ecras: [], pos: 0 };
  function novoEcra(slug) {
    const u = { a: { value: vazio }, b: { value: vazio }, m: { value: 0 }, uTom: { value: 0 }, uLuz: { value: 1 }, uHa: { value: 0 } };
    const e = new Mesh(formaEcra, new ShaderMaterial({ glslVersion: GLSL3, uniforms: u, transparent: true,
      vertexShader: 'out vec2 u; void main(){ u=uv; vec3 p=position; p.z+=.28*p.x*p.x; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }',
      fragmentShader: `in vec2 u; uniform sampler2D a,b; uniform float m,uTom,uLuz,uHa; out vec4 cor; ${destom} void main(){ float k=smoothstep(u.x-.12,u.x+.02,m*1.14-.12); vec3 c=mix(texture(a,u).rgb,texture(b,u).rgb,k)*uLuz;
        vec2 q=abs(u-.5)*vec2(1.601,1.)-vec2(.8005,.5)+.024; float d=length(max(q,0.))+min(max(q.x,q.y),0.)-.024, f=fwidth(d); cor=vec4(uTom>.5?destom(c):c,uHa*(1.-smoothstep(-f,f*.5,d))); }` }));
    e.layers.set(2); e.frustumCulled = false;
    return { slug, e, u };
  }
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
  const eixoY = new Vector3(0, 1, 0), giroEcra = new Quaternion();
  const v = new Vector3(), alvoOlhar = new Vector3(), porta = new Vector3(0.44, -0.4, 0.3), lado = { az: 0.95, el: 0 };
  function abrirEm({ id, ponto }) {
    porta.set(...ponto); const l = porta.length();
    lado.az = Math.atan2(ponto[0], ponto[2]); lado.el = limitar(Math.asin(ponto[1] / l) * 0.6, -0.35, 0.6);
    const [a, b] = tons[id]; tunelFios.material.uniforms.uTomA.value.set(...a); tunelFios.material.uniforms.uTomB.value.set(...b);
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
    if (lugarEcra) { // a galeria está presa ao sítio onde a câmara vai parar
      olharVeia(FIM, 0);
      const { x, y, w, h, d } = lugarEcra, R = w * (W < 761 ? 1.6 : 1.75), n = galeria.ecras.length;
      galeria.ecras.forEach(({ e, u }, i) => {
        let o = i - galeria.pos; if (n > 2) o = ((((o + n / 2) % n) + n) % n) - n / 2;
        const t = o * 0.62, longe = Math.abs(o);
        e.visible = longe < 2.4;
        e.renderOrder = 10 - longe; e.material.depthTest = p < 0.85; // ao chegar, a parede da veia já não corta os ecrãs do lado
        e.position.set(x + R * Math.sin(t), y, -d + R * (1 - Math.cos(t))).applyMatrix4(camara.matrixWorld);
        e.quaternion.copy(camara.quaternion).multiply(giroEcra.setFromAxisAngle(eixoY, -t)); e.scale.set(w, h, w);
        u.uLuz.value = misturar(1, 0.5, limitar(longe)); u.uHa.value = u.a.value === vazio ? 0 : limitar((2.4 - longe) * 2);
      });
    }
    for (const { e } of galeria.ecras) e.visible &&= Boolean(lugarEcra);
    const q = limitar((p - PORTA[0]) / (1 - PORTA[0]));
    olharVeia(misturar(5, FIM, 1 - (1 - q) ** 2.4), 1);
  }

  // ---------- desenhar
  function desenhar(m, onde, p, destino) {
    if (onde === 'cerebro') camaraCerebro(p); else camaraVeia(p);
    const cena = cenas[m][onde];
    if (onde === 'veia') { for (const { e, u } of galeria.ecras) { cena.add(e); u.uTom.value = m === 'fios' ? 1 : 0; } }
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
    tunelFios.material.uniforms.uCalmo.value = suave((p - 0.6) / 0.4); // ao chegar, a luz baixa para se ver o projeto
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
    carregar: imagem,
    // os projetos do tema, por ordem, e aquele em que se está
    async galeria(slugs, atual) {
      for (const { e } of galeria.ecras) { e.removeFromParent(); e.material.dispose(); }
      galeria.ecras = slugs.map(novoEcra); galeria.pos = Math.max(0, slugs.indexOf(atual));
      const pedidos = galeria.ecras.map(({ slug, u }) => imagem(`${slug}-1`).then((t) => { u.a.value = t; }).catch(() => {}));
      await pedidos[galeria.pos];
    },
    // roda a galeria pelo lado mais curto
    irPara(slug) {
      const n = galeria.ecras.length, de = galeria.pos; let dif = galeria.ecras.findIndex((x) => x.slug === slug) - de;
      if (n > 2) dif = ((((dif + n / 2) % n) + n) % n) - n / 2;
      const x = galeria.ecras[((Math.round(de) % n) + n) % n]; imagem(`${x.slug}-1`).then((t) => { x.u.a.value = t; });
      return animar(900, (k) => { galeria.pos = de + dif * (1 - (1 - k) ** 3); if (k === 1) galeria.pos = ((Math.round(de + dif) % n) + n) % n; });
    },
    async mostrar(nome) {
      const t = await imagem(nome), alvo = galeria.ecras.find((x) => nome.startsWith(`${x.slug}-`) && /^\d+$/.test(nome.slice(x.slug.length + 1)));
      if (!alvo || alvo.u.a.value === t) return;
      alvo.u.b.value = t; await animar(520, (k) => (alvo.u.m.value = suave(k))); alvo.u.a.value = t; alvo.u.m.value = 0;
    },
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
