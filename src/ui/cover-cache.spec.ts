import { readFileSync } from 'node:fs';

import { beforeEach, describe, expect, it, vi } from 'vitest';

const DAY = 24 * 60 * 60 * 1000;
const url = 'https://example.org/cover.jpg';

type Handler = (event: object) => void;

/** Runs public/sw.js against an in-memory cache. */
function startWorker(fetch: () => Promise<Response>) {
  const stored = new Map<string, Response>();
  const cache = {
    match: async (key: string) => stored.get(key)?.clone(),
    put: async (key: string, response: Response) => stored.set(key, response),
  };
  const handlers: Record<string, Handler> = {};
  const self = {
    location: { origin: 'https://arnaldo.link' },
    addEventListener: (type: string, handler: Handler) => {
      handlers[type] = handler;
    },
  };
  new Function('self', 'caches', 'fetch', readFileSync('public/sw.js', 'utf8'))(
    self,
    { open: async () => cache },
    fetch,
  );
  return (request: { url: string; destination: string }) => {
    let answer: Promise<Response> | undefined;
    handlers.fetch!({
      request,
      respondWith: (response: Promise<Response>) => (answer = response),
    });
    return answer;
  };
}

describe('cover cache', () => {
  const fetch = vi.fn();
  const image = { url, destination: 'image' };

  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] });
    fetch.mockReset().mockImplementation(async () => new Response('picture'));
    return () => vi.useRealTimers();
  });

  it('downloads a cover again only after 30 days', async () => {
    const request = startWorker(fetch);
    await request(image);
    vi.setSystemTime(Date.now() + 29 * DAY);
    expect(await (await request(image))!.text()).toBe('picture');
    expect(fetch).toHaveBeenCalledTimes(1);

    vi.setSystemTime(Date.now() + 2 * DAY);
    await request(image);
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it('keeps an expired cover while the network is down', async () => {
    const request = startWorker(fetch);
    await request(image);
    vi.setSystemTime(Date.now() + 31 * DAY);
    fetch.mockRejectedValue(new TypeError('offline'));
    expect(await (await request(image))!.text()).toBe('picture');
  });

  it('does not keep a failed download', async () => {
    const request = startWorker(fetch);
    fetch.mockImplementation(async () => new Response('', { status: 404 }));
    await request(image);
    await request(image);
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it('leaves everything else to the browser', () => {
    const request = startWorker(fetch);
    const own = 'https://arnaldo.link/assets/portrait.webp';
    expect(request({ url: own, destination: 'image' })).toBeUndefined();
    expect(request({ url, destination: 'script' })).toBeUndefined();
  });
});
