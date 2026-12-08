const CACHE_NAME = 'wbslst-edu-pro-v11';
const ASSETS = ['/PR-SLST-EDUCATION/', '/PR-SLST-EDUCATION/index.html', '/PR-SLST-EDUCATION/app.js?v=11', '/PR-SLST-EDUCATION/manifest.json', '/PR-SLST-EDUCATION/icon-192.png', '/PR-SLST-EDUCATION/icon-512.png'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting())));
self.addEventListener('message', (e) => { if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting(); });
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || e.request.url.includes('/api/')) return;
  e.respondWith(caches.match(e.request).then((c) => fetch(e.request).then((r) => { if (r && r.status === 200) { const cp = r.clone(); caches.open(CACHE_NAME).then((ca) => ca.put(e.request, cp)).catch(() => {}); } return r; }).catch(() => c) || c));
});
