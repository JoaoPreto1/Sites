import { api, esc } from '../comum.js';

const NOMES = { primaria: 'Primária', ciclo2: '2.º ciclo', ciclo3: '3.º ciclo', secundario: 'Secundário', universidade: 'Universidade' };

const progresso = await api('/progresso').catch(() => null);

// Números e lição de hoje
if (progresso) {
  for (const n of progresso.niveis) {
    const el = document.querySelector(`[data-progresso-nivel="${n.id}"]`);
    if (el) el.textContent = `${n.feitas} de ${n.total} lições`;
  }
  document.querySelector('[data-numeros]').innerHTML = [
    ['Dias seguidos', progresso.sequencia],
    ['Palavras aprendidas', progresso.palavras],
    ['Para rever hoje', progresso.revisoes],
    ['Caracteres escritos', progresso.escritos],
  ]
    .map(([t, v]) => `<div><dt>${t}</dt><dd>${v}</dd></div>`)
    .join('');
}

// A aula de hoje: meta do dia e a próxima lição
async function licaoDeHoje() {
  const d = await api('/hoje');
  const caixa = document.querySelector('[data-hoje]');
  const m = d.meta;
  const p = m.percentagem;
  caixa.innerHTML = `<p class="k">A tua aula de hoje${d.licao ? ` · ${esc(d.licao.nivel)}, ${esc(d.licao.ano.split(' · ')[0])}` : ''}</p>
    <div class="zh-grande hoje-anel" style="--p:${p}" title="${p}% da meta de hoje"><span>${p}%</span></div>
    <div><h2>${m.cumprida ? 'Meta de hoje cumprida!' : d.licao ? esc(d.licao.titulo) : 'Programa completo'}</h2><p class="muted">${m.partes.filter((x) => x.alvo > 0).map((x) => `${x.feito}/${x.alvo} ${{ licoes: 'lição', revisoes: 'revisões', escritos: 'caracteres', testes: 'teste' }[x.id]}`).join(' · ')}</p></div>
    <a class="btn" href="/hoje">${p ? 'Continuar' : 'Começar'} a aula</a>`;
}
licaoDeHoje().catch(() => {});

// O céu com as cinco lanternas (só depois de a página carregar, para não atrasar)
const canvas = document.querySelector('.ceu__canvas');
const reduzido = matchMedia('(prefers-reduced-motion: reduce)').matches;
const arrancar = () => desenharCeu().catch(() => canvas.remove());
if (document.readyState === 'complete') setTimeout(arrancar, 300);
else addEventListener('load', () => setTimeout(arrancar, 300), { once: true });

