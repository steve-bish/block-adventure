const CACHE_NAME = 'block-adventure-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  // If you add images or sounds, list them here
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => response || fetch(e.request))
  );
});
