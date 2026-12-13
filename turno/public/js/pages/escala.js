import { api } from '../api.js';
import { submit } from '../forms.js';
import { requireRole } from '../session.js';
import { $, $$, EQUIPAS, anunciar, diaCurto, diaNome, esc, euros, guardarNoEndereco, hojeIso, intervalo, num, semanaDoEndereco, semanaTexto, somarDias } from '../ui.js';

const user = await requireRole('gerente');
let semana = semanaDoEndereco();
let dados = null;
let emEdicao = null;

const grelha = $('[data-grelha]');
const dialogo = $('[data-dialogo]');
const form = $('[data-form-turno]');

$('[data-equipas]').innerHTML = Object.entries(EQUIPAS)
  .map(([v, l]) => `<label><input type="radio" name="equipa" value="${v}" required> ${l}</label>`)
  .join('');

async function carregar() {
  dados = await api(`/escala?semana=${semana}`, { auth: true });
  semana = dados.segunda;
  guardarNoEndereco('semana', semana);
  $('[data-semana-txt]').textContent = semanaTexto(semana);
  desenharGrelha();
  desenharEstado();
  desenharCusto();
}

function desenharGrelha() {
  const hoje = hojeIso();
  const cab = dados.dias.map((d) => `<div class="grelha__cab${d === hoje ? ' hoje' : ''}" role="columnheader">${diaCurto(d)}</div>`).join('');
  const linhas = dados.pessoas
    .map((p) => {
      const acima = p.horas > p.horasContrato;
      const celulas = dados.dias
        .map((d) => {
          const turnos = dados.turnos.filter((t) => t.pessoaId === p.id && t.inicio.startsWith(d));
          const botoes = turnos
            .map((t) => {
              const cls = ['turno', `tc--${t.equipa}`, !t.publicado && 'turno--rasc', t.erros.length && 'turno--erro', !t.erros.length && t.avisos.length && 'turno--aviso', t.troca && 'turno--troca'].filter(Boolean).join(' ');
              const nota = [...t.erros, ...t.avisos][0];
              const extra = `, ${p.name}, ${diaNome(d)}${t.publicado ? '' : ', por publicar'}${nota ? `. ${nota}` : ''}${t.troca ? '. Tem um pedido de troca aberto' : ''}`;
              return `<button type="button" class="${cls}" data-turno="${t.id}"${nota ? ` title="${esc(nota)}"` : ''}><b>${intervalo(t)}</b> <span>${EQUIPAS[t.equipa]}</span><span class="sr">${esc(extra)}</span></button>`;
            })
            .join('');
          return `<div class="grelha__dia" role="cell">${botoes}<button type="button" class="mais" data-novo="${p.id}|${d}" aria-label="Pôr turno a ${esc(p.name)} em ${diaNome(d).toLowerCase()} ${d.slice(8)}"><span aria-hidden="true">+</span></button></div>`;
        })
        .join('');
      return `<div class="grelha__linha" role="row"><div class="grelha__pessoa" role="rowheader"><b>${esc(p.name)}</b><small class="${acima ? 'acima' : ''}">${num(p.horas)} de ${p.horasContrato} h · ${p.equipas.map((e) => EQUIPAS[e]).join(', ')}</small></div>${celulas}</div>`;
    })
    .join('');
  grelha.innerHTML = dados.pessoas.length
    ? `<div class="grelha" role="table" aria-label="Escala da semana de ${semanaTexto(semana)}"><div class="grelha__linha" role="row"><div class="grelha__cab" role="columnheader">Pessoa</div>${cab}</div>${linhas}</div>`
    : '<p class="vazio" style="padding:24px">Ainda não há ninguém na equipa. Junte as pessoas no separador Equipa.</p>';
}

function desenharEstado() {
  const vazia = dados.turnos.length === 0;
  const partes = [];
  if (vazia) partes.push('<p>Esta semana ainda não tem turnos.</p><button class="bt bt--escuro bt--largo" type="button" data-copiar>Copiar semana anterior</button>');
  else if (dados.porPublicar) partes.push(`<p><b>${dados.porPublicar}</b> ${dados.porPublicar === 1 ? 'turno por publicar' : 'turnos por publicar'}. A equipa só os vê depois de publicar.</p><button class="bt bt--latao bt--largo" type="button" data-publicar${dados.comErros ? ' disabled' : ''}>Publicar semana</button>`);
  else partes.push('<p><b>Semana publicada.</b> A equipa já a vê no telemóvel.</p>');
  if (dados.comErros) partes.push(`<p class="campo__erro">${dados.comErros} ${dados.comErros === 1 ? 'turno não cumpre' : 'turnos não cumprem'} as regras. Corrija antes de publicar.</p>`);
  if (dados.trocasAbertas) partes.push(`<p><a href="/aprovar">${dados.trocasAbertas} ${dados.trocasAbertas === 1 ? 'pedido de troca aberto' : 'pedidos de troca abertos'}</a></p>`);
  $('[data-estado]').innerHTML = `<h2>Estado</h2><div class="estado">${partes.join('')}</div>`;
}

