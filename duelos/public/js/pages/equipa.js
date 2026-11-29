import { api } from '../api.js';
import { clearErrors, showErrors } from '../forms.js';
import { logout, requireRole } from '../session.js';
import { separadores } from '../tabs.js';
import { esc, euros, formData, ha, localParaIso, num, quando, toast } from '../utils.js';

const raiz = document.querySelector('.area');
const numeros = document.querySelector('[data-numeros]');
const corpo = document.querySelector('[data-duelos]');
const eventos = document.querySelector('[data-eventos]');
const ESTADO = { aberto: 'Aberto', agendado: 'Agendado', fechado: 'Fechado' };
const ASSUNTO = { pagamento: 'Pagamento ou fatura', conta: 'Conta', sugestao: 'Sugestão', imprensa: 'Imprensa', outro: 'Outro' };
let duelos = [];

let seps;
document.querySelectorAll('[data-sair]').forEach((b) => b.addEventListener('click', logout));

// Valor para um <input type="datetime-local"> a partir de uma data ISO (na hora deste aparelho)
const paraLocal = (iso) => {
  const d = new Date(iso);
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
};
const contador = (k, n) => {
  const el = document.querySelector(`[data-n="${k}"]`);
  if (el) el.textContent = n ? ` ${n}` : '';
};

// ---------- Resumo e duelos ----------
function mostrar(p) {
  duelos = p.duelos;
  numeros.innerHTML = `<div><b>${euros(p.receitaHoje)}</b>receita de hoje</div><div><b>${num(p.comprasHoje)}</b>compras hoje · ${num(p.pessoasHoje)} ${p.pessoasHoje === 1 ? 'pessoa' : 'pessoas'}</div><div><b>${euros(p.partePlataforma)}</b>a parte do site (de ${euros(p.receitaTotal)}; ${euros(p.parteCriadores)} para criadores)</div><div><b>${p.horaDupla.ativa ? 'Agora' : esc(quando(p.horaDupla.proxima).split(', ')[1])}</b>${p.horaDupla.ativa ? 'hora dupla a decorrer' : 'próxima hora dupla'}</div>`;
  numeros.removeAttribute('aria-busy');

  // Barras da receita dos últimos 14 dias
  const max = Math.max(1, ...p.receitaPorDia.map((d) => d.euros));
  document.querySelector('[data-barras]').innerHTML = `<ol class="barras__l">${p.receitaPorDia
    .map((d) => {
      const dia = new Date(`${d.dia}T12:00:00Z`);
      return `<li><span class="barras__v">${d.euros ? euros(d.euros) : ''}</span><span class="barras__b" style="height:${Math.max(2, (d.euros / max) * 100)}%"></span><span class="barras__d">${dia.getUTCDate()}/${dia.getUTCMonth() + 1}</span></li>`;
    })
    .join('')}</ol><p class="sr">Receita por dia: ${p.receitaPorDia.map((d) => `${d.dia}: ${d.euros} €`).join('; ')}.</p>`;

  corpo.innerHTML = p.duelos
    .map(
      (d) => `<tr><td><a class="lk" href="/duelos/${esc(d.slug)}">${esc(d.a.nome)} vs ${esc(d.b.nome)}</a><small>${esc(d.categoriaNome)} · ${d.estado === 'agendado' ? `abre ${esc(quando(d.inicio))}` : `fecha ${esc(quando(d.fim))}`}</small></td>
      <td><span class="estado estado--${d.estado}">${ESTADO[d.estado]}</span></td>
      <td>${num(d.a.pontos)} · ${num(d.b.pontos)}<small>${String(d.a.pct).replace('.', ',')}% · ${String(d.b.pct).replace('.', ',')}%</small></td>
      <td>${euros(d.a.euros + d.b.euros)}</td>
      <td class="acoes">${d.estado !== 'fechado' ? `<button class="bt bt--peq bt--linha" type="button" data-editar="${esc(d.id)}">Editar</button>` : ''}${d.estado === 'aberto' ? `<button class="bt bt--peq bt--linha" type="button" data-encerrar="${esc(d.id)}">Encerrar</button>` : ''}<button class="bt bt--peq bt--linha" type="button" data-repetir="${esc(d.id)}">Repetir</button></td></tr>`,
    )
    .join('');
  contador('duelos', p.duelos.filter((d) => d.estado === 'aberto').length);

  eventos.innerHTML = p.eventos.length
    ? p.eventos.map((e) => `<li><span>${esc(quando(e.inicio))} → ${esc(quando(e.fim).split(', ')[1])}<br><small>${esc(e.nota)}</small></span><button class="bt bt--peq bt--linha" type="button" data-apagar="${esc(e.id)}" aria-label="Apagar a hora dupla de ${esc(quando(e.inicio))}">Apagar</button></li>`).join('')
    : '<li>Só a hora dupla de todos os dias.</li>';
}

