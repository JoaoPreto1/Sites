import { api, esc } from '../comum.js';

// Pedidos com este cabeçalho vão sempre ao computador (o service worker deixa-os passar)
const REDE = { 'x-lanternas-rede': '1' };
const DADOS = 'lanternas-dados';

const estadoEl = document.querySelector('[data-app-estado]');
const acoes = document.querySelector('[data-app-acoes]');
const msg = document.querySelector('[data-app-msg]');
const dizer = (t) => (msg.textContent = t);
const fmt = new Intl.DateTimeFormat('pt-PT', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });

// ---------- O mesmo armazém que o service worker usa (IndexedDB) ----------
function abrirBd() {
  return new Promise((ok, falhou) => {
    const p = indexedDB.open('lanternas', 1);
    p.onupgradeneeded = () => p.result.createObjectStore('kv');
    p.onsuccess = () => ok(p.result);
    p.onerror = () => falhou(p.error);
  });
}
async function bdLer(chave) {
  const bd = await abrirBd();
  return new Promise((ok) => {
    const p = bd.transaction('kv').objectStore('kv').get(chave);
    p.onsuccess = () => ok(p.result ?? null);
    p.onerror = () => ok(null);
  });
}
async function bdGravar(chave, valor) {
  const bd = await abrirBd();
  return new Promise((ok, falhou) => {
    const t = bd.transaction('kv', 'readwrite');
    t.objectStore('kv').put(valor, chave);
    t.oncomplete = () => ok();
    t.onerror = () => falhou(t.error);
  });
}

async function noComputador(caminho, opcoes = {}) {
  const res = await fetch(caminho, { cache: 'no-store', ...opcoes, headers: { ...REDE, ...(opcoes.headers ?? {}) } });
  if (!res.ok) throw new Error(`O computador respondeu ${res.status}`);
  return res;
}
const computadorLigado = () =>
  noComputador('/api/progresso', { signal: AbortSignal.timeout(3000) })
    .then(() => true)
    .catch(() => false);

// ---------- Estado ----------
async function mostrar() {
  if (!('serviceWorker' in navigator) || !('caches' in window)) {
    estadoEl.innerHTML = '<div class="app-cartao"><h2>Este browser não dá</h2><p class="muted">Abre esta página no Chrome do telemóvel.</p></div>';
    return;
  }
  const [modo, em, pc] = await Promise.all([bdLer('modo'), bdLer('preparadoEm'), computadorLigado()]);
  if (modo === 'local') {
    estadoEl.innerHTML = `<div class="app-cartao ok"><h2>A app funciona sem o computador ✓</h2>
      <p>Os dados e o progresso estão guardados neste telemóvel${em ? ` desde ${esc(fmt.format(new Date(em)))}` : ''}. Já podes desligar o cabo.</p>
      <p class="muted">${pc ? 'O computador está ligado: podes passar o progresso de um lado para o outro.' : 'Para passar o progresso para o computador, liga o cabo e corre “npm run telemovel” no computador.'}</p></div>`;
    acoes.hidden = !pc;
    return;
  }
  acoes.hidden = true;
  estadoEl.innerHTML = `<div class="app-cartao"><h2>Ainda não está preparada</h2>
    <p>Ao preparar, o telemóvel guarda:</p>
    <ul><li>as lições, o dicionário (125 mil palavras) e os traços de mais de 3 mil caracteres;</li><li>a letra chinesa e todas as páginas;</li><li>uma cópia do progresso que tens no computador.</li></ul>
    <p class="muted">São cerca de 35 MB. Depois disso funciona sem cabo e sem internet (a internet só faz falta para traduzir palavras novas, frases do Tatoeba e falar ao microfone).</p>
    ${pc ? '<div class="app-botoes"><button class="btn" type="button" data-app="preparar">Preparar a app</button></div>' : '<p><b>O computador não está ligado.</b> Liga o cabo e corre “npm run telemovel” no computador.</p>'}
    <div class="barra" data-app-barra hidden><i style="width:0%"></i></div></div>`;
}

