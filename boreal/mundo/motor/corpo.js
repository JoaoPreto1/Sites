import { THREE, CALMO, cam, tempo } from './base.js';
import { limitar, lerp, ss } from './ruido.js';
import { lerEntrada, mexeu, quer } from './entrada.js';

// Quem anda pelo mundo. As medidas vêm de cada mundo, que pode ser um vale ou um tampo de mesa.
export const corpo = {
  modo: 'andar', pos: new THREE.Vector3(), vel: new THREE.Vector3(), giro: 0, inclina: 0, noChao: true, viagem: null, parado: false, passo: 0,
  aoPassar: () => {}, aoMudar: () => {}, aoMexer: () => {},
};
let mundo;
let criatura = null;
const olho = new THREE.Vector3();
const alvo = new THREE.Vector3();
const q0 = new THREE.Quaternion();
const q1 = new THREE.Quaternion();
const mt = new THREE.Matrix4();
const f = new THREE.Vector3();
const d = new THREE.Vector3();
let balanco = 0;
let rolar = 0;
let atras = 1;

export function prepararCorpo(m) {
  mundo = m;
  criatura = m.criatura ?? null;
  if (criatura) criatura.visible = false;
  colocar(m.partida.andar);
}

const angulos = (de, para) => {
  f.copy(para).sub(de).normalize();
  return [Math.atan2(-f.x, -f.z), Math.asin(limitar(f.y, -1, 1))];
};

export function colocar({ x, z, para }) {
  corpo.pos.set(x, mundo.chao(x, z, 1e6), z);
  corpo.vel.set(0, 0, 0);
  olho.copy(corpo.pos).y += mundo.andar.olhos;
  if (para) [corpo.giro, corpo.inclina] = angulos(olho, para);
}

export function mudarModo(modo, { salto = true } = {}) {
  if (corpo.modo === modo) return;
  corpo.modo = modo;
  corpo.viagem = null;
  corpo.parado = false;
  if (modo === 'voar') {
    if (salto) corpo.vel.y = mundo.voar.vel * 0.5;
    corpo.pos.y = Math.max(corpo.pos.y + mundo.andar.olhos, mundo.chao(corpo.pos.x, corpo.pos.z, corpo.pos.y + mundo.andar.olhos) + mundo.voar.min);
    atras = 0;
  } else {
    const p = mundo.pouso?.(corpo.pos.x, corpo.pos.z) ?? corpo.pos;
    corpo.pos.x = p.x;
    corpo.pos.z = p.z;
    corpo.noChao = false;
    corpo.vel.set(0, 0, 0);
    // desce do céu em pouco tempo
    const g = mundo.chao(p.x, p.z, corpo.pos.y);
    if (corpo.pos.y - g > mundo.andar.olhos * 2) corpo.viagem = descida(g);
  }
  corpo.aoMudar(modo);
}

function descida(chao) {
  const y0 = corpo.pos.y;
  return { t: 0, dur: CALMO ? 0.01 : limitar((y0 - chao) / (mundo.voar.vel * 1.3), 0.5, 2.2), passo(k) { corpo.pos.y = lerp(y0, chao, ss(k, 0, 1)); }, solta: true };
}

// Leva a câmara até um sítio e fica lá até a pessoa mexer
export function irPara(vista, depois) {
  const de = cam.position.clone();
  const q = cam.quaternion.clone();
  const para = vista.de.clone();
  mt.lookAt(para, vista.para, cam.up);
  const qf = new THREE.Quaternion().setFromRotationMatrix(mt);
  const L = de.distanceTo(para);
  const alto = Math.min(L * 0.16, mundo.voar.teto * 0.25);
  const meio = new THREE.Vector3();
  if (criatura) criatura.visible = false;
  corpo.viagem = {
    t: 0,
    dur: CALMO ? 0.01 : limitar(1.1 + (L / mundo.voar.vel) * 0.16, 1.2, 3),
    passo(k) {
      const s = k * k * k * (k * (k * 6 - 15) + 10);
      cam.position.lerpVectors(de, para, s);
      cam.position.y += Math.sin(s * Math.PI) * alto;
      const g = mundo.chao(cam.position.x, cam.position.z, cam.position.y) + mundo.andar.olhos * 0.35;
      if (k < 1 && cam.position.y < g) cam.position.y = g;
      meio.copy(cam.position);
      cam.quaternion.slerpQuaternions(q, qf, ss(k, 0.05, 0.95));
    },
    fim() {
      cam.position.copy(para);
      cam.quaternion.copy(qf);
      [corpo.giro, corpo.inclina] = angulos(para, vista.para);
      corpo.parado = true;
      const x = para.x; const z = para.z;
      const p = mundo.pouso?.(x, z) ?? { x, z };
      corpo.pos.set(p.x, corpo.modo === 'voar' ? Math.max(para.y, mundo.chao(p.x, p.z, para.y) + mundo.voar.min) : mundo.chao(p.x, p.z, para.y), p.z);
      corpo.vel.set(0, 0, 0);
      depois?.();
    },
  };
}

