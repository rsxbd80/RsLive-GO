const CACHE_NAME = 'rslive-go-v107-design';
const CONFIG_WORKER_HOST = 'rslive.bestiptv-pro.workers.dev';
const STATIC_ASSETS = ['./','./index.html','./app.js','./player.html','./manifest.json'];
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(STATIC_ASSETS)).catch(()=>{})); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch', (event) => {
  const req = event.request; if(req.method !== 'GET') return;
  let url; try{ url = new URL(req.url); }catch(e){ return; }
  if(!url.protocol.startsWith('http')) return;
  // লোগো / API কে SW ছুঁবে না
  if(url.hostname.includes('thesportsdb.com') || url.hostname.includes('wikimedia.org') || url.hostname.includes('espncdn.com') || url.hostname.includes('postimg.cc')) return;
  if(url.hostname.includes(CONFIG_WORKER_HOST) || url.hostname.includes('workers.dev') || url.pathname.endsWith('.m3u8') || url.pathname.endsWith('.mpd') || url.href.includes('/sports')){
    event.respondWith(fetch(new Request(req,{cache:'no-store'})).catch(()=>caches.match(req))); return;
  }
  const isNav = req.mode === 'navigate' || (req.headers.get('accept')||'').includes('text/html');
  event.respondWith(fetch(req).then(res=>{ if(res&&res.status===200&&res.type==='basic'&&url.origin===self.location.origin){ const cp=res.clone(); caches.open(CACHE_NAME).then(c=>c.put(req,cp)).catch(()=>{}); } return res; }).catch(()=>caches.match(req).then(cached=>{ if(cached) return cached; if(isNav) return caches.match('./index.html'); return new Response('',{status:404}); })));
});
self.addEventListener('message',(e)=>{ if(e.data&&e.data.type==='SKIP_WAITING') self.skipWaiting(); });
