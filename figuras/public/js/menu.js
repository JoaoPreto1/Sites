const $ = (s) => document.querySelector(s);
const OPCOES = 'figuras.opcoes', GRAVACAO = 'figuras.cap1.v2';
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

const gravado = ler(GRAVACAO);
if (gravado && gravado.passo !== 'vela') { $('#continuar').hidden = false; $('#comecar').textContent = 'Novo jogo'; }

const buscar = () => import('/jogo/app.js');
const comecar = async (novo) => {
  $('#carregar').hidden = false; $('#capa').inert = true;
  try {
    const { iniciar } = await buscar();
    $('#jogo').hidden = false;
    jogo = await iniciar({
      novo, opcoes, aoSair: () => location.reload(),
      progresso: (p, texto) => { $('#carregar .barra span').style.transform = `scaleX(${p})`; if (texto) $('#carregar-texto').textContent = texto; },
    });
    $('#capa').hidden = true; $('#carregar').hidden = true; document.body.classList.add('a-jogar');
  } catch (erro) {
    console.error(erro); $('#capa').inert = false; $('#jogo').hidden = true;
    $('#carregar-texto').textContent = 'Não foi possível abrir o jogo. Confirma que a aceleração gráfica do browser está ligada e recarrega a página.';
  }
};
$('#comecar').addEventListener('pointerenter', buscar, { once: true });
$('#comecar').addEventListener('click', () => (gravado && gravado.passo !== 'vela' ? $('#confirmar').showModal() : comecar(true)));
$('#confirmar-sim').addEventListener('click', () => { $('#confirmar').close(); comecar(true); });
$('#continuar').addEventListener('click', () => comecar(false));
