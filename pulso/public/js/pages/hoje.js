import { api } from '../api.js';
import { requireRole } from '../session.js';
import { copiaPlano, copiaTreino, guardarPlano, guardarTreino, porNaFila } from '../store.js';
import { DIAS_C, addDays, alvoNaSemana, announce, calmo, dayLong, esc, fmtAlvo, ritmoPadrao, seriesNaSemana, todayISO, toast, weekday, wgerImg } from '../utils.js';
import { dose, guardarImagens, imgDe, linkDe, nomeDe } from '../shared/plano-ui.js';

const raiz = document.querySelector('[data-hoje]');
const $ = (s) => raiz.querySelector(s);
const corpo = $('[data-h-corpo]');
const lado = $('[data-h-lado]');
const hoje = todayISO();
const pedido = new URLSearchParams(location.search).get('data');
const data = /^\d{4}-\d{2}-\d{2}$/.test(pedido ?? '') ? pedido : hoje;

let pacote = null;
let treino = null;

const user = await requireRole('pessoa');
if (user) carregar();

async function carregar() {
  let offline = false;
  let registo = null;
  try {
    const [p, t] = await Promise.all([api('/plano', { auth: true }), api(`/treino?data=${data}`, { auth: true })]);
    pacote = p;
    registo = t.registo;
    guardarPlano(p);
    guardarTreino(data, { registo });
    guardarImagens(p.exercicios);
  } catch (err) {
    if (err.status === 404) return semPlano();
    if (err.status !== 0) return falhou(err.message);
    offline = true;
    pacote = copiaPlano();
    registo = copiaTreino(data)?.registo ?? null;
    if (!pacote) return falhou('Sem rede e ainda sem cópia do plano neste aparelho. Abre o Pulso uma vez com ligação.');
  }
  offline ||= !navigator.onLine;
  $('[data-offline]').hidden = !offline;
  treino = treinoDe(pacote, data);
  mostrar(registo);
}

// O treino de uma data, calculado a partir do plano (funciona igual com e sem rede)
function treinoDe(p, d) {
  const s = p.sessoes.find((x) => x.data === d);
  if (!s) return null;
  return { ...s, dia: p.plano.dias.find((x) => x.id === s.diaId), minutos: p.minutos[s.diaId] };
}

function semPlano() {
  $('[data-carrega]').hidden = true;
  $('[data-h-titulo]').textContent = 'Ainda não tens plano';
  corpo.hidden = false;
  corpo.innerHTML = `<div class="fim-dia"><h2>Começa por criar o teu plano</h2><p>Leva três minutos: idade, peso, saúde, forma física, material e objetivo.</p><a class="bt bt--lima" href="/criar">Criar o meu plano</a></div>`;
}

function falhou(msg) {
  $('[data-carrega]').hidden = true;
  corpo.hidden = false;
  corpo.innerHTML = `<div class="fim-dia"><h2>Não foi possível abrir o treino</h2><p>${esc(msg)}</p><button class="bt bt--fio" type="button" data-recarregar>Tentar outra vez</button></div>`;
  corpo.querySelector('[data-recarregar]').addEventListener('click', () => location.reload());
}

function semanaMini() {
  const seg = addDays(data, 1 - weekday(data));
  return `<nav class="semana-mini" aria-label="Esta semana">${Array.from({ length: 7 }, (_, i) => {
    const d = addDays(seg, i);
    const s = pacote.sessoes.find((x) => x.data === d);
    const cls = [s && 'treino', s?.feita && 'feito'].filter(Boolean).join(' ');
    const conteudo = `${DIAS_C[i + 1]}<b>${Number(d.slice(8))}</b><i aria-hidden="true"></i>`;
    const rotulo = `${dayLong(d)}${s ? (s.feita ? ', treino feito' : ', dia de treino') : ', descanso'}`;
    return s ? `<a class="${cls}" href="/hoje?data=${d}" aria-label="${rotulo}"${d === data ? ' aria-current="date"' : ''}>${conteudo}</a>` : `<span aria-label="${rotulo}"${d === data ? ' aria-current="date"' : ''}>${conteudo}</span>`;
  }).join('')}</nav>`;
}

