import { api, aviso, esc, falar, grelhaSvg, hanziWriter, opcoesEscrita, pinyinCor } from '../comum.js';
import { abrirTeste } from '../teste.js';

const caixaMeta = document.querySelector('[data-meta]');
const plano = document.querySelector('[data-plano]');
const palcoBloco = document.getElementById('palco');
const palco = document.querySelector('[data-palco]');
const extra = document.querySelector('[data-extra]');
const cal = document.querySelector('[data-calendario]');
const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>';
const NOMES = { licoes: ['Lição nova', 'lição', 'lições'], revisoes: ['Revisões', 'palavra', 'palavras'], escritos: ['Escrever', 'carácter', 'caracteres'], testes: ['Teste', 'teste', 'testes'] };
let dados = null;

const anel = (p, tam = 132) => `<svg class="anel" viewBox="0 0 120 120" width="${tam}" height="${tam}" aria-hidden="true"><circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="10"/>${p > 0 ? `<circle cx="60" cy="60" r="52" fill="none" stroke="url(#g-anel)" stroke-width="10" stroke-linecap="round" stroke-dasharray="${(p / 100) * 326.7} 326.7" transform="rotate(-90 60 60)"/>` : ""}<defs><linearGradient id="g-anel" x1="0" x2="1"><stop offset="0" stop-color="#ff6a3d"/><stop offset="1" stop-color="#ffd9a0"/></linearGradient></defs></svg>`;

async function carregar() {
  dados = await api('/hoje');
  desenharMeta();
  desenharPlano();
  desenharExtra();
  desenharCalendario();
}

function desenharMeta() {
  const { meta, partes, percentagem, cumprida } = dados.meta;
  caixaMeta.innerHTML = `<div class="meta-anel">${anel(percentagem)}<div class="meta-anel__tx"><b>${percentagem}%</b><small>da meta</small></div></div>
    <div class="meta-tx">
      <p class="k">Meta diária · ${esc(meta.nome ?? 'Pessoal')}</p>
      <h2>${cumprida ? 'Meta cumprida. A lanterna de hoje está acesa!' : 'Ainda falta um bocadinho.'}</h2>
      <ul class="meta-partes">${partes
        .map((p) => `<li class="${p.ok ? 'ok' : ''}"><span>${NOMES[p.id][0]}</span><b>${p.alvo ? `${p.feito} / ${p.alvo}` : 'Nada hoje'}</b><span class="mini-barra"><i style="width:${p.alvo ? Math.min(100, (p.feito / p.alvo) * 100) : 100}%"></i></span></li>`)
        .join('')}</ul>
      <p class="muted">Dias seguidos a estudar: <b>${dados.sequencia}</b></p>
    </div>
    <details class="meta-mudar"><summary>Mudar a meta</summary>
      <form data-form-meta>
        <fieldset><legend class="sr">Meta pronta</legend>${Object.entries(dados.metas)
          .map(([k, m]) => `<label class="meta-op"><input type="radio" name="tipo" value="${k}"${meta.tipo === k ? ' checked' : ''}><span><b>${esc(m.nome)}</b><small>${m.licoes} ${m.licoes === 1 ? 'lição' : 'lições'} · ${m.revisoes} revisões · ${m.escritos} caracteres · ${m.testes} ${m.testes === 1 ? 'teste' : 'testes'}</small></span></label>`)
          .join('')}<label class="meta-op"><input type="radio" name="tipo" value="pessoal"${meta.tipo === 'pessoal' ? ' checked' : ''}><span><b>Pessoal</b><small>Escolhe os números</small></span></label></fieldset>
        <div class="meta-numeros">${['licoes', 'revisoes', 'escritos', 'testes'].map((k) => `<label>${NOMES[k][0]}<input type="number" name="${k}" min="0" max="200" value="${meta[k]}"></label>`).join('')}</div>
        <button class="btn" type="submit">Guardar a meta</button>
      </form>
    </details>`;
  const form = caixaMeta.querySelector('[data-form-meta]');
  const numeros = form.querySelector('.meta-numeros');
  const ver = () => (numeros.hidden = form.tipo.value !== 'pessoal');
  ver();
  form.addEventListener('change', ver);
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const corpo = { tipo: form.tipo.value };
    if (corpo.tipo === 'pessoal') for (const k of ['licoes', 'revisoes', 'escritos', 'testes']) corpo[k] = Number(form[k].value) || 0;
    await api('/meta', { method: 'POST', body: corpo });
    aviso('Meta guardada.');
    carregar();
  });
}

