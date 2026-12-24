import { THREE, Q, cam, cena, renderer } from './base.js';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { desenharReflexos, tamanhoEspelhos } from './agua.js';

// Tudo o que acontece à imagem depois de a cena ser desenhada:
// sombras de contacto, neblina, desfoque, brilho e cor.
export const ajustes = {
  exposicao: 1, sat: 1, contraste: 1, vinheta: 0.3, brilho: 0.12, limiar: 1,
  neblina: new THREE.Color('#b8c8d8'), corSol: new THREE.Color('#ffe2b0'), dirSol: new THREE.Vector3(0, 1, 0), dens: 0, altura: 200, base: 0,
  aoRaio: 1, ao: 1, abertura: 0, focoMin: 1, escuro: 0, tom: new THREE.Vector3(1, 1, 1),
};

const VS = 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
const COMUM = `varying vec2 u;uniform sampler2D tC,tD;uniform mat4 iP,P,iV;uniform vec3 cp;uniform vec2 res;
vec3 vp(vec2 q){q=(floor(q*res+.01)+.5)/res;float z=texture2D(tD,q).r;vec4 p=iP*vec4(vec3(q,z)*2.-1.,1.);return p.xyz/p.w;}
float ig(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}`;

const tela = new FullScreenQuad();
const res = new THREE.Vector2();
const comuns = {
  tC: { value: null }, tD: { value: null }, iP: { value: cam.projectionMatrixInverse }, P: { value: cam.projectionMatrix },
  iV: { value: cam.matrixWorld }, cp: { value: cam.position }, res: { value: res },
};
const passo = (fs, un = {}) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: COMUM + fs, uniforms: { ...comuns, ...un }, depthTest: false, depthWrite: false });
const correr = (m, alvo) => { tela.material = m; renderer.setRenderTarget(alvo); tela.render(renderer); };
const alvo = (o = {}) => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false, ...o });

let A; let AO; let AO2; let B; let D; let F0; let F1;
const desce = [];
const sobe = [];
let m;