async function desenharCeu() {
  const THREE = await import('/vendor/three.module.js');
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  const s = new THREE.Scene();
  s.fog = new THREE.FogExp2(0x070b1c, 0.045);
  const cam = new THREE.PerspectiveCamera(38, 1, 0.1, 200);
  cam.position.set(0, 2.6, 17);
  s.add(new THREE.AmbientLight(0x2b3566, 1.1));

  const gc = document.createElement('canvas');
  gc.width = gc.height = 128;
  const gx = gc.getContext('2d');
  const gr = gx.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,1)');
  gr.addColorStop(1, 'rgba(255,255,255,0)');
  gx.fillStyle = gr;
  gx.fillRect(0, 0, 128, 128);
  const brilho = new THREE.CanvasTexture(gc);

  function lanterna(escala, luz) {
    const g = new THREE.Group();
    const pts = [];
    for (let i = 0; i <= 24; i++) {
      const t = i / 24;
      pts.push(new THREE.Vector2(Math.sin(t * Math.PI) * 0.62 + 0.08, (t - 0.5) * 1.3));
    }
    const corpo = new THREE.Mesh(
      new THREE.LatheGeometry(pts, 48),
      new THREE.MeshStandardMaterial({ color: luz > 0 ? 0xd8331a : 0x7a1c10, emissive: luz > 0 ? 0xff7a30 : 0xc0260f, emissiveIntensity: luz > 0 ? 2.2 + luz * 1.5 : 0.35, roughness: 0.55, side: THREE.DoubleSide }),
    );
    g.add(corpo);
    for (let k = 0; k < 8; k++) {
      const costela = new THREE.Mesh(new THREE.TorusGeometry(0.69, 0.012, 6, 40, Math.PI), new THREE.MeshStandardMaterial({ color: 0x2a0c06 }));
      costela.rotation.y = (k * Math.PI) / 8;
      costela.rotation.z = Math.PI / 2;
      g.add(costela);
    }
    const ouro = new THREE.MeshStandardMaterial({ color: 0xd8a24a, metalness: 0.7, roughness: 0.3 });
    const topo = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.14, 24), ouro);
    topo.position.y = 0.68;
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.22, 0.14, 24), ouro);
    base.position.y = -0.68;
    const borla = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.6, 12), ouro);
    borla.position.y = -1.08;
    borla.rotation.x = Math.PI;
    const fio = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 3), new THREE.MeshBasicMaterial({ color: 0x8a7650 }));
    fio.position.y = 2.2;
    g.add(topo, base, borla, fio);
    if (luz > 0) {
      g.add(new THREE.PointLight(0xff7a3a, 4 + luz * 14, 9, 1.6));
      const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: brilho, color: 0xff7a3a, transparent: true, opacity: 0.25 + luz * 0.6, blending: THREE.AdditiveBlending, depthWrite: false }));
      halo.scale.setScalar(3.5 + luz * 4);
      g.add(halo);
    }
    g.scale.setScalar(escala);
    return g;
  }

  const niveis = progresso?.niveis ?? [];
  const grandes = [];
  ['primaria', 'ciclo2', 'ciclo3', 'secundario', 'universidade'].forEach((id, i) => {
    const n = niveis.find((x) => x.id === id);
    // acende-se com a primeira lição; brilha mais quanto mais lições estiverem feitas
    const luz = n && n.feitas ? 0.35 + 0.65 * Math.min(1, n.feitas / n.total) : 0;
    const L = lanterna(1.05 - Math.abs(i - 2) * 0.08, luz);
    L.position.set((i - 2) * 3.4, 2.4 + Math.sin(i * 1.3) * 0.4, -Math.abs(i - 2) * 1.2);
    L.userData = { base: L.position.y, fase: i * 1.7 };
    s.add(L);
    grandes.push(L);
  });
  for (let i = 0; i < 46; i++) {
    const l = lanterna(0.16 + Math.random() * 0.16, Math.random() > 0.35 ? 0.7 : 0);
    l.position.set((Math.random() - 0.5) * 44, 2 + Math.random() * 8, -12 - Math.random() * 26);
    l.userData = { base: l.position.y, fase: Math.random() * 6, lenta: true };
    s.add(l);
    grandes.push(l);
  }
  const ceu = new THREE.Mesh(
    new THREE.SphereGeometry(80, 32, 16),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      vertexShader: 'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'varying vec3 p;void main(){float h=normalize(p).y;vec3 c=mix(vec3(.16,.08,.07),vec3(.02,.03,.09),smoothstep(-.05,.35,h));gl_FragColor=vec4(c,1.);}',
    }),
  );
  s.add(ceu);
  const agua = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.MeshStandardMaterial({ color: 0x060914, roughness: 0.18, metalness: 0.6 }));
  agua.rotation.x = -Math.PI / 2;
  agua.position.y = -3;
  s.add(agua);

  const ajustar = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    r.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    r.setSize(w, h, false);
    cam.aspect = w / h;
    // no telemóvel afasta a câmara para caberem as cinco
    cam.position.z = w < 720 ? 30 : 17;
    cam.lookAt(0, w < 720 ? 3.2 : 3.6, 0);
    cam.updateProjectionMatrix();
  };
  ajustar();
  addEventListener('resize', ajustar);

  const relogio = new THREE.Clock();
  const frame = () => {
    const t = relogio.getElapsedTime();
    for (const L of grandes) {
      L.position.y = L.userData.base + Math.sin(t * (L.userData.lenta ? 0.4 : 0.6) + L.userData.fase) * (L.userData.lenta ? 0.25 : 0.12);
      L.rotation.y = Math.sin(t * 0.3 + L.userData.fase) * 0.15;
    }
    r.render(s, cam);
    if (!reduzido) requestAnimationFrame(frame);
  };
  frame();
}
