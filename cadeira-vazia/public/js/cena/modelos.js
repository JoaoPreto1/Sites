import * as T from '/vendor/three.min.js';

export const mat = (color, roughness = 0.6, extra = {}) => new T.MeshStandardMaterial({ color, roughness, ...extra });
export const metal = mat('#e8ecec', 0.2, { metalness: 1 });
const couro = mat('#e0482b', 0.45);
const couroEscuro = mat('#c93d22', 0.5);

export function malha(geo, m, x = 0, y = 0, z = 0) {
  const o = new T.Mesh(geo, m);
  o.position.set(x, y, z);
  o.castShadow = o.receiveShadow = true;
  return o;
}
export const caixa = (w, h, d, r, m, x, y, z) => malha(new T.RoundedBoxGeometry(w, h, d, 4, r), m, x, y, z);
export const torno = (pts, m, n = 48) => malha(new T.LatheGeometry(pts.map((p) => new T.Vector2(...p)), n), m);

export const BASE = [[0, 0], [0.62, 0], [0.64, 0.05], [0.56, 0.1], [0.2, 0.16], [0.13, 0.24], [0.13, 0.62], [0, 0.62]];

export function cadeira() {
  const g = new T.Group();
  const roda = new T.Group(); // a parte que roda
  g.add(torno(BASE, metal), roda);
  roda.add(caixa(1.02, 0.26, 1, 0.11, couro, 0, 0.76, 0));
  const encosto = new T.Group();
  encosto.position.set(0, 0.86, -0.46);
  encosto.rotation.x = -0.14;
  encosto.add(caixa(0.98, 1.02, 0.22, 0.1, couro, 0, 0.56, 0));
  for (let i = -1; i < 2; i++) encosto.add(caixa(0.27, 0.84, 0.06, 0.03, couroEscuro, i * 0.29, 0.56, 0.1));
  encosto.add(caixa(0.52, 0.27, 0.18, 0.09, couro, 0, 1.28, 0.02), caixa(0.07, 0.3, 0.05, 0.02, metal, 0, 1.1, 0));
  roda.add(encosto);
  for (const l of [-1, 1]) {
    roda.add(caixa(0.17, 0.1, 0.82, 0.05, couro, l * 0.6, 1.18, 0.02), caixa(0.06, 0.42, 0.09, 0.02, metal, l * 0.6, 0.95, 0.28), caixa(0.06, 0.42, 0.09, 0.02, metal, l * 0.6, 0.95, -0.26));
    const q = caixa(0.05, 0.62, 0.05, 0.02, metal, l * 0.26, 0.5, 0.68);
    q.rotation.x = -0.75;
    roda.add(q);
  }
  const pe = caixa(0.7, 0.07, 0.32, 0.03, metal, 0, 0.3, 0.92);
  pe.rotation.x = 0.3;
  roda.add(pe);
  g.userData.roda = roda;
  return g;
}

const esfera = (r, a = 32, b = 24, ...x) => new T.SphereGeometry(r, a, b, ...x);

function cabelo(tipo, m) {
  const g = new T.Group();
  const touca = (corte, inclina = -0.42) => {
    const c = malha(esfera(0.295, 40, 24, 0, 7, 0, corte), m, 0, 0.03, -0.03);
    c.scale.set(0.96, 1.1, 1.02);
    c.rotation.x = inclina;
    return c;
  };
  if (tipo === 'caracois') {
    for (let i = 0; i < 46; i++) {
      const a = i * 2.4;
      const h = 1 - (i / 46) * 1.02;
      const r = Math.sqrt(1 - h * h);
      const z = Math.sin(a) * r;
      if (z > 0.55 && h < 0.45) continue;
      g.add(malha(esfera(0.088, 12, 10), m, Math.cos(a) * r * 0.27, 0.05 + h * 0.3, z * 0.27 - 0.03));
    }
  } else if (tipo === 'coroa') {
    const c = malha(esfera(0.285, 40, 20, Math.PI * 0.94, Math.PI * 1.12, 1.15, 0.85), m, 0, 0, 0);
    c.scale.set(1, 1.1, 1.03);
    g.add(c);
  } else {
    g.add(touca(tipo === 'curto' ? 1.42 : 1.62));
    if (tipo === 'poupa') {
      const p = malha(new T.CapsuleGeometry(0.095, 0.24, 8, 20), m, 0.02, 0.31, 0.15);
      p.rotation.set(0, 0.25, Math.PI / 2 + 0.12);
      g.add(p);
    }
    if (tipo === 'comprido') {
      const c = malha(esfera(0.27, 32, 24), m, 0, -0.1, -0.12);
      c.scale.set(1.08, 1.15, 0.72);
      g.add(c);
    }
  }
  return g;
}

