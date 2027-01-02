// Bíblia Toda em 2027: service worker do PWA, sem provedor externo.
// Cache offline, aviso local e push proprio futuro (payload vazio mostra a leitura do dia).
const CACHE='biblia2027-v11';
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','index.html','manifest.webmanifest','plano.json','config.json','icons/icon-192.png','icons/icon-512.png'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==self.location.origin)return;
 const networkFirst=u.pathname.endsWith('/')||u.pathname.endsWith('index.html')||u.pathname.includes('/comentarios/')||u.pathname.endsWith('plano.json')||u.pathname.endsWith('config.json')||/\/texto-parte\d+\.json$/.test(u.pathname);
 if(networkFirst){e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)))}
 else{e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r})))}
});
self.addEventListener('push',e=>{
 let titulo='Leitura de hoje',corpo='A leitura de hoje está no aplicativo. Toque para abrir a leitura.';
 try{const d=e.data&&e.data.json();if(d){titulo=d.title||titulo;corpo=d.body||corpo}}catch(_){}
 e.waitUntil(self.registration.showNotification(titulo,{body:corpo,icon:'icons/icon-192.png',badge:'icons/icon-192.png',tag:'biblia2027-leitura'}));
});
self.addEventListener('notificationclick',e=>{
 e.notification.close();
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{
  for(const c of cs){if(c.url.includes('/bibliatoda2027/app/'))return c.focus()}
  return clients.openWindow('./');
 }));
});
