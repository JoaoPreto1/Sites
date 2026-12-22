// Tabuleiro em 3D. As peças são torneadas aqui, em código: não há modelos para descarregar.
import * as T from '/vendor/three.min.js';

const torno = (pontos) => new T.LatheGeometry(pontos.map(([x, y]) => new T.Vector2(x, y)), 48);
const curva = (pontos, n) => new T.SplineCurve(pontos.map((p) => new T.Vector2(...p))).getPoints(n).map((v) => [Math.max(v.x, 0), v.y]);

const BASE = [[0, 0], [0.36, 0], [0.37, 0.04], [0.35, 0.09], [0.3, 0.11], [0.31, 0.15], [0.27, 0.19]];
const corpo = (h, r) => [...BASE, ...curva([[0.25, 0.21], [0.17, 0.34], [r, h * 0.62], [r + 0.02, h]], 20)];
const gola = (h, r) => [[r + 0.09, h], [r + 0.1, h + 0.03], [r + 0.04, h + 0.06]];

function emRoda(n, raio, y, fazer) {
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    const g = fazer(a);
    g.translate(Math.cos(a) * raio, y, Math.sin(a) * raio);
    return g;
  });
}

function cavalo() {
  const s = new T.Shape();
  s.moveTo(-0.2, 0.2);
  s.bezierCurveTo(-0.22, 0.42, -0.02, 0.5, -0.05, 0.64);
  s.bezierCurveTo(-0.12, 0.6, -0.2, 0.55, -0.27, 0.56);
  s.bezierCurveTo(-0.35, 0.57, -0.36, 0.66, -0.31, 0.71);
  s.bezierCurveTo(-0.25, 0.79, -0.22, 0.88, -0.13, 0.95);
  s.lineTo(-0.11, 1.06);
  s.lineTo(-0.03, 0.98);
  s.bezierCurveTo(0.16, 0.96, 0.26, 0.76, 0.25, 0.54);
  s.bezierCurveTo(0.24, 0.4, 0.2, 0.3, 0.21, 0.2);
  s.closePath();
  const g = new T.ExtrudeGeometry(s, { depth: 0.13, bevelEnabled: true, bevelThickness: 0.055, bevelSize: 0.04, bevelSegments: 5, curveSegments: 16 });
  g.translate(0, 0.02, -0.065);
  g.rotateY(Math.PI / 2);
  return g;
}

function geometrias() {
  const caixa = (x, y, z, dy) => new T.BoxGeometry(x, y, z).translate(0, dy, 0);
  return {
    p: [torno([...corpo(0.5, 0.09), ...gola(0.5, 0.09), ...curva([[0.09, 0.57], [0.165, 0.67], [0.14, 0.79], [0.07, 0.845], [0, 0.855]], 20)])],
    r: [torno([...corpo(0.66, 0.17), [0.25, 0.69], [0.26, 0.74], [0.255, 0.95], [0.17, 0.95], [0.17, 0.86], [0, 0.86]]), ...emRoda(6, 0.212, 0.99, (a) => new T.BoxGeometry(0.075, 0.1, 0.12).rotateY(-a))],
    b: [torno([...corpo(0.76, 0.1), ...gola(0.76, 0.1), ...curva([[0.1, 0.83], [0.175, 0.95], [0.13, 1.1], [0.05, 1.2], [0.03, 1.22]], 22), ...curva([[0.03, 1.22], [0.055, 1.26], [0.03, 1.31], [0, 1.315]], 8)])],
    n: [torno([...BASE, [0.24, 0.23], [0, 0.24]]), cavalo()],
    q: [torno([...corpo(0.98, 0.115), ...gola(0.98, 0.115), ...curva([[0.12, 1.05], [0.15, 1.2], [0.225, 1.36]], 14), [0.19, 1.36], [0.14, 1.31], ...curva([[0.1, 1.36], [0.05, 1.41]], 5), ...curva([[0.05, 1.41], [0.06, 1.46], [0, 1.5]], 7)]), ...emRoda(8, 0.205, 1.37, () => new T.SphereGeometry(0.036, 12, 10))],
    k: [torno([...corpo(1.06, 0.125), ...gola(1.06, 0.125), ...curva([[0.13, 1.13], [0.16, 1.28], [0.21, 1.43]], 14), [0.19, 1.46], [0.08, 1.5], [0, 1.51]]), caixa(0.06, 0.24, 0.06, 1.62), caixa(0.18, 0.06, 0.06, 1.64)],
  };
}

const lugar = (i) => new T.Vector3((i % 8) - 3.5, 0, 3.5 - Math.floor(i / 8));

