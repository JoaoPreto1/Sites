import { BufferAttribute, BufferGeometry, FrontSide, GLSL3, InstancedBufferAttribute, InstancedBufferGeometry, Mesh, ShaderMaterial, Vector2, Vector3 } from '/vendor/three.min.js';
import { caixas, caminho, destom } from './luz.glsl.js';

// O vidro dobra a imagem do que está atrás dele, guardada numa textura.
const vidroFrag = `
in vec3 vN; in vec3 vP; in float vCrista; in float vFoco;
uniform sampler2D uAtras; uniform vec2 uTam; uniform float uForca,uSuave; out vec4 cor;
${caixas}
void main(){
  vec3 V=normalize(-vP), N=normalize(vN); 
#ifdef TUNEL
  if(dot(N,V)<0.) N=-N;
#endif
  float nv=clamp(dot(N,V),0.,1.), b=1.-nv; vec2 uv=gl_FragCoord.xy/uTam, d=-N.xy*vec2(uTam.y/uTam.x,1.)*uForca*(.45+b);
  vec3 c=vec3(texture(uAtras,uv+d*.95,uSuave).r,texture(uAtras,uv+d,uSuave).g,texture(uAtras,uv+d*1.06,uSuave).b);
  c*=mix(vec3(1.),vec3(1.,.80,.50),clamp(b*b*1.1+(1.-vCrista)*.55,0.,1.));
  c=mix(c,c*vec3(.95,.22,.20)+vec3(.12,0.,.02),vFoco*.82);
  c*=1.-.42*smoothstep(.55,1.,b);
  vec3 r=reflect(-V,N); float f=.10+.9*pow(b,4.);
  cor=vec4(c+estudio(r)*(.28+.75*f)+vec3(1.,.86,.55)*pow(b,6.)*.25,1.);
}`;
const uniformesVidro = (forca) => ({ uAtras: { value: null }, uTam: { value: new Vector2(1, 1) }, uForca: { value: forca }, uFoco: { value: new Vector3() }, uCheio: { value: 0 }, uSuave: { value: 1.1 }, uEscala: { value: 1 } });

export function materialVidro(escala) {
  const u = uniformesVidro(0.058);
  u.uEscala.value = escala;
  return new ShaderMaterial({
    glslVersion: GLSL3, uniforms: u, side: FrontSide, fragmentShader: vidroFrag,
    vertexShader: `in vec4 aInfo; uniform float uEscala,uCheio; uniform vec3 uFoco; out vec3 vN,vP; out float vCrista,vFoco;
    void main(){ vec3 p=position.xyz*uEscala; vCrista=aInfo.x/255.; vec3 q=(p-uFoco)/vec3(.34,.24,.42); vFoco=uCheio*smoothstep(1.,.45,length(q)); vec4 m=modelViewMatrix*vec4(p,1.); vP=m.xyz; vN=normalMatrix*normal.xyz; gl_Position=projectionMatrix*m; }`,
  });
}

// Líquidos, glóbulos e ponte: cor lisa e brilhante
const lisoFrag = (corpo) => `${corpo ? 'in float vZ; ' : ''}in vec3 vN; in vec3 vP; in vec3 vCor; out vec4 cor; uniform float uTom; ${caixas} ${destom}
void main(){ vec3 V=normalize(-vP), N=normalize(vN); if(dot(N,V)<0.) N=-N; float b=1.-max(dot(N,V),0.); float l=.62+.38*dot(N,normalize(vec3(.3,.9,.45)));
vec3 c=vCor*l*1.15+vCor*pow(b,2.)*.35+estudio(reflect(-V,N))*(.3+.5*pow(b,3.)); ${corpo} cor=vec4(uTom>.5?destom(c):c,1.); }`;

export function materialVasos(tunel) {
  return new ShaderMaterial({
    glslVersion: GLSL3, uniforms: { uTempo: { value: 0 }, uTom: { value: 0 } }, defines: tunel ? { TUNEL: 1 } : {},
    vertexShader: `in vec2 aTubo; uniform float uTempo; out vec3 vN,vP,vCor; out float vZ; ${caminho}
    void main(){ vec3 p=position; vZ=p.z;
    #ifdef TUNEL
    p.xy+=curva(p.z);
    #endif
    float onda=pow(.5+.5*sin(aTubo.y*3.-uTempo*2.4),6.); vCor=mix(vec3(.80,.0,.22),vec3(.37,.08,.76),step(.5,aTubo.x))+onda*vec3(.2,.1,.06);
    vec4 m=modelViewMatrix*vec4(p,1.); vP=m.xyz; vN=normalMatrix*normal; gl_Position=projectionMatrix*m; }`,
    fragmentShader: lisoFrag(tunel ? 'c=mix(c,vec3(1.,.76,.1),max(smoothstep(8.,34.,-vP.z),smoothstep(-26.,-35.,vZ)));' : ''),
  });
}

