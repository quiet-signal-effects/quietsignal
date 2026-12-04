const CACHE_PREFIX = "qrtrain-pwa:";
const CACHE_NAME = CACHE_PREFIX + "v1";
const scope = new URL(self.registration.scope);
const appShell = [
  "index.html", "style.css", "app.bundle.js", "jsQR.js", "qrcode.js", "register-pwa.js",
  "manifest.webmanifest", "qrtrain-icon-192.png", "qrtrain-icon-512.png"
];
const artwork = [
  "catalog-1.webp", "catalog-2.webp", "catalog-3.webp", "catalog-4.webp",
  "catalog-5.webp", "catalog-6.webp", "catalog-7.webp", "catalog-120.webp",
  "catalog-dr-max.webp", "catalog-enshu-panorama.webp", "catalog-expansion.webp",
  "catalog-first-locomotive.webp", "catalog-hokusei.webp", "catalog-international.webp",
  "catalog-joban.webp", "catalog-locomotives.webp", "catalog-matsusaka.webp",
  "catalog-polaris-black.webp", "catalog-regional.webp", "catalog-tourism.webp",
  "kodama-green.webp", "shimakaze.webp", "starter-trains.png", "vista-car.webp",
  "gn-sunray-title.png"
].map((file) => "images/" + file).concat("fonts/yomogi-tag.woff2");
const onlineFirst = new Set(appShell);
const offlineArtwork = new Set(artwork);

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(appShell.map((path) => new Request(new URL(path, scope), { cache: "reload" })));
    await Promise.allSettled(artwork.map((path) => cache.add(new URL(path, scope))));
  })());
});
self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
      .map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

async function fetchAndStore(cache, request, key) {
  const response = await fetch(request);
  if (response.ok) {
    try {
      await cache.put(key, response.clone());
    } catch {
      // Serve the response even when browser storage is full.
    }
  }
  return response;
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  const path = url.pathname.slice(scope.pathname.length);
  if (request.mode === "navigate" && path !== "" && path !== "index.html") return;
  if (!onlineFirst.has(path) && !offlineArtwork.has(path) && path !== "") return;

  const key = new URL(path || "index.html", scope).href;
  const cache = caches.open(CACHE_NAME);
  const update = cache.then((opened) => fetchAndStore(
    opened, new Request(request, { cache: "no-cache" }), key
  ));
  if (offlineArtwork.has(path)) {
    event.waitUntil(update.catch(() => {}));
    event.respondWith(cache.then(async (opened) =>
      (await opened.match(key)) ?? update.catch(() => Response.error())
    ));
    return;
  }
  event.respondWith(update.catch(async () => (await (await cache).match(key)) ?? Response.error()));
});
