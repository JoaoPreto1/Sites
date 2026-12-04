import { api } from '../api.js';
import { requireRole } from '../session.js';
import { copiaPlano, guardarPlano } from '../store.js';
import { DIAS, DIAS_C, addDays, announce, dayShort, esc, fmtAlvo, todayISO, toast, weekday, wgerImg } from '../utils.js';
import { dose, guardarImagens, imgDe, linkDe, nomeDe } from '../shared/plano-ui.js';

const raiz = document.querySelector('[data-plano]');
const corpo = raiz.querySelector('[data-p-corpo]');
const dlgTroca = document.querySelector('[data-dlg-troca]');
const dlgMat = document.querySelector('[data-dlg-material]');
const hoje = todayISO();

let pacote = null;
let offline = false;
let catalogo = null;

const user = await requireRole('pessoa');
if (user) carregar();

async function carregar() {
  try {
    pacote = await api('/plano', { auth: true });
    guardarPlano(pacote);
    guardarImagens(pacote.exercicios);
  } catch (err) {
    raiz.querySelector('[data-carrega]').hidden = true;
    if (err.status === 404) {
      corpo.hidden = false;
      corpo.innerHTML = `<div class="vazio"><h2>Ainda não tens plano</h2><p>Responde a umas perguntas e o Pulso monta-o para ti.</p><a class="bt bt--lima" href="/criar">Criar o meu plano</a></div>`;
      return;
    }
    if (err.status !== 0 || !(pacote = copiaPlano())) {
      corpo.hidden = false;
      corpo.innerHTML = `<div class="vazio"><h2>Não foi possível abrir o plano</h2><p>${esc(err.message)}</p></div>`;
      return;
    }
    offline = true;
  }
  offline ||= !navigator.onLine;
  raiz.querySelector('[data-offline]').hidden = !offline;
  mostrar();
}

// Depois de cada alteração o servidor devolve o plano inteiro: volta-se a desenhar
async function mudar(caminho, opcoes, ok) {
  if (offline) return toast('Para mudar o plano é preciso ligação.', { erro: true });
  try {
    const novo = await api(caminho, { auth: true, ...opcoes });
    pacote = novo;
    guardarPlano(pacote);
    mostrar();
    if (ok) {
      toast(ok);
      announce(ok);
    }
    return novo;
  } catch (err) {
    toast(err.message, { erro: true });
    return null;
  }
}

function calendario() {
  const { plano, sessoes } = pacote;
  const feitas = new Set(sessoes.filter((s) => s.feita).map((s) => s.data));
  const datas = new Set(sessoes.map((s) => s.data));
  const seg = addDays(plano.inicio, 1 - weekday(plano.inicio));
  const linhas = Array.from({ length: plano.semanas }, (_, s) => {
    const ini = addDays(seg, s * 7);
    const dias = Array.from({ length: 7 }, (_, i) => {
      const d = addDays(ini, i);
      let cls = 'cal-d';
      let estado = 'descanso';
      if (datas.has(d)) {
        if (feitas.has(d)) [cls, estado] = [`${cls} cal-d--f`, 'feito'];
        else if (d < hoje) [cls, estado] = [`${cls} cal-d--x`, 'falhado'];
        else [cls, estado] = [`${cls} cal-d--t`, 'treino'];
      }
      if (d === hoje) cls += ' cal-d--h';
      const txt = `${Number(d.slice(8))}`;
      const rot = `${dayShort(d)}: ${estado}`;
      return datas.has(d) ? `<a class="${cls}" href="/hoje?data=${d}" aria-label="${rot}">${txt}</a>` : `<span class="${cls}" aria-label="${rot}">${txt}</span>`;
    }).join('');
    return `<div class="cal-sem"><span>Sem. ${s + 1}</span>${dias}</div>`;
  }).join('');
  return `<section class="calendario" aria-label="Calendário do plano">
    <div class="cal-sem" aria-hidden="true"><span></span>${DIAS_C.slice(1).map((d) => `<span class="cal-d cal-d--cab">${d}</span>`).join('')}</div>
    ${linhas}
    <p class="cal-leg"><span class="l-t">Por fazer</span><span class="l-f">Feito</span><span class="l-x">Falhou</span></p>
  </section>`;
}

