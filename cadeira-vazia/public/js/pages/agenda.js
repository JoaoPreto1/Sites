import { submit } from '../forms.js';
import { pedir } from '../session.js';
import { $, dizer, esc, falta, historia, horaDe, minDia } from '../ui.js';

const PX = 1.6; // píxeis por minuto
let dia = new URLSearchParams(location.search).get('dia');
if (!/^\d{4}-\d{2}-\d{2}$/.test(dia ?? '')) dia = null;
let dados = null;
let copia = '';
let ficha = null;

const somar = (iso, n) => new Date(Date.parse(`${iso}T00:00:00Z`) + n * 86400000).toISOString().slice(0, 10);

function bloco(b) {
  const topo = (minDia(b.inicio) - dados.abre) * PX;
  const alto = Math.max(26, (minDia(b.fim) - minDia(b.inicio)) * PX - 3);
  const estilo = `style="top:${topo}px;height:${alto}px"`;
  const h = b.inicio.slice(11);
  if (b.tipo === 'vaga') return `<div class="bloco vaga${b.estado === 'sem-resposta' ? ' parada' : ''}" ${estilo}><b>${h}</b><span>${b.estado === 'sem-resposta' ? 'livre, ninguém cabe' : 'a oferecer'}</span></div>`;
  const classe = ['bloco', b.passou && 'passou', b.querAntes && 'antes', b.daVaga && 'nova'].filter(Boolean).join(' ');
  const texto = `<b>${h}</b><span>${esc(b.nome)}</span><span>${esc(b.servico)}</span>`;
  return b.passou ? `<div class="${classe}" ${estilo}>${texto}</div>` : `<button type="button" class="${classe}" ${estilo} data-id="${esc(b.id)}">${texto}</button>`;
}

function grelha() {
  const g = $('grelha');
  if (!dados.aberto) {
    g.innerHTML = '<p class="fechado">Neste dia está fechado.</p>';
    return;
  }
  const alto = (dados.fecha - dados.abre) * PX;
  const horas = [];
  for (let m = Math.ceil(dados.abre / 60) * 60; m <= dados.fecha; m += 60) horas.push(`<span style="top:${(m - dados.abre) * PX}px">${horaDe(m)}</span>`);
  const agora = dados.agora.startsWith(dados.dia) ? minDia(dados.agora) : -1;
  const linha = agora > dados.abre && agora < dados.fecha ? `<div class="agora-linha" style="top:${(agora - dados.abre) * PX}px"></div>` : '';
  g.innerHTML = `<div class="coluna coluna--horas"><h3 aria-hidden="true">&nbsp;</h3><div class="coluna__corpo" style="height:${alto}px" aria-hidden="true">${horas.join('')}</div></div>${dados.profissionais.map((p) => `<div class="coluna"><h3>${esc(p.nome)}</h3><div class="coluna__corpo" style="height:${alto}px">${linha}${p.blocos.map(bloco).join('')}</div></div>`).join('')}`;
}

function elo(v) {
  const viva = v.tentativas.find((t) => t.estado === 'enviada');
  const antes = v.tentativas.filter((t) => t.estado !== 'enviada' && t.estado !== 'aceite');
  const cab = `<h3>${esc(v.quando)}</h3><p class="quem">${esc(v.profissional)}${v.saiu ? `, era de ${esc(v.saiu)}` : ', tempo que sobrou'}</p>`;
  const lista = antes.length ? `<p class="tentou">Antes: ${historia(antes)}.</p>` : '';
  if (viva) return `<div class="elo vivo">${cab}<p class="sms">${esc(v.mensagem)}</p><p class="relogio">${esc(viva.nome)} tem <span data-ate="${viva.expiraEm}">${falta(viva.expiraEm)}</span> para responder</p><div class="elo__bts"><button class="bt" type="button" data-responder="${esc(viva.id)}" data-sim="1">Disse que sim</button><button class="bt" type="button" data-responder="${esc(viva.id)}">Não pode</button><a href="/vaga/${esc(viva.token)}" target="_blank" rel="noopener">Ver o que o cliente recebe</a></div>${lista}</div>`;
  if (v.ficou) return `<div class="elo cheio">${cab}<p><b>Ficou com ${esc(v.ficou)}</b></p>${lista}</div>`;
  return `<div class="elo">${cab}<p><b>${v.estado === 'perdida' ? 'Ficou vazia' : 'Mais ninguém cabe nesta hora'}</b></p>${lista}</div>`;
}

