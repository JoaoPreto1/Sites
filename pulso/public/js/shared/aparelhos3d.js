// Telemóvel e relógio em 3D, ligados por um fio de luz: o plano passa de um para o outro.
import * as THREE from '/vendor/three.min.js';

const RoundedBox = THREE.RoundedBoxGeometry;

const F = 'Sora, "Sora fb", Arial, sans-serif';

function textura(w, h, desenhar) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  desenhar(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function ecraTelemovel(x, w, h) {
  x.fillStyle = '#0b1028';
  x.fillRect(0, 0, w, h);
  x.fillStyle = '#8C93B8';
  x.font = `500 26px ${F}`;
  x.fillText('QUARTA · SEMANA 2', 48, 130);
  x.fillStyle = '#E8ECFF';
  x.font = `300 64px ${F}`;
  x.fillText('Treino de', 48, 210);
  x.font = `600 64px ${F}`;
  x.fillStyle = '#B8FF5C';
  x.fillText('hoje', 48, 285);
  const ex = [
    ['Ponte de glúteos', '3 × 15', 1],
    ['Remada com mochila', '3 × 10', 1],
    ['Subir ao degrau', '3 × 10', 0],
    ['Prancha', '3 × 30 s', 0],
  ];
  ex.forEach(([nome, dose, feito], i) => {
    const y = 350 + i * 150;
    x.fillStyle = feito ? '#1b2350' : '#121838';
    x.beginPath();
    x.roundRect(40, y, w - 80, 128, 28);
    x.fill();
    x.fillStyle = feito ? '#B8FF5C' : '#2a3160';
    x.beginPath();
    x.arc(100, y + 64, 22, 0, 7);
    x.fill();
    x.fillStyle = '#E8ECFF';
    x.font = `600 30px ${F}`;
    x.fillText(nome, 145, y + 58);
    x.fillStyle = '#8C93B8';
    x.font = `400 24px ${F}`;
    x.fillText(dose, 145, y + 94);
  });
  x.fillStyle = '#B8FF5C';
  x.beginPath();
  x.roundRect(40, h - 190, w - 80, 110, 55);
  x.fill();
  x.fillStyle = '#070B1E';
  x.font = `600 34px ${F}`;
  x.textAlign = 'center';
  x.fillText('Continuar  ▶', w / 2, h - 122);
}

function ecraRelogio(x, w, h) {
  x.fillStyle = '#000';
  x.fillRect(0, 0, w, h);
  x.lineWidth = 22;
  x.strokeStyle = '#1d2350';
  x.beginPath();
  x.arc(w / 2, h / 2 - 10, 140, 0, 7);
  x.stroke();
  x.strokeStyle = '#B8FF5C';
  x.lineCap = 'round';
  x.beginPath();
  x.arc(w / 2, h / 2 - 10, 140, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * 0.66);
  x.stroke();
  x.fillStyle = '#E8ECFF';
  x.textAlign = 'center';
  x.font = `700 110px ${F}`;
  x.fillText('10', w / 2, h / 2 + 20);
  x.fillStyle = '#8C93B8';
  x.font = `500 26px ${F}`;
  x.fillText('de 15 · série 2', w / 2, h / 2 + 62);
}

export async function iniciarAparelhos(canvas, { calmo = false } = {}) {
  await document.fonts?.load(`600 30px ${F}`).catch(() => {});
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  r.setPixelRatio(Math.min(devicePixelRatio, 2));
  const cena = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  cam.position.set(0, 0, 12.5);

  const ajustar = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    r.setSize(w, h, false);
    cam.aspect = w / h;
    cam.updateProjectionMatrix();
  };
  ajustar();

  cena.add(new THREE.AmbientLight(0x8890ff, 0.6));
  const luz = new THREE.DirectionalLight(0xffffff, 2.2);
  luz.position.set(-3, 4, 6);
  cena.add(luz);
  const lima = new THREE.PointLight(0xb8ff5c, 40, 20);
  lima.position.set(4, 1, -2);
  cena.add(lima);
  const violeta = new THREE.PointLight(0x7b6cff, 60, 20);
  violeta.position.set(-4, -2, 2);
  cena.add(violeta);

  const corpo = new THREE.MeshStandardMaterial({ color: 0x1a1f3a, metalness: 0.8, roughness: 0.25 });

  const telemovel = new THREE.Group();
  telemovel.add(new THREE.Mesh(new RoundedBox(2.3, 4.7, 0.26, 6, 0.32), corpo));
  const ecra = new THREE.Mesh(new THREE.PlaneGeometry(2.12, 4.4), new THREE.MeshBasicMaterial({ map: textura(600, 1240, ecraTelemovel) }));
  ecra.position.z = 0.135;
  telemovel.add(ecra);
  telemovel.position.set(-0.9, 0.25, 0);
  telemovel.rotation.set(0.12, -0.45, 0.08);
  cena.add(telemovel);

  const relogio = new THREE.Group();
  relogio.add(new THREE.Mesh(new RoundedBox(1.25, 1.45, 0.36, 6, 0.28), corpo));
  const ecraR = new THREE.Mesh(new THREE.PlaneGeometry(1.08, 1.28), new THREE.MeshBasicMaterial({ map: textura(400, 480, ecraRelogio) }));
  ecraR.position.z = 0.185;
  relogio.add(ecraR);
  const bracelete = new THREE.MeshStandardMaterial({ color: 0x7b6cff, roughness: 0.7 });
  for (const s of [-1, 1]) {
    const b = new THREE.Mesh(new RoundedBox(0.95, 1.4, 0.16, 4, 0.08), bracelete);
    b.position.set(0, s * 1.3, -0.05);
    b.rotation.x = s * 0.35;
    relogio.add(b);
  }
  const coroa = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.14, 16), corpo);
  coroa.rotation.z = Math.PI / 2;
  coroa.position.set(0.68, 0.25, 0);
  relogio.add(coroa);
  relogio.position.set(2.15, -1.15, 0.8);
  relogio.rotation.set(-0.1, -0.6, -0.12);
  relogio.scale.setScalar(0.9);
  cena.add(relogio);

  // O fio de luz que leva o plano do telemóvel ao relógio
  const curva = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-3.6, 3.2, -2),
    new THREE.Vector3(-0.9, 2, -1),
    new THREE.Vector3(1.6, 0.9, -0.6),
    new THREE.Vector3(2.15, -1.15, 0),
  ]);
  cena.add(new THREE.Mesh(new THREE.TubeGeometry(curva, 120, 0.025, 8), new THREE.MeshBasicMaterial({ color: 0xb8ff5c, transparent: true, opacity: 0.75 })));
  cena.add(
    new THREE.Mesh(
      new THREE.TubeGeometry(curva, 120, 0.12, 8),
      new THREE.MeshBasicMaterial({ color: 0xb8ff5c, transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending, depthWrite: false }),
    ),
  );

  // Pó de estrelas ao fundo (posições fixas, sempre iguais)
  const N = 900;
  const pos = new Float32Array(N * 3);
  let s = 7;
  const aleat = () => ((s = (s * 9301 + 49297) % 233280), s / 233280);
  for (let i = 0; i < N; i++) {
    pos[i * 3] = (aleat() - 0.5) * 16;
    pos[i * 3 + 1] = (aleat() - 0.5) * 12;
    pos[i * 3 + 2] = -4 - aleat() * 8;
  }
  const pg = new THREE.BufferGeometry();
  pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  cena.add(new THREE.Points(pg, new THREE.PointsMaterial({ color: 0x9aa4ff, size: 0.04, transparent: true, opacity: 0.7 })));

  const pontos = Array.from({ length: 6 }, () => {
    const p = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 12), new THREE.MeshBasicMaterial({ color: 0xe8ffd0 }));
    cena.add(p);
    return p;
  });

  // O rato inclina ligeiramente os aparelhos
  let alvoX = 0;
  let alvoY = 0;
  if (!calmo) {
    addEventListener(
      'pointermove',
      (e) => {
        alvoX = (e.clientX / innerWidth - 0.5) * 0.25;
        alvoY = (e.clientY / innerHeight - 0.5) * 0.15;
      },
      { passive: true },
    );
  }

  const t0 = performance.now();
  const desenhar = (t) => {
    pontos.forEach((p, i) => p.position.copy(curva.getPoint((t * 0.15 + i / 6) % 1)));
    telemovel.position.y = 0.25 + Math.sin(t) * 0.05;
    cena.rotation.y += (alvoX - cena.rotation.y) * 0.05;
    cena.rotation.x += (alvoY - cena.rotation.x) * 0.05;
    r.render(cena, cam);
  };

  let visivel = true;
  let pedido = null;
  const ciclo = () => {
    pedido = null;
    if (!visivel || document.hidden) return;
    desenhar((performance.now() - t0) / 1000);
    pedido = requestAnimationFrame(ciclo);
  };
  const retomar = () => {
    if (!calmo && !pedido && visivel && !document.hidden) pedido = requestAnimationFrame(ciclo);
  };

  new IntersectionObserver(([e]) => {
    visivel = e.isIntersecting;
    retomar();
  }).observe(canvas);
  document.addEventListener('visibilitychange', retomar);
  new ResizeObserver(() => {
    ajustar();
    if (calmo) desenhar(1.2);
  }).observe(canvas);

  // Com movimento reduzido fica uma imagem parada
  desenhar(1.2);
  retomar();
  canvas.classList.add('pronto');
  return { r };
}

