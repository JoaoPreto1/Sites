import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { tela } from './util.js';
import { maoDaVela, maoLivre, materialPele } from './maos.js';

// O que é igual em todos os níveis: a vela na mão, a mão livre, os acabamentos da imagem e o brilho dos objetos
export const criarVela = (cam) => {
  // Vela na mão
  const mao = new THREE.Group(); mao.position.set(0.3, -0.33, -0.6); cam.add(mao);
  const M_mao = { ouro: new THREE.MeshMatcapMaterial({ matcap: new THREE.CanvasTexture(tela(128, 128, (g) => { g.fillStyle = '#120a03'; g.fillRect(0, 0, 128, 128); const d = g.createRadialGradient(50, 26, 2, 60, 46, 74); d.addColorStop(0, '#ffe2a0'); d.addColorStop(0.18, '#c08a3a'); d.addColorStop(0.55, '#4a2d0e'); d.addColorStop(1, '#120a03'); g.fillStyle = d; g.fillRect(0, 0, 128, 128); })) }), cera: new THREE.MeshBasicMaterial({ color: '#ffffff', vertexColors: true }) };
  const pecaVela = (g, m, y) => { const o = new THREE.Mesh(g, m); o.position.y = y; mao.add(o); return o; };
  pecaVela(new THREE.LatheGeometry([[0, 0], [0.045, 0], [0.066, 0.008], [0.076, 0.022], [0.072, 0.023], [0.06, 0.013], [0, 0.009]].map((a) => new THREE.Vector2(...a)), 40), M_mao.ouro, 0); pecaVela(new THREE.CylinderGeometry(0.022, 0.026, 0.05, 18), M_mao.ouro, 0.03); const asa = pecaVela(new THREE.TorusGeometry(0.026, 0.006, 8, 20), M_mao.ouro, 0.015); asa.position.x = 0.095;
  const geoCera = new THREE.CylinderGeometry(0.0155, 0.0165, 0.15, 16, 8).translate(0, 0.075, 0);
  geoCera.setAttribute('color', new THREE.Float32BufferAttribute(Array.from({ length: geoCera.attributes.position.count }, (_, i) => { const k = (geoCera.attributes.position.getY(i) / 0.15) ** 2; return [0.2 + 0.75 * k, 0.12 + 0.36 * k, 0.05 + 0.1 * k]; }).flat(), 3));
  const cera = pecaVela(geoCera, M_mao.cera, 0.05);
  const texChama = new THREE.CanvasTexture(tela(64, 128, (g) => { const d = g.createRadialGradient(32, 84, 0, 32, 80, 44); d.addColorStop(0, 'rgba(255,250,225,1)'); d.addColorStop(0.35, 'rgba(255,190,90,.95)'); d.addColorStop(0.7, 'rgba(255,110,30,.35)'); d.addColorStop(1, 'rgba(255,80,10,0)'); g.fillStyle = d; g.beginPath(); g.moveTo(32, 2); g.bezierCurveTo(52, 60, 58, 90, 32, 124); g.bezierCurveTo(6, 90, 12, 60, 32, 2); g.fill(); }));
  texChama.colorSpace = THREE.SRGBColorSpace;
  const chamaDe = (h, cor = 2.4) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: texChama, color: new THREE.Color(cor, cor, cor), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false })); s.scale.set(h / 2, h, 1); return s; };
  const chama = chamaDe(0.075, 1.8); mao.add(chama);
  // As mãos: a direita segura o castiçal, a esquerda só aparece para apanhar coisas
  const M_pele = materialPele(), maoDir = new THREE.Mesh(maoDaVela(), M_pele), maoEsq = new THREE.Mesh(maoLivre(), M_pele); mao.add(maoDir); maoEsq.visible = false; cam.add(maoEsq);
  return { mao, maoDir, maoEsq, cera, chama, M_pele, M_mao, chamaDe };
};

export const criarPos = (r, cena, cam, q) => {
  let composer = null, grao = null, bloom = null;
  if (q !== 'baixa') {
    composer = new EffectComposer(r, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: q === 'alta' ? 4 : 2 }));
    bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), 0.28, 0.6, 0.9);
    grao = new ShaderPass({ uniforms: { tDiffuse: { value: null }, t: { value: 0 }, medo: { value: 0 } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position,1.);}', fragmentShader: 'varying vec2 u;uniform sampler2D tDiffuse;uniform float t,medo;float H(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec2 d=u-.5;float k=.0016+medo*.004;vec3 c=vec3(texture2D(tDiffuse,u+d*k).r,texture2D(tDiffuse,u).g,texture2D(tDiffuse,u-d*k).b);float l=dot(c,vec3(.3,.59,.11));c=mix(c,vec3(l)*vec3(.92,.97,1.1),medo*.45);c*=1.-(.85+medo*.5)*smoothstep(.28,.95,length(d*vec2(1.15,1.)));c+=(H(u*vec2(1613.,911.)+fract(t))-.5)*(.035+medo*.03)*(.4+l);gl_FragColor=vec4(c,1.);}' });
    composer.addPass(new RenderPass(cena, cam)); composer.addPass(bloom); composer.addPass(new OutputPass()); composer.addPass(grao);
  }
  return { composer, grao, bloom };
};

export const texBrilho = () => {
  const brilho = new THREE.CanvasTexture(tela(64, 64, (g) => { const d = g.createRadialGradient(32, 32, 0, 32, 32, 32); d.addColorStop(0, 'rgba(255,240,205,.9)'); d.addColorStop(0.08, 'rgba(255,220,160,.4)'); d.addColorStop(0.4, 'rgba(255,205,130,.1)'); d.addColorStop(1, 'rgba(255,200,120,0)'); g.fillStyle = d; g.fillRect(0, 0, 64, 64); }));
  return brilho;
};

// Nas missões, Tab volta a fechar. Entre os botões anda-se com as setas.
export const teclasPausa = (e, voltar) => {
  if (document.querySelector('dialog[open]')) return;
  if (['Escape', 'KeyP', 'Tab'].includes(e.code)) { e.preventDefault(); voltar(); return; }
  const passo = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.code]; if (!passo) return;
  const l = [...document.querySelectorAll('#pausa button')], i = l.indexOf(document.activeElement); e.preventDefault(); l[(i + passo + l.length) % l.length].focus();
};
