import * as THREE from 'three';
import { SALAS, salaEm } from './mapa.js';
import { R, semear, tela } from './util.js';

// Nevoeiro rasteiro, pó no ar, marcas nas paredes, trovoada e um vulto que só existe durante o relâmpago
const riscar = (g, x, y, t, tam, cor) => { g.fillStyle = cor; g.font = `${tam}px Bodoni, serif`; for (const c of t) { g.save(); g.translate(x + R(-3, 3), y + R(-6, 6)); g.rotate(R(-0.12, 0.12)); g.fillText(c, 0, 0); g.restore(); if (R() < 0.35) g.fillRect(x + tam * 0.2, y, R(1.5, 4), R(20, 110)); x += g.measureText(c).width * R(0.95, 1.08); } };
const mao = (g, x, y, e, arrasta) => { g.save(); g.translate(x, y); g.scale(e, e); g.rotate(R(-0.4, 0.4)); g.fillStyle = 'rgba(52,7,5,.8)'; g.beginPath(); g.ellipse(0, 0, 26, 32, 0, 0, 7); g.fill(); for (let i = 0; i < 5; i++) { const a = -0.75 + i * 0.36, l = i ? 74 - Math.abs(i - 2.4) * 9 : 48; g.save(); g.rotate(a); g.beginPath(); g.ellipse(0, -28 - l / 2, 7.5, l / 2, 0, 0, 7); g.fill(); g.restore(); } const d = g.createLinearGradient(0, 0, 0, arrasta); d.addColorStop(0, 'rgba(52,7,5,.7)'); d.addColorStop(1, 'rgba(52,7,5,0)'); g.fillStyle = d; for (let i = -2; i < 3; i++) g.fillRect(i * 11 - 4, 10, 7, arrasta * R(0.6, 1)); g.restore(); };
const MARCAS = [
  // x, y, z, rotação, largura, altura, desenho
  [7.02, 1.6, -15.8, Math.PI / 2, 1.9, 1.3, (g) => { for (let i = 0; i < 5; i++) mao(g, 90 + i * 85, 130 + R(-40, 60), R(0.75, 1.05), R(120, 260)); }],
  [8.98, 1.5, -15.6, -Math.PI / 2, 2, 1, (g) => riscar(g, 20, 150, 'não corras', 84, 'rgba(48,8,6,.85)')],
  [3.02, 1.9, -25.6, Math.PI / 2, 3, 1.5, (g) => { riscar(g, 20, 110, 'ela canta quando', 58, 'rgba(20,14,12,.85)'); riscar(g, 40, 210, 'apagas a luz', 66, 'rgba(48,8,6,.85)'); }],
  [17, 1.8, -11.98, 0, 2.6, 1.3, (g) => { riscar(g, 20, 130, 'treze à mesa', 78, 'rgba(48,8,6,.85)'); mao(g, 430, 170, 0.7, 180); }],
  [11.02, 1.75, -17.9, Math.PI / 2, 2.4, 1.6, (g) => { g.strokeStyle = 'rgba(200,190,170,.75)'; g.lineWidth = 6; for (let i = 0; i < 6; i++) { const x = 50 + i * 80, h = i === 4 ? 210 : 95; g.beginPath(); g.arc(x, 330 - h, 17, 0, 7); g.moveTo(x, 347 - h); g.lineTo(x, 300); g.moveTo(x - 26, 380 - h * 1); g.lineTo(x + 26, 370 - h); g.moveTo(x, 300); g.lineTo(x - 16, 340); g.moveTo(x, 300); g.lineTo(x + 16, 340); g.stroke(); if (i === 4) { g.fillStyle = 'rgba(48,8,6,.9)'; g.beginPath(); g.arc(x, 330 - h, 17, 0, 7); g.fill(); } } }],
  [-1.6, 1.7, 6.98, Math.PI, 2.6, 1.2, (g) => { g.strokeStyle = 'rgba(20,14,12,.8)'; g.lineWidth = 4; for (let k = 0; k < 9; k++) for (let i = 0; i < 5; i++) { const x = 40 + (k % 5) * 92, y = 40 + ((k / 5) | 0) * 90; g.beginPath(); if (i < 4) { g.moveTo(x + i * 14, y); g.lineTo(x + i * 14 + R(-4, 4), y + 60); } else { g.moveTo(x - 8, y + 48); g.lineTo(x + 52, y + 10); } g.stroke(); } }],
  [28.98, 1.7, -17.4, -Math.PI / 2, 3, 1.4, (g) => { riscar(g, 20, 130, 'um deles', 72, 'rgba(48,8,6,.85)'); riscar(g, 60, 220, 'respira', 72, 'rgba(48,8,6,.85)'); }],
  [22.4, 1.9, -31.98, 0, 2.8, 1.5, (g) => { for (let i = 0; i < 5; i++) riscar(g, 20 + R(60), 60 + i * 52, 'Inês Inês Inês', 44, i === 4 ? 'rgba(48,8,6,.9)' : 'rgba(20,14,12,.8)'); }],
  [18.98, 1.6, -25.2, -Math.PI / 2, 2.8, 1.4, (g) => riscar(g, 20, 160, 'olha outra vez', 78, 'rgba(48,8,6,.85)')],
];

