// A Lua em WebGL: crateras e mares desenhados no shader (sem texturas para descarregar)
// e a luz do Sol a vir do lado certo para a fase do dia. Recebe o three.js de fora para servir
// tanto ao site (vendor) como ao script que gera as imagens de reserva.

const VERT = `varying vec3 vp;varying vec3 wn;
void main(){vp=normalize(position);wn=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;

const FRAG = `uniform vec3 L;varying vec3 vp;varying vec3 wn;
vec3 h3(vec3 p){p=vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6)));return fract(sin(p)*43758.5453);}
float hs(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),f.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),f.x),mix(hs(i+vec3(0,1,1)),hs(i+1.),f.x),f.y),f.z);}
float fbm(vec3 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=n3(p)*a;p*=2.03;a*=.5;}return s;}
vec2 worley(vec3 p){vec3 i=floor(p),f=fract(p);float d=9.;float id=0.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){vec3 g=vec3(x,y,z);vec3 o=h3(i+g);float l=length(g+o*.8+.1-f);if(l<d){d=l;id=o.x;}}return vec2(d,id);}
float crater(vec3 p,float sc,float keep){vec2 w=worley(p*sc);float r=w.y>keep?.02:.12+.16*fract(w.y*7.3);float x=w.x/r;return x<1.?(x*x-1.)*.7:.22*exp(-pow((x-1.)*7.,2.));}
float H(vec3 p){return crater(p,2.4,.4)*.8+crater(p+3.,5.5,.5)*.32+crater(p+7.,12.,.6)*.12+crater(p+11.,26.,.7)*.045+fbm(p*9.)*.14;}
void main(){vec3 n=normalize(vp);vec3 t1=normalize(cross(n,vec3(0,1,.013)));vec3 t2=cross(n,t1);float e=.003;
 float h=H(n),hx=H(normalize(n+t1*e)),hy=H(normalize(n+t2*e));
 vec3 bn=normalize(n-(t1*(hx-h)+t2*(hy-h))/e*.016);
 vec3 wb=normalize(wn+(bn-n));
 float maria=smoothstep(.5,.66,fbm(n*1.3+vec3(2.,0.,1.))*.75+n3(n*3.1)*.25);
 float rays=pow(max(0.,1.-length(n-normalize(vec3(-.3,-.6,.75)))*1.6),3.)*.25;
 float alb=mix(.86,.36,maria)*(.9+.2*fbm(n*22.))+rays;
 float d=max(dot(wb,L),0.);
 float term=smoothstep(-.06,.22,dot(wn,L));
 float rim=pow(1.-max(dot(wn,vec3(0,0,1)),0.),3.)*.06;
 vec3 col=vec3(alb)*vec3(1.,.985,.95)*pow(d,.85)*1.12*term+vec3(.085,.088,.095)*(1.-term)+rim*term;
 gl_FragColor=vec4(col,1.);}`;

// Direção da luz para a fase: ângulo 0 é lua nova (Sol atrás da Lua), π é lua cheia (Sol atrás de nós)
export const lightFor = (THREE, angle) => new THREE.Vector3(Math.sin(angle), 0.12, -Math.cos(angle)).normalize();

export function createMoon(THREE, { canvas, angle, detail = 128, dpr = Math.min(devicePixelRatio, 2) }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(dpr);
  renderer.setClearColor(0x000000, 0);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 50);
  camera.position.set(0, 0, 9.4);
  const material = new THREE.ShaderMaterial({ uniforms: { L: { value: lightFor(THREE, angle) } }, vertexShader: VERT, fragmentShader: FRAG });
  const moon = new THREE.Mesh(new THREE.SphereGeometry(2, detail, Math.round(detail * 0.75)), material);
  moon.rotation.set(0.22, -0.5, 0);
  scene.add(moon);

  const size = () => {
    const w = canvas.clientWidth || canvas.width;
    const h = canvas.clientHeight || canvas.height;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  size();

  return {
    moon,
    size,
    render() {
      renderer.render(scene, camera);
    },
    dispose() {
      moon.geometry.dispose();
      material.dispose();
      renderer.dispose();
    },
  };
}
