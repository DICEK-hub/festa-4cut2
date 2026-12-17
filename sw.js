const CACHE_NAME = 'festa-4cut2-v20261217b';

const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.json?v=20261217a',
  './apple-touch-icon.png?v=20261217a',
  './icon-192.png?v=20261217a',
  './icon-512.png?v=20261217a',
  './assets/index-BGncb-JA.js?v=20261217b',
  './assets/index-By6fJgb_.css?v=20261217b',
  './assets/white-718-BA7oUvao.png?v=20261216i',
  './assets/white-728-CMXRSjh-.png?v=20261216i',
  './assets/black-718-BV7XO-II.png?v=20261216i',
  './assets/black-728-CmTqeQbt.png?v=20261216i',
  './assets/pink-718-U0Q0TRHC.png?v=20261216i',
  './assets/pink-728-DgBGQXeW.png?v=20261216i',
  './assets/blue-718-BHFXyy09.png?v=20261216i',
  './assets/blue-728-B0ToSuy5.png?v=20261216i',
  './assets/festival-718-BqVw8jkt.png?v=20261216i',
  './assets/festival-728-CyyL1Vj5.png?v=20261216i',
  './assets/festa-sample-1-Bo74gH-j.jpg',
  './assets/festa-sample-2-CKTfjOHh.jpg',
  './assets/festa-sample-3-iiQcm1cA.jpg',
  './assets/festa-sample-4-B4LDEI2G.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const isCodeOrDoc =
    req.mode === 'navigate' ||
    url.pathname.endsWith('.html') ||
    url.pathname.endsWith('.js') ||
    url.pathname.endsWith('.css') ||
    url.pathname.endsWith('.json');

  if (isCodeOrDoc) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            const key = req.mode === 'navigate' ? './index.html' : req;
            caches.open(CACHE_NAME).then((cache) => cache.put(key, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() =>
          caches.match(req).then((r) => r || (req.mode === 'navigate' ? caches.match('./index.html') : undefined))
        )
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.ok && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return res;
      });
    })
  );
});