const carregar = async () => mostrar(await api('/equipa/painel', { auth: true }));

const dlg = document.querySelector('[data-editar]');
const formEditar = document.querySelector('[data-form-editar]');
dlg.querySelector('[data-fechar-dlg]').addEventListener('click', () => dlg.close());

const novo = document.querySelector('[data-novo]');
function preencherNovo(d) {
  novo.pergunta.value = d.pergunta;
  novo.categoria.value = d.categoria;
  if (d.tipo) novo.tipo.value = d.tipo;
  novo.aNome.value = d.aNome;
  novo.bNome.value = d.bNome;
  novo.aSub.value = d.aSub ?? '';
  novo.bSub.value = d.bSub ?? '';
  novo.aFoto.value = d.aFoto ?? '';
  novo.bFoto.value = d.bFoto ?? '';
  delete novo.slug.dataset.mexido;
  sugerirSlug();
  novo.dispatchEvent(new Event('change'));
  seps.abrir('duelos');
  novo.scrollIntoView({ behavior: 'smooth' });
  novo.pergunta.focus({ preventScroll: true });
}

corpo.addEventListener('click', async (e) => {
  const encerrar = e.target.closest('[data-encerrar]');
  const editar = e.target.closest('[data-editar]');
  const repetir = e.target.closest('[data-repetir]');
  if (editar) {
    const d = duelos.find((x) => x.id === editar.dataset.editar);
    formEditar.id.value = d.id;
    formEditar.pergunta.value = d.pergunta;
    formEditar.fim.value = paraLocal(d.fim);
    clearErrors(formEditar, formEditar.querySelector('[data-form-error]'));
    dlg.showModal();
    return;
  }
  if (repetir) {
    const d = duelos.find((x) => x.id === repetir.dataset.repetir);
    preencherNovo({ pergunta: d.pergunta, categoria: d.categoria, tipo: d.tipo, aNome: d.a.nome, bNome: d.b.nome, aSub: d.a.sub, bSub: d.b.sub, aFoto: d.a.foto, bFoto: d.b.foto });
    novo.slug.value = `${novo.slug.value}-${new Date().toISOString().slice(5, 10)}`;
    return;
  }
  if (!encerrar || !confirm('Encerrar já este duelo? O resultado fica como está agora.')) return;
  try {
    await api(`/equipa/duelos/${encerrar.dataset.encerrar}/encerrar`, { method: 'POST', auth: true });
    toast('Duelo encerrado');
    carregar();
  } catch (err) {
    toast(err.message, { erro: true });
  }
});

formEditar.addEventListener('submit', async (e) => {
  e.preventDefault();
  const box = formEditar.querySelector('[data-form-error]');
  clearErrors(formEditar, box);
  try {
    await api(`/equipa/duelos/${formEditar.id.value}`, { method: 'PATCH', auth: true, body: { pergunta: formEditar.pergunta.value, fim: localParaIso(formEditar.fim.value) } });
    dlg.close();
    toast('Duelo guardado');
    carregar();
  } catch (err) {
    showErrors(formEditar, box, err);
  }
});

