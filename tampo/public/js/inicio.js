import { api, utilizador } from './api.js';

const sitio = document.documentElement.dataset.sitio;
const mundo = document.getElementById('mundo');
const carga = document.querySelector('[data-carga]');
const nota = document.querySelector('[data-nota]');
const dados = JSON.parse(document.getElementById('dados-mundo').textContent);
const chave = `${sitio}.vistos`;
const vistos = () => { try { return JSON.parse(localStorage.getItem(chave)) ?? []; } catch { return []; } };
let modulo; let aAbrir = false; let voltar;

const estilos = () => new Promise((ok, erro) => {
  const l = Object.assign(document.createElement('link'), { rel: 'stylesheet', href: '/css/mundo.css' });
  l.onload = ok;
  l.onerror = erro;
  document.head.append(l);
});

const temWebgl = () => { try { return Boolean(document.createElement('canvas').getContext('webgl2')); } catch { return false; } };
function falhou(texto) {
  mundo.hidden = true;
  document.body.classList.remove('dentro');
  carga.hidden = true;
  nota.hidden = false;
  nota.textContent = texto;
  nota.setAttribute('role', 'alert');
}

function sair() {
  modulo.parar();
  mundo.hidden = true;
  document.body.classList.remove('dentro');
  for (const e of document.querySelectorAll('.topo, .rodape, #conteudo > section')) e.inert = false;
  if (location.hash === '#dentro') history.back();
  voltar?.focus?.({ preventScroll: true });
}

async function entrar({ modo, ponto }) {
  if (aAbrir) return;
  if (!temWebgl()) { falhou('Este browser não abre o mundo em 3D. Está tudo em texto e imagens mais abaixo.'); return; }
  aAbrir = true;
  voltar = document.activeElement;
  if (!modulo) scrollTo({ top: 0, behavior: 'instant' });
  carga.hidden = false;
  nota.hidden = true;
  const barra = carga.firstElementChild;
  const passo = (p) => { barra.style.transform = `scaleX(${p})`; carga.setAttribute('aria-valuenow', String(Math.round(p * 100))); };
  passo(0.05);
  try {
    if (!modulo) [modulo] = await Promise.all([import('/mundo/app.js'), estilos()]);
    passo(0.12);
    mundo.hidden = false;
    await modulo.abrirMundo(mundo.querySelector('canvas'), document.getElementById('painel'), dados, {
      modo, ponto, vistos: vistos(), aoSair: sair,
      aoCarregar: (p) => passo(0.12 + p * 0.85),
      aoFalhar: () => falhou('A placa gráfica deixou de responder. Recarrega a página para tentar outra vez.'),
      aoVer(id) {
        const todos = [...new Set([...vistos(), id])];
        try { localStorage.setItem(chave, JSON.stringify(todos)); } catch { /* sem armazenamento */ }
        if (utilizador() && dados.conta !== false) api('/caderno/vistos', { method: 'POST', body: { vistos: todos }, sessao: true }).catch(() => {});
      },
    });
    document.body.classList.add('dentro');
    for (const e of document.querySelectorAll('.topo, .rodape, #conteudo > section')) e.inert = true;
    if (location.hash !== '#dentro') history.pushState(null, '', '#dentro');
  } catch (e) {
    console.error(e);
    falhou('Não foi possível abrir o mundo. Está tudo em texto e imagens mais abaixo.');
  } finally {
    aAbrir = false;
    carga.hidden = true;
    nota.hidden = false;
  }
}
addEventListener('popstate', () => { if (document.body.classList.contains('dentro') && location.hash !== '#dentro') sair(); });

document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-entrar], [data-ponto]');
  if (b) entrar({ modo: b.dataset.entrar, ponto: b.dataset.ponto });
});
const ver = new URLSearchParams(location.search).get('ver');
if (ver && dados.pontos.some((p) => p.id === ver)) entrar({ modo: 'andar', ponto: ver });
else if (location.hash === '#dentro') history.replaceState(null, '', location.pathname + location.search);
