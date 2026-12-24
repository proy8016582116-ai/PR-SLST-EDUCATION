/* WBSLST Education Pro v20.3 — Fast-Install Offline PWA Service Worker */
const CACHE_NAME = 'wbslst-edu-pro-v22';
const BASE_PATH = '/PR-SLST-EDUCATION/';
const APP_SHELL = [
  BASE_PATH,
  `${BASE_PATH}index.html`,
  `${BASE_PATH}v13_upgrade.css?v=22`,
  `${BASE_PATH}v20_ultra_design.css?v=22`,
  `${BASE_PATH}app.js?v=22`,
  `${BASE_PATH}v15_content_pack.js?v=22`,
  `${BASE_PATH}v18_exam_hit_pack.js?v=22`,
  `${BASE_PATH}v19_rank_decider_pack.js?v=22`,
  `${BASE_PATH}v13_upgrade.js?v=22`,
  `${BASE_PATH}v14_genius_trainer.js?v=22`,
  `${BASE_PATH}v20_ultra_design.js?v=22`,
  `${BASE_PATH}v22_security_pack.js?v=22`,
  `${BASE_PATH}manifest.json?v=22`,
  `${BASE_PATH}icon-192.png`,
  `${BASE_PATH}icon-512.png`
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // Lazy-load 7.2 MB si_schools_textbook.html on demand so initial install is instant on mobile
    await Promise.allSettled(APP_SHELL.map(async (url) => {
      const response = await fetch(url);
      if (response.ok && response.type !== 'opaque') await cache.put(url, response);
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('message', (event) => {
  if (event.data?.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key.startsWith('wbslst-edu-pro-') && key !== CACHE_NAME)
      .map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith(BASE_PATH)) return;

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        const fresh = await fetch(request);
        if (fresh.ok) await cache.put(request, fresh.clone());
        return fresh;
      } catch (_) {
        return (await cache.match(request)) || (await cache.match(`${BASE_PATH}index.html`)) || Response.error();
      }
    })());
    return;
  }

  // Runtime cache-first with background refresh (covers si_schools_textbook.html lazily on first tap!)
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);
    const refresh = fetch(request).then(async (response) => {
      if (response.ok && response.type !== 'opaque') await cache.put(request, response.clone());
      return response;
    });
    if (cached) {
      event.waitUntil(refresh.catch(() => {}));
      return cached;
    }
    try { return await refresh; }
    catch (_) { return Response.error(); }
  })());
});
