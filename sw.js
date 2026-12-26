const CACHE_NAME = 'kotobamichi-v4.0.0';
const CORE_ASSETS = [
  './', './index.html', './manifest.json',
  './data/vocab.js', './data/grammar.js', './data/stories.js', './data/ssw-packs.js', './data/advanced-v4.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon.svg'
];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(CORE_ASSETS))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('message', e => {
  if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting();
  if (e.data && e.data.type === 'CLEAR_APP_CACHE') e.waitUntil(caches.keys().then(ks => Promise.all(ks.map(k => caches.delete(k)))));
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.pathname.endsWith('version.json') || url.hostname.includes('googleapis.com') || url.hostname.includes('kanjiapi.dev') || url.hostname.includes('jsdelivr.net') || url.protocol === 'ws:' || url.protocol === 'wss:') return;
  if (req.mode === 'navigate' || url.pathname.endsWith('.html')) {
    e.respondWith(fetch(req).then(res => { const cl = res.clone(); caches.open(CACHE_NAME).then(c => c.put(req, cl)); return res; }).catch(() => caches.match(req).then(r => r || caches.match('./index.html'))));
    return;
  }
  e.respondWith(caches.match(req).then(cached => cached || fetch(req).then(res => { if (res && res.status === 200 && res.type === 'basic') { const cl = res.clone(); caches.open(CACHE_NAME).then(c => c.put(req, cl)); } return res; })));
});
