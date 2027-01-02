// Golden Pyramids: keeps the whole game on the device so it also opens offline
const CACHE='pyramids-1d290cd3b5-2',FILES=["./", "alegreya-500.woff2", "alegreya-700.woff2", "alegreya-800.woff2", "apple-touch-icon.png", "bonus.webp", "caesar.woff2", "guards.webp", "heroes.webp", "icon-192.png", "icon-512.png", "icon-maskable.png", "index.html", "manifest.webmanifest?v=2", "symbols.webp"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('pyramids-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  if(e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(()=>caches.match('./')));
  else e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
