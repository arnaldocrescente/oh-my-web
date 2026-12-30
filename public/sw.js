/* global self, caches, fetch, Response, URL */
// GitHub Pages lets browsers cache a file for 10 minutes only. This worker
// keeps book covers for 30 days, wherever they are hosted.
const CACHE = 'covers'; // Same name in src/ui/cover-cache.ts
const MAX_AGE = 30 * 24 * 60 * 60 * 1000;

// Cross-origin responses hide their headers, so the date is stored apart.
const dateKey = (url) => `/covers/saved-at?${encodeURIComponent(url)}`;

// Microsoft Clarity's tracking pixels are images too, and must not be cached.
const isTracker = (hostname) => /(^|\.)(clarity\.ms|bing\.com)$/.test(hostname);

const isCover = ({ destination, url }) => {
  const { origin, hostname, pathname } = new URL(url);
  return (
    destination === 'image' &&
    !isTracker(hostname) &&
    (origin !== self.location.origin || pathname.startsWith('/covers/'))
  );
};

async function cover(request) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request.url);
  if (cached) {
    const savedAt = await cache.match(dateKey(request.url));
    const age = Date.now() - Number(savedAt ? await savedAt.text() : 0);
    if (age < MAX_AGE) return cached;
  }
  try {
    const response = await fetch(request);
    if (response.ok || response.type === 'opaque') {
      await cache.put(request.url, response.clone());
      await cache.put(dateKey(request.url), new Response(String(Date.now())));
      return response;
    }
    return cached ?? response;
  } catch (error) {
    if (cached) return cached;
    throw error;
  }
}

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) =>
  event.waitUntil(self.clients.claim()),
);
self.addEventListener('fetch', (event) => {
  if (isCover(event.request)) event.respondWith(cover(event.request));
});