export function tuboDeVidro(fim, leve) {
  const nz = leve ? 260 : 460, na = leve ? 72 : 112, p = new Float32Array((nz + 1) * (na + 1) * 3), ind = new Uint32Array(nz * na * 6);
  let v = 0, q = 0;
  for (let i = 0; i <= nz; i++) for (let j = 0; j <= na; j++) {
    p[v++] = (j / na) * 6.28319; p[v++] = 0; p[v++] = 12 + (i / nz) * (fim - 24);
    if (i < nz && j < na) { const k = i * (na + 1) + j; ind.set([k, k + 1, k + na + 1, k + 1, k + na + 2, k + na + 1], q); q += 6; }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(p, 3)); g.setIndex(new BufferAttribute(ind, 1));
  const m = new Mesh(g, new ShaderMaterial({
    glslVersion: GLSL3, uniforms: uniformesVidro(0.11), defines: { TUNEL: 1 }, side: 2, fragmentShader: vidroFrag,
    vertexShader: `out vec3 vN,vP; out float vCrista,vFoco; ${caminho}
    float raio(float a,float z){ return 2.25*(1.+.085*(.55*sin(a*3.+z*.7)+.4*sin(a*5.-z*1.3+1.)+.6*sin(z*2.1+sin(a*2.)*1.3)+.2*sin(a*9.+z*3.))); }
    vec3 em(float a,float z){ float r=raio(a,z); return vec3(vec2(cos(a),sin(a))*r+curva(z),z); }
    void main(){ float a=position.x,z=position.z; vec3 p=em(a,z), n=normalize(cross(em(a+.02,z)-p,em(a,z+.03)-p)); vCrista=.9; vFoco=0.; vec4 m=modelViewMatrix*vec4(p,1.); vP=m.xyz; vN=normalMatrix*n; gl_Position=projectionMatrix*m; }`,
  }));
  m.frustumCulled = false;
  return m;
}

// Glóbulos vermelhos: um disco mais fino ao meio, repetido
export function globulos(acaso, fim, leve) {
  const perfil = [], N = 14, L = 22;
  const alto = (r) => 0.375 * Math.sqrt(Math.max(0, 1 - r * r)) * (0.2 + 2 * r * r - 1.12 * r ** 4);
  for (let i = 0; i <= N; i++) perfil.push([i / N, -alto(i / N)]);
  for (let i = N - 1; i >= 0; i--) perfil.push([i / N, alto(i / N)]);
  const p = [], ind = [], M = perfil.length;
  for (let i = 0; i < M; i++) for (let j = 0; j <= L; j++) { const a = (j / L) * 6.28319; p.push(perfil[i][0] * Math.cos(a), perfil[i][1], perfil[i][0] * Math.sin(a)); if (i < M - 1 && j < L) { const k = i * (L + 1) + j; ind.push(k, k + 1, k + L + 1, k + 1, k + L + 2, k + L + 1); } }
  const base = new BufferGeometry(); base.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); base.setIndex(ind); base.computeVertexNormals();
  const g = new InstancedBufferGeometry(); g.index = base.index; g.setAttribute('position', base.attributes.position); g.setAttribute('normal', base.attributes.normal);
  const n = leve ? 110 : 240, a = new Float32Array(n * 4), e = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) { const t = acaso() * 6.28319, r = 0.75 + Math.sqrt(acaso()) * 0.95; a.set([Math.cos(t) * r, Math.sin(t) * r, acaso() * (fim - 22), 0.09 + 0.09 * acaso()], i * 4); e.set([acaso() * 6, acaso() * 6, acaso() * 2 - 1, 0.35 + acaso() * 0.6], i * 4); }
  g.setAttribute('aPos', new InstancedBufferAttribute(a, 4)); g.setAttribute('aGiro', new InstancedBufferAttribute(e, 4)); g.instanceCount = n;
  const m = new Mesh(g, new ShaderMaterial({
    glslVersion: GLSL3, uniforms: { uTempo: { value: 0 }, uTom: { value: 0 }, uFim: { value: fim }, uEstreito: { value: 0 } },
    vertexShader: `in vec4 aPos,aGiro; uniform float uTempo,uFim,uEstreito; out vec3 vN,vP,vCor; ${caminho}
    mat3 rot(vec2 a){ float c=cos(a.x),s=sin(a.x),C=cos(a.y),S=sin(a.y); return mat3(1.,0.,0.,0.,c,s,0.,-s,c)*mat3(C,0.,-S,0.,1.,0.,S,0.,C); }
    void main(){ mat3 r=rot(aGiro.xy+uTempo*aGiro.z*.5); float L=-(uFim-22.); float z=6.-mod(-aPos.z+uTempo*aGiro.w,L);
    vec2 c=aPos.xy; float perto=smoothstep(uFim+7.,uFim+2.,z); c.x=mix(c.x,c.x*.5+.25,perto); c.y=mix(c.y,-1.05-.3*abs(c.y),perto); // junto ao projeto passam por baixo
    vec3 p=r*position*aPos.w*(1.-uEstreito*perto)+vec3(c+curva(z),z); vCor=vec3(.86,.02,.2); vec4 m=modelViewMatrix*vec4(p,1.); vP=m.xyz; vN=normalMatrix*(r*normal); gl_Position=projectionMatrix*m; }`,
    fragmentShader: lisoFrag(''),
  }));
  m.frustumCulled = false;
  return m;
}

export function materialLiso(cor) {
  return new ShaderMaterial({
    glslVersion: GLSL3, uniforms: { uCor: { value: cor }, uTom: { value: 0 } }, side: 2,
    vertexShader: `uniform vec3 uCor; out vec3 vN,vP,vCor; void main(){ vCor=uCor; vec4 m=modelViewMatrix*vec4(position,1.); vP=m.xyz; vN=normalMatrix*normal; gl_Position=projectionMatrix*m; }`,
    fragmentShader: lisoFrag(''),
  });
}