// O endereço é sugerido a partir dos nomes dos dois lados; as fotografias mostram-se ao escolher
const semAcentos = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
function sugerirSlug() {
  if (novo.slug.dataset.mexido) return;
  if (novo.aNome.value && novo.bNome.value) novo.slug.value = `${semAcentos(novo.aNome.value)}-vs-${semAcentos(novo.bNome.value)}`.slice(0, 60);
}
novo.aNome.addEventListener('input', sugerirSlug);
novo.bNome.addEventListener('input', sugerirSlug);
novo.slug.addEventListener('input', () => (novo.slug.dataset.mexido = '1'));
novo.addEventListener('change', () => {
  for (const k of ['aFoto', 'bFoto']) {
    const img = document.querySelector(`[data-foto-prev="${k}"]`);
    img.hidden = !novo[k].value;
    if (novo[k].value) img.src = `/img/fotos/${novo[k].value}-320.webp`;
  }
});

novo.addEventListener('submit', async (e) => {
  e.preventDefault();
  const box = novo.querySelector('[data-form-error]');
  clearErrors(novo, box);
  try {
    const { duelo } = await api('/equipa/duelos', { method: 'POST', auth: true, body: { ...formData(novo), inicio: localParaIso(novo.inicio.value) } });
    novo.reset();
    delete novo.slug.dataset.mexido;
    novo.dispatchEvent(new Event('change'));
    toast(`Duelo criado: ${duelo.a.nome} vs ${duelo.b.nome}`);
    carregar();
  } catch (err) {
    showErrors(novo, box, err);
  }
});

// ---------- Horas duplas ----------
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

// ---------- Sugestões, argumentos e mensagens ----------
const listaSug = document.querySelector('[data-sugestoes]');
const listaArgs = document.querySelector('[data-eq-args]');
const listaMsg = document.querySelector('[data-mensagens]');
let sugestoes = [];

async function carregarSugestoes() {
  ({ sugestoes } = await api('/equipa/sugestoes', { auth: true }));
  contador('sugestoes', sugestoes.filter((s) => s.estado === 'nova').length);
  listaSug.innerHTML = sugestoes.length
    ? sugestoes
        .map(
          (s) => `<li class="eq-i eq-i--${s.estado}"><div><b>${esc(s.aNome)} vs ${esc(s.bNome)}</b><small>${esc(s.pergunta)} · ${num(s.votos)} pedidos · ${esc(ha(s.createdAt))}${s.autor ? ` · por ${esc(s.autor)}` : ''}</small></div>
          <div class="acoes">${s.estado === 'nova' ? `<button class="bt bt--peq bt--cheio" type="button" data-usar="${esc(s.id)}">Usar</button><button class="bt bt--peq bt--linha" type="button" data-recusar="${esc(s.id)}">Recusar</button>` : `<span class="estado">${s.estado === 'aceite' ? 'Aceite' : 'Recusada'}</span><button class="bt bt--peq bt--linha" type="button" data-reabrir="${esc(s.id)}">Reabrir</button>`}</div></li>`,
        )
        .join('')
    : '<li class="vazio">Sem sugestões.</li>';
}

listaSug.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-usar], [data-recusar], [data-reabrir]');
  if (!b) return;
  const id = b.dataset.usar ?? b.dataset.recusar ?? b.dataset.reabrir;
  const estado = b.dataset.usar ? 'aceite' : b.dataset.recusar ? 'recusada' : 'nova';
  try {
    await api(`/equipa/sugestoes/${id}`, { method: 'PATCH', auth: true, body: { estado } });
    if (b.dataset.usar) {
      const s = sugestoes.find((x) => x.id === id);
      preencherNovo({ pergunta: s.pergunta, categoria: s.categoria, aNome: s.aNome, bNome: s.bNome });
      toast('Sugestão aceite: complete as fotografias e a data');
    }
    carregarSugestoes();
  } catch (err) {
    toast(err.message, { erro: true });
  }
});

