// Taste Budz offline service worker (single-file build).
const CACHE = "tastebudz-pwa-v115";
const ASSETS = ["./", "./index.html", "./icon-192.png", "./icon-512.png"];
const INDEX = new URL("./", self.location).href;
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k)=>k!==CACHE).map((k)=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener("fetch", (e) => {
  const req = e.request; if (req.method !== "GET") return;
  const url = new URL(req.url); if (url.origin !== location.origin) return;
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((r) => {
    if (r && r.ok && r.type === "basic") { const c = r.clone(); caches.open(CACHE).then((x)=>x.put(req, c)).catch(()=>{}); } return r;
  }).catch(() => (req.mode === "navigate" ? caches.match(INDEX) : undefined))));
});
