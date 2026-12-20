/* Gerado pelo build: não editar. Versão 3.5.0. */
const CACHE = "laudos-juju-v3.5.0";
const SHELL = ["index.html","app-3.5.0.js","app-3.5.0.css","plataforma-3.5.0.js","entrada-3.5.0.js","manifest.webmanifest","icones/laudos-juju-192.png","icones/laudos-juju-512.png","icones/laudos-juju-maskable-512.png","icones/laudos-juju.svg"];
// Tudo ou nada: se um arquivo falhar, esta versão não instala e a anterior continua inteira.
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("laudos-juju-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// A página vem da rede (pega a versão nova); sem rede, a desta versão. Os outros arquivos têm a versão no nome: primeiro o cache. A ponte local passa direto.
const doCache = r => caches.open(CACHE).then(c => c.match(r));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || u.pathname.endsWith("/versao.json")) return;
  if (e.request.mode === "navigate") e.respondWith(fetch(e.request, { cache: "no-cache" }).then(async r => r.ok ? r : await doCache("index.html") || r).catch(() => doCache("index.html")));
  else e.respondWith(doCache(e.request).then(r => r || fetch(e.request)));
});
