/*
 * Carmen Articles - Service worker (çevrimdışı çalışma)
 * Yeni sürüm yayınlarken VERSION'ı artır, eski önbellek silinir.
 * Yeni dosya eklersen CORE listesine de ekle.
 */
const PREFIX = 'carmen-articles-';
const VERSION = PREFIX + 'v1';
const CORE = [
  './',
  './index.html',
  './manifest.json',
  './css/style.css',
  './js/ui.js',
  './js/data/articles.js',
  './js/exp/market.js',
  './js/exp/reverse.js',
  './js/exp/hood.js',
  './js/app.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION)
    .then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

// github.io'da Carmen ile aynı origin paylaşılır: yalnızca kendi önbelleklerimizi sil
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const font = url.host === 'fonts.googleapis.com' || url.host === 'fonts.gstatic.com';
  if (url.origin !== location.origin && !font) return;
  e.respondWith(caches.open(VERSION).then(async cache => {
    const hit = await cache.match(req, { ignoreSearch: url.origin === location.origin });
    const net = fetch(req).then(res => {
      if (res.ok || res.type === 'opaque') cache.put(req, res.clone());
      return res;
    });
    if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
    return net.catch(async () => (req.mode === 'navigate' && await cache.match('./index.html')) || Response.error());
  }));
});
