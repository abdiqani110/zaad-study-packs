const CACHE_NAME = "zaad-packs-v1-c1359535";
const PRECACHE_URLS = ["./", "./index.html", "./aayado.html", "./muraajaco.html", "./manifest.webmanifest", "./icon.svg", "./L01-ulum-al-quran-part1/index.html", "./L02-ulum-al-quran-part2/index.html", "./L03-ulum-al-quran-part3/index.html", "./L04-madkhal-tafsir-part1/index.html", "./L05-madkhal-tafsir-part2/index.html", "./L06-tafsir-fatiha/index.html", "./L07-tafsir-baqara-1-39/index.html", "./L08-tafsir-baqara-40-74/index.html", "./L09-tafsir-baqara-75-103/index.html", "./L10-tafsir-baqara-104-141/index.html", "./L11-tafsir-baqara-142-173/index.html", "./L12-tafsir-baqara-174-186/index.html", "./L13-tafsir-baqara-187-202/index.html", "./L14-tafsir-baqara-203-223/index.html", "./L15-tafsir-baqara-224-239/index.html", "./L16-tafsir-baqara-240-258/index.html", "./L17-tafsir-baqara-259-275/index.html", "./L18-tafsir-baqara-276-286/index.html", "./L19-tafsir-imran-1-35/index.html", "./L20-tafsir-imran-36-72/index.html", "./L21-tafsir-imran-73-110/index.html", "./L22-tafsir-imran-111-145/index.html", "./L23-tafsir-imran-146-173/index.html", "./L24-tafsir-imran-174-200/index.html", "./L25-tafsir-nisa-1-11/index.html"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const reqUrl = new URL(event.request.url);
  if (reqUrl.origin !== self.location.origin) return;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
