import { api } from '../api.js';
import { clearErrors, showErrors } from '../forms.js';
import { requireRole } from '../session.js';
import { esc, euros, formData, num, quando, toast } from '../utils.js';

const raiz = document.querySelector('[data-criador-area]');
const carregando = raiz.querySelector('[data-carregar]');
const fAtivar = raiz.querySelector('[data-ativar]');
const painel = raiz.querySelector('[data-cri]');
const ESTADO = { aberto: 'Aberto', agendado: 'Agendado', fechado: 'Fechado', revisao: 'À espera de revisão', rejeitado: 'Rejeitado' };
const pct = (x) => `${Math.round(x * 100)} %`;

// Formulário que mostra o erro junto do campo
function enviar(form, fazer) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const box = form.querySelector('[data-form-error]');
    clearErrors(form, box);
    const botao = form.querySelector('[type=submit]');
    botao.disabled = true;
    try {
      await fazer();
    } catch (err) {
      showErrors(form, box, err);
    }
    botao.disabled = false;
  });
}

function mostrar({ criador, duelos, ganhos, regras }) {
  carregando.hidden = true;
  if (!criador) {
    fAtivar.hidden = false;
    painel.hidden = true;
    return;
  }
  fAtivar.hidden = true;
  painel.hidden = false;
  const taxa = criador.certificado ? regras.comissaoCertificado : regras.comissaoCriador;
  const max = criador.certificado ? regras.maxDuelosCertificado : regras.maxDuelosCriador;
  const ativos = duelos.filter((d) => ['aberto', 'agendado', 'revisao'].includes(d.estado)).length;
  raiz.querySelector('[data-cri-titulo]').innerHTML = `${esc(criador.nome)} ${criador.certificado ? '<span class="selo-cert" title="Criador certificado"><span aria-hidden="true">✓</span><span class="sr"> certificado</span></span>' : ''}`;

  raiz.querySelector('[data-cri-numeros]').innerHTML = `<div><b>${euros(ganhos.parte)}</b>os seus ganhos (${pct(taxa)})</div><div><b>${euros(ganhos.saldo)}</b>disponível para levantar</div><div><b>${num(ganhos.superVotos)}</b>super-votos nos seus duelos</div><div><b>${num(duelos.reduce((s, d) => s + d.a.gratis + d.b.gratis, 0))}</b>votos grátis</div>`;

  raiz.querySelector('[data-cri-limite]').textContent = `Tem ${ativos} de ${max} duelos ativos. ${criador.certificado ? 'Como é certificado, abrem logo.' : 'A equipa revê cada duelo antes de abrir (normalmente no mesmo dia).'}`;

  raiz.querySelector('[data-cri-ganhos]').innerHTML = `<div class="ganhos">
    <p class="gasto__n">${euros(ganhos.saldo)} <small>disponível</small></p>
    <p>Os seus duelos geraram <b>${euros(ganhos.gerado)}</b> em super-votos. A sua parte (${pct(taxa)}) é <b>${euros(ganhos.parte)}</b>.</p>
    <p>Já levantou <b>${euros(ganhos.levantado)}</b>${ganhos.emCurso ? ` e tem <b>${euros(ganhos.emCurso)}</b> a caminho` : ''}.</p>
  </div>`;
  raiz.querySelector('[data-cri-pedidos]').innerHTML = ganhos.pedidos.length
    ? ganhos.pedidos.map((p) => `<li><span>${euros(p.euros)}<br><small>pedido ${esc(quando(p.createdAt))}</small></span><span class="estado estado--${p.estado === 'pago' ? 'aberto' : 'agendado'}">${p.estado === 'pago' ? 'Pago' : 'A processar'}</span></li>`).join('')
    : '<li>Ainda não pediu nenhum levantamento.</li>';

  raiz.querySelector('[data-cri-duelos]').innerHTML = duelos.length
    ? `<div class="tabela-wrap"><table class="tab cri-tab"><thead><tr><th scope="col">Duelo</th><th scope="col">Estado</th><th scope="col">Votos</th><th scope="col">Super-votos</th><th scope="col">A sua parte</th></tr></thead><tbody>
      ${duelos
        .map((d) => {
          const sv = d.a.euros + d.b.euros;
          const link = ['revisao', 'rejeitado'].includes(d.estado) ? `<b>${esc(d.a.nome)} vs ${esc(d.b.nome)}</b>` : `<a class="lk" href="/duelos/${esc(d.slug)}">${esc(d.a.nome)} vs ${esc(d.b.nome)}</a>`;
          return `<tr><td>${link}<small>${esc(d.pergunta)}</small></td><td>${['revisao', 'rejeitado'].includes(d.estado) ? `<span class="revisao revisao--${d.estado === 'revisao' ? 'pendente' : 'rejeitado'}">${ESTADO[d.estado]}</span>` : `<span class="estado estado--${d.estado}">${ESTADO[d.estado]}</span>`}</td><td>${num(d.a.gratis + d.b.gratis)}</td><td>${num(d.a.super + d.b.super)} · ${euros(sv)}</td><td>${euros(d.parteCriador)}</td></tr>`;
        })
        .join('')}
    </tbody></table></div>`
    : '<p class="vazio">Ainda não criou nenhum duelo. Comece pelo formulário acima.</p>';

  // Certificação
  const cert = raiz.querySelector('[data-cert]');
  const estadoCert = raiz.querySelector('[data-cri-cert-estado]');
  const pedido = criador.pedidoCertificacao;
  const bloquear = (texto) => {
    estadoCert.innerHTML = texto;
    cert.querySelector('[data-cert-campo]').hidden = true;
    cert.querySelector('[data-cert-bt]').hidden = true;
  };
  if (criador.certificado) bloquear(`Está certificado: recebe ${pct(regras.comissaoCertificado)} de cada super-voto, pode ter ${regras.maxDuelosCertificado} duelos ativos e publica sem revisão.`);
  else if (pedido?.estado === 'pendente') bloquear(`Pedido enviado ${esc(quando(pedido.data))}. A equipa responde em breve.`);
  else {
    estadoCert.textContent = `Com a certificação recebe ${pct(regras.comissaoCertificado)} em vez de ${pct(regras.comissaoCriador)}, ganha o selo ✓ e publica sem esperar pela revisão.${pedido?.estado === 'recusado' ? ' O último pedido foi recusado; pode tentar outra vez.' : ''}`;
  }

  // Perfil público
  const fPerfil = raiz.querySelector('[data-perfil-cri]');
  fPerfil.nome.value = criador.nome;
  fPerfil.bio.value = criador.bio ?? '';
  raiz.querySelector('[data-cri-link]').innerHTML = `O seu perfil: <a class="lk" href="/criadores/${esc(criador.handle)}">duelos.io/criadores/${esc(criador.handle)}</a>`;
}

