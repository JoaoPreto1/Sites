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
    idade: num('idade'),
    peso: num('peso'),
    altura: num('altura'),
    saude: f.getAll('saude'),
    foco: f.getAll('foco'),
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
  ${plano.alerta ? `<p class="alerta" role="note"><b>Fala com o teu médico</b> ${esc(plano.alerta)}</p>` : ''}
  <details class="notas-c" open><summary>Como foi feito e o que ter em conta (${plano.notas.length})</summary><ul class="notas">${plano.notas.map((n) => `<li>${esc(n)}</li>`).join('')}</ul></details>
  <div class="dias-pl">${plano.dias.map((d) => diaLeitura(d, exercicios, minutos[d.id])).join('')}</div>`;
  previa.querySelector('h2').focus();
  previa.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  announce('Plano pronto. Revê os treinos e guarda.');
}

async function gerar() {
  clearErrors(form, caixa);
  const perfil = perfilDoForm();
  sessionStorage.setItem(CHAVE, JSON.stringify(perfil));
  const bt = document.querySelector('button[form="perfil"]');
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

// ---------- resumo ao vivo ----------

const NOMES_OBJ = Object.fromEntries([...form.querySelectorAll('[name=objetivo]')].map((i) => [i.value, i.parentElement.querySelector('.opc__t').textContent]));
const CAUTELA = ['coracao', 'peito', 'tonturas', 'medico'];
const $r = (k) => document.querySelector(`[data-r-${k}]`);

function resumo() {
  const p = perfilDoForm();
  const cautela = p.saude.some((k) => CAUTELA.includes(k));
  form.querySelector('[data-aviso-saude]').hidden = !cautela;
  $r('obj').textContent = NOMES_OBJ[p.objetivo] ?? '—';
  $r('treinos').textContent = p.dias.length ? `${p.dias.length} por semana · ${p.minutos} min` : 'Escolhe os dias';
  $r('dias').textContent = p.dias.map((d) => DIAS[d].slice(0, 3)).join(', ') || '—';
  $r('sem').textContent = `${p.semanas} semanas`;
  const av = [];
  if (cautela) av.push(['alto', 'Plano leve até falares com o médico']);
  if (p.saude.includes('gravidez')) av.push(['', 'Sem saltos e nada deitado']);
  if (p.idade >= 65) av.push(['', 'Equilíbrio em todos os treinos']);
  if (p.idade && p.idade < 18) av.push(['', 'Treina com um adulto por perto']);
  if (p.condicao === 'parado' && p.dias.length > 3) av.push(['', 'Para começar, 2 a 3 dias chegam']);
  if (p.foco.length) av.push(['', `Mais atenção: ${p.foco.length} zona${p.foco.length > 1 ? 's' : ''}`]);
  av.push(['', 'Semana 1 de adaptação']);
  $r('avisos').innerHTML = av.map(([c, t]) => `<li${c ? ` class="${c}"` : ''}>${esc(t)}</li>`).join('');
  // No máximo 3 zonas de foco
  const focos = [...form.querySelectorAll('[name=foco]')];
  const cheio = focos.filter((i) => i.checked).length >= 3;
  focos.forEach((i) => (i.disabled = cheio && !i.checked));
}
form.addEventListener('input', resumo);
form.addEventListener('change', resumo);

form.addEventListener('submit', (e) => {
  e.preventDefault();
  gerar();
});
previa.addEventListener('click', (e) => {
  if (e.target.closest('[data-guardar]')) guardar();
  if (e.target.closest('[data-refazer]')) {
    form.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    form.querySelector('input, select')?.focus({ preventScroll: true });
  }
});

// Voltou de criar conta: repõe as respostas e guarda logo
const guardado = JSON.parse(sessionStorage.getItem(CHAVE) ?? 'null');
if (guardado) preencher(guardado);
resumo();
if (location.hash === '#guardar' && guardado && currentUser()?.role === 'pessoa') guardar();
