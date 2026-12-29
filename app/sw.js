const CACHE='biblia2027-v2';
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','index.html','manifest.webmanifest','plano.json','icons/icon-192.png','icons/icon-512.png'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url); if(e.request.method!=='GET')return;
 const networkFirst=u.pathname.endsWith('/')||u.pathname.endsWith('index.html')||u.pathname.includes('/comentarios/')||u.pathname.endsWith('plano.json')||u.pathname.endsWith('config.json');
 if(networkFirst){e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)))}
 else{e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r})))}
});
self.addEventListener('push',e=>{let d={title:'Bíblia Toda em 2027',body:'A leitura de hoje já está no aplicativo.',url:'./'};try{Object.assign(d,e.data.json())}catch(_){if(e.data)d.body=e.data.text()}e.waitUntil(self.registration.showNotification(d.title,{body:d.body,icon:'icons/icon-192.png',data:{url:d.url}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.openWindow(e.notification.data?.url||'./'))});