const carregar = async () => mostrar(await api('/criador', { auth: true }));

enviar(fAtivar, async () => {
  await api('/criador', { method: 'POST', auth: true, body: { handle: fAtivar.handle.value, nome: fAtivar.nome.value, bio: fAtivar.bio.value, aceito: fAtivar.aceito.checked } });
  toast('Conta de criador ativada');
  await carregar();
});

const fDuelo = raiz.querySelector('[data-novo-duelo]');
enviar(fDuelo, async () => {
  const { duelo } = await api('/criador/duelos', { method: 'POST', auth: true, body: { ...formData(fDuelo), regras: fDuelo.regras.checked } });
  fDuelo.reset();
  toast(duelo.estado === 'revisao' ? 'Duelo enviado para revisão' : 'Duelo publicado');
  await carregar();
});

const fLevantar = raiz.querySelector('[data-levantar]');
enviar(fLevantar, async () => {
  await api('/criador/levantamentos', { method: 'POST', auth: true, body: { euros: Number(fLevantar.euros.value) } });
  fLevantar.reset();
  toast('Levantamento pedido');
  await carregar();
});

const fCert = raiz.querySelector('[data-cert]');
enviar(fCert, async () => {
  await api('/criador/certificacao', { method: 'POST', auth: true, body: { motivo: fCert.motivo.value } });
  toast('Pedido de certificação enviado');
  await carregar();
});

const fPerfil = raiz.querySelector('[data-perfil-cri]');
enviar(fPerfil, async () => {
  const r = await api('/criador', { method: 'PATCH', auth: true, body: { nome: fPerfil.nome.value, bio: fPerfil.bio.value } });
  toast(r.message);
  await carregar();
});

if (await requireRole('cliente')) carregar().catch((err) => toast(err.message, { erro: true }));