function mostrar(registo) {
  $('[data-carrega]').hidden = true;
  const ehHoje = data === hoje;
  $('[data-h-data]').textContent = `${ehHoje ? 'Hoje · ' : ''}${dayLong(data)}`;
  corpo.hidden = false;

  if (!treino) {
    const prox = pacote.sessoes.find((s) => s.data > data);
    $('[data-h-titulo]').textContent = data > pacote.fim ? 'O plano terminou' : 'Dia de descanso';
    $('[data-h-meta]').innerHTML = '';
    corpo.innerHTML = `<div class="fim-dia"><h2>${data > pacote.fim ? 'Parabéns, chegaste ao fim do plano.' : ehHoje ? 'Hoje o corpo recupera.' : 'Neste dia não havia treino.'}</h2>
      <p>${prox ? `Próximo treino: <b>${esc(pacote.plano.dias.find((d) => d.id === prox.diaId)?.titulo)}</b>, ${dayLong(prox.data)}.` : 'Cria um plano novo para continuar.'}</p>
      ${prox ? `<a class="bt bt--fio" href="/hoje?data=${prox.data}">Ver o próximo treino</a>` : '<a class="bt bt--lima" href="/criar">Criar plano novo</a>'}
      ${semanaMini()}</div>`;
    lado.hidden = true;
    return;
  }

  const { dia, semana } = treino;
  const ex = pacote.exercicios;
  const r = (pacote.ritmo ?? ritmoPadrao(pacote.plano.semanas))[semana - 1];
  $('[data-h-titulo]').textContent = dia.titulo;
  $('[data-h-meta]').innerHTML = `<span>Semana ${semana} de ${pacote.plano.semanas}</span><span>~${treino.minutos} min</span><span>${dia.blocos.principal.length} exercícios</span>${registo ? '<span class="ok">✓ registado</span>' : ''}`;

  const feitas = new Map((registo?.itens ?? []).map((it) => [it.itemId, it.series]));
  const minutosDe = (itens) => Math.max(1, Math.round(itens.reduce((t, it) => t + it.alvo + 10, 0) / 60));
  const lista = (titulo, itens) =>
    itens.length
      ? `<section class="hx-lista"><h2 class="fase">${titulo} · ${minutosDe(itens)} min</h2><ol>${itens.map((it) => `<li><span>${esc(nomeDe(ex, it.slug))}</span><b>${dose(it, r)}</b></li>`).join('')}</ol></section>`
      : '';
  corpo.innerHTML = `${semanaMini()}
    ${avisoSemana(r)}
    ${lista('Aquecer', dia.blocos.aquecimento)}
    <h2 class="fase">Treino</h2>
    ${dia.blocos.principal.map((it, k) => cartao(it, k, r, feitas.get(it.id))).join('')}
    ${lista('Alongar', dia.blocos.alongar)}`;

  lado.hidden = false;
  if (registo) {
    if (registo.esforco) lado.querySelector(`[name=esforco][value="${registo.esforco}"]`).checked = true;
    if (registo.sensacao) lado.querySelector(`[name=sensacao][value="${registo.sensacao}"]`).checked = true;
    if (registo.dor) lado.querySelector(`[name=dor][value="${registo.dor}"]`).checked = true;
    avisoDor();
    lado.querySelector('[name=notas]').value = registo.notas ?? '';
    lado.querySelector('[data-gravado]').textContent = 'Já registaste este treino. Guardar outra vez substitui o registo.';
  }
  lado.querySelector('[name=duracao]').value = registo?.duracao ?? treino.minutos;
  const futuro = data > hoje;
  const gravar = lado.querySelector('[data-gravar]');
  gravar.disabled = futuro;
  gravar.textContent = futuro ? 'Ainda não chegou este dia' : registo ? 'Atualizar registo' : 'Guardar treino';
  corpo.querySelectorAll('.hx').forEach(atualizarCartao);
  if ('bluetooth' in navigator) lado.querySelector('[data-cinta]').hidden = false;
}

// O que muda nesta semana, dito numa linha
function avisoSemana(r) {
  if (!r) return '';
  const t =
    r.tipo === 'adaptacao'
      ? ['Semana de adaptação', 'Uma série a menos para o corpo se habituar. Aprende bem os movimentos.']
      : r.tipo === 'leve'
        ? ['Semana leve', 'Uma série a menos para recuperar. As metas voltam a subir na próxima.']
        : r.travada === 'dor'
          ? ['Metas iguais à semana passada', 'Registaste dor numa articulação. Se continuar, troca o exercício no Plano.']
          : r.travada === 'esforco'
            ? ['Metas iguais à semana passada', 'O esforço chegou a 9 ou mais. Consolida antes de subir.']
            : null;
  return t ? `<p class="semana-aviso"><b>${t[0]}</b> ${t[1]}</p>` : '';
}

