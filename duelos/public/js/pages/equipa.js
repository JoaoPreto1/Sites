import { api } from '../api.js';
import { clearErrors, showErrors } from '../forms.js';
import { logout, requireRole } from '../session.js';
import { esc, euros, formData, localParaIso, num, quando, toast } from '../utils.js';

const numeros = document.querySelector('[data-numeros]');
const corpo = document.querySelector('[data-duelos]');
const eventos = document.querySelector('[data-eventos]');
const ESTADO = { aberto: 'Aberto', agendado: 'Agendado', fechado: 'Fechado' };

document.querySelectorAll('[data-sair]').forEach((b) => b.addEventListener('click', logout));

function mostrar(p) {
  const abertos = p.duelos.filter((d) => d.estado === 'aberto').length;
  numeros.innerHTML = `<div><b>${euros(p.receitaHoje)}</b>receita de hoje</div><div><b>${num(p.comprasHoje)}</b>compras hoje</div><div><b>${euros(p.receitaTotal)}</b>receita total</div><div><b>${p.horaDupla.ativa ? 'Agora' : esc(quando(p.horaDupla.proxima).split(', ')[1])}</b>${p.horaDupla.ativa ? 'hora dupla a decorrer' : 'próxima hora dupla'}</div>`;
  numeros.removeAttribute('aria-busy');
  numeros.setAttribute('aria-label', `${abertos} duelos abertos`);

  corpo.innerHTML = p.duelos
    .map(
      (d) => `<tr><td><a class="lk" href="/duelos/${esc(d.slug)}">${esc(d.a.nome)} vs ${esc(d.b.nome)}</a><small>${esc(d.categoriaNome)} · fecha ${esc(quando(d.fim))}</small></td>
      <td><span class="estado estado--${d.estado}">${ESTADO[d.estado]}</span></td>
      <td>${num(d.a.pontos)} · ${num(d.b.pontos)}<small>${String(d.a.pct).replace('.', ',')}% · ${String(d.b.pct).replace('.', ',')}%</small></td>
      <td>${euros(d.a.euros + d.b.euros)}</td>
      <td>${d.estado === 'aberto' ? `<button class="bt bt--peq bt--linha" type="button" data-encerrar="${esc(d.id)}">Encerrar</button>` : ''}</td></tr>`,
    )
    .join('');

  eventos.innerHTML = p.eventos.length
    ? p.eventos.map((e) => `<li><span>${esc(quando(e.inicio))} → ${esc(quando(e.fim).split(', ')[1])}<br><small>${esc(e.nota)}</small></span><button class="bt bt--peq bt--linha" type="button" data-apagar="${esc(e.id)}" aria-label="Apagar a hora dupla de ${esc(quando(e.inicio))}">Apagar</button></li>`).join('')
    : '<li>Só a hora dupla de todos os dias.</li>';
}

const carregar = async () => mostrar(await api('/equipa/painel', { auth: true }));

corpo.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-encerrar]');
  if (!b || !confirm('Encerrar já este duelo? O resultado fica como está agora.')) return;
  try {
    await api(`/equipa/duelos/${b.dataset.encerrar}/encerrar`, { method: 'POST', auth: true });
    toast('Duelo encerrado');
    carregar();
  } catch (err) {
    toast(err.message, { erro: true });
  }
});

eventos.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-apagar]');
  if (!b) return;
  try {
    await api(`/equipa/horas-duplas/${b.dataset.apagar}`, { method: 'DELETE', auth: true });
    toast('Hora dupla apagada');
    carregar();
  } catch (err) {
    toast(err.message, { erro: true });
  }
});

const novo = document.querySelector('[data-novo]');
// O endereço é sugerido a partir dos nomes dos dois lados
const sugerir = () => {
  if (novo.slug.dataset.mexido) return;
  const s = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  if (novo.aNome.value && novo.bNome.value) novo.slug.value = `${s(novo.aNome.value)}-vs-${s(novo.bNome.value)}`.slice(0, 60);
};
novo.aNome.addEventListener('input', sugerir);
novo.bNome.addEventListener('input', sugerir);
novo.slug.addEventListener('input', () => (novo.slug.dataset.mexido = '1'));

novo.addEventListener('submit', async (e) => {
  e.preventDefault();
  const box = novo.querySelector('[data-form-error]');
  clearErrors(novo, box);
  try {
    const { duelo } = await api('/equipa/duelos', { method: 'POST', auth: true, body: { ...formData(novo), inicio: localParaIso(novo.inicio.value) } });
    novo.reset();
    delete novo.slug.dataset.mexido;
    toast(`Duelo criado: ${duelo.a.nome} vs ${duelo.b.nome}`);
    carregar();
  } catch (err) {
    showErrors(novo, box, err);
  }
});

const evento = document.querySelector('[data-evento]');
evento.addEventListener('submit', async (e) => {
  e.preventDefault();
  const box = evento.querySelector('[data-form-error]');
  clearErrors(evento, box);
  try {
    await api('/equipa/horas-duplas', { method: 'POST', auth: true, body: { ...formData(evento), horas: Number(evento.horas.value), inicio: localParaIso(evento.inicio.value) } });
    evento.reset();
    toast('Hora dupla marcada');
    carregar();
  } catch (err) {
    showErrors(evento, box, err);
  }
});

if (await requireRole('equipa')) carregar().catch((err) => toast(err.message, { erro: true }));
