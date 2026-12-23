/** Same name in public/sw.js, which fills the cache. */
const CACHE = 'covers';

export function registerCoverCache() {
  // Covers still load without it, they are just not kept.
  navigator.serviceWorker?.register('/sw.js').catch(() => undefined);
}

/** The worker cannot tell a failed cross-origin image from a good one. */
export async function forgetCover(url: string) {
  if (!('caches' in window)) return;
  const cache = await caches.open(CACHE).catch(() => undefined);
  await cache?.delete(new URL(url, location.href).href);
}