function cartao(it, k, r, feitas) {
  const ex = pacote.exercicios;
  const info = ex[it.slug] ?? {};
  const alvo = alvoNaSemana(it, r);
  const total = seriesNaSemana(it, r);
  const nome = nomeDe(ex, it.slug);
  const series = Array.from({ length: total }, (_, i) => {
    const v = feitas?.[i] ?? alvo;
    const ok = feitas ? i < feitas.length : false;
    return `<li class="serie${ok ? ' feita' : ''}" data-serie>
      <span class="serie__n">${i + 1}</span>
      <span class="serie__v"><button type="button" data-menos aria-label="Menos uma na série ${i + 1}">−</button><input type="number" inputmode="numeric" min="0" max="500" value="${v}" aria-label="${it.unidade === 's' ? 'Segundos' : 'Repetições'} de ${esc(nome)}, série ${i + 1}"><button type="button" data-mais aria-label="Mais uma na série ${i + 1}">+</button></span>
      <button class="serie__ok" type="button" aria-pressed="${ok}" data-ok aria-label="${it.unidade === 's' ? `Cronometrar ${alvo} segundos e marcar` : 'Marcar'} série ${i + 1} de ${esc(nome)} como feita">${it.unidade === 's' && !ok ? '▶' : '✓'}</button>
    </li>`;
  }).join('');
  return `<article class="hx" data-item="${it.id}" data-slug="${it.slug}" data-unidade="${it.unidade}" data-descanso="${it.descanso}" data-alvo="${alvo}">
    <header class="hx__cab">
      ${wgerImg(imgDe(ex, it.slug), `Ilustração de ${nome}`, '(max-width: 640px) 72px, 96px')}
      <div class="hx__tx"><p class="hx__n">${k + 1}/${treino.dia.blocos.principal.length} · ${esc(info.padrao ?? '')}</p><h3>${esc(nome)}</h3>
        <p class="hx__alvo">${total} × ${fmtAlvo(it, alvo)}${it.descanso ? `<span>descanso ${it.descanso} s</span>` : ''}</p>${info.usa ? `<p class="hx__usa">Com ${esc(info.usa.toLowerCase())}</p>` : ''}</div>
    </header>
    <ol class="series" aria-label="Séries de ${esc(nome)}">${series}</ol>
    <details class="hx__mais"><summary>Técnica e segurança</summary>
      ${info.dica ? `<p>${esc(info.dica)}</p>` : ''}
      ${info.cuidado ? `<p class="hx__cuidado">${esc(info.cuidado)}</p>` : ''}
      ${info.facil ? `<p class="hx__facil">Custa demais ou dói? Faz <b>${esc(info.facil.nome)}</b>. Podes trocar de vez no Plano.</p>` : ''}
      ${linkDe(ex, it.slug) ? `<a class="hx__lk" href="${linkDe(ex, it.slug)}">Como fazer, imagens e vídeo</a>` : ''}
    </details>
  </article>`;
}

function atualizarCartao(card) {
  const series = [...card.querySelectorAll('[data-serie]')];
  card.classList.toggle('feito', series.every((s) => s.classList.contains('feita')));
}

// ---------- séries e cronómetro ----------

let cron = null;
function parar() {
  if (!cron) return;
  clearInterval(cron.id);
  cron.el.remove();
  cron = null;
}
function cronometro(segundos, { titulo, trabalho = false, fim }) {
  parar();
  const el = document.createElement('div');
  el.className = `descanso${trabalho ? ' descanso--trabalho' : ''}`;
  el.setAttribute('role', 'timer');
  el.innerHTML = `<span>${esc(titulo)}</span><b aria-live="off">${segundos}s</b><button class="bt bt--p" type="button">${trabalho ? 'Parar' : 'Saltar'}</button>`;
  document.body.append(el);
  let resta = segundos;
  const b = el.querySelector('b');
  const terminar = () => {
    parar();
    if (!calmo() && navigator.userActivation?.hasBeenActive) navigator.vibrate?.([180, 80, 180]);
    fim?.();
  };
  el.querySelector('button').addEventListener('click', terminar);
  cron = {
    el,
    id: setInterval(() => {
      resta--;
      b.textContent = `${resta}s`;
      if (resta <= 0) terminar();
    }, 1000),
  };
  announce(`${titulo}: ${segundos} segundos`);
}

function marcar(serie, feita) {
  serie.classList.toggle('feita', feita);
  const bt = serie.querySelector('[data-ok]');
  bt.setAttribute('aria-pressed', String(feita));
  const card = serie.closest('.hx');
  if (card.dataset.unidade === 's') bt.textContent = feita ? '✓' : '▶';
  atualizarCartao(card);
  if (!feita) return;
  const todas = [...card.querySelectorAll('[data-serie]')];
  const descanso = Number(card.dataset.descanso);
  const ultima = todas.at(-1) === serie;
  if (descanso && !ultima) cronometro(descanso, { titulo: 'Descanso' });
  else if (ultima) announce(`${card.querySelector('h3').textContent} feito`);
}

