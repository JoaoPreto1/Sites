import { api, esc, falar, pinyinCor } from '../comum.js';
import { abrirTeste } from '../teste.js';

// Resumo: o que vence hoje e nos próximos dias, e quantas palavras há em cada caixa
const resumo = document.querySelector('[data-rev-resumo]');
const DIAS = new Intl.DateTimeFormat('pt-PT', { weekday: 'short' });
async function desenharResumo() {
  const { dias, caixas } = await api('/revisao/previsao');
  const max = Math.max(1, ...dias.map((d) => d.n));
  const total = caixas.reduce((a, b) => a + b, 0);
  resumo.innerHTML = `<div class="rev-cartao"><p class="k">Próximos 7 dias</p><div class="rev-barras">${dias
    .map((d, k) => `<div class="rev-dia"><span class="rev-n">${d.n}</span><span class="rev-col" style="height:${8 + (d.n / max) * 72}px"></span><small>${k === 0 ? 'hoje' : DIAS.format(new Date(d.dia))}</small></div>`)
    .join('')}</div></div>
    <div class="rev-cartao"><p class="k">As ${total} palavras por caixa</p><div class="rev-caixas">${caixas
      .map((n, k) => `<div class="rev-caixa" title="Caixa ${k + 1}: volta a cada ${[1, 2, 4, 8, 16, 32, 64][k]} dias"><b>${n}</b><small>${[1, 2, 4, 8, 16, 32, 64][k]} d</small></div>`)
      .join('')}</div><p class="muted">Quanto mais à direita, mais bem sabida está a palavra.</p></div>`;
}
desenharResumo().catch(() => {});

let modo = 'cartoes';
document.querySelectorAll('[data-modo]').forEach((b) =>
  b.addEventListener('click', () => {
    modo = b.dataset.modo;
    document.querySelectorAll('[data-modo]').forEach((x) => x.classList.toggle('on', x === b));
    arrancar();
  }),
);
function arrancar() {
  if (modo === 'cartoes') {
    caixa.classList.remove('teste');
    return comecar();
  }
  return abrirTeste(caixa, 'revisao', null, {
    registar: false,
    aoResponder: async (p, certo) => {
      await api('/revisao', { method: 'POST', body: { h: p.h, certo } });
      desenharResumo().catch(() => {});
    },
    botoesFim: [['Ver se há mais', arrancar]],
  }).then(() => {
    if (!caixa.querySelector('.t-opcoes') && !caixa.querySelector('.t-fim')) caixa.innerHTML = '<p class="k">Nada para rever hoje</p><h2 class="t2">Está tudo em dia</h2><a class="btn" href="/testes">Fazer um teste</a>';
  });
}

const caixa = document.querySelector('[data-revisao]');
let cartoes = [];
let i = 0;
let certas = 0;

async function comecar() {
  ({ cartoes } = await api('/revisao'));
  i = 0;
  certas = 0;
  if (!cartoes.length) {
    caixa.innerHTML = '<p class="k">Nada para rever hoje</p><h2 class="t2">Está tudo em dia</h2><p class="muted">As palavras das lições que acabas entram aqui. Volta amanhã ou faz uma lição nova.</p><a class="btn" href="/niveis">Ver as lições</a>';
    return;
  }
  mostrar();
}

function mostrar() {
  const c = cartoes[i];
  if (!c) {
    caixa.innerHTML = `<p class="k">Revisão feita</p><div class="resultado">${certas} / ${cartoes.length}</div><p class="muted">As que falhaste voltam já amanhã.</p><button class="btn" type="button" data-de-novo>Ver se há mais</button>`;
    caixa.querySelector('[data-de-novo]').onclick = comecar;
    return;
  }
  caixa.innerHTML = `<p class="k">${i + 1} de ${cartoes.length} · caixa ${c.caixa + 1}</p>
    <div class="grande zh">${esc(c.h)}</div>
    <p class="muted">Lembras-te do som e do significado? Pensa primeiro e depois vira o cartão.</p>
    <div class="acoes"><button class="btn" type="button" data-virar>Virar o cartão</button></div>`;
  caixa.querySelector('[data-virar]').focus({ preventScroll: true });
  caixa.querySelector('[data-virar]').onclick = () => {
    falar(c.h);
    caixa.querySelector('.muted').outerHTML = `<div class="resp"><div class="cartao__py">${pinyinCor(c.p ?? '')}</div><div class="cartao__pt">${esc(c.pt ?? '')}</div></div>`;
    caixa.querySelector('.acoes').innerHTML = `<button class="btn sec" type="button" data-r="0">Não sabia</button><button class="btn" type="button" data-r="1">Sabia</button>`;
    caixa.querySelector('[data-r="1"]').focus({ preventScroll: true });
    caixa.querySelectorAll('[data-r]').forEach((b) =>
      b.addEventListener('click', async () => {
        const certo = b.dataset.r === '1';
        if (certo) certas++;
        await api('/revisao', { method: 'POST', body: { h: c.h, certo } }).catch(() => {});
        desenharResumo().catch(() => {});
        i++;
        mostrar();
      }),
    );
  };
}

arrancar().catch(() => (caixa.innerHTML = '<p class="muted">Não consegui carregar a revisão.</p>'));