function passo(id) {
  return dados.meta.partes.find((p) => p.id === id);
}

function desenharPlano() {
  const r = passo('revisoes');
  const l = passo('licoes');
  const e = passo('escritos');
  const t = passo('testes');
  const estado = (p) => (p.ok ? '<span class="estado ok">Feito</span>' : `<span class="estado">${p.feito} / ${p.alvo}</span>`);
  const o = dados.ontem;
  const DIA = new Intl.DateTimeFormat('pt-PT', { weekday: 'long', day: 'numeric', month: 'long' });
  const quando = (dia) => {
    const dif = Math.round((Date.parse(new Date().toISOString().slice(0, 10)) - Date.parse(dia)) / 86400000);
    return dif === 1 ? 'ontem' : `${DIA.format(new Date(dia))} (há ${dif} dias)`;
  };
  const passos = [];
  // 1. Recordar a matéria do último dia de estudo: as palavras e um teste só com elas
  if (o) {
    passos.push(`<li class="passo-dia passo-ontem${o.teste ? ' feito' : ''}"><span class="passo-dia__n">↺</span><div><h3>Recordar a matéria de ${esc(quando(o.dia))}</h3>
      <p>${o.licoes.map((l) => `<b>${esc(l.titulo)}</b>`).join(', ')} · ${o.palavras.length} palavras</p>
      <div class="ontem-palavras">${o.palavras.slice(0, 14).map((w) => `<button type="button" class="ontem-p" data-falar="${esc(w.h)}" aria-label="Ouvir ${esc(w.h)}"><span class="zh">${esc(w.h)}</span><small>${pinyinCor(w.p)}</small></button>`).join('')}</div>
      ${o.teste ? `<p class="muted">Teste feito hoje: <b>${o.teste.nota}%</b>${o.teste.nota < 60 ? ' · convém repetir a lição antes de avançar.' : ' · podes avançar.'}</p>` : '<p class="muted">Primeiro ouve as palavras (toca nelas) e depois faz o teste.</p>'}</div>
      ${o.teste ? '<span class="estado ok">Feito</span>' : '<span class="estado">Por fazer</span>'}<button class="btn" type="button" data-acao="ontem">${o.teste ? 'Repetir o teste' : 'Fazer o teste'}</button></li>`);
  }
  passos.push(`<li class="passo-dia${r.ok ? ' feito' : ''}"><span class="passo-dia__n">N</span><div><h3>Rever</h3><p>${dados.meta.pendentes ? `${dados.meta.pendentes} ${dados.meta.pendentes === 1 ? 'palavra espera' : 'palavras esperam'} por ti. Lembras-te delas?` : 'Não há palavras para rever hoje.'}</p></div>${estado(r)}${dados.meta.pendentes ? '<button class="btn" type="button" data-acao="rever">Rever agora</button>' : ''}</li>`);
  // 3. Continuação: a lição seguinte, ou repetir a anterior se correu mal
  const rep = o?.repetir;
  passos.push(`<li class="passo-dia${l.ok ? ' feito' : ''}"><span class="passo-dia__n">N</span><div><h3>${o ? 'Continuação: lição nova' : 'Lição nova'}</h3>${
    rep ? `<p class="aviso-rep">Antes de avançar, refaz <b>${esc(rep.titulo)}</b>: a matéria anterior ainda não está segura.</p>` : ''
  }${dados.licao ? `<p><span class="zh">${esc(dados.licao.primeiro)}</span> <b>${esc(dados.licao.titulo)}</b> · ${esc(dados.licao.nivel)}, ${esc(dados.licao.ano.split(' · ')[0])}</p><p class="muted">${esc(dados.licao.resumo ?? '')}</p>` : '<p>Acabaste o programa todo!</p>'}</div>${estado(l)}<div class="passo-botoes">${rep ? `<a class="btn" href="/licao/${rep.id}?de=hoje">Refazer a lição</a>` : ''}${dados.licao ? `<a class="btn${rep ? ' sec' : ''}" href="/licao/${dados.licao.id}?de=hoje">${rep ? 'Avançar mesmo assim' : 'Começar a lição'}</a>` : ''}</div></li>`);
  passos.push(`<li class="passo-dia${e.ok ? ' feito' : ''}"><span class="passo-dia__n">N</span><div><h3>Escrever à mão</h3><p>${o ? 'Primeiro os caracteres da matéria anterior, depois os que menos escreveste:' : 'Traça estes caracteres, traço a traço:'}</p><div class="chars-dia">${dados.escrever.map((c) => `<button type="button" class="zh" data-escrever="${esc(c)}" aria-label="Escrever ${esc(c)}">${esc(c)}</button>`).join('')}</div></div>${estado(e)}</li>`);
  passos.push(`<li class="passo-dia${t.ok ? ' feito' : ''}"><span class="passo-dia__n">N</span><div><h3>Teste do dia</h3><p>10 perguntas rápidas com tudo o que já aprendeste.</p></div>${estado(t)}<button class="btn" type="button" data-acao="teste">Fazer o teste</button></li>`);
  let n = 0;
  plano.innerHTML = passos.join('').replace(/passo-dia__n">(N|↺)</g, () => `passo-dia__n">${++n}<`);
}

function abrirPalco() {
  palcoBloco.hidden = false;
  palcoBloco.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
}
const fechar = () => {
  palcoBloco.hidden = true;
  carregar();
};

plano.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-acao], [data-escrever]');
  if (!b) return;
  abrirPalco();
  if (b.dataset.acao === 'rever') {
    await abrirTeste(palco, 'revisao', null, {
      registar: false,
      aoResponder: (p, certo) => api('/revisao', { method: 'POST', body: { h: p.h, certo } }),
      botoesFim: [['Voltar ao plano', fechar]],
    });
  } else if (b.dataset.acao === 'ontem') {
    await abrirTeste(palco, 'ontem', null, { botoesFim: [['Voltar ao plano', fechar], ['Repetir', () => b.click()]] });
  } else if (b.dataset.acao === 'teste') {
    await abrirTeste(palco, 'rapido', null, { botoesFim: [['Voltar ao plano', fechar], ['Outro teste', () => b.click()]] });
  } else if (b.dataset.escrever) {
    escrever(b.dataset.escrever);
  }
});

// Escrever um carácter dentro do palco, com correção traço a traço
async function escrever(c) {
  const lista = dados.escrever;
  const i = lista.indexOf(c);
  palco.classList.remove('teste');
  palco.innerHTML = `<div class="t-topo"><span class="k">Escrever · ${i + 1} de ${lista.length}</span><button class="btn sec" type="button" data-fechar>Voltar ao plano</button></div>
    <div class="escrever-dia"><div class="quadro" data-q>${grelhaSvg}</div>
    <div class="escrever-dia__info"><div class="zh" style="font-size:56px;line-height:1">${esc(c)}</div><div data-info class="muted">…</div>
    <div class="escrever__acoes"><button class="btn sec" type="button" data-ver>Ver os traços</button><button class="ic-btn" type="button" data-falar="${esc(c)}" aria-label="Ouvir">${PLAY}</button></div>
    <p data-estado aria-live="polite">Escreve no quadro, traço a traço.</p></div></div>`;
  palco.querySelector('[data-fechar]').onclick = fechar;
  api(`/caractere/${encodeURIComponent(c)}`)
    .then(async (d) => {
      const en = d.definicao.split(';')[0];
      const pt = await api('/traduzir', { method: 'POST', body: { textos: [en] } }).then((r) => r.traducoes[en]).catch(() => null);
      palco.querySelector('[data-info]').innerHTML = `${pinyinCor(d.pinyin.join(', '))} · ${esc(pt ?? en)}`;
    })
    .catch(() => {});
  const HW = await hanziWriter();
  const q = palco.querySelector('[data-q]');
  const w = HW.create(q, c, { ...opcoesEscrita, width: q.clientWidth || 280, height: q.clientWidth || 280, showOutline: true });
  palco.querySelector('[data-ver]').onclick = () => w.animateCharacter({ onComplete: () => quiz() });
  const estado = palco.querySelector('[data-estado]');
  const quiz = () =>
    w.quiz({
      showHintAfterMisses: 2,
      onMistake: (s) => (estado.textContent = `Esse traço não bate certo: tenta outra vez.`),
      onCorrectStroke: (s) => (estado.textContent = `Certo. Faltam ${s.strokesRemaining}.`),
      onComplete: async (s) => {
        await api('/escrita', { method: 'POST', body: { c } }).catch(() => {});
        estado.innerHTML = `<b>${s.totalMistakes ? `Feito, com ${s.totalMistakes} engano(s).` : 'Perfeito!'}</b>`;
        const prox = lista[i + 1];
        const acoes = palco.querySelector('.escrever__acoes');
        acoes.insertAdjacentHTML('beforeend', prox ? `<button class="btn" type="button" data-prox>Seguinte: <span class="zh">${esc(prox)}</span></button>` : '<button class="btn" type="button" data-prox>Acabar</button>');
        acoes.querySelector('[data-prox]').onclick = () => (prox ? escrever(prox) : fechar());
      },
    });
  quiz();
  palco.focus({ preventScroll: true });
}

function desenharExtra() {
  const { frase, proverbio } = dados;
  extra.innerHTML = `<div class="dia-cartoes">
    <article class="cartao"><p class="k">Frase do dia · ${esc(frase.tema)}</p><div class="cartao__zh longo">${esc(frase.zh)}</div><div class="cartao__py">${pinyinCor(frase.py)}</div><div class="cartao__pt">${esc(frase.pt)}</div><div class="cartao__acoes"><button class="ic-btn" type="button" data-falar="${esc(frase.zh)}" aria-label="Ouvir a frase">${PLAY}</button><button class="ic-btn repetir" type="button" data-repetir="${esc(frase.zh)}" aria-label="Repetir em voz alta"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button></div></article>
    <article class="cartao"><p class="k">Provérbio do dia (成语)</p><div class="cartao__zh longo">${esc(proverbio.zh)}</div><div class="cartao__py">${pinyinCor(proverbio.py)}</div><div class="cartao__pt">${esc(proverbio.sentido)}</div><div class="cartao__en">À letra: ${esc(proverbio.letra)}</div><div class="cartao__acoes"><button class="ic-btn" type="button" data-falar="${esc(proverbio.zh)}" aria-label="Ouvir o provérbio">${PLAY}</button></div></article>
  </div>`;
}

function desenharCalendario() {
  const fmt = new Intl.DateTimeFormat('pt-PT', { day: 'numeric', month: 'short' });
  const texto = ['sem estudo', 'estudaste', 'meta cumprida'];
  // começa numa segunda-feira para as colunas serem semanas
  const primeiro = new Date(dados.calendario[0].dia);
  const vazios = (primeiro.getDay() + 6) % 7;
  cal.innerHTML = `<div class="cal-grelha" role="list">${'<span class="cal-vazio" aria-hidden="true"></span>'.repeat(vazios)}${dados.calendario
    .map((d) => `<span role="listitem" class="c${d.nivel}" title="${fmt.format(new Date(d.dia))}: ${texto[d.nivel]}"><span class="sr">${fmt.format(new Date(d.dia))}: ${texto[d.nivel]}</span></span>`)
    .join('')}</div>`;
}

carregar().catch(() => (caixaMeta.innerHTML = '<p class="muted">Não consegui carregar a aula de hoje.</p>'));
