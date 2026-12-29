/* Offline support. The first page is saved at once. The 3D files are saved when they are first used, or all together with "Save for offline use". */
const NAME = 'nsor-f0de7c0ebfae', SHELL = ["./", "manifest.webmanifest", "offline.js", "files/barlow-400.woff2", "files/barlow-500.woff2", "files/barlow-600.woff2", "files/barlow-semi-condensed-700.woff2", "files/card-catheter.jpg", "files/card-csdh.jpg", "files/card-drill.jpg", "files/card-evd.jpg", "files/card-scalpel.jpg", "files/card-view.jpg", "files/icon-192.png", "files/icon-512.png", "files/room.jpg"], REST = ["files/ct.jpg", "files/ct2.jpg", "files/game.js", "files/lm0.jpg", "files/lm1.jpg", "files/skull.jpg", "files/three.js", "files/world.dat"];
self.addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('nsor-') && n !== NAME).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(NAME).then(async c => { const hit = await c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true }); if (hit) return hit; const r = await fetch(e.request); if (r.ok) c.put(e.request, r.clone()); return r; }));
});
self.addEventListener('message', e => { if (e.data !== 'save') return; e.waitUntil((async () => { const c = await caches.open(NAME); let n = 0; try { for (const u of REST) { if (!await c.match(u)) await c.add(u); e.source.postMessage({ saved: ++n, of: REST.length }); } } catch (x) { e.source.postMessage({ failed: true }); } })()); });
