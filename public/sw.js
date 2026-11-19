// Offline support for KiddieMath.
// Strategy:
// - Navigations: network first, cached page fallback.
// - Build assets: cache first (hashed file names never change).
// - Everything else: stale-while-revalidate.
const CACHE = "kiddiemath-offline-v1";

const OFFLINE_HTML = `<!doctype html>
<html lang="id">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Kamu sedang offline</title>
    <style>
      * { box-sizing: border-box; }
      body {
        margin: 0;
        min-height: 100dvh;
        display: grid;
        place-items: center;
        padding: 24px;
        font-family: ui-sans-serif, system-ui, sans-serif;
        text-align: center;
        color: #123d36;
        background: linear-gradient(160deg, #d8f1ff, #c9efff 55%, #d5ffe2);
      }
      .card {
        max-width: 420px;
        padding: 32px 24px;
        border-radius: 28px;
        background: #fff;
        box-shadow: 0 16px 40px #245d7a26;
      }
      h1 { margin: 0 0 12px; font-size: 22px; color: #ff8c35; }
      p { margin: 0 0 20px; line-height: 1.6; }
      button {
        border: 0;
        border-radius: 999px;
        padding: 12px 24px;
        font: inherit;
        font-weight: 700;
        color: #fff;
        background: #5da2f6;
        cursor: pointer;
      }
    </style>
  </head>
  <body>
    <main class="card">
      <h1>Kamu sedang offline</h1>
      <p>Kamu sedang offline, untuk pengguna pertama kali, anda membutuhkan internet.</p>
      <button onclick="location.reload()">Coba lagi</button>
    </main>
  </body>
</html>`;

self.addEventListener("install", (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key.startsWith("kiddiemath-offline-") && key !== CACHE)
          .map((key) => caches.delete(key)),
      );
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  const sameOrigin = url.origin === self.location.origin;
  const isFont = /^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!sameOrigin && !isFont) return;

  if (request.mode === "navigate") {
    event.respondWith(networkFirst(request));
    return;
  }

  const isBuildAsset =
    sameOrigin &&
    (url.pathname.startsWith("/assets/") ||
      /\.(?:js|css|png|jpe?g|svg|webp|ico|woff2?)$/.test(url.pathname));

  if (isBuildAsset || isFont) {
    event.respondWith(cacheFirst(request));
    return;
  }

  event.respondWith(staleWhileRevalidate(request));
});

async function networkFirst(request) {
  const cache = await caches.open(CACHE);
  try {
    const response = await fetch(request);
    if (response.ok) cache.put(request, response.clone());
    return response;
  } catch {
    const cached = (await cache.match(request)) || (await cache.match("/"));
    if (cached) return cached;
    return new Response(OFFLINE_HTML, {
      status: 503,
      headers: { "Content-Type": "text/html; charset=utf-8" },
    });
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request);
  if (cached) return cached;

  try {
    const response = await fetch(request);
    if (response.ok || response.type === "opaque") {
      cache.put(request, response.clone());
    }
    return response;
  } catch {
    return new Response("", { status: 504, statusText: "Offline" });
  }
}

async function staleWhileRevalidate(request) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request);

  const network = fetch(request)
    .then((response) => {
      if (response.ok) cache.put(request, response.clone());
      return response;
    })
    .catch(() => cached);

  return cached || network;
}
