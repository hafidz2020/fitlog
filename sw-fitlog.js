const CACHE_NAME = 'fitlog-pro-v1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = event.request.url;
  if (url.includes('script.google.com') || url.includes('generativelanguage.googleapis.com')) return;
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});