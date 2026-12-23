import { AddEquation, BufferAttribute, CustomBlending, InstancedBufferAttribute, InstancedBufferGeometry, InstancedInterleavedBuffer, InterleavedBufferAttribute, LineSegments, OneFactor, ShaderMaterial, GLSL3, Vector3 } from '/vendor/three.min.js';
import { caminho } from './luz.glsl.js';
import { ESCALA } from './dados.js';

const vertice = `
in vec3 c0,c1,c2,c3; in vec2 aFio;
uniform float uTempo,uLuz,uEscala,uCalmo; uniform vec3 uTomA,uTomB; uniform float uAceso[9]; uniform float uAlgum;
out vec3 vCor;
${caminho}
void main(){
  float t=position.x, s=1.-t;
  vec3 p=(c0*s*s*s+3.*c1*s*s*t+3.*c2*s*t*t+c3*t*t*t)*uEscala;
  vec3 d=normalize(3.*s*s*(c1-c0)+6.*s*t*(c2-c1)+3.*t*t*(c3-c2)+1e-6);
  float tipo=floor(aFio.y/1000.), sorte=(aFio.y-tipo*1000.)/1000.;
  float ponta=pow(sin(3.14159*clamp(t,.04,.96)),.35);
#ifdef TUNEL
  float a=atan(p.y,p.x);
  float faixa=.5+.5*cos(a*2.+p.z*.07+sorte*1.4);
  vec3 cor=mix(uTomA,uTomB,faixa)*(.16+.62*pow(.5+.5*sin(a*5.+p.z*.13+sorte*2.),2.))*mix(1.,.62,uCalmo);
  float acesa=0.;
  p.xy+=curva(p.z);
#else
  vec3 q=abs(d); vec3 cor=vec3(pow(q.x,1.6),pow(q.z,1.6)*.85+.06,pow(q.y,1.6)+.08);
  float za=floor(aFio.x/16.), zb=aFio.x-za*16.;
  float acesa=max(uAceso[int(za)],uAceso[int(zb)]*.8);
  cor*=1.-.45*uAlgum*(1.-acesa); cor*=1.+acesa*1.7;
#endif
  #ifdef TUNEL
  if(tipo>.5) cor=mix(vec3(1.,.52,.1),uTomB,.35)*mix(1.1,.3,uCalmo);
#else
  if(tipo>.5) cor=vec3(1.,.52,.1)*(1.1+.9*acesa);
#endif
  float impulso=exp(-pow((t-fract(uTempo*(.10+.08*sorte)+sorte*17.)*1.4+.2)*16.,2.))*step(.72,sorte);
  vCor=cor*ponta*uLuz*(1.+impulso*7.);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`;
const fragmento = `in vec3 vCor; out vec4 cor; void main(){ cor=vec4(vCor,1.); }`;

function criar(geometria, uniformes, tunel) {
  const m = new ShaderMaterial({ glslVersion: GLSL3, vertexShader: vertice, fragmentShader: fragmento, uniforms: uniformes, defines: tunel ? { TUNEL: 1 } : {}, depthTest: false, depthWrite: false, transparent: true, blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneFactor });
  const l = new LineSegments(geometria, m);
  l.frustumCulled = false;
  return l;
}
function passos(g, n) {
  const p = new Float32Array(n * 6);
  for (let i = 0; i < n; i++) { p[i * 6] = i / n; p[i * 6 + 3] = (i + 1) / n; }
  g.setAttribute('position', new BufferAttribute(p, 3));
}

export function fiosDoCerebro(dados, { leve, aceso }) {
  const g = new InstancedBufferGeometry(), b = new InstancedInterleavedBuffer(dados, 14);
  passos(g, leve ? 16 : 26);
  for (let i = 0; i < 4; i++) g.setAttribute(`c${i}`, new InterleavedBufferAttribute(b, 3, i * 3, true));
  g.setAttribute('aFio', new InterleavedBufferAttribute(b, 2, 12, false));
  const total = dados.length / 14;
  g.instanceCount = leve ? Math.min(total, 7500) : total;
  return criar(g, { uTempo: { value: 0 }, uLuz: { value: leve ? 0.17 : 0.105 }, uEscala: { value: ESCALA }, uAceso: { value: aceso }, uAlgum: { value: 0 } }, false);
}

export function fiosDoTunel(acaso, fim, leve) {
  const n = leve ? 3800 : 9000, dados = [[], [], [], []], fio = [];
  for (let i = 0; i < n; i++) {
    const a = acaso() * 6.28319, r = 1.45 + acaso() ** 1.8 * 3.4, giro = 0.3 + acaso() * 0.5, z0 = 12 - acaso() * (22 - fim);
    for (let k = 0; k < 4; k++) { const A = a + k * giro * 0.4, q = r * (1 + 0.14 * Math.sin(A * 3 + z0 * 0.3 + k)); dados[k].push(Math.cos(A) * q * 1.2, Math.sin(A) * q * 0.95, z0 - k * 5.5); }
    fio.push(0, (acaso() * 1000) | 0);
  }
  for (let i = 0; i < 700; i++) { // o feixe que entrou contigo segue até ao projeto
    const w = () => (acaso() - 0.5) * 0.5, z0 = 12 - acaso() * (22 - fim), a = 3.9 + Math.sin(z0 * 0.09);
    for (let k = 0; k < 4; k++) { const A = 3.9 + Math.sin((z0 - k * 5) * 0.09) * 0.9; dados[k].push(Math.cos(A) * 1.75 + w(), Math.sin(A) * 1.45 + w() - (a > 9 ? 1 : 0), z0 - k * 5); }
    fio.push(0, 1000 + ((acaso() * 1000) | 0));
  }
  const g = new InstancedBufferGeometry();
  passos(g, leve ? 14 : 22);
  dados.forEach((d, k) => g.setAttribute(`c${k}`, new InstancedBufferAttribute(new Float32Array(d), 3)));
  g.setAttribute('aFio', new InstancedBufferAttribute(new Float32Array(fio), 2));
  g.instanceCount = n + 700;
  return criar(g, { uTempo: { value: 0 }, uLuz: { value: leve ? 0.42 : 0.3 }, uEscala: { value: 1 }, uCalmo: { value: 0 }, uTomA: { value: new Vector3(1, 0.5, 0.1) }, uTomB: { value: new Vector3(1, 0.3, 0.2) }, uAceso: { value: new Array(9).fill(0) }, uAlgum: { value: 0 } }, true);
}
