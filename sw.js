const CACHE_NAME = 'nutriguide-v3.4.0';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/style.css?v=3.4.0',
  './js/tbca.js?v=3.4.0',
  './js/foods.js?v=3.4.0',
  './js/plans.js?v=3.4.0',
  './js/health.js?v=3.4.0',
  './js/features.js?v=3.4.0',
  './js/app.js?v=3.4.0',
  './assets/icon-192.png',
  './assets/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Network-first para garantir atualizações OTA instantâneas no APK sem reinstalar
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request, { cache: 'no-cache' })
      .then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
