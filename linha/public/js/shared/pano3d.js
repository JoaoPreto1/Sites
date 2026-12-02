// O pano da página inicial: um tecido em 3D que cai em pregas, cede onde passa o rato ou o dedo
// e é atravessado por uma fita métrica. Só arranca depois do primeiro gesto (ver inicio.js).
import * as THREE from '/vendor/three.min.js';
import { paintFabric, paintTape } from './tecido.js';

export function startCloth(host, fabric, { calm = false, input = host } = {}) {
  const small = matchMedia('(max-width: 760px)').matches;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const canvas = renderer.domElement;
  canvas.setAttribute('aria-hidden', 'true');
  host.append(canvas);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#0d0d10');
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 0, 10);

  // Tecido
  const texCanvas = paintFabric(document.createElement('canvas'), fabric, small ? 512 : 1024);
  const tex = new THREE.CanvasTexture(texCanvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const [sx, sy] = small ? [120, 90] : [220, 160];
  const geo = new THREE.PlaneGeometry(13, 9, sx, sy);
  const mat = new THREE.MeshPhysicalMaterial({ map: tex, roughness: 0.78, sheen: 1, sheenColor: new THREE.Color(fabric.line), sheenRoughness: 0.42, side: THREE.DoubleSide });
  const cloth = new THREE.Mesh(geo, mat);
  cloth.rotation.set(-0.35, 0.25, -0.12);
  cloth.position.set(0.4, -0.4, -1);
  scene.add(cloth);
  const base = geo.attributes.position.array.slice();

  // Luz quente de frente e um contraluz dourado
  const key = new THREE.DirectionalLight('#fff1dd', 3.2);
  key.position.set(-4, 6, 6);
  const rim = new THREE.DirectionalLight('#f0d9a8', 1.3);
  rim.position.set(6, -2, 3);
  scene.add(key, rim, new THREE.AmbientLight('#ffffff', 0.2));

  // Fita métrica
  const tapeTex = new THREE.CanvasTexture(paintTape(document.createElement('canvas')));
  tapeTex.colorSpace = THREE.SRGBColorSpace;
  tapeTex.anisotropy = 4;
  const tapeGeo = new THREE.PlaneGeometry(16, 0.32, 300, 1);
  const tape = new THREE.Mesh(tapeGeo, new THREE.MeshStandardMaterial({ map: tapeTex, roughness: 0.5, side: THREE.DoubleSide }));
  tape.rotation.z = -0.28;
  tape.position.set(0, 0.6, 0.8);
  scene.add(tape);
  const tapeBase = tapeGeo.attributes.position.array.slice();

  // Onde o pano é empurrado: segue o ponteiro, ou passeia sozinho quando ninguém mexe
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const press = new THREE.Vector3(2.6, 0.4, 0);
  const aim = press.clone();
  let strength = 1.4;
  let aimStrength = 1.4;
  let lastMove = -1e9;
  let wave = 0;
  let time = 0;
  let last = performance.now();

  function toCloth(clientX, clientY) {
    const r = canvas.getBoundingClientRect();
    ndc.set(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    // Interseção do raio com o plano do pano, em coordenadas do próprio pano
    const inv = cloth.matrixWorld.clone().invert();
    const o = ray.ray.origin.clone().applyMatrix4(inv);
    const d = ray.ray.direction.clone().transformDirection(inv);
    if (Math.abs(d.z) < 1e-4) return;
    const t = -o.z / d.z;
    aim.set(o.x + d.x * t, o.y + d.y * t, 0);
    aimStrength = 1.9;
    lastMove = performance.now();
    if (calm) frame(time);
  }
  const onMove = (e) => toCloth(e.clientX, e.clientY);
  input.addEventListener('pointermove', onMove, { passive: true });
  input.addEventListener('pointerdown', onMove, { passive: true });

  function drape(t) {
    const p = geo.attributes.position.array;
    const amp = 1 + wave * 0.9;
    for (let i = 0; i < p.length; i += 3) {
      const x = base[i];
      const y = base[i + 1];
      const fold = (Math.sin(x * 1.1 + t) * 0.45 + Math.sin(x * 2.7 - y * 0.6 + t * 1.3) * 0.18 + Math.sin(y * 1.6 + x * 0.4) * 0.25) * amp;
      const dx = x - press.x;
      const dy = y - press.y;
      const push = Math.exp(-(dx * dx + dy * dy) * 0.35) * strength;
      p[i + 2] = fold - push + (y < -2 ? (y + 2) * (y + 2) * 0.25 : 0);
    }
    geo.attributes.position.needsUpdate = true;
    geo.computeVertexNormals();

    const q = tapeGeo.attributes.position.array;
    for (let i = 0; i < q.length; i += 3) {
      const x = tapeBase[i];
      q[i + 1] = tapeBase[i + 1] + Math.sin(x * 0.5 + t * 0.35) * 1.1;
      q[i + 2] = Math.cos(x * 0.35 + t * 0.25) * 0.9 + 0.8;
    }
    tapeGeo.attributes.position.needsUpdate = true;
    tapeGeo.computeVertexNormals();
  }

  function resize() {
    const w = host.clientWidth;
    const h = host.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Em ecrãs estreitos recua a câmara para o pano continuar a encher o ecrã
    camera.position.z = w / h < 1 ? 13 : 10;
    camera.updateProjectionMatrix();
    if (calm) frame(time);
  }
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();

  function frame(now = performance.now()) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!calm) time += dt * 0.72;
    // Sem ponteiro há 2,5 s: o empurrão passeia devagar pelo pano
    if (now - lastMove > 2500) {
      aim.set(2.6 + Math.sin(time * 0.4) * 2.2, 0.4 + Math.cos(time * 0.3) * 1.4, 0);
      aimStrength = 1.4;
    }
    const ease = calm ? 1 : 1 - Math.pow(0.002, dt);
    press.lerp(aim, ease);
    strength += (aimStrength - strength) * ease;
    wave *= calm ? 0 : Math.pow(0.15, dt);
    drape(time);
    renderer.render(scene, camera);
  }

  let running = false;
  let visible = true;
  const loop = (now) => {
    if (!running) return;
    frame(now);
    requestAnimationFrame(loop);
  };
  const play = () => {
    if (calm || running || !visible || document.hidden) return;
    running = true;
    last = performance.now();
    requestAnimationFrame(loop);
  };
  const pause = () => (running = false);
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    visible ? play() : pause();
  }).observe(host);
  document.addEventListener('visibilitychange', () => (document.hidden ? pause() : play()));
  frame();
  play();
  host.classList.add('com-3d');

  return {
    setFabric(f) {
      paintFabric(texCanvas, f, texCanvas.width);
      tex.needsUpdate = true;
      mat.sheenColor.set(f.line);
      wave = 1;
      if (calm) frame(time);
    },
  };
}
