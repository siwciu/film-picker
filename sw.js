const CACHE_NAME = "filmpicker-v14";
const APP_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon.png",
  "./films.js?v=11",
  "./app.js?v=12"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  // cache: "no-cache" wymusza sprawdzenie u serwera zamiast brania pliku z pamięci HTTP
  // przeglądarki (GitHub Pages pozwala ją trzymać ~10 min), więc nowa wersja widać od razu.
  event.respondWith(
    fetch(request, { cache: "no-cache" })
      .then(async (response) => {
        if (response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(request, response.clone()).catch((error) => {
            console.error("Nie udało się zaktualizować pamięci offline FilmPicker.", error);
          });
        }
        return response;
      })
      .catch(async () => {
        const cached = await caches.match(request);
        if (cached) return cached;
        if (request.mode === "navigate") {
          return (await caches.match("./index.html")) || Response.error();
        }
        return Response.error();
      })
  );
});