function andar(dt) {
  const c = mundo.andar;
  const v = c.vel * (quer.corre ? c.corrida ?? 1.8 : 1);
  const l = Math.hypot(quer.frente, quer.lado) || 1;
  const n = Math.max(1, l);
  const s = Math.sin(corpo.giro); const k = Math.cos(corpo.giro);
  d.set((-s * quer.frente + k * quer.lado) / n, 0, (-k * quer.frente - s * quer.lado) / n).multiplyScalar(v);
  const a = 1 - Math.exp(-dt * (corpo.noChao ? 14 : 4));
  corpo.vel.x += (d.x - corpo.vel.x) * a;
  corpo.vel.z += (d.z - corpo.vel.z) * a;
  const p = corpo.pos;
  const partes = Math.max(1, Math.ceil((Math.hypot(corpo.vel.x, corpo.vel.z) * dt) / (c.raio * 0.5)));
  // quem trepa só desliza se for de lado; de frente, sobe
  const liso = Math.hypot(corpo.vel.x, corpo.vel.z) * (c.trepa ? 0.5 : 0.05);
  for (let i = 0; i < partes; i++) {
    const nx = p.x + (corpo.vel.x * dt) / partes;
    const nz = p.z + (corpo.vel.z * dt) / partes;
    // tenta o caminho todo e, se bater, desliza ao longo do que encontrou
    if (passa(nx, nz)) { p.x = nx; p.z = nz; } else if (Math.abs(corpo.vel.x) > liso && passa(nx, p.z)) { p.x = nx; corpo.vel.z *= 0.6; } else if (Math.abs(corpo.vel.z) > liso && passa(p.x, nz)) { p.z = nz; corpo.vel.x *= 0.6; } else if (!c.trepa && contornar(nx - p.x, nz - p.z)) { /* seguiu pela borda */ } else {
      if (c.trepa && corpo.vel.lengthSq() > 0 && !mundo.impede?.(nx, nz, p.y)) { p.y += c.trepa * dt; corpo.noChao = true; corpo.vel.y = 0; corpo.aTrepar = 0.15; }
      corpo.vel.x *= 0.5; corpo.vel.z *= 0.5;
      break;
    }
  }
  const g = mundo.chao(p.x, p.z, p.y);
  if (quer.salta && corpo.noChao) { corpo.vel.y = c.salto; corpo.noChao = false; }
  corpo.aTrepar = Math.max(0, (corpo.aTrepar ?? 0) - dt);
  if (corpo.noChao) {
    if (p.y - g > c.degrau && !corpo.aTrepar) corpo.noChao = false;
    else if (!corpo.aTrepar || g > p.y) p.y += (g - p.y) * (1 - Math.exp(-dt * 14));
  } else {
    corpo.vel.y -= c.gravidade * dt;
    p.y += corpo.vel.y * dt;
    if (p.y <= g && corpo.vel.y <= 0) { p.y = g; corpo.vel.y = 0; corpo.noChao = true; corpo.aoPassar(1); }
  }
  const vh = Math.hypot(corpo.vel.x, corpo.vel.z);
  if (corpo.noChao && vh > c.vel * 0.2) {
    const antes = Math.floor(corpo.passo);
    corpo.passo += (vh * dt) / c.passada;
    if (Math.floor(corpo.passo) !== antes) corpo.aoPassar(0.6);
  }
  balanco += ((corpo.noChao ? Math.min(1, vh / c.vel) : 0) - balanco) * (1 - Math.exp(-dt * 8));
  olho.copy(p);
  olho.y += c.olhos + (CALMO ? 0 : Math.sin(corpo.passo * Math.PI * 2) * c.olhos * 0.014 * balanco);
}

// Junto a uma borda enviesada, experimenta virar um pouco para cada lado
function contornar(dx, dz) {
  for (const a of [0.35, -0.35, 0.7, -0.7, 1.05, -1.05]) {
    const k = Math.cos(a); const s = Math.sin(a);
    const x = corpo.pos.x + (dx * k - dz * s) * k; const z = corpo.pos.z + (dx * s + dz * k) * k;
    if (passa(x, z)) { corpo.pos.x = x; corpo.pos.z = z; return true; }
  }
  return false;
}

