import { THREE, Q, aCada, cam, cena, renderer, tempo } from './base.js';
import { RUIDO_GLSL } from './ruido.js';

// Água com reflexo a sério: a cena é desenhada outra vez, vista de baixo
const espelhos = [];
const olho = new THREE.PerspectiveCamera();
const frustum = new THREE.Frustum();
const mvp = new THREE.Matrix4();

export function agua(geo, o) {
  const alvo = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: Q.msaa > 2 ? 2 : 0 });
  const ondas = Array.from({ length: 4 }, () => new THREE.Vector3(0, 0, -99));
  const m = new THREE.ShaderMaterial({
    transparent: Boolean(o.alfa),
    uniforms: {
      tR: { value: alvo.texture }, mR: { value: new THREE.Matrix4() }, t: { value: 0 },
      cor: { value: new THREE.Color(o.cor) }, sol: { value: o.sol }, corSol: { value: new THREE.Color(o.corSol ?? '#fff') },
      esc: { value: o.escala ?? 1 }, onda: { value: o.onda ?? 0.1 }, dist: { value: o.dist ?? 0.03 }, vel: { value: o.velocidade ?? 1 },
      chao: { value: o.alfa ? 1 : 0 }, on: { value: ondas }, extra: { value: 0 },
    },
    vertexShader: 'varying vec3 w;varying vec4 r;uniform mat4 mR;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;r=mR*p;gl_Position=projectionMatrix*viewMatrix*p;}',
    fragmentShader: `varying vec3 w;varying vec4 r;uniform sampler2D tR;uniform float t,esc,onda,dist,vel,chao,extra;uniform vec3 cor,sol,corSol,on[4];${RUIDO_GLSL}
float H(vec2 p){return fb(p*.9+vec2(t*.12,t*.07)*vel)*.65+fb(p*2.7-vec2(t*.2,-t*.1)*vel)*.35;}
void main(){vec3 V=normalize(cameraPosition-w);float d=length(cameraPosition-w);vec2 p=w.xz/esc;float e=max(.06,d*.0016/esc);
float a=H(p),b=H(p+vec2(e,0.)),c=H(p+vec2(0.,e));float k=onda*(exp(-d/(esc*42.))+.07);vec2 g=vec2(a-b,a-c)/e*k;
for(int i=0;i<4;i++){vec2 q=w.xz-on[i].xy;float l=length(q),s=t-on[i].z;if(s>0.&&s<7.){float fr=l-s*1.7;g+=q/max(l,.01)*sin(fr*7.)*exp(-fr*fr*1.6)*.16*(1.-s/7.)/(1.+l*.25);}}
vec3 n=normalize(vec3(g.x,1.,g.y));vec2 uv=r.xy/r.w+n.xz*dist;vec3 R=texture2D(tR,clamp(uv,.002,.998)).rgb;
float f=.02+.98*pow(1.-max(dot(n,V),0.),5.);vec3 c0=cor*(.85+.3*fb(w.xz/esc*.04));${o.fundo ?? ''}
vec3 h=normalize(V+sol);float s=pow(max(dot(n,h),0.),420.)*6.+pow(max(dot(n,h),0.),60.)*.12;
gl_FragColor=chao>.5?vec4(R,clamp(.05+f,0.,1.)*.62):vec4(mix(c0,R,clamp(f,0.,1.))+corSol*s,1.);}`,
  });
  const malha = new THREE.Mesh(geo, m);
  malha.position.set(o.x ?? 0, o.y, o.z ?? 0);
  malha.updateMatrixWorld();
  malha.geometry.computeBoundingBox();
  const zona = malha.geometry.boundingBox.clone().applyMatrix4(malha.matrixWorld);
  cena.add(malha);
  const e = { malha, alvo, m, zona, y: o.y, activo: true, perto: o.perto ?? Infinity };
  espelhos.push(e);
  aCada(() => { m.uniforms.t.value = tempo.t; });
  let k = 0;
  return { malha, m, espelho: e, onda(x, z) { ondas[k++ % 4].set(x, z, tempo.t); } };
}

export const tamanhoEspelhos = (w, h) => { for (const e of espelhos) e.alvo.setSize(Math.max(4, (w * Q.reflexo) | 0), Math.max(4, (h * Q.reflexo) | 0)); };

const R = new THREE.Matrix4();
const pos = new THREE.Vector3();
const frente = new THREE.Vector3();
const cima = new THREE.Vector3();
const meio = new THREE.Matrix4().set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1);
const plano = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);

export function desenharReflexos() {
  frustum.setFromProjectionMatrix(mvp.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
  for (const e of espelhos) {
    if (!e.activo || cam.position.y < e.y || !frustum.intersectsBox(e.zona)) { e.malha.visible = e.activo; continue; }
    if (e.perto < Infinity && e.zona.distanceToPoint(cam.position) > e.perto) { e.malha.visible = false; continue; }
    e.malha.visible = true;
    olho.copy(cam, false);
    pos.copy(cam.position);
    pos.y = 2 * e.y - pos.y;
    cam.getWorldDirection(frente);
    frente.y *= -1;
    cima.set(0, 1, 0).applyQuaternion(cam.quaternion);
    cima.y *= -1;
    cima.negate();
    olho.position.copy(pos);
    olho.up.copy(cima);
    olho.lookAt(pos.add(frente));
    olho.updateMatrixWorld();
    olho.projectionMatrix.copy(cam.projectionMatrix);
    olho.projectionMatrixInverse.copy(cam.projectionMatrixInverse);
    olho.matrixWorldInverse.copy(olho.matrixWorld).invert();
    olho.layers.set(0);
    e.m.uniforms.mR.value.copy(R.copy(meio)).multiply(olho.projectionMatrix).multiply(olho.matrixWorldInverse);
    const vis = espelhos.map((q) => q.malha.visible);
    for (const q of espelhos) q.malha.visible = false;
    plano.constant = -e.y + 0.02;
    renderer.clippingPlanes = [plano];
    renderer.setRenderTarget(e.alvo);
    renderer.clear();
    renderer.render(cena, olho);
    renderer.clippingPlanes = [];
    espelhos.forEach((q, i) => { q.malha.visible = vis[i]; });
  }
}
