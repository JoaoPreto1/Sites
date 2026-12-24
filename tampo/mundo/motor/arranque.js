import { CALMO, Q, THREE, aCada, cam, correrTarefas, iniciar, nivel, progresso, renderer, tempo } from './base.js';
import { ajustes, desenhar, prepararPos, tamanhoPos } from './pos.js';
import { corpo, mover, prepararCorpo } from './corpo.js';
import { ligarEcra, ligarEntrada } from './entrada.js';
import { abrir, atualizarPainel, fichaAberta, montarPainel, pinoEm, progressoPontos, refazerProgresso, trocar } from './painel.js';
import { ligarSom } from './som.js';
import { vento } from './plantas.js';

let escala = 1; let a_correr = false; let ultimo = 0; let pronto = null; let mundo;
const medidas = []; let descanso = 0;
export const fluidez = { fps: 0 };

function ajustarTamanho() {
  const w = innerWidth; const h = innerHeight;
  let r = Math.min(devicePixelRatio || 1, Q.dpr);
  r = Math.min(r, Math.sqrt(Q.pixeis / (w * h))) * escala;
  renderer.setPixelRatio(r);
  renderer.setSize(w, h, false);
  cam.aspect = w / h;
  // ao alto vê-se menos para os lados, por isso abre-se mais o ângulo
  cam.fov = mundo.fov + (w < h ? 14 : 0);
  cam.updateProjectionMatrix();
  const t = renderer.getDrawingBufferSize(new THREE.Vector2());
  tamanhoPos(t.x, t.y);
}

function volta(agora) {
  if (!a_correr) return;
  requestAnimationFrame(volta);
  const ms = agora - ultimo;
  ultimo = agora;
  const dt = Math.min(0.05, ms / 1000);
  // com movimento reduzido, o cenário fica quase parado
  tempo.dt = CALMO ? dt * 0.12 : dt;
  tempo.t += tempo.dt;
  vento.value = tempo.t;
  mover(dt);
  correrTarefas();
  renderer.info.reset();
  desenhar(dt);
  atualizarPainel(dt);
  // se a máquina não acompanha, desce a resolução; se sobra tempo, volta a subir
  if (ms < 200) medidas.push(ms);
  if (medidas.length >= 50) {
    const m = [...medidas].sort((x, y) => x - y)[25];
    medidas.length = 0;
    fluidez.fps = 1000 / m;
    if (descanso-- <= 0) {
      if (m > 24 && escala > 0.5) { escala = Math.max(0.5, escala * 0.82); ajustarTamanho(); descanso = 1; } else if (m < 12.5 && escala < 1) { escala = Math.min(1, escala * 1.12); ajustarTamanho(); descanso = 4; }
    }
  }
}

async function preparar(canvas, painel, dados, montar, op) {
  iniciar(canvas);
  progresso.avisar = op.aoCarregar;
  mundo = await montar(dados);
  prepararPos();
  prepararCorpo(mundo);
  ligarEcra(canvas, tocar, () => !fichaAberta());
  montarPainel(painel, dados, mundo, { aoSair: op.aoSair });
  progressoPontos.aoMudar = op.aoVer ?? (() => {});
  addEventListener('resize', ajustarTamanho);
  ajustarTamanho();
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); op.aoFalhar(); });
}

const raio = new THREE.Raycaster();
raio.layers.enable(1);
function tocar(x, y, mira) {
  // com o rato preso, clicar numa etiqueta que está na mira abre-a
  const p = mira && pinoEm(x, y);
  if (p) { abrir(p); return; }
  raio.setFromCamera(new THREE.Vector2((x / innerWidth) * 2 - 1, -(y / innerHeight) * 2 + 1), cam);
  mundo.tocar?.(raio);
}

export async function entrar(canvas, painel, dados, montar, op) {
  pronto ??= preparar(canvas, painel, dados, montar, op);
  await pronto;
  if (op.vistos) { for (const v of op.vistos) progressoPontos.vistos.add(v); refazerProgresso(); }
  ligarEntrada(true);
  if (op.modo && op.modo !== corpo.modo) trocar(op.modo);
  if (op.ponto) abrir(op.ponto);
  a_correr = true;
  ultimo = performance.now();
  mover(0.001);
  renderer.shadowMap.needsUpdate = true;
  desenhar(0.016);
  requestAnimationFrame(volta);
}
export function parar() { a_correr = false; ligarEntrada(false); ligarSom(false); }
document.addEventListener('visibilitychange', () => { if (!document.hidden) ultimo = performance.now(); });

// para testes e capturas
window.__mundo = { corpo, cam, abrir, trocar, fluidez, nivel, ajustes, info: () => renderer.info.render, get escala() { return escala; } };
export { aCada };
