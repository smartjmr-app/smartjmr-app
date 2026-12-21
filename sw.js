self.addEventListener('install', e => { self.skipWaiting(); });
const CACHE_NAME = 'smartjmr-v2';
self.addEventListener('activate', e => { e.waitUntil(clients.claim()); });
self.addEventListener('fetch', e => { e.respondWith(fetch(e.request).catch(() => caches.match(e.request))); });
