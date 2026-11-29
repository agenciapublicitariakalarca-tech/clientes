/* Chaparral Travel: funciona como app y sin señal. Al cambiar archivos, subir VERSION (hacer-app.py --version). */
const VERSION = 'chaparral-travel-v11';
const ARCHIVOS = ["./", "apple-touch-icon.png", "como-app.js", "icono-192.png", "icono-512.png", "icono-maskable-512.png", "index.html", "logo.png", "logo-portada.png", "manifest.webmanifest", "fotos/canyoning.jpg", "fotos/cuevas-de-copete-2.jpg", "fotos/cuevas-de-copete.jpg", "fotos/cuevas-de-tuluni-1.jpg", "fotos/cuevas-de-tuluni-2.jpg", "fotos/el-mohan-1.jpg", "fotos/el-mohan-2.jpg", "fotos/el-mohan-3.jpg", "fotos/kayak-1.jpg", "fotos/kayak-2.jpg", "fotos/kayak-3.jpg", "fotos/la-tigrera-1.jpg", "fotos/la-tigrera-2.jpg", "fotos/la-tigrera-3.jpg", "fotos/las-hermosas.jpg", "fotos/salto-del-angel.jpg"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => Promise.all(ARCHIVOS.map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION && k.startsWith(VERSION.replace(/-v\d+$/, '-'))).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const url = new URL(req.url);
  const red = req.mode === 'navigate' || /\.(json|html|js|css|webmanifest)$/.test(url.pathname) || url.pathname.endsWith('/');
  if (red) {
    e.respondWith(fetch(req, { cache: 'no-cache' }).then(r => { const c = r.clone(); caches.open(VERSION).then(k => k.put(req, c)); return r; })
      .catch(() => caches.match(req).then(r => r || caches.match('index.html') || caches.match('./'))));
  } else {
    e.respondWith(caches.match(req).then(g => {
      const n = fetch(req).then(r => { if (r.ok) { const c = r.clone(); caches.open(VERSION).then(k => k.put(req, c)); } return r; }).catch(() => g);
      return g || n;
    }));
  }
});
