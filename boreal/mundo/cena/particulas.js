import { THREE, CALMO, Q, aCada, cam, cena, renderer, tempo } from '../motor/base.js';
import { RUIDO_GLSL } from '../motor/ruido.js';

const pontos = (n, vs, fs, un, mistura = THREE.AdditiveBlending) => {
  const g = new THREE.BufferGeometry();
  const a = new Float32Array(n * 3);
  for (let i = 0; i < a.length; i++) a[i] = Math.random();
  g.setAttribute('position', new THREE.BufferAttribute(a, 3));
  const m = new THREE.ShaderMaterial({ uniforms: { t: { value: 0 }, alt: { value: 900 }, ...un }, vertexShader: vs, fragmentShader: fs, transparent: true, depthWrite: false, blending: mistura });
  const p = new THREE.Points(g, m);
  p.frustumCulled = false;
  p.layers.set(1);
  p.renderOrder = 12;
  cena.add(p);
  aCada(() => { m.uniforms.t.value = tempo.t; m.uniforms.alt.value = renderer.domElement.height; });
  return p;
};

// Neve a cair numa caixa que anda sempre com quem vê
export function nevar() {
  const n = CALMO ? 250 : Math.round(2600 * Q.detalhe);
  return pontos(n, `uniform float t,alt;varying float v;void main(){vec3 q=position*vec3(44.,24.,44.);q.y-=t*(.55+position.x*.5);q.x+=sin(t*.5+position.z*40.)*.7+t*.25;q.z+=cos(t*.4+position.x*50.)*.6;
q=mod(q-cameraPosition,vec3(44.,24.,44.))-vec3(22.,12.,22.);vec4 p=viewMatrix*vec4(q+cameraPosition,1.);float d=-p.z;v=smoothstep(.5,2.,d)*(1.-smoothstep(14.,22.,length(q)));gl_PointSize=clamp((.022+.02*position.y)*alt/max(d,.1),1.,14.);gl_Position=projectionMatrix*p;}`,
  'varying float v;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(.5,.62,.7)*v*smoothstep(.5,.15,r),1.);}', {});
}

export function fogo(x, y, z) {
  const forca = { value: 1 };
  const m = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    uniforms: { t: { value: 0 }, f: forca },
    vertexShader: 'varying vec2 u;uniform float f;void main(){u=uv;vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);vec3 c=(modelMatrix*vec4(0.,0.,0.,1.)).xyz;vec3 d=normalize(vec3(cameraPosition.x-c.x,0.,cameraPosition.z-c.z));vec3 l=vec3(d.z,0.,-d.x);float a=.75+.45*f;gl_Position=projectionMatrix*viewMatrix*vec4(c+l*position.x*(.8+.25*f)+vec3(0.,(position.y+.5)*1.5*a,0.)+d*.12,1.);}',
    fragmentShader: `varying vec2 u;uniform float t,f;${RUIDO_GLSL}
void main(){vec2 p=vec2((u.x-.5)*2.,u.y);p.x+=(vn(vec2(p.x*1.5,p.y*2.-t*1.6))-.5)*.7*p.y;float n=fb(vec2(p.x*3.,p.y*2.2-t*2.3))*.65+fb(vec2(p.x*7.+4.,p.y*4.5-t*3.6))*.35;
float w=(1.-p.y)*(.35+.4*smoothstep(0.,.2,p.y));float k=smoothstep(0.,.42,w*1.35-abs(p.x)*.85+(n-.52)*(.35+p.y*1.4));k*=smoothstep(0.,.06,p.y)*smoothstep(1.,.75,p.y);
vec3 c=mix(vec3(1.4,.22,.03),vec3(3.6,1.5,.32),smoothstep(.15,.7,k));c=mix(c,vec3(4.2,2.8,1.2),smoothstep(.7,1.,k)*(1.-p.y));gl_FragColor=vec4(c*k*(.5+.3*f),1.);}`,
  });
  const chama = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 1), m);
  chama.position.set(x, y, z);
  chama.frustumCulled = false;
  chama.renderOrder = 11;
  cena.add(chama);
  aCada(() => { m.uniforms.t.value = tempo.t; });
  const faiscas = pontos(90, `uniform float t,alt,f;uniform vec3 c;varying float v;void main(){float k=fract(position.x+t*(.16+position.y*.2));float a=position.z*40.;vec3 q=c+vec3(sin(a+k*5.)*(.12+k*.5),k*(1.6+2.4*f),cos(a*1.3+k*4.)*(.12+k*.5));vec4 p=viewMatrix*vec4(q,1.);v=(1.-k)*step(position.y,.3+.6*f)*(.6+.4*sin(t*20.+a));gl_PointSize=clamp(.026*alt/-p.z,1.,9.);gl_Position=projectionMatrix*p;}`,
    'varying float v;void main(){gl_FragColor=vec4(vec3(5.,1.9,.5)*v*smoothstep(.5,.1,length(gl_PointCoord-.5)),1.);}', { c: { value: new THREE.Vector3(x, y + 0.2, z) }, f: forca });
  return { forca, faiscas };
}

export function fumo(c) {
  return pontos(26, 'uniform float t,alt;uniform vec3 c;varying float v;void main(){float k=fract(position.x+t*.05);vec3 q=c+vec3(k*k*5.+sin(t*.4+position.y*20.)*.2,k*6.5,sin(position.z*20.+k*3.)*.6*k);vec4 p=viewMatrix*vec4(q,1.);v=smoothstep(0.,.1,k)*(1.-k);gl_PointSize=clamp((.7+k*3.4)*alt*.9/-p.z,1.,420.);gl_Position=projectionMatrix*p;}',
    'varying float v;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(.16,.2,.24,v*.13*smoothstep(.5,0.,r));}', { c: { value: c } }, THREE.NormalBlending);
}

// Uma rajada de neve que se solta de um sítio
export function rajadas() {
  const o = { value: new THREE.Vector3(0, -99, 0) }; const s = { value: -99 };
  pontos(1100, 'uniform float t,alt,s;uniform vec3 o;varying float v;void main(){float k=(t-s)*(.7+position.x*.5);float a=position.z*6.283;float r=sqrt(position.y)*1.5;vec3 q=o+vec3(cos(a)*r,position.x*5.-k*k*1.6,sin(a)*r);vec4 p=viewMatrix*vec4(q,1.);v=step(0.,k)*smoothstep(3.2,1.2,k);gl_PointSize=clamp((.012+.035*position.y*position.x)*alt/-p.z,1.,9.);gl_Position=projectionMatrix*p;}',
    'varying float v;void main(){gl_FragColor=vec4(.75,.84,.92,v*.75*smoothstep(.5,.2,length(gl_PointCoord-.5)));}', { o, s }, THREE.NormalBlending);
  return (x, y, z) => { o.value.set(x, y, z); s.value = tempo.t; };
}
void cam;
