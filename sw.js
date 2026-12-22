/* Service worker : rend le site installable et consultable hors connexion.
   contenu.js, lettres.js et les traductions (i18n/) sont toujours recherchés en ligne d'abord, pour afficher les derniers articles. */
const CACHE = 'insiders-v22';
const SHELL = ['./', 'index.html', 'contenu.js', 'manifest.webmanifest', 'images/logo-icone.svg', 'images/logo-blanc.svg', 'images/icon-192.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const fresh = url.pathname.includes('/i18n/') || url.pathname.endsWith('contenu.js') || url.pathname.endsWith('lettres.js') || url.pathname.endsWith('contributions.js') || url.pathname.endsWith('/') || url.pathname.endsWith('index.html');
  if (fresh) {
    e.respondWith(fetch(e.request, { cache: 'no-store' }).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request)));
  } else {
    e.respondWith(caches.match(e.request).then(m => m || fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })));
  }
});
