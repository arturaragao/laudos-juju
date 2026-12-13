/* Gerado pelo build: não editar. Versão 1.2.0. */
const CACHE = "laudos-juju-v1.2.0";
const SHELL = ["./","index.html","app.js","app.css","plataforma.js","entrada.js","manifest.webmanifest","icones/laudos-juju-192.png","icones/laudos-juju-512.png","icones/laudos-juju-maskable-512.png","icones/laudos-juju.svg"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("laudos-juju-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Rede primeiro (pega a versão nova); sem rede, o que está no cache. Só o próprio site: a ponte local passa direto.
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
