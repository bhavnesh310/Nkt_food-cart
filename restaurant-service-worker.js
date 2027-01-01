const CACHE_NAME = "nkt-restaurant-app-v1";

const APP_FILES = [
  "./restaurant.html",
  "./restaurant-manifest.json",
  "./icon-192.png",
  "./icon.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(APP_FILES))
  );
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;

  if (event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request).catch(() => caches.match("./restaurant.html"))
    );
  }
});
