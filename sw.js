const CACHE_NAME = 'wbslst-edu-pro-v8';
const ASSETS = [
  '/PR-SLST-EDUCATION/',
  '/PR-SLST-EDUCATION/index.html',
  '/PR-SLST-EDUCATION/app.js?v=7',
  '/PR-SLST-EDUCATION/manifest.json',
  '/PR-SLST-EDUCATION/icon-192.png',
  '/PR-SLST-EDUCATION/icon-512.png',
  '/PR-SLST-EDUCATION/data/questions.json?v=7',
  '/PR-SLST-EDUCATION/data/notes_ebook.json?v=7',
  '/PR-SLST-EDUCATION/data/oneliners.json?v=7',
  '/PR-SLST-EDUCATION/data/hssem.json?v=7'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const networkFetch = fetch(event.request)
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(event.request, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