function itemEd(dia, it, k) {
  const ex = pacote.exercicios;
  const nome = nomeDe(ex, it.slug);
  const u = it.unidade === 's';
  const passo = (campo, valor, rotulo, texto) =>
    `<span class="passo" role="group" aria-label="${rotulo} de ${esc(nome)}"><button type="button" data-passo="${campo}" data-d="-1" aria-label="Menos ${rotulo.toLowerCase()}">−</button><output>${texto ?? valor}</output><button type="button" data-passo="${campo}" data-d="1" aria-label="Mais ${rotulo.toLowerCase()}">+</button></span>`;
  return `<li class="it-ed" data-dia="${dia.id}" data-item="${it.id}" data-slug="${it.slug}" data-unidade="${it.unidade}" data-series="${it.series}" data-alvo="${it.alvo}" data-descanso="${it.descanso}">
    ${wgerImg(imgDe(ex, it.slug), '', '56px')}
    <div><p class="it__n">${linkDe(ex, it.slug) ? `<a href="${linkDe(ex, it.slug)}">${esc(nome)}</a>` : esc(nome)}</p><p class="it__s">${k + 1}. ${dose(it)}${ex[it.slug]?.usa ? ` · com ${esc(ex[it.slug].usa.toLowerCase())}` : ''}${it.passo ? ` · +${it.passo}${u ? ' s' : ''} por semana` : ''}</p></div>
    <div class="it-ed__ctl">
      ${passo('series', it.series, 'Séries', `${it.series} sér.`)}
      ${passo('alvo', it.alvo, u ? 'Segundos' : 'Repetições', fmtAlvo(it))}
      ${passo('descanso', it.descanso, 'Descanso', `${it.descanso} s`)}
      <span class="it-ed__mais"><button class="bt bt--p" type="button" data-trocar>Trocar</button><button class="bt bt--p" type="button" data-remover aria-label="Tirar ${esc(nome)} do treino">Tirar</button></span>
    </div>
  </li>`;
}

function diaEd(dia) {
  const leves = (b, t) =>
    dia.blocos[b].length
      ? `<p class="bloco-t">${t}</p><ul class="itens">${dia.blocos[b].map((it) => `<li class="it it--leve"><span>${esc(nomeDe(pacote.exercicios, it.slug))}</span><span class="it__d">${dose(it)}</span></li>`).join('')}</ul>`
      : '';
  const opcoes = Array.from({ length: 7 }, (_, i) => i + 1)
    .map((d) => `<option value="${d}"${d === dia.diaSemana ? ' selected' : ''}${d !== dia.diaSemana && pacote.plano.dias.some((x) => x.diaSemana === d) ? ' disabled' : ''}>${DIAS[d]}</option>`)
    .join('');
  return `<article class="dia-pl" data-dia-id="${dia.id}">
    <header class="dia-pl__cab"><h3>${esc(dia.titulo)}</h3>
      <label><span class="sr">Dia da semana de ${esc(dia.titulo)}</span><select data-dia-semana>${opcoes}</select></label></header>
    <p class="it__s">~${pacote.minutos[dia.id]} min</p>
    ${leves('aquecimento', 'Aquecer')}
    <p class="bloco-t">Treino</p>
    <ul class="itens">${dia.blocos.principal.map((it, k) => itemEd(dia, it, k)).join('')}</ul>
    <form class="add-ex" data-add>
      <label><span class="sr">Juntar exercício a ${esc(dia.titulo)}</span><select name="slug" required><option value="">Juntar exercício…</option></select></label>
      <button class="bt bt--fio bt--p" type="submit">Juntar</button>
    </form>
    ${leves('alongar', 'Alongar')}
  </article>`;
}

