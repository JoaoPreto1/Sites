import { api, clearSession, updateStoredUser } from '../api.js';
import { clearErrors, showErrors } from '../forms.js';
import { logout, requireRole } from '../session.js';
import { separadores } from '../tabs.js';
import { esc, euros, formData, num, quando, toast } from '../utils.js';

const raiz = document.querySelector('.area');
const gasto = document.querySelector('[data-gasto]');
const lista = document.querySelector('[data-compras]');
const formLimite = document.querySelector('[data-limite]');
const formPausa = document.querySelector('[data-pausa]');

separadores(raiz);
document.querySelectorAll('[data-sair]').forEach((b) => b.addEventListener('click', logout));

function mostrarLimites(l) {
  const usado = l.limite ? Math.min(100, Math.round((l.gasto / l.limite) * 100)) : 0;
  gasto.innerHTML = `<p class="gasto__n">${num(l.gasto)} € <small>de ${num(l.limite)} € hoje</small></p>
    <div class="barra" role="img" aria-label="Gastou ${usado}% do limite de hoje"><i style="width:${usado}%"></i></div>
    ${l.pausaAte ? `<p class="pausa">Conta em pausa até ${esc(quando(l.pausaAte))}.</p>` : `<p>Ainda pode gastar ${euros(l.disponivel)} hoje.</p>`}`;
  gasto.removeAttribute('aria-busy');
  const radio = formLimite.querySelector(`[value="${l.limite}"]`);
  if (radio) radio.checked = true;
  if (l.pausaAte) {
    formPausa.querySelector('button').disabled = true;
    formPausa.querySelector('input').disabled = true;
  }
}

const nomeLado = (c) => (c.duelo ? (c.lado === 'a' ? c.duelo.a : c.duelo.b) : '');

function mostrarCompras(compras) {
  lista.removeAttribute('aria-busy');
  const total = compras.reduce((s, c) => s + c.euros, 0);
  const pontos = compras.reduce((s, c) => s + c.pontos, 0);
  document.querySelector('[data-totais]').innerHTML = `<p class="gasto__n">${num(total)} € <small>em ${num(compras.length)} ${compras.length === 1 ? 'compra' : 'compras'}</small></p><p>${num(pontos)} pontos dados aos seus lados.</p>`;
  const abertos = compras.filter((c) => c.duelo && c.duelo.estado !== 'fechado');
  const unicos = [...new Map(abertos.map((c) => [c.duelo.slug, c])).values()];
  document.querySelector('[data-abertos]').innerHTML = unicos.length
    ? `<ul class="mini-lista">${unicos.map((c) => `<li><a class="lk" href="/duelos/${esc(c.duelo.slug)}">${esc(c.duelo.a)} vs ${esc(c.duelo.b)}</a><small>Apoia ${esc(nomeLado(c))}</small></li>`).join('')}</ul>`
    : '<p>Não está a apoiar nenhum duelo aberto. <a class="lk" href="/duelos">Ver os duelos</a></p>';
  if (!compras.length) {
    lista.innerHTML = '<p class="vazio">Ainda não comprou super-votos.</p>';
    return;
  }
  lista.innerHTML = `<div class="tabela-wrap"><table class="tab"><thead><tr><th scope="col">Quando</th><th scope="col">Duelo</th><th scope="col">Lado</th><th scope="col">Super-votos</th><th scope="col">Pontos</th><th scope="col">Fatura</th></tr></thead><tbody>
    ${compras
      .map(
        (c) => `<tr><td>${esc(quando(c.createdAt))}</td><td>${c.duelo ? `<a class="lk" href="/duelos/${esc(c.duelo.slug)}">${esc(c.duelo.a)} vs ${esc(c.duelo.b)}</a><small>${c.duelo.estado === 'fechado' ? 'fechado' : 'a decorrer'}</small>` : '—'}</td><td>${esc(nomeLado(c))}</td><td>${num(c.qtd)} · ${euros(c.euros)}</td><td>${num(c.pontos)}${c.multiplicador > 1 ? ' <small>hora dupla</small>' : ''}</td><td>${esc(c.numero)}${c.teste ? '<small>teste</small>' : ''}</td></tr>`,
      )
      .join('')}
  </tbody></table></div>`;
}

