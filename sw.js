/* AnatomyLab · sw.js — caches the app shell so the site opens offline.
   Bump VERSION whenever any file in SHELL changes. */
const VERSION = "v19";
const CACHE = "anatomylab-" + VERSION;
const SHELL = [
  "./",
  "./index.html",
  "./manifest.json",
  "./css/style.css",
  "./js/data-core.js",
  "./js/data-nerve.js",
  "./js/data-clin.js",
  "./js/data-quiz.js",
  "./js/svg-regions.js",
  "./js/svg-nerve.js",
  "./js/svg-vasc.js",
  "./js/version.js",
  "./js/app.js",
  "./js/data-3d.js",
  "./js/viewer3d.js",
  "./js/data-ll.js",
  "./js/svg-ll.js",
  "./fonts/source-serif-4-400.woff2",
  "./fonts/source-serif-4-400-italic.woff2",
  "./fonts/source-serif-4-600.woff2",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith("anatomylab-") && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* The 3D engine (Three.js from cdn.jsdelivr.net, version-pinned URLs that never change):
   cache-first in its own cache, so the 3D atlas also starts offline after one visit. */
const LIB_CACHE = "al3d-lib-v1";
const isThree = url => url.startsWith("https://cdn.jsdelivr.net/npm/three@");

/* Same-origin GETs: serve from cache at once, refresh the cache in the background.
   Page loads fall back to the cached index.html when offline. */
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method === "GET" && isThree(req.url)) {
    e.respondWith(caches.open(LIB_CACHE).then(cache => cache.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok) cache.put(req, res.clone());
      return res;
    }))));
    return;
  }
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  if (new URL(req.url).pathname.includes("/models/")) return; // 3D models: viewer3d.js caches them itself
  e.respondWith(
    caches.open(CACHE).then(cache =>
      cache.match(req, { ignoreSearch: true }).then(hit => {
        const net = fetch(req).then(res => {
          if (res.ok) cache.put(req, res.clone());
          return res;
        }).catch(() => hit || (req.mode === "navigate" ? cache.match("./index.html") : undefined));
        return hit || net;
      })
    )
  );
});
