// Só serve para mostrar os avisos de chegada no telemóvel e abrir a paragem ao tocar neles.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const { sitio } = e.notification.data ?? {};
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then((l) => { if (!l[0]) return self.clients.openWindow(`/${sitio ?? ''}`); l[0].postMessage({ sitio }); return l[0].focus(); }));
});
