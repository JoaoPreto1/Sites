// Service worker do Lanternas (o public/sw.js é gerado a partir deste ficheiro por scripts/gerar-app.mjs).
//
// Há dois modos:
// - no computador (normal): as páginas vêm do servidor; sem rede usa as cópias guardadas;
// - no telemóvel, depois de preparar a app em /app (modo "local"): o próprio service worker faz de servidor,
//   com os dados, as páginas e o progresso guardados no telemóvel. Funciona sem o computador.

const VERSAO = '__VERSAO__';
const ESTATICOS = `lanternas-estaticos-${VERSAO}`;
const DADOS = 'lanternas-dados';
const BASE = __BASE__;

// ---------- Guardar no telemóvel (IndexedDB) ----------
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
  return new Promise((ok, falhou) => {
    const p = bd.transaction('kv').objectStore('kv').get(chave);
    p.onsuccess = () => ok(p.result ?? null);
    p.onerror = () => falhou(p.error);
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

let modo = null;
const modoLocal = async () => (modo ??= (await bdLer('modo').catch(() => null)) === 'local');

// ---------- Instalar e ativar ----------
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(ESTATICOS).then((c) => c.addAll(BASE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((ks) => Promise.all(ks.filter((k) => k.startsWith('lanternas-estaticos-') && k !== ESTATICOS).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});
// a página /app avisa quando o modo muda ou o progresso foi trocado
self.addEventListener('message', (e) => {
  if (e.data?.tipo === 'modo') {
    modo = null;
    app = null;
  }
});

// ---------- A app (as rotas do servidor) ----------
let app = null;
function arrancar() {
  app ??= (async () => {
    const c = await caches.open(DADOS);
    const ler = async (nome) => {
      const r = await c.match(`/dados-app/${nome}`);
      if (!r) throw new Error(`falta ${nome}`);
      return r.json();
    };
    const [palavras, caracteres, cedict] = await Promise.all([ler('palavras.json'), ler('caracteres.json'), ler('cedict.json')]);
    const [pessoal, traducoes, tatoeba] = await Promise.all([bdLer('progresso'), bdLer('traducoes.json'), bdLer('tatoeba.json')]);
    self.lanternas = {
      dados: { 'palavras.json': palavras, 'caracteres.json': caracteres, 'cedict.json': cedict },
      pessoal,
      caches: { 'traducoes.json': traducoes ?? {}, 'tatoeba.json': tatoeba ?? {} },
      gravar: (chave, valor) => bdGravar(chave, valor).catch((err) => console.error('não gravou', chave, err)),
    };
    return arrancarApp();
  })().catch((err) => {
    app = null;
    throw err;
  });
  return app;
}

async function pelaApp(pedido, url) {
  const a = await arrancar();
  const corpo = ['POST', 'PUT'].includes(pedido.method) ? await pedido.json().catch(() => ({})) : {};
  const req = { method: pedido.method, path: url.pathname, query: Object.fromEntries(url.searchParams), body: corpo };
  if (url.pathname.startsWith('/api/')) return (await a.api.tratar({ ...req, path: url.pathname.slice(4) })) ?? new Response('{"erro":"Endpoint não encontrado"}', { status: 404 });
  return a.paginas.tratar(req);
}

// ---------- Voz online (só com internet) ----------
async function voz(url) {
  const c = await caches.open(DADOS);
  const guardada = await c.match(url.href);
  if (guardada) return guardada;
  const l = url.searchParams.get('l') ?? 'zh-CN';
  const t = url.searchParams.get('t') ?? '';
  try {
    const r = await fetch(`https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${encodeURIComponent(l)}&q=${encodeURIComponent(t)}`, { mode: 'no-cors' });
    c.put(url.href, r.clone());
    return r;
  } catch {
    return new Response('', { status: 502 });
  }
}

const guardarEm = (nome) => async (pedido, resposta) => {
  if (resposta.ok) (await caches.open(nome)).put(pedido, resposta.clone());
  return resposta;
};
const ficheiroGuardado = async (pedido) => (await caches.match(pedido)) ?? (await caches.match(pedido, { ignoreSearch: true }));

async function local(pedido, url) {
  if (url.pathname === '/api/voz') return voz(url);
  const ficheiro = /\.[a-z0-9]+$/i.test(url.pathname);
  if (!ficheiro || url.pathname.startsWith('/api/')) {
    try {
      const r = await pelaApp(pedido, url);
      if (r) return r;
    } catch (err) {
      console.error(err);
      // a app ainda não tem os dados: usa o computador, se estiver ligado
      return fetch(pedido).catch(async () => (await caches.match('/offline.html')) ?? Response.error());
    }
    return (await ficheiroGuardado(pedido)) ?? new Response('Página não encontrada', { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  }
  // ficheiros (css, js, letras, traços dos caracteres): do telemóvel; o que faltar vem da rede e fica guardado
  return (await ficheiroGuardado(pedido)) ?? fetch(pedido).then(guardarEm(DADOS)).catch(() => new Response('', { status: 404 }));
}

// ---------- Modo normal (computador) ----------
function normal(pedido, url) {
  const guardar = guardarEm(ESTATICOS);
  if (pedido.method !== 'GET') return fetch(pedido);
  // caracteres, letra chinesa, bibliotecas e voz: não mudam, por isso vêm primeiro da cache
  if (/^\/(hanzi|wenkai|vendor|fonts|img)\//.test(url.pathname) || url.pathname === '/api/voz') {
    return caches.match(pedido).then((r) => r ?? fetch(pedido).then((res) => guardar(pedido, res)));
  }
  // páginas, scripts e dados: primeiro a rede (para estarem sempre atualizados), sem rede usa a cópia
  return fetch(pedido)
    .then((res) => guardar(pedido, res))
    .catch(async () => (await caches.match(pedido)) ?? (pedido.mode === 'navigate' ? caches.match('/offline.html') : Response.error()));
}

self.addEventListener('fetch', (e) => {
  const pedido = e.request;
  const url = new URL(pedido.url);
  if (url.origin !== location.origin) return;
  // a página /app fala com o computador diretamente com este cabeçalho
  if (pedido.headers.get('x-lanternas-rede')) return;
  e.respondWith(modoLocal().then((l) => (l ? local(pedido, url) : normal(pedido, url))));
});