// ---------- Descarregar tudo ----------
async function descarregar() {
  const barra = document.querySelector('[data-app-barra]');
  const lista = await (await noComputador('/api/app/ficheiros')).json();
  const todos = [...lista.dados, ...lista.ficheiros];
  const cache = await caches.open(DADOS);
  let feitos = 0;
  let i = 0;
  const trabalhador = async () => {
    while (i < todos.length) {
      const url = todos[i++];
      // os traços e a letra não mudam: se já estão guardados, não se pedem outra vez
      if (!lista.dados.includes(url) && (await cache.match(url))) {
        feitos++;
        continue;
      }
      const res = await noComputador(url);
      await cache.put(url, res);
      feitos++;
      if (barra) {
        barra.hidden = false;
        barra.firstElementChild.style.width = `${(feitos / todos.length) * 100}%`;
      }
      if (feitos % 50 === 0) dizer(`A guardar no telemóvel… ${feitos} de ${todos.length}`);
    }
  };
  await Promise.all(Array.from({ length: 8 }, trabalhador));
}

async function trazerProgresso() {
  const tudo = await (await noComputador('/api/progresso/tudo')).json();
  await bdGravar('progresso', tudo.progresso);
  await bdGravar('traducoes.json', tudo.traducoes ?? {});
  await bdGravar('tatoeba.json', tudo.frases ?? {});
}

const avisarServiceWorker = () => navigator.serviceWorker.controller?.postMessage({ tipo: 'modo' });

async function preparar(botao) {
  botao.disabled = true;
  try {
    await navigator.serviceWorker.ready;
    dizer('A guardar no telemóvel…');
    await descarregar();
    dizer('A copiar o progresso do computador…');
    await trazerProgresso();
    await bdGravar('modo', 'local');
    await bdGravar('preparadoEm', new Date().toISOString());
    // pede ao Chrome para não apagar estes dados quando falta espaço
    await navigator.storage?.persist?.().catch(() => false);
    avisarServiceWorker();
    // confirma que a app já responde sozinha
    await api('/hoje');
    dizer('Pronto! A app já funciona sem o computador.');
  } catch (err) {
    dizer(`Não consegui acabar: ${err.message}. Tenta outra vez com o cabo ligado.`);
  }
  await mostrar();
}

document.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-app]');
  if (!b) return;
  const acao = b.dataset.app;
  if (acao === 'preparar') return preparar(b);
  b.disabled = true;
  try {
    if (acao === 'enviar') {
      if (!confirm('O progresso do computador vai ficar igual ao do telemóvel. Continuar?')) return;
      const tudo = await (await fetch('/api/progresso/tudo')).json();
      const r = await (await noComputador('/api/progresso/tudo', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(tudo) })).json();
      dizer(`Enviado: o computador tem agora ${r.licoes} lições feitas.`);
    } else if (acao === 'trazer') {
      if (!confirm('O progresso do telemóvel vai ficar igual ao do computador. Continuar?')) return;
      const tudo = await (await noComputador('/api/progresso/tudo')).json();
      const r = await api('/progresso/tudo', { method: 'PUT', body: tudo });
      dizer(`Feito: o telemóvel tem agora ${r.licoes} lições feitas.`);
    } else if (acao === 'atualizar') {
      dizer('A atualizar os dados…');
      await descarregar();
      avisarServiceWorker();
      dizer('Dados atualizados.');
    } else if (acao === 'exportar') {
      const tudo = await (await fetch('/api/progresso/tudo')).json();
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(tudo)], { type: 'application/json' }));
      a.download = `lanternas-progresso-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 5000);
      dizer('Ficheiro guardado nas transferências.');
    }
  } catch (err) {
    dizer(`Não deu: ${err.message}`);
  } finally {
    b.disabled = false;
  }
});

document.querySelector('[data-app-ficheiro]').addEventListener('change', async (e) => {
  const f = e.target.files?.[0];
  if (!f) return;
  try {
    const tudo = JSON.parse(await f.text());
    if (!tudo?.progresso?.licoes) throw new Error('o ficheiro não é uma cópia do Lanternas');
    if (!confirm('O progresso atual vai ser trocado pelo do ficheiro. Continuar?')) return;
    const r = await api('/progresso/tudo', { method: 'PUT', body: tudo });
    dizer(`Reposto: ${r.licoes} lições feitas.`);
  } catch (err) {
    dizer(`Não deu: ${err.message}`);
  } finally {
    e.target.value = '';
  }
});

mostrar();