export function criarTabuleiro(canvas) {
  const render = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
  render.shadowMap.enabled = true;
  render.shadowMap.type = T.PCFShadowMap;
  render.toneMapping = T.ACESFilmicToneMapping;
  render.toneMappingExposure = 1;

  const cena = new T.Scene();
  cena.environment = new T.PMREMGenerator(render).fromScene(new T.RoomEnvironment(), 0.04).texture;
  cena.environmentIntensity = 0.6;
  const camara = new T.PerspectiveCamera(28, 1, 0.1, 100);
  const sol = new T.DirectionalLight(0xffffff, 3.2);
  sol.position.set(-7, 9, -3);
  sol.castShadow = true;
  const mapa = window.innerWidth < 1100 ? 2048 : 4096;
  sol.shadow.mapSize.set(mapa, mapa);
  Object.assign(sol.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8 });
  sol.shadow.radius = 5;
  sol.shadow.bias = -0.0004;
  cena.add(sol);

  const branco = new T.MeshPhysicalMaterial({ color: 0xf3f1ec, roughness: 0.32, clearcoat: 0.5, clearcoatRoughness: 0.25, envMapIntensity: 0.55 });
  const preto = new T.MeshPhysicalMaterial({ color: 0x050505, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.12, envMapIntensity: 0.9 });
  branco.shadowSide = preto.shadowSide = T.DoubleSide;
  const clara = new T.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4, envMapIntensity: 0.7 });
  const escura = new T.MeshPhysicalMaterial({ color: 0x050505, roughness: 0.38, clearcoat: 0.35, clearcoatRoughness: 0.3, envMapIntensity: 0.35 });
  const azul = new T.MeshStandardMaterial({ color: 0x0510c8, roughness: 0.8, emissive: 0x0a18ff, emissiveIntensity: 0.55, envMapIntensity: 0.2 });

  const chao = new T.Mesh(new T.PlaneGeometry(60, 60), new T.ShadowMaterial({ opacity: 0.34 }));
  chao.rotation.x = -Math.PI / 2;
  chao.position.y = -0.36;
  chao.receiveShadow = true;
  const bloco = new T.Mesh(new T.BoxGeometry(8.5, 0.34, 8.5), preto);
  bloco.position.y = -0.19;
  bloco.castShadow = true;
  cena.add(chao, bloco);

  const quadrado = new T.BoxGeometry(1, 0.04, 1);
  const casas = Array.from({ length: 64 }, (_, i) => {
    const m = new T.Mesh(quadrado, (Math.floor(i / 8) + i) % 2 === 0 ? escura : clara);
    m.userData.cor = m.material;
    m.position.copy(lugar(i)).setY(-0.02);
    m.receiveShadow = true;
    cena.add(m);
    return m;
  });

  const formas = geometrias();
  const pecas = new T.Group();
  cena.add(pecas);
  function fazer(peca) {
    const g = new T.Group();
    for (const forma of formas[peca[1]]) {
      const m = new T.Mesh(forma, peca[0] === 'w' ? branco : preto);
      m.castShadow = m.receiveShadow = true;
      g.add(m);
    }
    if (peca[1] === 'n') g.rotation.y = peca[0] === 'w' ? 0 : Math.PI;
    g.scale.setScalar(1.12);
    return g;
  }

  let rotacao = 0;
  let animacao = null;
  let pedido = 0;

  function desenhar() {
    const w = canvas.clientWidth || canvas.width;
    const h = canvas.clientHeight || canvas.height;
    const estreito = w < 1100;
    const a = 0.52 + rotacao;
    const d = (estreito ? 19.5 : 19) * 0.8;
    camara.aspect = w / h;
    camara.fov = estreito ? 34 : 31.5;
    camara.position.set(Math.sin(a) * d, estreito ? 12 : 10.6, Math.cos(a) * d);
    camara.lookAt(0, 0.1, 0);
    // No computador o tabuleiro fica à direita do texto
    if (estreito) camara.clearViewOffset();
    else camara.setViewOffset(w, h, -Math.max(w * 0.13, 880 - w / 2), h * 0.005, w, h);
    camara.updateProjectionMatrix();
    render.render(cena, camara);
  }

  function medir() {
    render.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    render.setSize(canvas.clientWidth || canvas.width, canvas.clientHeight || canvas.height, false);
    desenhar();
  }

  function passo(agora) {
    pedido = 0;
    if (!animacao) return;
    const k = Math.min(1, (agora - animacao.inicio) / 520);
    const s = k * k * (3 - 2 * k);
    animacao.peca.position.lerpVectors(animacao.de, animacao.para, s).setY(Math.sin(s * Math.PI) * 0.9);
    if (k === 1) animacao = null;
    desenhar();
    if (animacao) pedido = requestAnimationFrame(passo);
  }

  return {
    medir,
    girar(delta) {
      rotacao += delta;
      desenhar();
    },
    // posicao: as 64 casas; tomadas: peças fora do tabuleiro; lance: { de, para } a pintar de azul
    mostrar({ posicao, tomadas, lance }, animar = false) {
      animacao = null;
      pecas.clear();
      let quem = null;
      posicao.forEach((peca, i) => {
        if (!peca) return;
        const g = fazer(peca);
        g.position.copy(lugar(i));
        pecas.add(g);
        if (i === lance?.para) quem = g;
      });
      const conta = { w: 0, b: 0 };
      for (const peca of tomadas) {
        const n = conta[peca[0]]++;
        const g = fazer(peca);
        const [x, z] = [0.75 * (n % 2), 0.95 * Math.floor(n / 2)];
        g.position.set(peca[0] === 'w' ? -5 - x : 5.1 + x, -0.36, peca[0] === 'w' ? 3.3 - z : -4 + z);
        pecas.add(g);
      }
      casas.forEach((m, i) => (m.material = lance && (i === lance.de || i === lance.para) ? azul : m.userData.cor));
      if (animar && quem) {
        animacao = { peca: quem, de: lugar(lance.de), para: lugar(lance.para), inicio: performance.now() };
        quem.position.copy(animacao.de);
        if (!pedido) pedido = requestAnimationFrame(passo);
      }
      desenhar();
    },
  };
}
