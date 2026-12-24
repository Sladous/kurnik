// Uloží stránku do telefonu, aby fungovala i bez internetu.
const C = 'kurnik-2';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.add(new Request('./', { cache: 'reload' })))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith((async () => {
    const c = await caches.open(C);
    try {
      const r = await fetch(e.request.url, { cache: 'no-cache', signal: AbortSignal.timeout(4000) });
      if (r.ok) await c.put('./', r.clone());
      return r;
    } catch { return (await c.match('./')) || Response.error(); }
  })());
});
