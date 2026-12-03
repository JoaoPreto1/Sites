// Service worker do Pulso: guarda as páginas da app, os ficheiros e as imagens dos exercícios
// para o plano abrir sem rede. As páginas tentam sempre a rede primeiro (para virem atualizadas).
const V = 'v1';
const SHELL = `pulso-shell-${V}`;
const PAGINAS = `pulso-paginas-${V}`;
const FICHEIROS = `pulso-ficheiros-${V}`;
const IMAGENS = `pulso-img-${V}`;
const API = `pulso-api-${V}`;
const NOSSAS = [SHELL, PAGINAS, FICHEIROS, IMAGENS, API];

const PRECACHE = ['/offline', '/hoje', '/plano', '/progresso', '/fonts/sora.woff2', '/fonts/plex-mono-500.woff2', '/favicon.svg', '/icons/icon-192.png', '/manifest.webmanifest'];
// Respostas da API que fazem sentido sem rede (o resto é só com ligação)
const API_GUARDAR = /^\/api\/(plano|treino|progresso|catalogo|exercicios\/plano\/)/;

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches
      .open(SHELL)
      .then((c) => c.addAll(PRECACHE))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((nomes) => Promise.all(nomes.filter((n) => n.startsWith('pulso-') && !NOSSAS.includes(n)).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  );
});

async function limitar(nome, max) {
  const c = await caches.open(nome);
  const chaves = await c.keys();
  for (const k of chaves.slice(0, Math.max(0, chaves.length - max))) await c.delete(k);
}

async function redePrimeiro(req, nome, { fallback, ignoreSearch = false } = {}) {
  try {
    const res = await fetch(req);
    if (res.ok) {
      const c = await caches.open(nome);
      c.put(ignoreSearch ? new URL(req.url).pathname : req, res.clone());
    }
    return res;
  } catch {
    const guardada = (await caches.match(req, { ignoreSearch })) ?? (await caches.match(new URL(req.url).pathname));
    if (guardada) return guardada;
    if (fallback) return caches.match(fallback);
    throw new Error('sem rede');
  }
}

async function guardadaPrimeiro(req, nome, max) {
  const guardada = await caches.match(req);
  if (guardada) return guardada;
  const res = await fetch(req);
  if (res.ok) {
    const c = await caches.open(nome);
    await c.put(req, res.clone());
    limitar(nome, max);
  }
  return res;
}

async function guardadaEAtualiza(req, nome) {
  const c = await caches.open(nome);
  const guardada = await c.match(req);
  const rede = fetch(req)
    .then((res) => {
      if (res.ok) c.put(req, res.clone());
      return res;
    })
    .catch(() => guardada);
  return guardada ?? rede;
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  if (req.mode === 'navigate') {
    e.respondWith(redePrimeiro(req, PAGINAS, { fallback: '/offline', ignoreSearch: true }));
    return;
  }
  if (url.pathname.startsWith('/api/')) {
    if (API_GUARDAR.test(url.pathname)) e.respondWith(redePrimeiro(req, API));
    return;
  }
  if (url.pathname.startsWith('/img/wger/')) {
    e.respondWith(guardadaPrimeiro(req, IMAGENS, 240));
    return;
  }
  if (/^\/(css|js|fonts|icons|vendor)\//.test(url.pathname) || url.pathname === '/favicon.svg') {
    e.respondWith(guardadaEAtualiza(req, FICHEIROS));
  }
});

// A página pede para guardar as imagens do plano todo, para o treino de amanhã também ter imagens sem rede
self.addEventListener('message', (e) => {
  if (e.data?.tipo !== 'guardar-imagens') return;
  const urls = (e.data.urls ?? []).filter((u) => typeof u === 'string' && u.startsWith('/img/wger/')).slice(0, 120);
  e.waitUntil(
    caches.open(IMAGENS).then(async (c) => {
      for (const u of urls) if (!(await c.match(u))) await c.add(u).catch(() => {});
    }),
  );
});
