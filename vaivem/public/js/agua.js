// O Douro e o mar com ondas pequenas, o céu e as margens refletidos.
// É um plano ao nível da água: onde há terra, o relevo fica mais alto e tapa-o.
import { acordar } from './acordar.js';
import { LER_SOMBRA } from './sombras.js';
const NIVEL = 0.4;

export function agua(T, mapa, cena, { movel, calmo, sombra }) {
  let leve = false;
  const alvo = movel ? null : new T.WebGLRenderTarget(4, 4), espelho = new T.Matrix4().set(1, 0, 0, 0, 0, -1, 0, NIVEL * 2, 0, 0, 1, 0, 0, 0, 0, 1), vira = new T.Matrix4().makeScale(-1, 1, 1);
  const u = { ...sombra.uniformes, hora: { value: 0 }, olho: { value: new T.Vector3() }, fundo: { value: new T.Vector3() }, ceu: { value: new T.Vector3() }, horizonte: { value: new T.Vector3() }, dirSol: { value: new T.Vector3(0, 1, 0) }, sol: { value: 1 }, quente: { value: 0 }, noite: { value: 0 }, vista: { value: 1 }, margens: { value: alvo?.texture ?? null }, ecra: { value: new T.Vector2(1, 1) } };
  const plano = new T.PlaneGeometry(30000, 30000); plano.rotateX(-Math.PI / 2); plano.translate(0, NIVEL, 0);
  const o = new T.Mesh(plano, new T.ShaderMaterial({
    transparent: true, depthWrite: false, side: T.DoubleSide, uniforms: u,
    // Puxado um nada para a frente, para não lutar com o fundo do rio
    vertexShader: 'varying vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * vec4(position, 1.); gl_Position.z -= .00006 * gl_Position.w; }',
    fragmentShader: `varying vec3 vP; uniform float hora, sol, quente, noite, vista; uniform vec3 olho, fundo, ceu, horizonte, dirSol; uniform vec2 ecra; ${alvo ? 'uniform sampler2D margens;' : ''}
${LER_SOMBRA}
float acaso(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
float mancha(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(acaso(i), acaso(i + vec2(1., 0.)), f.x), mix(acaso(i + vec2(0., 1.)), acaso(i + 1.), f.x), f.y); }
float altura(vec2 p) { p.x *= .7; return mancha(p * .11 + hora * vec2(.09, .05)) * 1.3 + mancha(p * .34 - hora * vec2(.14, .2)) * .72 + mancha(p * 1.05 + hora * vec2(.42, -.3)) * .3 + mancha(p * 2.7 - hora * vec2(.3, .7)) * .1; }
void main() {
  vec3 v = olho - vP; float d = length(v); v /= d;
  vec2 q = mod(vP.xz, 4096.);
  // Ao longe as ondas não cabem num píxel: ficam mais lisas para não cintilar
  float longe = smoothstep(120., 1500., d), e = .35 + longe * 2.;
  float a = altura(q), dx = altura(q + vec2(e, 0.)) - a, dz = altura(q + vec2(0., e)) - a;
  vec3 n = normalize(vec3(-dx / e * .5, 1., -dz / e * .5) * vec3(1. - longe * .75, 1., 1. - longe * .75));
  float f = .06 + .74 * pow(1. - max(0., dot(n, v)), 3.2);
  vec3 r = reflect(-v, n), alto = mix(horizonte, ceu, smoothstep(0., .55, r.y));
  vec3 cor = fundo * vec3(.80, .86, .86) * (.93 + .1 * mancha(q * .012 + hora * .01));
  ${alvo ? 'vec2 t = gl_FragCoord.xy / ecra; t.x = 1. - t.x; vec4 m = texture2D(margens, t + vec2(-n.x, n.z) * mix(.09, .03, longe)); alto = mix(alto, m.rgb, min(1., m.a) * .9); f = mix(f, max(f, .42), min(1., m.a));' : ''}
  cor = mix(cor, alto, f);
  ${alvo ? 'cor += m.rgb * m.rgb * noite * 1.5 * (1. - longe * .5);' : ''}
  float s = 1. - tapado(vP, .003) * .45;
  cor *= mix(1., s, 1. - noite);
  float brilho = pow(max(0., dot(r, dirSol)), 260.) * 1.6 + pow(max(0., dot(r, dirSol)), 24.) * .16;
  cor += mix(vec3(1., .97, .88), vec3(1., .66, .34), quente) * brilho * sol * s;
  cor += (a - 1.2) * .10 * (1. - longe) * (1. - noite * .7);
  gl_FragColor = vec4(cor, vista * (1. - smoothstep(5000., 12000., d)));
}`,
  }));
  o.renderOrder = -2; o.frustumCulled = false; o.userData.enfeite = true; cena.add(o);
  const rgb = (v, h) => v.set(...[1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255));
  let inv = new T.Matrix4(), olho4 = new T.Vector3();
  // O que se vê na água: casas, monumentos, pontes e barcos
  const reflete = (x) => x.visible && (x.userData.sombra || x.userData.reflete);
  return {
    pintar(e, p, dir) { rgb(u.fundo.value, p.agua); rgb(u.ceu.value, p.ceu); rgb(u.horizonte.value, p.horizonte); u.dirSol.value.copy(dir).normalize(); u.sol.value = e.sol * (1 - e.k); u.quente.value = e.quente; u.noite.value = e.k; },
    antes(camara, perto) {
      const z = mapa.getZoom();
      u.vista.value = Math.max(0, Math.min(1, (z - 13.6) / 0.7)); o.visible = u.vista.value > 0;
      if (!o.visible) return;
      // O olho é o ponto que a câmara projeta para o infinito
      const m = inv.copy(camara.projectionMatrix).invert().elements, w = m[11];
      u.olho.value.copy(olho4.set(m[8] / w, m[9] / w, m[10] / w));
      if (!leve) u.hora.value = calmo.matches ? 0 : (performance.now() / 1000) % 3600;
      const c = mapa.getCanvas(); u.ecra.value.set(c.width, c.height);
      if (perto && !leve && !calmo.matches && !document.hidden) acordar(mapa, movel ? 66 : 33, 250);
    },
    leve(v) { leve = v; },
    /** Antes de o mapa se desenhar: a cidade de pernas para o ar, para a água a refletir. */
    refletir(r3, camara, vp, perto) {
      if (!alvo || !perto || leve || mapa.getZoom() < 14) { if (alvo?.cheio) { alvo.cheio = false; const x = r3.getRenderTarget(); r3.setRenderTarget(alvo); r3.setClearColor(0, 0); r3.clear(); r3.setRenderTarget(x); } return; }
      const c = mapa.getCanvas(), l = Math.max(4, c.width >> 1), h = Math.max(4, c.height >> 1);
      if (alvo.width !== l || alvo.height !== h) alvo.setSize(l, h);
      const vistos = cena.children.map((x) => x.visible);
      cena.children.forEach((x) => { x.visible = reflete(x); });
      camara.projectionMatrix.copy(vira).multiply(vp).multiply(espelho);
      const x = r3.getRenderTarget();
      r3.setRenderTarget(alvo); r3.setClearColor(0, 0); r3.clear(); r3.render(cena, camara); r3.setRenderTarget(x);
      cena.children.forEach((k, i) => { k.visible = vistos[i]; });
      camara.projectionMatrix.copy(vp); alvo.cheio = true;
    },
  };
}
