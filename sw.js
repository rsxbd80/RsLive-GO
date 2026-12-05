const CACHE_NAME = 'rslive-go-v100';
const CONFIG_WORKER_HOST = 'rslive.bestiptv-pro.workers.dev';

const STATIC_ASSETS = [
  './',
  './index.html',
  './app.js',
  './player.html',
  './manifest.json'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(STATIC_ASSETS))
      .catch(() => {})
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(
          keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

function isLiveStreamOrConfig(url) {
  const href = url.href.toLowerCase();
  const pathname = url.pathname.toLowerCase();

  if (
    url.hostname.includes(CONFIG_WORKER_HOST) ||
    url.hostname.includes('workers.dev') ||
    url.hostname.includes('githubusercontent.com') ||
    url.hostname.includes('allorigins.win') ||
    url.hostname.includes('codetabs.com') ||
    url.hostname.includes('corsproxy.io')
  ) {
    return true;
  }

  return (
    pathname.endsWith('.m3u') ||
    pathname.endsWith('.m3u8') ||
    pathname.endsWith('.mpd') ||
    pathname.endsWith('.ts') ||
    pathname.endsWith('.m4s') ||
    pathname.endsWith('.key') ||
    pathname.endsWith('.json') ||
    href.includes('/sports') ||
    href.includes('/api/')
  );
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  let url;
  try {
    url = new URL(req.url);
  } catch (e) {
    return;
  }

  if (!url.protocol.startsWith('http')) return;

  // লাইভ কনফিগ, প্লেলিস্ট, ম্যাচ ও স্ট্রিম সবসময় ফ্রেশ ফেচ হবে
  if (isLiveStreamOrConfig(url)) {
    event.respondWith(
      fetch(new Request(req, { cache: 'no-store' }))
        .catch(() => caches.match(req))
    );
    return;
  }

  // অ্যাপ শেল ও স্ট্যাটিক ফাইলের জন্য Network First, ব্যর্থ হলে Cache
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200 && res.type === 'basic' && url.origin === self.location.origin) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req).then((cached) => cached || caches.match('./index.html')))
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});
