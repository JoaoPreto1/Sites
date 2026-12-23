// Pedaços de shader partilhados. As cores são as do ecrã, sem conversões.
export const caixas = `
float caixa(vec3 r, vec3 d, vec3 c, vec2 t){ float k=dot(r,d); if(k<=0.) return 0.; vec3 u=normalize(cross(c,d)), v=cross(d,u); vec2 p=abs(vec2(dot(r,u),dot(r,v))/k); vec2 s=smoothstep(t+.07,t-.07,p); return s.x*s.y; }
float estudio(vec3 r){ return caixa(r,normalize(vec3(.25,1.,.35)),vec3(0.,0.,1.),vec2(.75,.28))+.8*caixa(r,normalize(vec3(-1.,.25,.55)),vec3(0.,1.,0.),vec2(.12,.9))+.55*caixa(r,normalize(vec3(1.,.1,.35)),vec3(0.,1.,0.),vec2(.1,.8)); }`;
export const caminho = `vec2 curva(float z){ return vec2(sin(z*.11)*1.7, sin(z*.073+1.)*1.); }`;
export const curva = (z) => [Math.sin(z * 0.11) * 1.7, Math.sin(z * 0.073 + 1) * 1];
// Os fios passam por uma curva de tom no fim. O que não é fio desfaz-na antes, para manter a cor.
export const destom = `vec3 destom(vec3 c){ return -log(1.-min(c,vec3(.985)))/1.35; }`;
