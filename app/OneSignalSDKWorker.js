// Bíblia Toda em 2027: service worker único, OneSignal + PWA.
// OneSignal cuida de push e clique na notificação. O código abaixo cuida só do cache do PWA.
try{importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js')}catch(e){/* Sem rede na instalação: o PWA continua, o push tenta de novo na próxima visita. */}
const CACHE='biblia2027-v3';
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','index.html','manifest.webmanifest','plano.json','config.json','icons/icon-192.png','icons/icon-512.png'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==self.location.origin)return;
 const networkFirst=u.pathname.endsWith('/')||u.pathname.endsWith('index.html')||u.pathname.includes('/comentarios/')||u.pathname.endsWith('plano.json')||u.pathname.endsWith('config.json');
 if(networkFirst){e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)))}
 else{e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r})))}
});
