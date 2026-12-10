// Меняйте версию при каждом обновлении файлов, чтобы телефон скачал новые.
const CACHE = "crypto-calc-v2";
const FILES = [
  "./", "./index.html", "./manifest.webmanifest",
  "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png",
  "./onest-cyrillic-400-normal.woff2", "./onest-cyrillic-500-normal.woff2", "./onest-cyrillic-700-normal.woff2",
  "./onest-latin-400-normal.woff2", "./onest-latin-500-normal.woff2", "./onest-latin-700-normal.woff2"
];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(r => r || fetch(e.request)));
});
