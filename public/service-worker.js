const CACHE_NAME = "roamventory-shell-v1";
const PRECACHE_URLS = [
  "/manifest.webmanifest",
  "/favicon.svg",
  "/favicon.ico",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/apple-touch-icon.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      const shellResponse = await fetch("/", { cache: "no-cache" });

      if (!shellResponse.ok) {
        throw new Error(`Unable to precache app shell: ${shellResponse.status}`);
      }

      await cache.put("/", shellResponse.clone());
      const shellHtml = await shellResponse.text();
      const bundledAssets = Array.from(
        shellHtml.matchAll(/(?:src|href)=["']([^"']+)["']/g),
        ([, source]) => new URL(source, self.location.origin),
      ).filter(
        (url) =>
          url.origin === self.location.origin &&
          url.pathname.startsWith("/_astro/"),
      );

      await cache.addAll(PRECACHE_URLS);
      await Promise.all(
        [...new Set(bundledAssets.map((url) => url.href))].map(async (assetUrl) => {
          const response = await fetch(assetUrl);

          if (!response.ok) {
            throw new Error(`Unable to precache app asset: ${assetUrl}`);
          }

          await cache.put(assetUrl, response);
        }),
      );

      await self.skipWaiting();
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const cacheNames = await caches.keys();
      await Promise.all(
        cacheNames
          .filter(
            (cacheName) =>
              cacheName.startsWith("roamventory-shell-") &&
              cacheName !== CACHE_NAME,
          )
          .map((cacheName) => caches.delete(cacheName)),
      );

      await self.clients.claim();
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  if (
    request.method !== "GET" ||
    url.origin !== self.location.origin ||
    url.pathname === "/service-worker.js"
  ) {
    return;
  }

  if (url.pathname.startsWith("/_astro/")) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE_NAME);
        const cachedResponse = await cache.match(request);

        if (cachedResponse) return cachedResponse;

        const response = await fetch(request);
        if (response.ok) await cache.put(request, response.clone());
        return response;
      })(),
    );
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith(
      (async () => {
        try {
          const response = await fetch(request);
          if (response.ok && url.pathname === "/") {
            const cache = await caches.open(CACHE_NAME);
            await cache.put("/", response.clone());
          }
          return response;
        } catch {
          const cache = await caches.open(CACHE_NAME);
          return (
            (await cache.match(request)) ??
            (url.pathname === "/" ? await cache.match("/") : null) ??
            new Response("Roamventory is unavailable offline.", {
              status: 503,
              headers: { "Content-Type": "text/plain; charset=utf-8" },
            })
          );
        }
      })(),
    );
    return;
  }

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME);

      try {
        const response = await fetch(request);
        if (response.ok && response.type === "basic") {
          await cache.put(request, response.clone());
        }
        return response;
      } catch {
        return (await cache.match(request)) ?? Response.error();
      }
    })(),
  );
});
