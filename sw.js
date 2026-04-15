const CACHE_NAME = 'makima-cache-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/manifest.json'
  // Adicione aqui os caminhos das imagens depois
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});