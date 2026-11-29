import { api, updateStoredUser } from '../api.js';
import { clearErrors, showErrors } from '../forms.js';
import { logout, requireRole } from '../session.js';
import { esc, euros, formData, num, quando, toast } from '../utils.js';

const gasto = document.querySelector('[data-gasto]');
const lista = document.querySelector('[data-compras]');
const formLimite = document.querySelector('[data-limite]');
const formPausa = document.querySelector('[data-pausa]');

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

function mostrarCompras(compras) {
  lista.removeAttribute('aria-busy');
  if (!compras.length) {
    lista.innerHTML = '<p class="vazio">Ainda não comprou super-votos. Os votos grátis não aparecem aqui.</p>';
    return;
  }
  lista.innerHTML = `<div class="tabela-wrap"><table class="tab"><thead><tr><th scope="col">Quando</th><th scope="col">Duelo</th><th scope="col">Lado</th><th scope="col">Super-votos</th><th scope="col">Pontos</th><th scope="col">Fatura</th></tr></thead><tbody>
    ${compras
      .map(
        (c) => `<tr><td>${esc(quando(c.createdAt))}</td><td>${c.duelo ? `<a class="lk" href="/duelos/${esc(c.duelo.slug)}">${esc(c.duelo.a)} vs ${esc(c.duelo.b)}</a><small>${c.duelo.estado === 'fechado' ? 'fechado' : 'a decorrer'}</small>` : '—'}</td><td>${c.duelo ? esc(c.lado === 'a' ? c.duelo.a : c.duelo.b) : ''}</td><td>${num(c.qtd)} · ${euros(c.euros)}</td><td>${num(c.pontos)}${c.multiplicador > 1 ? ' <small>hora dupla</small>' : ''}</td><td>${esc(c.numero)}${c.teste ? '<small>teste</small>' : ''}</td></tr>`,
      )
      .join('')}
  </tbody></table></div>`;
}

async function carregar() {
  const { user, limites, compras } = await api('/conta/resumo', { auth: true });
  updateStoredUser(user);
  document.querySelector('[data-ola]').textContent = `Olá, ${user.name.split(' ')[0]}`;
  mostrarLimites(limites);
  mostrarCompras(compras);
}

formLimite.addEventListener('submit', async (e) => {
  e.preventDefault();
  const box = formLimite.querySelector('[data-form-error]');
  clearErrors(formLimite, box);
  try {
    const r = await api('/conta/limite', { method: 'PATCH', auth: true, body: { limiteDiario: Number(formLimite.limiteDiario.value) } });
    mostrarLimites(r.limites);
    toast(r.message);
  } catch (err) {
    showErrors(formLimite, box, err);
  }
});

formPausa.addEventListener('submit', async (e) => {
  e.preventDefault();
  const box = formPausa.querySelector('[data-form-error]');
  clearErrors(formPausa, box);
  try {
    const r = await api('/conta/pausa', { method: 'POST', auth: true, body: { confirmo: formPausa.confirmo.checked } });
    mostrarLimites(r.limites);
    toast(r.message);
  } catch (err) {
    showErrors(formPausa, box, err);
  }
});

const formPass = document.querySelector('[data-pass]');
formPass.addEventListener('submit', async (e) => {
  e.preventDefault();
  const box = formPass.querySelector('[data-form-error]');
  clearErrors(formPass, box);
  try {
    const r = await api('/auth/me/password', { method: 'PATCH', auth: true, body: formData(formPass) });
    formPass.reset();
    toast(r.message);
  } catch (err) {
    showErrors(formPass, box, err);
  }
});

if (await requireRole('cliente')) carregar().catch((err) => toast(err.message, { erro: true }));
