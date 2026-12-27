// Guarda a app, o mapa por onde se andou e os horários dos favoritos, para abrir sem rede. Também mostra os avisos de chegada.
// O servidor põe a versão no nome: cada uma guarda a sua página e o seu código, e nunca se misturam
const APP = 'vaivem-app-MARCA', MAPA = 'vaivem-mapa-1', HORAS = 'vaivem-horas-1', TILES = 'https://tiles.openfreemap.org', LIMITE = 2600;
self.addEventListener('install', (e) => {
  // A versão nova só toma conta quando a antiga já não está aberta. Sem a página e o código todos, não se instala
  e.waitUntil((async () => {
    const l = await (await fetch('/api/instalar')).json(), c = await caches.open(APP), preciso = (u) => u === '/' || u === '/en' || /^\/(v|vendor)\//.test(u);
    await c.addAll(l.filter(preciso)); await Promise.allSettled(l.filter((u) => !preciso(u)).map((u) => c.add(u)));
  })());
});
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const n of await caches.keys()) if (n.startsWith('vaivem-') && ![APP, MAPA, HORAS, 'vaivem-casas-1'].includes(n)) await caches.delete(n);
  await self.clients.claim();
})()));

const guardar = async (nome, pedido, r) => { if (r.ok) { const c = await caches.open(nome); await c.put(pedido, r); } };
// O que vem do aparelho leva uma marca, para a página poder dizer que não é de agora
const marcar = (r) => { const h = new Headers(r.headers); h.set('X-Guardado', r.headers.get('date') ?? '1'); return r.blob().then((b) => new Response(b, { status: r.status, headers: h })); };
// Se o servidor já deixou um pedido pendurado, os seguintes não esperam tanto por ele
let preso = 0;
async function daRede(nome, pedido, prazo) {
  if (prazo && Date.now() - preso < 60_000) prazo = 1200;
  const rede = fetch(pedido).then((r) => { preso = 0; guardar(nome, pedido, r.clone()); return r; });
  try { return await (prazo ? Promise.race([rede, new Promise((_, mal) => setTimeout(() => { preso = Date.now(); mal(new Error('sem resposta')); }, prazo))]) : rede); } catch {
    const velho = await caches.match(pedido, { ignoreVary: true }) ?? await caches.match(pedido, { ignoreSearch: true, ignoreVary: true });
    if (velho) return marcar(velho);
    return prazo ? rede : Response.error();
  }
}
let postos = 0;
async function doMapa(pedido) {
  const ha = await caches.match(pedido, { ignoreVary: true });
  if (ha) return ha;
  const r = await fetch(pedido);
  guardar(MAPA, pedido, r.clone()).catch(() => {});
  // De vez em quando deita fora o que se viu há mais tempo
  if (++postos % 60 === 0) caches.open(MAPA).then(async (c) => { const l = await c.keys(); for (const k of l.slice(0, Math.max(0, l.length - LIMITE))) await c.delete(k); });
  return r;
}
self.addEventListener('fetch', (e) => {
  const p = e.request, u = new URL(p.url);
  if (p.method !== 'GET' || (u.origin !== location.origin && u.origin !== TILES)) return;
  if (p.mode === 'navigate') return e.respondWith(daRede(APP, p, 3500).catch(async () => (await caches.match(u.pathname.startsWith('/en') ? '/en' : '/')) ?? Response.error()));
  if (u.origin === TILES || /^\/mapa\/(relevo|casas|monumentos|ruas)\//.test(u.pathname)) return e.respondWith(doMapa(p));
  if (u.pathname.startsWith('/api/horario/')) return e.respondWith(daRede(HORAS, p));
  if (/^\/(en\/)?ficha\//.test(u.pathname) || /^\/api\/(rede|metro|comboios|unir|eletrico|historia)$/.test(u.pathname)) return e.respondWith(daRede(HORAS, p, 6000));
  if (u.pathname.startsWith('/v/')) return e.respondWith(caches.match(p, { ignoreVary: true }).then((r) => r ?? daRede(APP, p)));
  if (u.pathname.startsWith('/api/') || u.pathname === '/sw.js') return;
  if (/^\/(vendor|fonts|img)\//.test(u.pathname) && (u.search || !u.pathname.startsWith('/vendor'))) return e.respondWith(caches.match(p).then((r) => r ?? daRede(APP, p)));
  e.respondWith(daRede(APP, p, 3500));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const { sitio, base = '' } = e.notification.data ?? {};
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then((l) => { if (!l[0]) return self.clients.openWindow(`${base}/${sitio ?? ''}`); l[0].postMessage({ sitio }); return l[0].focus(); }));
});