async function carregarArgumentos() {
  const { argumentos } = await api('/equipa/argumentos', { auth: true });
  contador('argumentos', argumentos.filter((a) => a.denuncias > 0 || a.oculto).length);
  listaArgs.innerHTML = argumentos.length
    ? argumentos
        .map(
          (a) => `<li class="eq-i${a.oculto ? ' eq-i--oculto' : ''}"><div><b>“${esc(a.texto)}”</b><small>${esc(a.autor)} · lado ${a.lado.toUpperCase()} · ${num(a.apoios)} apoios · <span class="${a.denuncias ? 'cor-quente' : ''}">${num(a.denuncias)} denúncias</span> · ${esc(ha(a.createdAt))}${a.oculto ? ' · escondido' : ''}</small></div>
          <div class="acoes"><button class="bt bt--peq bt--linha" type="button" data-ocultar="${esc(a.id)}" data-valor="${!a.oculto}">${a.oculto ? 'Mostrar' : 'Esconder'}</button></div></li>`,
        )
        .join('')
    : '<li class="vazio">Sem argumentos.</li>';
}

listaArgs.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-ocultar]');
  if (!b) return;
  try {
    await api(`/equipa/argumentos/${b.dataset.ocultar}`, { method: 'PATCH', auth: true, body: { oculto: b.dataset.valor === 'true' } });
    carregarArgumentos();
  } catch (err) {
    toast(err.message, { erro: true });
  }
});

async function carregarMensagens() {
  const { mensagens } = await api('/equipa/mensagens', { auth: true });
  contador('mensagens', mensagens.filter((m) => !m.lida).length);
  listaMsg.innerHTML = mensagens.length
    ? mensagens
        .map(
          (m) => `<li class="eq-i${m.lida ? ' eq-i--lida' : ''}"><div><b>${esc(ASSUNTO[m.assunto] ?? m.assunto)} · ${esc(m.nome)}</b><small><a class="lk" href="mailto:${esc(m.email)}">${esc(m.email)}</a> · ${esc(ha(m.createdAt))}</small><p class="eq-msg">${esc(m.mensagem)}</p></div>
          <div class="acoes"><button class="bt bt--peq bt--linha" type="button" data-lida="${esc(m.id)}" data-valor="${!m.lida}">${m.lida ? 'Marcar por ler' : 'Marcar como lida'}</button></div></li>`,
        )
        .join('')
    : '<li class="vazio">Sem mensagens.</li>';
}

listaMsg.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-lida]');
  if (!b) return;
  try {
    await api(`/equipa/mensagens/${b.dataset.lida}`, { method: 'PATCH', auth: true, body: { lida: b.dataset.valor === 'true' } });
    carregarMensagens();
  } catch (err) {
    toast(err.message, { erro: true });
  }
});

// ---------- Comunidade: revisão, criadores e levantamentos ----------
const listaRev = document.querySelector('[data-revisao]');
const listaCri = document.querySelector('[data-criadores]');
const listaLev = document.querySelector('[data-levantamentos]');

async function carregarRevisao() {
  const { duelos: lista } = await api('/equipa/revisao', { auth: true });
  contador('revisao', lista.length);
  listaRev.innerHTML = lista.length
    ? lista.map((d) => `<li class="eq-i"><div><b>${esc(d.a.nome)} vs ${esc(d.b.nome)}</b><small>${esc(d.pergunta)} · ${esc(d.categoriaNome)} · ${d.tipo === 'diario' ? '1 dia' : '7 dias'} · por @${esc(d.criador.handle)}</small></div>
      <div class="acoes"><button class="bt bt--peq bt--cheio" type="button" data-aprovar="${esc(d.id)}">Aprovar</button><button class="bt bt--peq bt--linha" type="button" data-rejeitar="${esc(d.id)}">Rejeitar</button></div></li>`).join('')
    : '<li class="vazio">Nada por rever.</li>';
}

listaRev.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-aprovar], [data-rejeitar]');
  if (!b) return;
  try {
    await api(`/equipa/revisao/${b.dataset.aprovar ?? b.dataset.rejeitar}`, { method: 'POST', auth: true, body: { decisao: b.dataset.aprovar ? 'aprovar' : 'rejeitar' } });
    toast(b.dataset.aprovar ? 'Duelo aprovado e aberto' : 'Duelo rejeitado');
    carregarRevisao();
    carregar();
  } catch (err) {
    toast(err.message, { erro: true });
  }
});

