// Service worker for The Migrant Dream. Bump the version when game assets change.
const scope = self.registration.scope;
const prefix = 'the-migrant-dream/' + scope + '/';
const cacheName = prefix + '1.0.1';
const assets = [
    'index.html', 'css/style.css', 'js/data.js', 'js/game.js',
    'js/ui.js', 'js/main.js', 'manifest.json', 'icons/icon-192.svg'
].map(path => new URL(path, scope).href);

self.addEventListener('install', event => {
    event.waitUntil(caches.open(cacheName)
        .then(cache => cache.addAll(assets))
        .then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
    event.waitUntil(caches.keys()
        .then(keys => Promise.all(keys
            .filter(key => key.startsWith(prefix) && key !== cacheName)
            .map(key => caches.delete(key))))
        .then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
    if (event.request.method !== 'GET') return;
    const url = event.request.url === scope ? assets[0] : event.request.url;
    if (!assets.includes(url)) return;
    event.respondWith(caches.open(cacheName)
        .then(cache => cache.match(url))
        .then(response => response || fetch(event.request)));
});