function mostrar() {
  const { plano } = pacote;
  raiz.querySelector('[data-carrega]').hidden = true;
  raiz.querySelector('[data-p-nome]').textContent = plano.nome;
  raiz.querySelector('[data-p-sub]').textContent = `${plano.semanas} semanas · até ${dayShort(pacote.fim)}`;
  const feitas = pacote.sessoes.filter((s) => s.feita).length;
  raiz.querySelector('[data-p-meta]').textContent = `${plano.dias.length} treinos por semana · ${feitas} de ${pacote.sessoes.length} feitos`;
  const material = (plano.perfil.material ?? []).length;
  corpo.hidden = false;
  corpo.innerHTML = `
    ${plano.alerta ? `<p class="alerta" role="note"><b>Fala com o teu médico</b> ${esc(plano.alerta)}</p>` : ''}
    <div class="pl__barra">
      <label class="campo"><span>Hora do lembrete</span><input type="time" value="${esc(plano.hora ?? '18:30')}" data-hora></label>
      <p class="pl__mat"><span class="nota">${material ? `Material: ${material} ${material === 1 ? 'coisa' : 'coisas'} além do corpo` : 'Só com o peso do corpo'}</span><button class="bt bt--fio bt--p" type="button" data-material>Mudar o material</button></p>
    </div>
    ${calendario()}
    <h2 class="sec-t">Os treinos da semana</h2>
    <p class="nota pl__dica">As metas sobem um pouco cada semana (na 1.ª e nas semanas leves há uma série a menos). Muda o dia, as séries, o descanso ou troca exercícios: o resto do plano fica igual.</p>
    <div class="dias-pl">${plano.dias.map(diaEd).join('')}</div>
    ${plano.notas?.length ? `<details class="notas-c pl__notas"><summary>Como foi feito e o que ter em conta (${plano.notas.length})</summary><ul class="notas">${plano.notas.map((n) => `<li>${esc(n)}</li>`).join('')}</ul></details>` : ''}`;
  if (offline) corpo.querySelectorAll('button, select, input').forEach((el) => (el.disabled = true));
  else preencherCatalogo();
}

async function preencherCatalogo() {
  try {
    catalogo ??= await api('/catalogo');
  } catch {
    return;
  }
  corpo.querySelectorAll('[data-add]').forEach((form) => {
    const dia = pacote.plano.dias.find((d) => d.id === form.closest('[data-dia-id]').dataset.diaId);
    const ja = new Set(dia.blocos.principal.map((i) => i.slug));
    // Só os exercícios que dá para fazer com o material desta pessoa
    const tem = new Set(['corpo', 'parede', 'cadeira', ...(pacote.plano.perfil.material ?? [])]);
    const grupos = Object.entries(catalogo.padroes)
      .filter(([p]) => p !== 'mobilidade')
      .map(([p, nome]) => {
        const ops = catalogo.exercicios.filter((e) => e.padrao === p && !ja.has(e.slug) && e.material.some((m) => tem.has(m))).map((e) => `<option value="${e.slug}">${esc(e.nome)}</option>`);
        return ops.length ? `<optgroup label="${esc(nome)}">${ops.join('')}</optgroup>` : '';
      })
      .join('');
    form.querySelector('select').insertAdjacentHTML('beforeend', grupos);
  });
}

// ---------- eventos ----------

const LIMITES = { series: [1, 8, 1], descanso: [0, 300, 15] };

corpo.addEventListener('click', async (e) => {
  const li = e.target.closest('.it-ed');
  if (e.target.closest('[data-material]')) return abrirMaterial();
  if (!li) return;
  const { dia, item, slug } = li.dataset;
  const base = `/plano/dias/${dia}/itens/${item}`;

  const passo = e.target.closest('[data-passo]');
  if (passo) {
    const campo = passo.dataset.passo;
    const d = Number(passo.dataset.d);
    let [min, max, inc] = LIMITES[campo] ?? (li.dataset.unidade === 's' ? [5, 300, 5] : [1, 100, 1]);
    const novo = Math.min(max, Math.max(min, Number(li.dataset[campo]) + d * inc));
    if (novo === Number(li.dataset[campo])) return;
    await mudar(base, { method: 'PATCH', body: { [campo]: novo } });
    corpo.querySelector(`[data-item="${item}"] [data-passo="${campo}"][data-d="${d}"]`)?.focus();
    return;
  }
  if (e.target.closest('[data-remover]')) {
    await mudar(base, { method: 'DELETE' }, `${nomeDe(pacote.exercicios, slug)} saiu do treino`);
    return;
  }
  if (e.target.closest('[data-trocar]')) abrirTroca(dia, item, slug);
});