// Uma pessoa, com a anca na origem. A pose muda entre sentada e a andar.
export function pessoa({ pele, tom, tipo = 'curto', barba = false, oculos = false, roupa, calcas = '#2c3b45', capa = '#f4f5f0' }) {
  const g = new T.Group();
  const mp = mat(pele, 0.62);
  const mc = mat(tom, 0.85);
  const mr = mat(roupa, 0.8);
  const mk = mat(calcas, 0.85);
  const ms = mat('#f3f1ea', 0.6);

  const tronco = torno([[0, -0.08], [0.24, -0.06], [0.27, 0.1], [0.26, 0.4], [0.31, 0.66], [0.27, 0.8], [0.13, 0.88], [0, 0.9]], mr, 32);
  tronco.scale.z = 0.72;
  g.add(tronco, malha(new T.CylinderGeometry(0.1, 0.12, 0.24, 20), mp, 0, 0.94, 0));

  const cabeca = new T.Group();
  cabeca.position.set(0, 1.22, 0.02);
  const cr = malha(esfera(0.27, 40, 28), mp);
  cr.scale.set(0.92, 1.14, 1);
  cabeca.add(cr, cabelo(tipo, mc), malha(esfera(0.044, 14, 12), mp, 0, -0.03, 0.275));
  const olho = mat('#1c1917', 0.3);
  for (const l of [-1, 1]) {
    cabeca.add(malha(esfera(0.06, 14, 12), mp, l * 0.25, -0.02, 0));
    const o = malha(esfera(0.026, 12, 10), olho, l * 0.093, 0.035, 0.244);
    o.scale.y = 1.25;
    const s = malha(new T.CapsuleGeometry(0.011, 0.062, 4, 8), mc, l * 0.095, 0.105, 0.246);
    s.rotation.z = Math.PI / 2 - l * 0.12;
    cabeca.add(o, s);
  }
  if (barba) {
    const b = malha(esfera(0.285, 40, 20, 0.12, Math.PI - 0.24, 1.86, 0.95), mc);
    b.scale.set(0.95, 1.17, 1.02);
    cabeca.add(b);
  }
  const boca = malha(new T.TorusGeometry(0.062, 0.011, 8, 20, Math.PI * 0.8), mat('#7c2f27', 0.6), 0, -0.1, barba ? 0.284 : 0.254);
  boca.rotation.z = Math.PI * 1.1;
  boca.rotation.x = 0.12;
  cabeca.add(boca);
  if (oculos) {
    const mo = mat('#22201e', 0.35);
    for (const l of [-1, 1]) cabeca.add(malha(new T.TorusGeometry(0.068, 0.0115, 8, 28), mo, l * 0.094, 0.032, 0.268));
    cabeca.add(caixa(0.05, 0.014, 0.014, 0.005, mo, 0, 0.045, 0.276));
  }
  g.add(cabeca);

  const membro = (x, y, r, a, m1, b, m2, ponta) => {
    const cima = new T.Group();
    cima.position.set(x, y, 0);
    cima.add(malha(new T.CapsuleGeometry(r, a - r, 6, 16), m1, 0, -a / 2, 0));
    const baixo = new T.Group();
    baixo.position.y = -a;
    baixo.add(malha(new T.CapsuleGeometry(r * 0.86, b - r, 6, 16), m2, 0, -b / 2, 0), ponta);
    cima.add(baixo);
    cima.userData.baixo = baixo;
    g.add(cima);
    return cima;
  };
  const sapato = () => caixa(0.19, 0.13, 0.36, 0.06, ms, 0, -0.55, 0.08);
  const mao = () => malha(esfera(0.082, 16, 12), mp, 0, -0.4, 0);
  const pernas = [-1, 1].map((l) => membro(l * 0.13, 0, 0.115, 0.5, mk, 0.52, mk, sapato()));
  const bracos = [-1, 1].map((l) => membro(l * 0.33, 0.72, 0.085, 0.38, mr, 0.34, mr, mao()));

  // a capa cai do pescoço
  const mCapa = mat(capa, 0.78, { side: T.DoubleSide });
  const pano = torno([[0.13, 0.87], [0.17, 0.85], [0.2, 0.79], [0.4, 0.7], [0.55, 0.51], [0.62, 0.24], [0.69, 0], [0.73, -0.25]], mCapa, 88);
  const P = pano.geometry.attributes.position;
  for (let i = 0; i < P.count; i++) {
    const [x, y, z] = [P.getX(i), P.getY(i), P.getZ(i)];
    const a = Math.atan2(z, x);
    const k = Math.max(0, (0.59 - y) / 0.85);
    const o = 1 + k * 0.045 * Math.sin(a * 11) + k * 0.03 * Math.sin(a * 5 + 1);
    P.setXYZ(i, x * o * 0.98, y - 0.86, z * o * (z > 0 ? 1 + k * 0.35 : 0.72));
  }
  pano.geometry.computeVertexNormals();
  pano.position.y = 0.86;
  g.add(pano);

  g.userData = {
    cabeca,
    // s: 1 sentada, 0 em pé; c: capa posta; passo: fase do andar (null parado)
    pose(s, c, passo = null) {
      pernas.forEach((p, i) => {
        const f = passo === null ? 0 : Math.sin(passo + i * Math.PI);
        p.rotation.x = -1.42 * s + f * 0.62;
        p.userData.baixo.rotation.x = 1.12 * s + (passo === null ? 0 : Math.max(0, Math.cos(passo + i * Math.PI)) * 0.75);
      });
      bracos.forEach((p, i) => {
        const l = i ? 1 : -1;
        const f = passo === null ? 0 : Math.sin(passo + (i + 1) * Math.PI);
        p.rotation.x = -0.5 * s + f * 0.5;
        p.rotation.z = l * (0.12 + 0.2 * s);
        p.userData.baixo.rotation.x = -0.75 * s - (passo === null ? 0.1 : 0.45);
      });
      pano.visible = c > 0.02;
      pano.scale.set(0.45 + 0.55 * c, Math.max(0.02, c), 0.45 + 0.55 * c);
    },
  };
  return g;
}