export function prepararPos() {
  A = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: Q.msaa });
  A.depthTexture = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType);
  B = alvo();
  if (Q.ao) { AO = alvo(); AO2 = alvo(); }
  if (Q.desfoque && ajustes.abertura > 0) {
    D = alvo();
    F0 = alvo({ type: THREE.FloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
    F1 = F0.clone();
    F0.setSize(1, 1);
    F1.setSize(1, 1);
  }
  for (let i = 0; i < 5; i++) { desce.push(alvo()); sobe.push(alvo()); }
  const A_ = ajustes;
  m = {
    ao: passo(`uniform float raio;void main(){float z0=texture2D(tD,u).r;if(z0>=1.){gl_FragColor=vec4(1.);return;}vec3 p=vp(u);vec2 e=1./res;
vec3 a=vp(u+vec2(e.x,0.))-p,b=p-vp(u-vec2(e.x,0.)),c=vp(u+vec2(0.,e.y))-p,d=p-vp(u-vec2(0.,e.y));vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
float r=min(raio,-p.z*.12),o=0.,an=ig(gl_FragCoord.xy)*6.283;vec3 up=abs(n.z)<.9?vec3(0,0,1):vec3(1,0,0);vec3 T=normalize(cross(up,n)),W=cross(n,T);
for(int i=0;i<14;i++){float f=(float(i)+.5)/14.;float t=an+float(i)*2.39996;float z=1.-f*.95,q0=sqrt(1.-z*z);float l=mix(.08,1.,fract(float(i)*.618+.3));l*=l;vec3 q=p+n*r*.02+(T*cos(t)*q0+W*sin(t)*q0+n*z)*r*l;vec4 k=P*vec4(q,1.);vec2 v=k.xy/k.w*.5+.5;if(v.x<0.||v.x>1.||v.y<0.||v.y>1.)continue;float zz=vp(v).z;o+=step(q.z+r*.02,zz)*smoothstep(0.,1.,r/abs(p.z-zz));}
gl_FragColor=vec4(vec3(1.-o/14.),1.);}`, { raio: { value: A_.aoRaio } }),
    ao2: passo(`uniform sampler2D tA;void main(){float z=vp(u).z,s=0.,k=0.;for(int x=-2;x<=2;x++)for(int y=-2;y<=2;y++){vec2 q=u+vec2(x,y)*2./res;float g=max(0.,1.-abs(vp(q).z-z)/(abs(z)*.02+.02));s+=texture2D(tA,q).r*g;k+=g;}gl_FragColor=vec4(vec3(k>0.?s/k:1.),1.);}`, { tA: { value: AO?.texture } }),
    ar: passo(`uniform sampler2D tA;uniform vec3 neblina,corSol,dirSol;uniform float dens,altura,base,ao;
void main(){vec3 c=texture2D(tC,u).rgb;float z=texture2D(tD,u).r;if(z<1.){vec3 p=(iV*vec4(vp(u),1.)).xyz;vec3 d=p-cp;float L=length(d);d/=L;${Q.ao ? 'c*=mix(1.,texture2D(tA,u).r,ao);' : ''}
float b=1./altura,e=d.y*b;float t=abs(e)<1e-6?L:(1.-exp(clamp(-L*e,-60.,20.)))/e;float f=1.-exp(-dens*exp(-(cp.y-base)*b)*t);
c=mix(c,mix(neblina,corSol,pow(max(dot(d,dirSol),0.),6.)*.75),clamp(f,0.,1.));}gl_FragColor=vec4(min(c,vec3(40.)),1.);}`, {
      tA: { value: AO2?.texture }, neblina: { value: A_.neblina }, corSol: { value: A_.corSol }, dirSol: { value: A_.dirSol }, dens: { value: 0 }, altura: { value: 1 }, base: { value: 0 }, ao: { value: 1 },
    }),
    foco: passo('uniform sampler2D tF;uniform float v,mn;void main(){float s=1e5;for(int i=0;i<5;i++){vec2 q=vec2(.5,.46)+vec2(float(i-2)*.05,float((i*3)%5-2)*.03);s=min(s,-vp(q).z);}s=max(s,mn);float a=texture2D(tF,vec2(.5)).r;gl_FragColor=vec4(a>0.?mix(a,s,v):s);}', { tF: { value: null }, v: { value: 0.1 }, mn: { value: 1 } }),
    desf: passo(`uniform sampler2D tB,tF;uniform float ab;void main(){float foco=texture2D(tF,vec2(.5)).r;float z=-vp(u).z;float R=11.;float c0=min(abs(z-foco)/z*ab,R);vec3 s=texture2D(tB,u).rgb;float k=1.;float j=ig(gl_FragCoord.xy)*6.283;
for(int i=0;i<${Q.ao ? 36 : 20};i++){float r=sqrt((float(i)+.5)/${Q.ao ? 36 : 20}.)*R;float t=float(i)*2.39996+j;vec2 q=u+vec2(cos(t),sin(t))*r/1080.*vec2(res.y/res.x,1.);float zz=-vp(q).z;float cc=min(abs(zz-foco)/zz*ab,R);if(zz>z)cc=min(cc,c0*1.5);float g=smoothstep(r-1.5,r+1.5,cc);s+=texture2D(tB,q).rgb*g;k+=g;}gl_FragColor=vec4(s/k,1.);}`, { tB: { value: B.texture }, tF: { value: null }, ab: { value: 0 } }),
    claro: passo('uniform sampler2D tB;uniform float lim;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i%2,i/2)*2.-1.;vec3 a=texture2D(tB,u+o*px).rgb;float l=max(a.r,max(a.g,a.b));c+=min(a,vec3(12.))*smoothstep(lim*.8,lim*1.4,l);}gl_FragColor=vec4(c*.25,1.);}', { tB: { value: null }, lim: { value: 1 }, px: { value: new THREE.Vector2() } }),
    menor: passo('uniform sampler2D tB;uniform vec2 px;void main(){vec3 c=texture2D(tB,u).rgb*4.;for(int i=0;i<4;i++){vec2 o=vec2(i%2,i/2)*2.-1.;c+=texture2D(tB,u+o*px).rgb;}gl_FragColor=vec4(c/8.,1.);}', { tB: { value: null }, px: { value: new THREE.Vector2() } }),
    maior: passo('uniform sampler2D tB,tG;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i%2,i/2)*2.-1.;c+=texture2D(tG,u+o*px).rgb*2.;}c+=texture2D(tG,u+vec2(px.x*2.,0.)).rgb+texture2D(tG,u-vec2(px.x*2.,0.)).rgb+texture2D(tG,u+vec2(0.,px.y*2.)).rgb+texture2D(tG,u-vec2(0.,px.y*2.)).rgb;gl_FragColor=vec4(texture2D(tB,u).rgb+c/12.*.85,1.);}', { tB: { value: null }, tG: { value: null }, px: { value: new THREE.Vector2() } }),
    fim: passo(`uniform sampler2D tB,tG;uniform float ex,sat,ct,vi,br,esc;uniform vec3 tom;
vec3 aces(vec3 v){const mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);v=a*v;v=(v*(v+.0245786)-.000090537)/(v*(.983729*v+.432951)+.238081);return clamp(b*v,0.,1.);}
void main(){vec3 c=(texture2D(tB,u).rgb+texture2D(tG,u).rgb*br)*ex*tom;c=pow(aces(c),vec3(1./2.2));float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);c=mix(vec3(.5),c,ct);vec2 v=u-.5;c*=1.-dot(v,v)*vi;c*=1.-esc;c+=(ig(gl_FragCoord.xy)-.5)/255.;gl_FragColor=vec4(c,1.);}`, {
      tB: { value: null }, tG: { value: sobe[0].texture }, ex: { value: 1 }, sat: { value: 1 }, ct: { value: 1 }, vi: { value: 0 }, br: { value: 0 }, esc: { value: 0 }, tom: { value: A_.tom },
    }),
  };
}

export function tamanhoPos(w, h) {
  res.set(w, h);
  A.setSize(w, h);
  B.setSize(w, h);
  AO?.setSize(w >> 1, h >> 1);
  AO2?.setSize(w >> 1, h >> 1);
  D?.setSize(w, h);
  for (let i = 0; i < 5; i++) {
    const s = 2 ** (i + 1);
    desce[i].setSize(Math.max(2, (w / s) | 0), Math.max(2, (h / s) | 0));
    sobe[i].setSize(Math.max(2, (w / s) | 0), Math.max(2, (h / s) | 0));
  }
  tamanhoEspelhos(w, h);
}

export function desenhar(dt) {
  const a = ajustes;
  cam.updateMatrixWorld();
  desenharReflexos();
  renderer.setRenderTarget(A);
  renderer.clear();
  renderer.render(cena, cam);
  comuns.tC.value = A.texture;
  comuns.tD.value = A.depthTexture;
  if (Q.ao) { m.ao.uniforms.raio.value = a.aoRaio; correr(m.ao, AO); correr(m.ao2, AO2); }
  const u = m.ar.uniforms;
  for (const k of ['dens', 'altura', 'base', 'ao']) u[k].value = a[k];
  correr(m.ar, B);
  let final = B;
  if (D && a.abertura > 0) {
    m.foco.uniforms.tF.value = F0.texture;
    m.foco.uniforms.v.value = 1 - Math.exp(-dt * 5);
    m.foco.uniforms.mn.value = a.focoMin;
    correr(m.foco, F1);
    [F0, F1] = [F1, F0];
    m.desf.uniforms.tF.value = F0.texture;
    m.desf.uniforms.ab.value = a.abertura;
    correr(m.desf, D);
    final = D;
  }
  m.claro.uniforms.tB.value = final.texture;
  m.claro.uniforms.lim.value = a.limiar;
  m.claro.uniforms.px.value.set(1 / res.x, 1 / res.y);
  correr(m.claro, desce[0]);
  for (let i = 1; i < 5; i++) {
    m.menor.uniforms.tB.value = desce[i - 1].texture;
    m.menor.uniforms.px.value.set(1 / desce[i - 1].width, 1 / desce[i - 1].height);
    correr(m.menor, desce[i]);
  }
  let g = desce[4];
  for (let i = 3; i >= 0; i--) {
    m.maior.uniforms.tB.value = desce[i].texture;
    m.maior.uniforms.tG.value = g.texture;
    m.maior.uniforms.px.value.set(0.5 / g.width, 0.5 / g.height);
    correr(m.maior, sobe[i]);
    g = sobe[i];
  }
  const f = m.fim.uniforms;
  f.tB.value = final.texture;
  f.ex.value = a.exposicao;
  f.sat.value = a.sat;
  f.ct.value = a.contraste;
  f.vi.value = a.vinheta;
  f.br.value = a.brilho;
  f.esc.value = a.escuro;
  correr(m.fim, null);
}
