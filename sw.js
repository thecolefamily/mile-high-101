/* Lets the app open offline. Always tries the network first, so updates show up right away.
   Only touches its own cache: the other apps on this GitHub account share the same address. */
const PREFIX = 'mile-high-101-', CACHE = PREFIX + 'v5';
const FILES = ['./', 'index.html', 'style.css', 'questions.js', 'reading.js', 'mountain.js', 'nature.js', 'nature-quiz.js', 'app.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'national-park-500.woff2', 'national-park-700.woff2', 'national-park-800.woff2'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)))).then(() => clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); } return r; })
    .catch(() => caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || Response.error())));
});
