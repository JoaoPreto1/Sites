import { api } from '../api.js';
import { clearErrors, showErrors } from '../forms.js';
import { currentUser } from '../session.js';
import { guardarPlano } from '../store.js';
import { DIAS, announce, esc, toast } from '../utils.js';
import { diaLeitura } from '../shared/plano-ui.js';

const form = document.getElementById('perfil');
const caixa = form.querySelector('[data-erros]');
const previa = document.getElementById('previa');
const CHAVE = 'pulso.perfil';

function perfilDoForm() {
  const f = new FormData(form);
  const num = (k) => (f.get(k) === '' || f.get(k) === null ? undefined : Number(f.get(k)));
  return {
    peso: num('peso'),
    altura: num('altura'),
    condicao: f.get('condicao'),
    esforco: f.get('esforco'),
    objetivo: f.get('objetivo'),
    limitacoes: f.getAll('limitacoes'),
    material: f.getAll('material'),
    dias: f.getAll('dias').map(Number),
    minutos: num('minutos'),
    semanas: num('semanas'),
    hora: f.get('hora') || '18:30',
  };
}

function preencher(p) {
  for (const [k, v] of Object.entries(p)) {
    const campos = form.querySelectorAll(`[name="${k}"]`);
    if (Array.isArray(v)) campos.forEach((c) => (c.checked = v.map(String).includes(c.value)));
    else campos.forEach((c) => (c.type === 'radio' ? (c.checked = c.value === String(v)) : (c.value = v ?? '')));
  }
}

function mostrar({ plano, exercicios, minutos }) {
  const user = currentUser();
  previa.hidden = false;
  previa.innerHTML = `<header class="previa__cab">
    <div><p class="k k--lima">O teu plano · ${plano.semanas} semanas · ${plano.dias.map((d) => DIAS[d.diaSemana].slice(0, 3)).join(', ')}</p><h2 tabindex="-1">${esc(plano.nome)}</h2></div>
    <div class="previa__acoes"><button class="bt bt--fio" type="button" data-refazer>Mudar respostas</button><button class="bt bt--lima bt--g" type="button" data-guardar>${user?.role === 'pessoa' ? 'Guardar e começar' : 'Criar conta e guardar'}</button></div>
  </header>
  <ul class="notas">${plano.notas.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>
  <p class="nota">Cada semana as metas sobem um pouco. Depois de guardar podes trocar exercícios, mudar dias e séries.</p>
  <div class="dias-pl">${plano.dias.map((d) => diaLeitura(d, exercicios, minutos[d.id])).join('')}</div>`;
  previa.querySelector('h2').focus();
  previa.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  announce('Plano pronto. Revê os treinos e guarda.');
}

async function gerar() {
  clearErrors(form, caixa);
  const perfil = perfilDoForm();
  sessionStorage.setItem(CHAVE, JSON.stringify(perfil));
  const bt = form.querySelector('[type=submit]');
  bt.disabled = true;
  try {
    mostrar(await api('/planos/gerar', { method: 'POST', body: perfil }));
  } catch (err) {
    showErrors(form, caixa, err);
  } finally {
    bt.disabled = false;
  }
}

async function guardar() {
  const user = currentUser();
  const perfil = JSON.parse(sessionStorage.getItem(CHAVE) ?? 'null') ?? perfilDoForm();
  if (user?.role !== 'pessoa') {
    location.href = `/criar-conta?next=${encodeURIComponent('/criar#guardar')}`;
    return;
  }
  try {
    const pacote = await api('/planos', { method: 'POST', body: perfil, auth: true });
    guardarPlano(pacote);
    sessionStorage.removeItem(CHAVE);
    location.href = '/plano?novo=1';
  } catch (err) {
    if (err.status === 401) location.href = `/entrar?next=${encodeURIComponent('/criar#guardar')}`;
    else toast(err.message, { erro: true });
  }
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  gerar();
});
previa.addEventListener('click', (e) => {
  if (e.target.closest('[data-guardar]')) guardar();
  if (e.target.closest('[data-refazer]')) form.querySelector('input, select')?.focus();
});

// Voltou de criar conta: repõe as respostas e guarda logo
const guardado = JSON.parse(sessionStorage.getItem(CHAVE) ?? 'null');
if (guardado) preencher(guardado);
if (location.hash === '#guardar' && guardado && currentUser()?.role === 'pessoa') guardar();
