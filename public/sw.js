// Keeps a copy of the game in the browser so it opens without internet.
const V = "inn-2626404259", FILES = ["/", "/three.min.js", "/fonts/fonts.css", "/fonts/bowlby.woff2", "/fonts/outfit-400.woff2", "/fonts/outfit-600.woff2", "/fonts/outfit-700.woff2", "/manifest.webmanifest", "/icon.svg"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(V).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || u.pathname.startsWith("/room/")) return;
  // the page itself: newest version when online, saved copy when not
  if (e.request.mode === "navigate") e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const c = r.clone(); caches.open(V).then((k) => k.put("/", c)); } return r; }).catch(() => caches.match("/")));
  else e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request)));
});
