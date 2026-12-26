const $ = (s) => document.querySelector(s);
const OPCOES = 'figuras.opcoes', JOGO = 'figuras.jogo', GRAVACOES = { 1: 'figuras.cap1.v3', 2: 'figuras.n2.v1', 3: 'figuras.n3.v1' };
const ler = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const opcoes = { dificuldade: 'normal', volume: 0.8, brilho: 1, sensibilidade: 1, qualidade: 'auto', legendas: true, ...ler(OPCOES) };
let jogo = null;

const form = $('#opcoes form');
for (const [k, v] of Object.entries(opcoes)) { const c = form.elements[k]; if (!c) continue; if (c.type === 'checkbox') c.checked = v; else c.value = v; }
form.addEventListener('input', () => {
  for (const c of form.elements) if (c.name) opcoes[c.name] = c.type === 'checkbox' ? c.checked : c.type === 'range' ? Number(c.value) : c.value;
  try { localStorage.setItem(OPCOES, JSON.stringify(opcoes)); } catch { /* modo privado */ }
  jogo?.aplicar(opcoes);
});

document.addEventListener('click', (e) => {
  const abre = e.target.closest('[data-abre]'); if (abre) $(`#${abre.dataset.abre}`).showModal();
  if (e.target.closest('[data-fecha]')) e.target.closest('dialog').close();
});

// Um nível tem jogo a meio se já se passou do primeiro instante
const aMeio = (n) => { const g = ler(GRAVACOES[n]); return !!g && (n > 1 ? g.tempo > 5 : g.passo !== 'vela') && !(g.feito && n < 3); };
const atual = Math.min(3, Math.max(1, ler(JOGO)?.nivel ?? 1)), haJogo = aMeio(atual) || atual > 1;
if (haJogo) { $('#continuar').hidden = false; $('#continuar').textContent = atual > 1 ? `Continuar no nível ${atual}` : 'Continuar'; $('#comecar').textContent = 'Novo jogo'; }
for (const b of document.querySelectorAll('[data-continuar]')) if (aMeio(+b.dataset.nivel)) { b.hidden = false; b.previousElementSibling.textContent = 'Recomeçar'; }

const buscar = () => import('/jogo/app.js');
const barra = (p, texto) => { $('#carregar .barra span').style.transform = `scaleX(${p})`; if (texto) $('#carregar-texto').textContent = texto; };
const comecar = async (nivel, novo) => {
  barra(0, 'A abrir a porta'); $('#carregar').hidden = false; $('#capa').inert = true; for (const d of document.querySelectorAll('dialog[open]')) d.close();
  try {
    const { iniciar } = await buscar();
    $('#jogo').hidden = false; document.body.classList.add('a-jogar');
    jogo = await iniciar({ nivel, novo, opcoes, aoSair: () => location.reload(), aoAcabar: () => comecar(nivel + 1, true), progresso: barra });
    $('#capa').hidden = true; $('#carregar').hidden = true;
  } catch (erro) {
    console.error(erro); $('#capa').inert = false; $('#jogo').hidden = true; document.body.classList.remove('a-jogar');
    $('#carregar-texto').textContent = 'Não foi possível abrir o jogo. Confirma que a aceleração gráfica do browser está ligada e recarrega a página.';
  }
};
let pedido = 1;
const novo = (n) => { if (!aMeio(n)) { comecar(n, true); return; } pedido = n; $('#confirmar p').textContent = `Perdes o que tens gravado no nível ${n}.`; $('#confirmar').showModal(); };
$('#comecar').addEventListener('pointerenter', buscar, { once: true });
$('#comecar').addEventListener('click', () => novo(1));
$('#continuar').addEventListener('click', () => comecar(atual, !aMeio(atual)));
$('#confirmar-sim').addEventListener('click', () => comecar(pedido, true));
for (const b of document.querySelectorAll('[data-nivel]')) b.addEventListener('click', () => (b.hasAttribute('data-continuar') ? comecar(+b.dataset.nivel, false) : novo(+b.dataset.nivel)));
