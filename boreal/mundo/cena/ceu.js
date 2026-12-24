import { THREE, CALMO, Q, aCada, cena, nivel, renderer, tempo } from '../motor/base.js';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { RUIDO_GLSL } from '../motor/ruido.js';

// A aurora é cara de calcular. Por isso é pintada à parte, num mapa pequeno do céu,
// e só depois esticada: o ecrã e o reflexo no lago usam a mesma pintura.
export const ceu = { vento: 1, alvoVento: 1, giro: 0, velGiro: CALMO ? 0 : 0.0006, alvoGiro: CALMO ? 0 : 0.0006 };

export function fazerCeu() {
  const [w, h, passos, cada] = { leve: [768, 224, 26, 3], media: [1280, 384, 40, 2], alta: [2048, 576, 64, 2] }[nivel];
  const alvo = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthBuffer: false, wrapS: THREE.RepeatWrapping });
  const pinta = new FullScreenQuad(new THREE.ShaderMaterial({
    depthTest: false, depthWrite: false,
    uniforms: { t: { value: 0 }, v: { value: 1 } },
    vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: `varying vec2 u;uniform float t,v;${RUIDO_GLSL}
float cort(vec2 p){p.x+=t*.021;float w=vn(p*.55+3.+t*.012)*2.6+vn(p*1.5-t*.03)*.7;float a=p.y*1.05+w*1.5-p.x*.38;float s=abs(fract(a*.31)-.5)*2.;
float f=exp(-s*s*150./v)*(.35+.65*vn(vec2(p.x*.8,a*.2+t*.05)));f+=exp(-abs(s-.1)*13.)*.16;return f*(.5+.8*vn(p*vec2(7.,2.)+a+vec2(t*.35,0.)));}
void main(){float A=(u.x-.5)*6.28318,E=u.y*u.y*1.5708;vec3 n=vec3(cos(A)*cos(E),sin(E),sin(A)*cos(E));vec3 au=vec3(0.);
if(n.y>.02){for(int i=0;i<${passos};i++){float k=(float(i)+.5)/${passos}.;float H=1.+k*1.25;vec2 p=n.xz/(n.y+.07)*H;float f=cort(p);
vec3 co=mix(vec3(.10,1.,.42),vec3(.10,.62,.75),smoothstep(.12,.45,k));co=mix(co,vec3(.62,.16,.72),smoothstep(.35,.95,k)*min(1.,.7+v*.3));au+=co*f*exp(-k*(3.2-.5*v))*smoothstep(0.,.05,k);}au*=5.88/${passos}.*smoothstep(.02,.2,n.y)*(.4+.6*v);}
gl_FragColor=vec4(au,1.);}`,
  }));
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false,
    uniforms: { tA: { value: alvo.texture }, g: { value: 0 }, cad: { value: new THREE.Vector4(0, 1, 0, 9) }, cad2: { value: new THREE.Vector3(1, 0, 0) } },
    vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);gl_Position.z=gl_Position.w;}',
    fragmentShader: `varying vec3 d;uniform sampler2D tA;uniform float g;uniform vec4 cad;uniform vec3 cad2;
float h33(vec3 p){p=fract(p*vec3(443.897,441.423,437.195));p+=dot(p,p.yzx+19.19);return fract((p.x+p.y)*p.z);}
void main(){vec3 n=normalize(d);float y=max(n.y,0.);vec3 c=mix(vec3(.030,.062,.088),vec3(.006,.012,.034),pow(y,.45));
c+=texture2D(tA,vec2(atan(n.z,n.x)/6.28318+.5,sqrt(asin(clamp(n.y,0.,1.))/1.5708))).rgb;
vec3 k=normalize(vec3(-.08,.9,-.42));vec3 e=n*cos(g)+cross(k,n)*sin(g)+k*dot(k,n)*(1.-cos(g));
vec3 q=floor(e*230.);float s=h33(q);vec3 o=fract(e*230.)-.5;float st=step(.9965,s)*exp(-dot(o,o)*26.)*(.6+2.6*fract(s*913.));
vec3 q2=floor(e*95.);float s2=h33(q2+7.);vec3 o2=fract(e*95.)-.5;st+=step(.9982,s2)*exp(-dot(o2,o2)*110.)*7.;
st+=smoothstep(.99996,1.,dot(n,k))*5.;c+=vec3(.85,.92,1.)*st*smoothstep(0.,.25,n.y);
if(cad.w<1.){vec3 a=cad.xyz;float p=dot(n-a,cad2);float l=length(n-a-cad2*p);float f=cad.w*.55;c+=vec3(1.2,1.4,1.6)*smoothstep(.0022,0.,l)*smoothstep(f-.16,f,p)*step(p,f)*(1.-cad.w);}
gl_FragColor=vec4(c,1.);}`,
  });
  const esfera = new THREE.Mesh(new THREE.SphereGeometry(100, 48, 24), mat);
  esfera.frustumCulled = false;
  esfera.renderOrder = 10;
  cena.add(esfera);
  let i = 0; let espera = 6;
  aCada((dt) => {
    ceu.vento += (ceu.alvoVento - ceu.vento) * Math.min(1, dt * 0.8);
    ceu.velGiro += (ceu.alvoGiro - ceu.velGiro) * Math.min(1, dt * 1.5);
    ceu.giro += ceu.velGiro * dt * 6;
    mat.uniforms.g.value = ceu.giro;
    if (i++ % cada === 0) {
      pinta.material.uniforms.t.value = tempo.t + 40;
      pinta.material.uniforms.v.value = ceu.vento;
      renderer.setRenderTarget(alvo);
      pinta.render(renderer);
    }
    // de vez em quando, uma estrela cadente
    const c = mat.uniforms.cad.value;
    if (c.w < 1) c.w += dt * 1.3;
    espera -= dt;
    if (espera < 0 && !CALMO) {
      espera = 9 + Math.random() * 16;
      const a = -2.4 + Math.random() * 1.7; const e = 0.5 + Math.random() * 0.4;
      const p = new THREE.Vector3(Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e));
      c.set(p.x, p.y, p.z, 0);
      const v = new THREE.Vector3(Math.random() - 0.5, -0.5, Math.random() - 0.5);
      mat.uniforms.cad2.value.copy(v.addScaledVector(p, -v.dot(p)).normalize());
    }
  });
  return esfera;
}
void Q;
