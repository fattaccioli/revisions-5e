// Garde tout le site en mémoire. La liste des fichiers et la version viennent de fichiers.js (voir maj-pwa.py).
importScripts('fichiers.js');
const PREFIXE='revisions-5e-',CACHE=PREFIXE+VERSION;
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FICHIERS.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PREFIXE)&&k!=CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!='GET'||u.origin!=location.origin||!u.href.startsWith(registration.scope))return;
 u.search=u.hash='';u.pathname=u.pathname.replace(/index\.html$/,'');
 e.respondWith(caches.open(CACHE).then(c=>c.match(u.href)).then(r=>r||fetch(e.request)));
});