function agora() {
  $('agora').innerHTML = dados.cadeias.length
    ? dados.cadeias.map((c) => c.elos.map(elo).join('')).join('<br>')
    : '<div class="explica"><p><b>Nenhuma hora a ser oferecida.</b></p><p>Carrega numa marcação e escolhe desmarcar. A hora é logo oferecida a quem está à espera e cabe nela.</p></div><p class="legenda"><span><i style="background:#f2c14e"></i>quer vir mais cedo</span><span><i style="background:#b9e3cb"></i>veio da lista</span></p>';
}

async function carregar() {
  const novo = await pedir(`/agenda${dia ? `?dia=${dia}` : ''}`);
  const texto = JSON.stringify(novo);
  if (texto === copia) return;
  copia = texto;
  dados = novo;
  dia = novo.dia;
  const [, m, d] = dia.split('-').map(Number);
  $('dia-titulo').textContent = /\d/.test(novo.titulo) ? novo.titulo : `${novo.titulo}, ${d}/${m}`;
  const foco = document.activeElement?.dataset?.id;
  grelha();
  agora();
  if (foco) document.querySelector(`[data-id="${CSS.escape(foco)}"]`)?.focus({ preventScroll: true });
}

async function mudarDia(n) {
  dia = n ? somar(dia, n) : null;
  await carregar();
  const u = new URL(location.href);
  u.searchParams.set('dia', dia);
  history.replaceState(null, '', u);
}
document.querySelector('.dias').addEventListener('click', (e) => {
  const b = e.target.closest('[data-dia]');
  if (b && dados) mudarDia(Number(b.dataset.dia));
});

$('grelha').addEventListener('click', (e) => {
  const b = e.target.closest('[data-id]');
  if (!b) return;
  ficha = dados.profissionais.flatMap((p) => p.blocos.map((x) => ({ ...x, com: p.nome }))).find((x) => x.id === b.dataset.id);
  $('ficha-t').textContent = ficha.nome;
  $('ficha-texto').textContent = `${ficha.servico} às ${ficha.inicio.slice(11)}, com ${ficha.com}.${ficha.querAntes ? ' Já está à espera de uma hora mais cedo.' : ''}`;
  $('antecipar').hidden = ficha.querAntes;
  $('ficha').querySelector('.form__erro').hidden = true;
  $('ficha').showModal();
});
async function daFicha(caminho, texto) {
  const erro = $('ficha').querySelector('.form__erro');
  try {
    const r = await pedir(`/marcacoes/${ficha.id}/${caminho}`, { method: 'POST' });
    $('ficha').close();
    dizer(texto(r));
    await carregar();
  } catch (err) {
    erro.textContent = err.message;
    erro.hidden = false;
  }
}
$('desmarcar').addEventListener('click', () => daFicha('desmarcar', (v) => (v.estado === 'a-oferecer' ? `As ${v.inicio.slice(11)} já estão a ser oferecidas.` : `As ${v.inicio.slice(11)} ficaram livres, mas ninguém da lista cabe nesta hora.`)));
$('antecipar').addEventListener('click', () => daFicha('antecipar', () => `${ficha.nome} fica à espera de uma hora mais cedo.`));

$('agora').addEventListener('click', async (e) => {
  const b = e.target.closest('[data-responder]');
  if (!b) return;
  b.disabled = true;
  try {
    await pedir(`/ofertas/${b.dataset.responder}/responder`, { method: 'POST', body: { aceita: Boolean(b.dataset.sim) } });
  } catch (err) {
    dizer(err.message, true);
  }
  await carregar();
});

$('nova').addEventListener('click', async () => {
  const f = $('form-marcar');
  const n = await pedir('/negocio');
  f.servicoId.innerHTML = n.servicos.map((s) => `<option value="${esc(s.id)}">${esc(s.nome)}, ${s.duracao} min</option>`).join('');
  f.profissionalId.innerHTML = n.profissionais.map((p) => `<option value="${esc(p.id)}">${esc(p.nome)}</option>`).join('');
  f.dia.value = dia;
  $('marcar').showModal();
});
$('form-marcar').addEventListener('submit', (e) => {
  e.preventDefault();
  submit(e.target, async (d) => {
    await pedir('/marcacoes', { method: 'POST', body: d });
    $('marcar').close();
    e.target.reset();
    dia = d.dia;
    dizer(`${d.nome} ficou marcado às ${d.hora}.`);
    await carregar();
  });
});

setInterval(() => {
  for (const s of document.querySelectorAll('[data-ate]')) s.textContent = falta(s.dataset.ate);
}, 1000);
setInterval(() => document.hidden || carregar().catch(() => {}), 5000);
carregar().catch((err) => dizer(err.message, true));