function desenharCusto() {
  const max = Math.max(1, ...Object.values(dados.custo).map((c) => c.euros));
  $('[data-custo]').innerHTML = `<div class="custo-lista">${Object.entries(dados.custo)
    .map(([k, c]) => `<div><span>${EQUIPAS[k]}</span><i class="tc--${k}" style="width:${Math.max(4, (c.euros / max) * 100)}%"></i><span>${num(c.horas)} h</span></div>`)
    .join('')}</div><div class="custo-total"><span>Total</span><b>${euros(dados.total)}</b></div>`;
}

function abrir({ turno = null, pessoaId, dia }) {
  emEdicao = turno;
  form.reset();
  const sel = form.pessoaId;
  sel.innerHTML = dados.pessoas.map((p) => `<option value="${p.id}">${esc(p.name)} (${p.equipas.map((e) => EQUIPAS[e]).join(', ')})</option>`).join('');
  sel.value = turno?.pessoaId ?? pessoaId;
  form.dia.value = turno ? turno.inicio.slice(0, 10) : dia;
  form.horaInicio.value = turno ? turno.inicio.slice(11, 16) : '12:00';
  form.horaFim.value = turno ? turno.fim.slice(11, 16) : '17:00';
  const pessoa = dados.pessoas.find((p) => p.id === sel.value);
  const equipa = turno?.equipa ?? pessoa?.equipas[0] ?? 'sala';
  form.querySelector(`[name="equipa"][value="${equipa}"]`).checked = true;
  $('[data-dlg-titulo]').textContent = turno ? 'Alterar turno' : 'Novo turno';
  $('[data-dlg-nota]').textContent = turno ? [...turno.erros, ...turno.avisos].join('. ') : '';
  $('[data-apagar]').hidden = !turno;
  form.querySelector('.form__erro').hidden = true;
  dialogo.showModal();
}

grelha.addEventListener('click', (e) => {
  const bt = e.target.closest('[data-turno], [data-novo]');
  if (!bt) return;
  if (bt.dataset.turno) abrir({ turno: dados.turnos.find((t) => t.id === bt.dataset.turno) });
  else {
    const [pessoaId, dia] = bt.dataset.novo.split('|');
    abrir({ pessoaId, dia });
  }
});

form.pessoaId.addEventListener('change', () => {
  const p = dados.pessoas.find((x) => x.id === form.pessoaId.value);
  if (p && !p.equipas.includes(form.equipa.value)) form.querySelector(`[name="equipa"][value="${p.equipas[0]}"]`).checked = true;
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  submit(form, async (corpo) => {
    const r = emEdicao ? await api(`/turnos/${emEdicao.id}`, { method: 'PATCH', body: corpo, auth: true }) : await api('/turnos', { method: 'POST', body: corpo, auth: true });
    dialogo.close();
    await carregar();
    anunciar(r.avisos.length ? `Turno guardado. Atenção: ${r.avisos[0]}` : 'Turno guardado, por publicar');
  });
});

$('[data-fechar]').addEventListener('click', () => dialogo.close());
$('[data-apagar]').addEventListener('click', async () => {
  if (!emEdicao || !confirm('Apagar este turno da escala?')) return;
  const box = form.querySelector('.form__erro');
  try {
    await api(`/turnos/${emEdicao.id}`, { method: 'DELETE', auth: true });
    dialogo.close();
    await carregar();
    anunciar('Turno apagado');
  } catch (err) {
    box.textContent = err.message;
    box.hidden = false;
  }
});

$('[data-estado]').addEventListener('click', async (e) => {
  const bt = e.target.closest('[data-publicar], [data-copiar]');
  if (!bt) return;
  bt.disabled = true;
  try {
    if (bt.dataset.publicar !== undefined) {
      const r = await api('/escala/publicar', { method: 'POST', body: { semana }, auth: true });
      await carregar();
      anunciar(`Semana publicada: ${r.publicados} turnos, ${r.pessoas} pessoas avisadas`);
    } else {
      const r = await api('/escala/copiar', { method: 'POST', body: { semana }, auth: true });
      await carregar();
      anunciar(`${r.copiados} turnos copiados${r.saltados ? `, ${r.saltados} saltados por não cumprirem as regras` : ''}`);
    }
  } catch (err) {
    bt.disabled = false;
    anunciar(err.message);
    alert(err.message);
  }
});

for (const bt of $$('[data-ir]')) {
  bt.addEventListener('click', () => {
    const n = Number(bt.dataset.ir);
    semana = n === 0 ? hojeIso() : somarDias(semana, n);
    carregar();
  });
}

if (user) await carregar();
