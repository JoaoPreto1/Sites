import { THREE, cena, renderer } from '../motor/base.js';
import { limitar } from '../motor/ruido.js';

// A mesa vista de cima, uma só vez, em alturas. É com isto que a formiga sabe onde pôr as patas:
// qualquer objeto que se ponha na mesa passa logo a dar para trepar.
export function medirMesa(L, P, fora) {
  const W = 1024; const H = 512; const TETO = 64;
  const c = new THREE.OrthographicCamera(-L / 2, L / 2, P / 2, -P / 2, 0.1, TETO + 6);
  c.position.set(0, TETO, 0);
  c.up.set(0, 0, -1);
  c.lookAt(0, 0, 0);
  c.layers.enable(1);
  const alvo = new THREE.WebGLRenderTarget(W, H, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
  const m = new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    vertexShader: 'varying float y;void main(){vec4 p=modelMatrix*vec4(position,1.);y=p.y;gl_Position=projectionMatrix*viewMatrix*p;}',
    fragmentShader: `varying float y;void main(){float h=clamp(y/${TETO}.,0.,.999)*255.;gl_FragColor=vec4(floor(h)/255.,fract(h),0.,1.);}`,
  });
  const vistos = fora.map((o) => { const v = o.visible; o.visible = false; return v; });
  const fundo = cena.background;
  cena.background = null;
  cena.overrideMaterial = m;
  renderer.setRenderTarget(alvo);
  renderer.setClearColor(0, 1);
  renderer.clear();
  renderer.render(cena, c);
  const b = new Uint8Array(W * H * 4);
  renderer.readRenderTargetPixels(alvo, 0, 0, W, H, b);
  renderer.setRenderTarget(null);
  cena.overrideMaterial = null;
  cena.background = fundo;
  fora.forEach((o, i) => { o.visible = vistos[i]; });
  alvo.dispose();
  m.dispose();
  let a = new Float32Array(W * H);
  for (let i = 0; i < a.length; i++) a[i] = ((b[i * 4] + b[i * 4 + 1] / 255) / 255) * TETO;
  const real = a;
  // engorda um pouco cada objeto, para a câmara não entrar pelas paredes
  for (let volta = 0; volta < 3; volta++) {
    const n = new Float32Array(a.length);
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
      let g = 0;
      for (let y = Math.max(0, j - 1); y <= Math.min(H - 1, j + 1); y++) for (let x = Math.max(0, i - 1); x <= Math.min(W - 1, i + 1); x++) if (a[y * W + x] > g) g = a[y * W + x];
      n[j * W + i] = g;
    }
    a = n;
  }
  const ler = (q) => (x, z) => {
    const u = limitar(((x + L / 2) / L) * W - 0.5, 0, W - 1.001); const v = limitar(((P / 2 - z) / P) * H - 0.5, 0, H - 1.001);
    const i = u | 0; const j = v | 0; const f = u - i; const g = v - j;
    const k = j * W + i;
    return (q[k] * (1 - f) + q[k + 1] * f) * (1 - g) + (q[k + W] * (1 - f) + q[k + W + 1] * f) * g;
  };
  return { altura: ler(a), real: ler(real) };
}
