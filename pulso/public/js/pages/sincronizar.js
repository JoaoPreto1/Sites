import { api, download } from '../api.js';
import { currentUser } from '../session.js';
import { guardarPlano } from '../store.js';
import { esc, toast } from '../utils.js';

const user = currentUser();

// Enviar o link para o telemóvel (partilha nativa, onde existe)
const partilhar = document.querySelector('[data-partilhar]');
if (partilhar && navigator.share) {
  partilhar.hidden = false;
  partilhar.addEventListener('click', () => navigator.share({ title: 'Pulso', text: 'O meu plano de treino em casa', url: `${location.origin}/?pwa=1` }).catch(() => {}));
}

// Cinta cardíaca: diz já se este browser tem Web Bluetooth
const bt = document.querySelector('[data-bt-suporte]');
if (bt) {
  bt.textContent =
    'bluetooth' in navigator
      ? 'Este browser tem Web Bluetooth: no ecrã do treino aparece o botão para ligar a cinta.'
      : 'Este browser não tem Web Bluetooth (Safari e Firefox não têm). No Chrome para Android ou computador funciona.';
}

if (user?.role === 'pessoa') {
  calendario();
  ficheiros();
}

function mostrarCal(el, { url, webcal }) {
  el.innerHTML = `<div class="cal-link"><label><span class="sr">Link do teu calendário</span><input readonly value="${esc(url)}" data-cal-url></label><button class="bt bt--lima" type="button" data-copiar>Copiar</button></div>
    <p class="sinc__bts"><a class="bt bt--fio" href="${esc(webcal)}">Subscrever no iPhone</a><button class="bt bt--fio" type="button" data-ics>Descarregar .ics</button><button class="bt bt--p" type="button" data-novo-link>Gerar link novo</button></p>
    <p class="nota">O link é privado: quem o tiver vê os teus treinos. Se o partilhaste sem querer, gera um novo e o antigo deixa de funcionar.</p>`;
}

async function calendario() {
  const el = document.querySelector('[data-cal]');
  if (!el) return;
  try {
    mostrarCal(el, await api('/calendario', { auth: true }));
  } catch (err) {
    el.innerHTML = `<p class="nota">${err.status === 404 ? 'Cria primeiro um plano: <a href="/criar">Criar plano</a>.' : esc(err.message)}</p>`;
    return;
  }
  el.addEventListener('click', async (e) => {
    if (e.target.closest('[data-copiar]')) {
      const input = el.querySelector('[data-cal-url]');
      try {
        await navigator.clipboard.writeText(input.value);
        toast('Link copiado.');
      } catch {
        input.select();
        toast('Seleciona e copia o link.', { erro: true });
      }
    }
    if (e.target.closest('[data-ics]')) download('/plano.ics', 'pulso-treinos.ics').catch((err) => toast(err.message, { erro: true }));
    if (e.target.closest('[data-novo-link]')) {
      if (!confirm('O link antigo deixa de funcionar. Continuar?')) return;
      try {
        mostrarCal(el, await api('/calendario/novo', { method: 'POST', auth: true }));
        toast('Link novo criado. Volta a subscrever no calendário.');
      } catch (err) {
        toast(err.message, { erro: true });
      }
    }
  });
}

function ficheiros() {
  const el = document.querySelector('[data-ficheiros]');
  const form = document.querySelector('[data-importar]');
  if (!el) return;
  el.innerHTML = `<button class="bt bt--fio" type="button" data-json>Plano e treinos (.json)</button><button class="bt bt--fio" type="button" data-csv>Treinos para folha de cálculo (.csv)</button>`;
  el.addEventListener('click', (e) => {
    const hoje = new Date().toISOString().slice(0, 10);
    const falhou = (err) => toast(err.message, { erro: true });
    if (e.target.closest('[data-json]')) download('/exportar.json', `pulso-${hoje}.json`).catch(falhou);
    if (e.target.closest('[data-csv]')) download('/registos.csv', `pulso-${hoje}.csv`).catch(falhou);
  });

  form.hidden = false;
  form.ficheiro.addEventListener('change', async () => {
    const f = form.ficheiro.files[0];
    if (!f) return;
    if (f.size > 1_000_000) return toast('Ficheiro grande demais (máximo 1 MB).', { erro: true });
    let dados;
    try {
      dados = JSON.parse(await f.text());
    } catch {
      return toast('Este ficheiro não é um .json válido.', { erro: true });
    }
    if (dados?.formato !== 'pulso') return toast('Este ficheiro não foi exportado pelo Pulso.', { erro: true });
    if (!confirm(`Importar o plano "${dados.plano?.nome ?? 'sem nome'}" com ${dados.registos?.length ?? 0} treinos? Passa a ser o teu plano ativo.`)) return;
    try {
      const r = await api('/importar', { method: 'POST', body: dados, auth: true });
      guardarPlano(r);
      toast(`Importado: ${r.importados} treinos.`);
      setTimeout(() => (location.href = '/plano'), 900);
    } catch (err) {
      toast(err.message, { erro: true });
    } finally {
      form.reset();
    }
  });
}