corpo.addEventListener('click', (e) => {
  const serie = e.target.closest('[data-serie]');
  if (!serie) return;
  const input = serie.querySelector('input');
  if (e.target.closest('[data-menos]')) input.value = Math.max(0, Number(input.value) - (serie.closest('.hx').dataset.unidade === 's' ? 5 : 1));
  if (e.target.closest('[data-mais]')) input.value = Math.min(500, Number(input.value) + (serie.closest('.hx').dataset.unidade === 's' ? 5 : 1));
  if (e.target.closest('[data-ok]')) {
    const card = serie.closest('.hx');
    const feita = serie.classList.contains('feita');
    if (card.dataset.unidade === 's' && !feita) {
      const inicio = Date.now();
      cronometro(Number(input.value) || Number(card.dataset.alvo), {
        titulo: card.querySelector('h3').textContent,
        trabalho: true,
        fim: () => {
          input.value = Math.max(1, Math.round((Date.now() - inicio) / 1000));
          marcar(serie, true);
        },
      });
    } else marcar(serie, !feita);
  }
});

// ---------- guardar ----------

lado.querySelector('[data-gravar]').addEventListener('click', async () => {
  const itens = [...corpo.querySelectorAll('.hx')].map((card) => ({
    itemId: card.dataset.item,
    slug: card.dataset.slug,
    unidade: card.dataset.unidade,
    series: [...card.querySelectorAll('[data-serie].feita input')].map((i) => Math.max(0, Math.min(500, Number(i.value) || 0))),
  }));
  if (!itens.some((i) => i.series.length)) {
    toast('Marca com ✓ as séries que fizeste.', { erro: true });
    return;
  }
  const f = (n) => lado.querySelector(`[name=${n}]:checked`)?.value ?? null;
  const registo = {
    diaId: treino.diaId,
    itens,
    esforco: f('esforco') ? Number(f('esforco')) : null,
    sensacao: f('sensacao'),
    dor: f('dor'),
    notas: lado.querySelector('[name=notas]').value.trim(),
    duracao: Number(lado.querySelector('[name=duracao]').value) || null,
  };
  const bt = lado.querySelector('[data-gravar]');
  bt.disabled = true;
  try {
    await api(`/registos/${data}`, { method: 'PUT', body: registo, auth: true });
    guardarTreino(data, { registo: { ...registo, data } });
    const s = pacote.sessoes.find((x) => x.data === data);
    if (s) s.feita = true;
    guardarPlano(pacote);
    lado.querySelector('[data-gravado]').textContent = 'Guardado. Vê a evolução em Progresso.';
    toast('Treino guardado. Bom trabalho!');
    bt.textContent = 'Atualizar registo';
  } catch (err) {
    if (err.status === 0) {
      porNaFila(data, registo);
      guardarTreino(data, { registo: { ...registo, data } });
      lado.querySelector('[data-gravado]').textContent = 'Guardado neste aparelho. É enviado quando houver rede.';
      toast('Sem rede: guardado no telemóvel.');
    } else toast(err.message, { erro: true });
  } finally {
    bt.disabled = false;
  }
});

// Dor numa articulação: explica o que fazer
function avisoDor() {
  lado.querySelector('[data-aviso-dor]').hidden = lado.querySelector('[name=dor]:checked')?.value !== 'articulacao';
}
lado.addEventListener('change', (e) => {
  if (e.target.name === 'dor') avisoDor();
});

// ---------- cinta cardíaca (Web Bluetooth, experimental) ----------

lado.querySelector('[data-ligar-cinta]').addEventListener('click', async (e) => {
  const bt = e.currentTarget;
  try {
    const aparelho = await navigator.bluetooth.requestDevice({ filters: [{ services: ['heart_rate'] }] });
    const servidor = await aparelho.gatt.connect();
    const servico = await servidor.getPrimaryService('heart_rate');
    const medida = await servico.getCharacteristic('heart_rate_measurement');
    await medida.startNotifications();
    const saida = lado.querySelector('[data-bpm]');
    medida.addEventListener('characteristicvaluechanged', (ev) => {
      const v = ev.target.value;
      // Bit 0 das flags: o valor vem em 16 bits em vez de 8
      saida.textContent = v.getUint8(0) & 1 ? v.getUint16(1, true) : v.getUint8(1);
    });
    aparelho.addEventListener('gattserverdisconnected', () => {
      saida.textContent = '—';
      bt.textContent = 'Ligar cinta Bluetooth';
    });
    bt.textContent = `Ligado: ${aparelho.name ?? 'cinta'}`;
  } catch (err) {
    if (err.name !== 'NotFoundError') toast('Não foi possível ligar à cinta.', { erro: true });
  }
});
