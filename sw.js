const CACHE_NAME = 'pizza-franky-v1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Network-first pass-through so Firebase live orders are always fresh
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
