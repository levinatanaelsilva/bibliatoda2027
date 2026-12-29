// Bíblia Toda em 2027, service worker da amostra
const CACHE = 'biblia2027-v1';
const ARQUIVOS = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((chaves) => Promise.all(chaves.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request).catch(() => caches.match('./index.html')))
  );
});

// Estrutura de push pronta. Para enviar de verdade todo dia às 6h,
// falta um servidor com as chaves VAPID e o cadastro das inscrições.
self.addEventListener('push', (e) => {
  let dados = { titulo: 'Bíblia Toda em 2027', corpo: 'A leitura de hoje já está no aplicativo.' };
  try { if (e.data) dados = Object.assign(dados, e.data.json()); } catch (err) {}
  e.waitUntil(self.registration.showNotification(dados.titulo, {
    body: dados.corpo,
    icon: 'icons/icon-192.png',
    badge: 'icons/icon-192.png'
  }));
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(clients.openWindow('./index.html'));
});