export class Ambiente {
  constructor(cena, { lua, ceu, som, qualidade, reduzir, vulto }) {
    Object.assign(this, { lua, ceu, som, reduzir, vulto, base: lua.intensity, prox: 14, fase: -1 }); semear(91);
    for (const [x, y, z, ry, w, h, pinta] of MARCAS) { const t = new THREE.CanvasTexture(tela(512, Math.round((512 * h) / w), pinta)); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.55, polygonOffset: true, polygonOffsetFactor: -2 })); m.position.set(x, y, z); m.rotation.y = ry; m.translateZ(0.012); m.receiveShadow = true; cena.add(m); }
    this.u = { t: { value: 0 }, vela: { value: new THREE.Vector3() }, luz: { value: 0 }, raio: { value: 0 } };
    if (qualidade !== 'baixa') {
      const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: this.u, vertexShader: 'varying vec3 p;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
        fragmentShader: 'varying vec3 p;uniform float t,luz,raio;uniform vec3 vela;float h(vec2 a){return fract(sin(dot(a,vec2(127.1,311.7)))*43758.5453);}float n(vec2 a){vec2 i=floor(a),f=fract(a);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}void main(){vec2 q=p.xz*.55+vec2(t*.05,t*.035)+p.y*3.;float k=n(q)*.55+n(q*2.3-t*.06)*.3+n(q*5.1)*.15;k=smoothstep(.36,.8,k);float d=distance(p,vela),perto=smoothstep(.5,2.2,distance(p,cameraPosition));vec3 c=vec3(.028,.036,.06)*(1.+raio*3.)+vec3(.5,.22,.07)*luz*exp(-d*.75);gl_FragColor=vec4(c,k*.34*perto);}' });
      for (const k in SALAS) { const s = SALAS[k]; if (k === 'atelier') continue; for (const y of [0.09, 0.2, 0.34]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(s.x1 - s.x0, s.z1 - s.z0).rotateX(-Math.PI / 2), mat); m.position.set((s.x0 + s.x1) / 2, y, (s.z0 + s.z1) / 2); m.renderOrder = 2; cena.add(m); } }
    }
    // Pó: uma nuvem que acompanha quem joga e só se vê perto da chama
    const N = qualidade === 'baixa' ? 120 : 320, a = new Float32Array(N * 3); for (let i = 0; i < N * 3; i++) a[i] = R(6);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(a, 3)); this.uc = { ...this.u, centro: { value: new THREE.Vector3() } };
    this.po = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: this.uc, vertexShader: 'uniform float t;uniform vec3 centro,vela;varying float k;void main(){vec3 q=position+vec3(sin(t*.13+position.y*3.)*.4,-t*.035,cos(t*.11+position.x*3.)*.4);q=mod(q-centro,6.)-3.+centro;float d=distance(q,vela);k=exp(-d*1.1);vec4 v=viewMatrix*vec4(q,1.);gl_PointSize=clamp(9./-v.z,1.,5.);gl_Position=projectionMatrix*v;}', fragmentShader: 'varying float k;uniform float luz;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(1.,.62,.3)*k*luz*.75*smoothstep(.5,.1,r),1.);}' })); this.po.frustumCulled = false; cena.add(this.po);
  }
  relampago() { this.fase = 0; this.trovao = 0.7 + Math.random() * 1.8; }
  atualizar(dt, J, cam, vela, luz, livre) {
    this.u.t.value += dt; this.u.vela.value.copy(vela); this.u.luz.value = luz; this.uc.centro.value.copy(cam.position);
    if (livre && (this.prox -= dt) <= 0) { this.prox = 22 + Math.random() * 34; this.relampago(); }
    let k = 0; if (this.fase >= 0) { const f = (this.fase += dt); // dois clarões espaçados, nunca uma luz a piscar depressa
      k = this.reduzir ? Math.max(0, Math.sin(Math.min(1, f / 1.2) * Math.PI)) * 0.4 : Math.max(0, 1 - Math.abs(f - 0.07) / 0.12) + Math.max(0, 1 - Math.max(0, f - 0.6) / 0.5) * (f > 0.55 ? 1 : 0);
      if (this.trovao && f > this.trovao) { this.som.trovao(); this.trovao = 0; } if (f > 3) this.fase = -1; }
    const naGaleria = salaEm(J.x, J.z) === 'galeria'; this.vulto.visible = naGaleria && J.z > -20 && this.fase >= 0 && this.fase < 0.3 && k > 0; this.vulto.position.set(0.2, 0, Math.max(-30, J.z - 12));
    this.lua.intensity = this.base * (1 + k * 4.5); this.u.raio.value = k; this.clarao = k;
  }
}