corpo.addEventListener('change', (e) => {
  if (e.target.matches('[data-dia-semana]')) {
    const dia = e.target.closest('[data-dia-id]').dataset.diaId;
    mudar(`/plano/dias/${dia}`, { method: 'PATCH', body: { diaSemana: Number(e.target.value) } }, `Treino passou para ${DIAS[e.target.value].toLowerCase()}`);
  }
  if (e.target.matches('[data-hora]') && e.target.value) mudar('/plano', { method: 'PATCH', body: { hora: e.target.value } }, `Lembrete às ${e.target.value}`);
});

corpo.addEventListener('submit', (e) => {
  if (!e.target.matches('[data-add]')) return;
  e.preventDefault();
  const slug = e.target.slug.value;
  if (!slug) return toast('Escolhe um exercício da lista.', { erro: true });
  const dia = e.target.closest('[data-dia-id]').dataset.diaId;
  mudar(`/plano/dias/${dia}/itens`, { method: 'POST', body: { slug } }, 'Exercício juntado ao treino');
});

// ---------- trocar exercício ----------

async function abrirTroca(dia, item, slug) {
  const lista = dlgTroca.querySelector('[data-troca-lista]');
  dlgTroca.querySelector('[data-troca-de]').textContent = `Em vez de ${nomeDe(pacote.exercicios, slug)}. Primeiro os que dá para fazer com o teu material.`;
  lista.innerHTML = '<li class="nota">A procurar…</li>';
  dlgTroca.showModal();
  try {
    const { alternativas } = await api(`/plano/alternativas/${slug}`, { auth: true });
    lista.innerHTML = alternativas.length
      ? alternativas
          .map(
            (a) => `<li class="${a.temMaterial ? '' : 'sem'}"><button type="button" data-para="${a.slug}"${a.temMaterial ? '' : ' disabled'}>
          <b>${esc(a.nome)}</b><small>${esc(a.material.join(' ou '))} · nível ${a.nivel}${a.adequado ? '' : ' · cuidado com a tua limitação'}</small>
          <span class="tag${a.temMaterial ? ' tag--lima' : ''}">${a.temMaterial ? 'tens o material' : 'falta material'}</span></button></li>`,
          )
          .join('')
      : '<li class="nota">Não há outro exercício parecido no catálogo.</li>';
    lista.querySelector('button')?.focus();
  } catch (err) {
    lista.innerHTML = `<li class="nota">${esc(err.message)}</li>`;
  }
  lista.onclick = async (e) => {
    const b = e.target.closest('[data-para]');
    if (!b) return;
    dlgTroca.close();
    await mudar(`/plano/dias/${dia}/itens/${item}/trocar`, { method: 'POST', body: { slug: b.dataset.para } }, `Trocado por ${b.querySelector('b').textContent}`);
  };
}

// ---------- material ----------

async function abrirMaterial() {
  catalogo ??= await api('/catalogo').catch(() => null);
  if (!catalogo) return toast('Sem ligação.', { erro: true });
  const tem = new Set(pacote.plano.perfil.material ?? []);
  dlgMat.querySelector('[data-mat-lista]').innerHTML = Object.entries(catalogo.material)
    .filter(([k]) => k !== 'corpo')
    .map(([k, v]) => `<label class="caixa"><input type="checkbox" name="material" value="${k}"${tem.has(k) ? ' checked' : ''}><span>${esc(v)}</span></label>`)
    .join('');
  dlgMat.showModal();
}

// O formulário é method="dialog": o botão "Atualizar plano" fecha e envia
dlgMat.querySelector('[data-form-material]').addEventListener('submit', (e) => {
  if (e.submitter?.value !== 'ok') return;
  const material = [...dlgMat.querySelectorAll('[name=material]:checked')].map((i) => i.value);
  mudar('/plano/material', { method: 'PATCH', body: { material } }, 'Plano atualizado ao teu material');
});
