const AD='cizzy-v3';
const DOSYALAR=["./", "index.html", "style.css", "app.js", "manifest.json", "icon.svg", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "font/nunito-latin-ext-wght-normal.woff2", "font/nunito-latin-wght-normal.woff2", "dersler/balik.js", "dersler/balon.js", "dersler/baykus.js", "dersler/cupcake.js", "dersler/denizkizi.js", "dersler/fener.js", "dersler/goz.js", "dersler/gul.js", "dersler/kaplumbaga.js", "dersler/kedi.js", "dersler/kelebek.js", "dersler/kugu.js", "dersler/mandala.js", "dersler/panda.js", "dersler/sato.js", "dersler/tavsan.js", "dersler/tavus.js", "dersler/tilki.js", "dersler/unicorn.js", "dersler/vazo.js", "dersler/yunus.js", "dersler/yuz.js"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(AD).then(c=>c.addAll(DOSYALAR)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('cizzy-')&&k!=AD).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// önce internet (güncellemeler gelsin), yoksa kayıtlı kopya
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(AD).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