async function carregarCriadores() {
  const { criadores } = await api('/equipa/criadores', { auth: true });
  contador('criadores', criadores.filter((c) => c.pedidoCertificacao?.estado === 'pendente').length);
  listaCri.innerHTML = criadores.length
    ? criadores.map((c) => `<li class="eq-i"><div><b>${esc(c.nome)} <span class="cor-b">@${esc(c.handle)}</span> ${c.certificado ? '<span class="selo-cert" title="Certificado"><span aria-hidden="true">✓</span><span class="sr"> certificado</span></span>' : ''}</b><small>${esc(c.email)} · ${num(c.duelos)} duelos · gerou ${euros(c.gerado)} (parte dele ${euros(c.parte)})</small>${c.pedidoCertificacao?.estado === 'pendente' ? `<p class="eq-msg">Pedido de certificação: “${esc(c.pedidoCertificacao.motivo)}”</p>` : ''}</div>
      <div class="acoes">${c.certificado ? `<button class="bt bt--peq bt--linha" type="button" data-certificar="${esc(c.id)}" data-valor="false">Tirar certificação</button>` : `<button class="bt bt--peq bt--cheio" type="button" data-certificar="${esc(c.id)}" data-valor="true">Certificar</button>${c.pedidoCertificacao?.estado === 'pendente' ? `<button class="bt bt--peq bt--linha" type="button" data-certificar="${esc(c.id)}" data-valor="false">Recusar</button>` : ''}`}</div></li>`).join('')
    : '<li class="vazio">Ainda não há criadores.</li>';
}

listaCri.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-certificar]');
  if (!b) return;
  try {
    await api(`/equipa/criadores/${b.dataset.certificar}`, { method: 'PATCH', auth: true, body: { certificado: b.dataset.valor === 'true' } });
    toast(b.dataset.valor === 'true' ? 'Criador certificado' : 'Feito');
    carregarCriadores();
  } catch (err) {
    toast(err.message, { erro: true });
  }
});

async function carregarLevantamentos() {
  const { levantamentos } = await api('/equipa/levantamentos', { auth: true });
  contador('levantamentos', levantamentos.filter((l) => l.estado === 'pendente').length);
  listaLev.innerHTML = levantamentos.length
    ? levantamentos.map((l) => `<li class="eq-i${l.estado === 'pago' ? ' eq-i--lida' : ''}"><div><b>${euros(l.euros)} para @${esc(l.handle)}</b><small>pedido ${esc(ha(l.createdAt))}${l.pagoEm ? ` · pago ${esc(quando(l.pagoEm))}` : ''}</small></div>
      <div class="acoes">${l.estado === 'pago' ? '<span class="estado estado--aberto">Pago</span>' : `<button class="bt bt--peq bt--cheio" type="button" data-pagar="${esc(l.id)}">Marcar como pago</button>`}</div></li>`).join('')
    : '<li class="vazio">Sem levantamentos.</li>';
}

listaLev.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-pagar]');
  if (!b || !confirm('Confirmar que este levantamento foi pago?')) return;
  try {
    await api(`/equipa/levantamentos/${b.dataset.pagar}/pagar`, { method: 'POST', auth: true });
    toast('Levantamento pago');
    carregarLevantamentos();
  } catch (err) {
    toast(err.message, { erro: true });
  }
});

function carregarSeparador(k) {
  const f = { revisao: carregarRevisao, criadores: carregarCriadores, levantamentos: carregarLevantamentos, sugestoes: carregarSugestoes, argumentos: carregarArgumentos, mensagens: carregarMensagens }[k];
  f?.().catch((err) => toast(err.message, { erro: true }));
}

seps = separadores(raiz, { aoMudar: (k) => carregarSeparador(k) });

if (await requireRole('equipa')) {
  carregar().catch((err) => toast(err.message, { erro: true }));
  // Os contadores dos separadores aparecem logo
  Promise.all([carregarRevisao(), carregarCriadores(), carregarLevantamentos(), carregarSugestoes(), carregarArgumentos(), carregarMensagens()]).catch(() => {});
}