function passa(x, z) {
  if (mundo.impede?.(x, z, corpo.pos.y)) return false;
  return mundo.chao(x, z, corpo.pos.y) - corpo.pos.y <= mundo.andar.degrau;
}

function voar(dt) {
  const c = mundo.voar;
  const v = c.vel * (quer.corre ? 1.9 : 1);
  f.set(-Math.sin(corpo.giro) * Math.cos(corpo.inclina), Math.sin(corpo.inclina), -Math.cos(corpo.giro) * Math.cos(corpo.inclina));
  // vai para onde se olha; A e D vão para os lados, como a pé
  const lado = quer.lado - quer.curva;
  corpo.giro -= quer.curva * dt * 1.25;
  d.copy(f).multiplyScalar(quer.frente);
  d.x += Math.cos(corpo.giro) * lado; d.z -= Math.sin(corpo.giro) * lado;
  d.y += quer.sobe * 0.75;
  if (d.lengthSq() > 1) d.normalize();
  corpo.vel.lerp(d.multiplyScalar(v), 1 - Math.exp(-dt * 5));
  const p = corpo.pos; const ax = p.x; const az = p.z;
  p.addScaledVector(corpo.vel, dt);
  // desliza pelas paredes, se o mundo as tiver
  if (mundo.bate?.(p.x, p.z, p.y)) { if (!mundo.bate(p.x, az, p.y)) p.z = az; else if (!mundo.bate(ax, p.z, p.y)) p.x = ax; else { p.x = ax; p.z = az; } }
  const r = Math.hypot(p.x - c.centro.x, p.z - c.centro.z);
  if (r > c.raio) { p.x = c.centro.x + ((p.x - c.centro.x) * c.raio) / r; p.z = c.centro.z + ((p.z - c.centro.z) * c.raio) / r; }
  const g = mundo.chao(p.x, p.z, p.y) + c.min;
  if (p.y < g) { p.y += (g - p.y) * (1 - Math.exp(-dt * 9)); corpo.vel.y = Math.max(0, corpo.vel.y); }
  p.y = Math.min(p.y, c.teto);
  if (mundo.teto) p.y = Math.min(p.y, mundo.teto(p.x, p.z, p.y));
  atras += (1 - atras) * (1 - Math.exp(-dt * 2));
  rolar += ((-quer.lado * 0.4 + limitar((quer.rodaX / Math.max(dt, 0.001)) * 0.15, -0.5, 0.5)) - rolar) * (1 - Math.exp(-dt * 4));
  if (criatura) {
    criatura.visible = atras > 0.35;
    criatura.position.copy(p);
    if (!CALMO) criatura.position.y += Math.sin(tempo.t * 2.1) * c.min * 0.12;
    criatura.rotation.set(corpo.inclina * 0.6 + limitar(corpo.vel.y / v, -1, 1) * 0.25, corpo.giro, rolar, 'YXZ');
    criatura.userData.bater?.(dt, corpo.vel.length() / c.vel, quer.sobe);
  }
  const L = c.atras * atras;
  olho.copy(p).addScaledVector(f, -L);
  olho.y += c.acima * atras;
  const m = mundo.chao(olho.x, olho.z, olho.y + c.acima) + c.min * 0.6;
  if (olho.y < m) olho.y = m;
}

const suave = new THREE.Vector3();
export function mover(dt) {
  lerEntrada(dt);
  const vai = mexeu();
  if (corpo.viagem) {
    const v = corpo.viagem;
    v.t = Math.min(1, v.t + dt / v.dur);
    v.passo(v.t);
    const acabou = v.t >= 1;
    if (acabou) { corpo.viagem = null; v.fim?.(); }
    if (!v.solta) { quer.rodaX = quer.rodaY = 0; quer.salta = false; return; }
  }
  if (corpo.parado) {
    if (!vai && !quer.rodaX && !quer.rodaY) return;
    corpo.parado = false;
    suave.copy(cam.position);
    atras = 0;
    corpo.volta = 1;
    corpo.aoMexer();
  }
  corpo.giro += quer.rodaX;
  corpo.inclina = limitar(corpo.inclina + quer.rodaY, -1.35, 1.35);
  if (corpo.modo === 'andar') andar(dt); else voar(dt);
  quer.rodaX = quer.rodaY = 0;
  quer.salta = false;
  corpo.volta = Math.max(0, (corpo.volta ?? 0) - dt * 1.6);
  cam.position.copy(olho);
  if (corpo.volta > 0) cam.position.lerp(suave, ss(corpo.volta, 0, 1));
  cam.rotation.set(corpo.inclina, corpo.giro, corpo.modo === 'voar' && !CALMO ? rolar * 0.12 : 0, 'YXZ');
}
export const direcao = () => { cam.getWorldDirection(alvo); return alvo; };
