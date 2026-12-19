/* Milo và Cola — service worker.
   Toàn bộ app nằm trong bộ nhớ đệm sau lần mở đầu tiên: không CDN, không
   phông ngoài, không yêu cầu mạng nào khác để mà hỏng. Đổi CACHE khi phát
   hành bản mới, nếu không máy của bé sẽ giữ bản cũ mãi. */
const CACHE = 'milo-va-cola-v1.0.0';
const FILES = [
  './', './index.html', './manifest.json', './css/app.css',
  './js/data.js', './js/core.js', './js/speech.js', './js/bears.js', './js/app.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png', './icons/favicon-32.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((hit) => {
      if (hit) return hit;
      return fetch(request).then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then((c) => c.put(request, copy));
        }
        return response;
      }).catch(() => {
        // Mất mạng giữa đường: điều hướng nào cũng về được app.
        if (request.mode === 'navigate') return caches.match('./index.html');
        throw new Error('offline');
      });
    })
  );
});