async function mostrarVotos() {
  const { votos } = await api('/conta/votos', { auth: true });
  const alvo = document.querySelector('[data-votos]');
  alvo.innerHTML = votos.length
    ? `<ul class="votos">${votos
        .map((v) => {
          const d = v.duelo;
          const ganhou = d.estado === 'fechado' && d.vencedor === v.lado;
          return `<li class="voto"><a href="/duelos/${esc(d.slug)}"><span class="voto__lado voto__lado--${v.lado}">${esc(d[v.lado].nome)}</span><span class="voto__tx"><b>${esc(d.a.nome)} vs ${esc(d.b.nome)}</b><small>${esc(quando(v.createdAt))} · ${d.estado === 'fechado' ? (ganhou ? 'o seu lado ganhou 🏆' : d.vencedor === 'empate' ? 'empate' : 'o seu lado perdeu') : `a decorrer · ${String(d[v.lado].pct).replace('.', ',')}%`}</small></span></a></li>`;
        })
        .join('')}</ul>`
    : '<p class="vazio">Ainda não votou com a sessão aberta. <a class="lk" href="/">Ir ao duelo da semana</a></p>';
}

async function carregar() {
  const { user, limites, compras } = await api('/conta/resumo', { auth: true });
  updateStoredUser(user);
  document.querySelector('[data-ola]').textContent = `Olá, ${user.name.split(' ')[0]}`;
  document.querySelector('#pf-nome').value = user.name;
  document.querySelector('[data-email]').textContent = `Email: ${user.email}`;
  mostrarLimites(limites);
  mostrarCompras(compras);
  mostrarVotos().catch(() => {});
}

// Formulários pequenos que mostram o erro junto do campo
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

enviar(formLimite, async () => {
  const r = await api('/conta/limite', { method: 'PATCH', auth: true, body: { limiteDiario: Number(formLimite.limiteDiario.value) } });
  mostrarLimites(r.limites);
  toast(r.message);
});

enviar(formPausa, async () => {
  if (formPausa.confirmo.checked && !confirm('Pôr a conta em pausa? Durante 30 dias não pode comprar super-votos e não dá para desfazer.')) return;
  const r = await api('/conta/pausa', { method: 'POST', auth: true, body: { confirmo: formPausa.confirmo.checked } });
  mostrarLimites(r.limites);
  toast(r.message);
});

const formPerfil = document.querySelector('[data-perfil]');
enviar(formPerfil, async () => {
  const r = await api('/conta/perfil', { method: 'PATCH', auth: true, body: { name: formPerfil.name.value } });
  updateStoredUser(r.user);
  document.querySelector('[data-ola]').textContent = `Olá, ${r.user.name.split(' ')[0]}`;
  toast(r.message);
});

const formPass = document.querySelector('[data-pass]');
enviar(formPass, async () => {
  const r = await api('/auth/me/password', { method: 'PATCH', auth: true, body: formData(formPass) });
  formPass.reset();
  toast(r.message);
});

document.querySelector('[data-dados]').addEventListener('click', async () => {
  try {
    const dados = await api('/conta/dados', { auth: true });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(dados, null, 2)], { type: 'application/json' }));
    a.download = 'os-meus-dados-duelos.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  } catch (err) {
    toast(err.message, { erro: true });
  }
});

const formApagar = document.querySelector('[data-apagar]');
enviar(formApagar, async () => {
  if (!confirm('Apagar a conta de vez? Não há volta atrás.')) return;
  await api('/conta', { method: 'DELETE', auth: true, body: { password: formApagar.password.value } });
  clearSession();
  window.location.href = '/?conta=apagada';
});

if (await requireRole('cliente')) carregar().catch((err) => toast(err.message, { erro: true }));
