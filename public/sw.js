const CACHE_NAME = 'sahwell-pwa-v20';
const APP_SHELL_ASSETS = [
  '/',
  '/index.html',
  '/app.js',
  '/styles.css',
  '/manifest.webmanifest',
  '/privacy.html',
  '/terms.html',
  '/child-safety.html',
  '/offline.html',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/icon-maskable-192.png',
  '/icons/icon-maskable-512.png',
  '/icons/icon.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL_ASSETS))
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

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Never cache private user-uploaded media in the Service Worker
  if (url.pathname.startsWith('/uploads/')) return;

  // Never serve stale cached responses for API calls
  if (url.pathname.startsWith('/api/')) {
    event.respondWith(
      fetch(req).catch(
        () =>
          new Response(JSON.stringify({ error: 'You are currently offline.', offline: true }), {
            status: 503,
            headers: { 'Content-Type': 'application/json' }
          })
      )
    );
    return;
  }

  // Navigation requests: network-first with offline fallback
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches
              .open(CACHE_NAME)
              .then((cache) => cache.put(req, copy))
              .catch(() => {});
          }
          return res;
        })
        .catch(async () => {
          if (url.pathname === '/privacy' || url.pathname === '/privacy.html') {
            return (
              (await caches.match('/privacy')) ||
              (await caches.match('/privacy.html')) ||
              (await caches.match('/offline.html')) ||
              Response.error()
            );
          }
          if (url.pathname === '/terms' || url.pathname === '/terms.html') {
            return (
              (await caches.match('/terms')) ||
              (await caches.match('/terms.html')) ||
              (await caches.match('/offline.html')) ||
              Response.error()
            );
          }
          if (url.pathname === '/child-safety' || url.pathname === '/child-safety.html') {
            return (
              (await caches.match('/child-safety')) ||
              (await caches.match('/child-safety.html')) ||
              (await caches.match('/offline.html')) ||
              Response.error()
            );
          }
          return (await caches.match('/offline.html')) || (await caches.match('/')) || Response.error();
        })
    );
    return;
  }

  if (
    url.pathname === '/app.js' ||
    url.pathname === '/index.html' ||
    url.pathname === '/styles.css' ||
    url.pathname === '/privacy' ||
    url.pathname === '/privacy.html' ||
    url.pathname === '/terms' ||
    url.pathname === '/terms.html' ||
    url.pathname === '/child-safety' ||
    url.pathname === '/child-safety.html'
  ) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches
              .open(CACHE_NAME)
              .then((cache) => cache.put(req, copy))
              .catch(() => {});
          }
          return res;
        })
        .catch(async () => {
          const cached = await caches.match(req);
          if (cached) return cached;
          if (url.pathname === '/privacy') {
            return (await caches.match('/privacy.html')) || Response.error();
          }
          if (url.pathname === '/terms') {
            return (await caches.match('/terms.html')) || Response.error();
          }
          if (url.pathname === '/child-safety') {
            return (await caches.match('/child-safety.html')) || Response.error();
          }
          return Response.error();
        })
    );
    return;
  }

  // Static app assets: stale-while-revalidate
  event.respondWith(
    caches.match(req).then((cached) => {
      const networkFetch = fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches
              .open(CACHE_NAME)
              .then((cache) => cache.put(req, copy))
              .catch(() => {});
          }
          return res;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
