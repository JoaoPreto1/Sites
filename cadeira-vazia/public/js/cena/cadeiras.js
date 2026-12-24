import * as T from '/vendor/three.min.js';
import { cadeira, chao, palco, pessoa } from './modelos.js';
import { GENTE } from './pessoas.js';

const PASSO = 1.95;
const FRENTE = 1.75; // a linha por onde se anda, à frente das cadeiras
const RODA = 0.32;
const suave = (t) => t * t * (3 - 2 * t);
const mistura = (a, b, t) => a + (b - a) * t;
const limitar = (v, a, b) => Math.min(b, Math.max(a, v));

// A fila de cadeiras. lugares: nome de quem está em cada uma, ou null.
export function criarCena(canvas, lugares, { calma = false, sombra } = {}) {
  const { r, cena } = palco(canvas, { sombra });
  const camara = new T.PerspectiveCamera(26, 1.6, 0.1, 60);
  cena.add(chao());
  const xDe = (i) => (i - (lugares.length - 1) / 2) * PASSO;
  const cadeiras = lugares.map((_, i) => {
    const c = cadeira();
    c.position.x = xDe(i);
    cena.add(c);
    return c;
  });
  const gente = new Map();
  const corpo = (nome) => {
    if (!gente.has(nome)) {
      const p = pessoa(GENTE[nome]);
      p.visible = false;
      p.userData.nome = nome;
      cena.add(p);
      gente.set(nome, p);
    }
    return gente.get(nome);
  };
  const sentados = lugares.map(() => null);

  function sentar(p, i) {
    p.visible = true;
    p.position.set(xDe(i) - 0.03, 0.96, -0.06);
    p.rotation.y = RODA;
    p.userData.pose(1, 1);
    sentados[i] = p;
    cadeiras[i].userData.roda.rotation.y = RODA;
  }
  lugares.forEach((nome, i) => (nome ? sentar(corpo(nome), i) : (cadeiras[i].userData.roda.rotation.y = 0.55)));

  let movel = false;
  let foco = 4;
  let focoX = xDe(4);
  function enquadrar() {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    r.setSize(w, h, false);
    movel = w < 760;
    camara.clearViewOffset();
    if (movel) {
      camara.aspect = w / h;
      camara.position.set(focoX - 1, 2.35, 9.6);
      camara.lookAt(focoX, 1.32, 0);
    } else {
      // o mesmo enquadramento da imagem de abertura: só a parte de baixo de um ecrã de 1440 × 900
      camara.aspect = 1.6;
      camara.position.set(0, 2.9, 20.2);
      camara.lookAt(0, 1.5, 0);
      camara.setViewOffset(1440, 900, 0, 280, 1440, 620);
    }
    camara.updateProjectionMatrix();
  }

  const animacoes = new Set();
  let pedido = 0;
  let ateQuando = 0;
  const alvo = new T.Vector2(0, 0);
  function desenhar(t) {
    pedido = 0;
    for (const a of [...animacoes]) {
      a.inicio ??= t;
      const k = Math.min(1, (t - a.inicio) / a.dura);
      a.faz(k);
      if (k === 1) {
        animacoes.delete(a);
        a.fim();
      }
    }
    // as cabeças seguem o rato
    let mexe = false;
    for (const p of gente.values()) {
      if (!p.visible) continue;
      const c = p.userData.cabeca.rotation;
      const y = p.userData.anda ? 0 : limitar((alvo.x - p.position.x) * 0.16 - p.rotation.y, -0.75, 0.75);
      const x = p.userData.anda ? 0 : limitar(-alvo.y * 0.22, -0.25, 0.25);
      if (Math.abs(y - c.y) + Math.abs(x - c.x) > 0.004) mexe = true;
      c.y += (y - c.y) * 0.12;
      c.x += (x - c.x) * 0.12;
    }
    r.render(cena, camara);
    if (animacoes.size || (mexe && t < ateQuando)) pedir();
  }
  const pedir = () => (pedido ||= requestAnimationFrame(desenhar));
  const animar = (dura, faz) =>
    new Promise((fim) => {
      if (calma) {
        faz(1);
        pedir();
        return fim();
      }
      animacoes.add({ dura, faz, fim });
      pedir();
    });

  async function andar(p, de, ate) {
    p.userData.anda = true;
    p.rotation.y = ate > de ? Math.PI / 2 : -Math.PI / 2;
    const dist = Math.abs(ate - de);
    await animar(dist * 300, (k) => {
      p.position.set(mistura(de, ate, k), 1.13 + Math.abs(Math.sin(k * dist * 2.6)) * 0.035, FRENTE);
      p.userData.pose(0, 0, k * dist * 2.6);
    });
    p.userData.anda = false;
  }
  const longe = () => (movel ? 4.2 : 9.6);
  const volta = (de, ate, k) => de + (ate - de) * suave(k);

  async function sair(i) {
    const p = sentados[i];
    if (!p) return;
    sentados[i] = null;
    await animar(320, (k) => p.userData.pose(1, 1 - suave(k)));
    const { x, y, z } = p.position;
    const lado = xDe(i) > 0.1 ? 1 : -1;
    await animar(620, (k) => {
      const s = suave(k);
      p.position.set(x + 0.25 * s, mistura(y, 1.13, s), mistura(z, FRENTE, s));
      p.rotation.y = volta(RODA, (lado * Math.PI) / 2, k);
      p.userData.pose(1 - s, 0);
    });
    const roda = cadeiras[i].userData.roda;
    animar(700, (k) => (roda.rotation.y = mistura(RODA, 0.55, suave(k))));
    await andar(p, p.position.x, movel ? xDe(i) + lado * longe() : lado * longe());
    p.visible = false;
  }

  async function entrar(nome, i) {
    const p = corpo(nome);
    p.visible = true;
    const x = xDe(i) + 0.25;
    const lado = xDe(i) > 0.1 ? 1 : -1;
    // entra pelo lado contrário ao da saída
    await andar(p, movel ? xDe(i) - lado * longe() : -lado * longe(), x);
    const roda = cadeiras[i].userData.roda;
    await animar(620, (k) => {
      const s = suave(k);
      p.position.set(mistura(x, xDe(i) - 0.03, s), mistura(1.13, 0.96, s), mistura(FRENTE, -0.06, s));
      p.rotation.y = volta((lado * Math.PI) / 2, RODA, k);
      p.userData.pose(s, 0);
      roda.rotation.y = mistura(0.55, RODA, s);
    });
    await animar(380, (k) => p.userData.pose(1, suave(k)));
    sentados[i] = p;
  }

  async function focar(i) {
    foco = i;
    const de = focoX;
    if (!movel) {
      focoX = xDe(i);
      return;
    }
    await animar(Math.min(900, 300 + Math.abs(xDe(i) - de) * 180), (k) => {
      focoX = mistura(de, xDe(i), suave(k));
      enquadrar();
    });
  }

  const raio = new T.Raycaster();
  // Em que cadeira está o ponto do ecrã
  function lugarEm(evento) {
    const b = canvas.getBoundingClientRect();
    raio.setFromCamera(new T.Vector2(((evento.clientX - b.left) / b.width) * 2 - 1, 1 - ((evento.clientY - b.top) / b.height) * 2), camara);
    const [toque] = raio.intersectObjects([...cadeiras, ...sentados.filter(Boolean)], true);
    if (!toque) return -1;
    return limitar(Math.round(toque.point.x / PASSO + (lugares.length - 1) / 2), 0, lugares.length - 1);
  }

  function olhar(evento) {
    const b = canvas.getBoundingClientRect();
    const nx = ((evento.clientX - b.left) / b.width) * 2 - 1;
    alvo.set((movel ? focoX : 0) + nx * (movel ? 2.2 : 7.5), 1 - ((evento.clientY - b.top) / b.height) * 2);
    ateQuando = performance.now() + 1500;
    if (!calma) pedir();
  }

  new ResizeObserver(() => {
    enquadrar();
    pedir();
  }).observe(canvas);
  enquadrar();
  r.render(cena, camara);
  return { sair, entrar, focar, olhar, lugarEm, foco: () => foco };
}