export function chao() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const x = c.getContext('2d');
  x.fillStyle = '#e9efe6';
  x.fillRect(0, 0, 256, 256);
  x.fillStyle = '#7fb8aa';
  x.fillRect(0, 0, 128, 128);
  x.fillRect(128, 128, 128, 128);
  const t = new T.CanvasTexture(c);
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.repeat.set(30, 15);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 16;
  const g = new T.Group();
  const f = new T.Mesh(new T.PlaneGeometry(60, 30), new T.MeshStandardMaterial({ map: t, roughness: 0.4 }));
  f.rotation.x = -Math.PI / 2;
  f.position.z = 12.4;
  f.receiveShadow = true;
  g.add(f, caixa(60, 0.28, 0.1, 0.03, mat('#f3f6ef'), 0, 0.14, -2.55));
  return g;
}

export function palco(canvas, { sombra = 2048 } = {}) {
  const r = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
  r.shadowMap.enabled = true;
  r.shadowMap.type = T.PCFShadowMap;
  r.toneMapping = T.ACESFilmicToneMapping;
  r.toneMappingExposure = 1.05;
  const cena = new T.Scene();
  const p = new T.PMREMGenerator(r);
  cena.environment = p.fromScene(new T.RoomEnvironment(), 0.04).texture;
  cena.environmentIntensity = 0.55;
  cena.add(new T.HemisphereLight('#eafff8', '#7fae9f', 0.9));
  const sol = new T.DirectionalLight('#fff0d6', 2.4);
  sol.position.set(-7, 9, 9);
  sol.castShadow = true;
  sol.shadow.mapSize.set(sombra, sombra);
  Object.assign(sol.shadow.camera, { left: -11, right: 11, top: 8, bottom: -8, near: 1, far: 40 });
  sol.shadow.radius = 4;
  sol.shadow.bias = -0.0004;
  sol.shadow.normalBias = 0.03;
  cena.add(sol, sol.target);
  return { r, cena };
}
