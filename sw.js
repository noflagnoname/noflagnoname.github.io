const CACHE_NAME = 'git-skill-tree-v15-20261225';
const CORE_ASSETS = [
  './',
  './index.html',
  './media-manifest.json',
  './src/styles.css',
  './src/storage.js',
  './src/glossary.js',
  './src/data.js',
  './src/app.js',
  './src/extras.js',
  './assets/skins/classic-full.webp',
  './assets/skins/classic-avatar.webp',
  './assets/skins/explorer-full.webp',
  './assets/skins/explorer-avatar.webp',
  './assets/skins/dev-full.webp',
  './assets/skins/dev-avatar.webp',
  './assets/skins/engineer-full.webp',
  './assets/skins/engineer-avatar.webp',
  './assets/skins/math-full.webp',
  './assets/skins/math-avatar.webp',
  './assets/skins/chemist-full.webp',
  './assets/skins/chemist-avatar.webp',
  './assets/skins/biologist-full.webp',
  './assets/skins/biologist-avatar.webp',
  './assets/skins/stoic-full.webp',
  './assets/skins/stoic-avatar.webp',
  './assets/skins/artdir-full.webp',
  './assets/skins/artdir-avatar.webp',
  './assets/icons/math.webp',
  './assets/icons/physics.webp',
  './assets/icons/chem.webp',
  './assets/icons/bio.webp',
  './assets/icons/phil.webp',
  './assets/icons/art.webp',
  './assets/icons/code.webp',
  './assets/icons/bridge.webp'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).catch(() => {})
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
  event.respondWith(
    fetch(req).then((res) => {
      if (res && res.status === 200 && res.type === 'basic') {
        const clone = res.clone();
        caches.open(CACHE_NAME).then((c) => c.put(req, clone)).catch(() => {});
      }
      return res;
    }).catch(() => caches.match(req).then((cached) => cached || Response.error()))
  );
});
