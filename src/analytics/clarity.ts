const PROJECT_ID = '10178rxhvn9';
const COOKIES = ['_clck', '_clsk'];

type Clarity = ((...args: unknown[]) => void) & { q?: unknown[][] };

declare global {
  interface Window {
    clarity?: Clarity;
  }
}

/** Dev, previews and forks must not send data to the project. */
export const isLiveSite = (hostname: string) =>
  /^(www\.)?arnaldo\.link$/.test(hostname);

const signal = (analytics: 'granted' | 'denied') =>
  window.clarity?.('consentv2', {
    ad_Storage: 'denied',
    analytics_Storage: analytics,
  });

/** Call it only once the visitor has agreed. */
export function startClarity() {
  if (window.clarity) return;
  // Calls wait in this queue until the script has loaded.
  const queue: Clarity = (...args) => {
    (queue.q ??= []).push(args);
  };
  window.clarity = queue;
  signal('granted');

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.clarity.ms/tag/${PROJECT_ID}`;
  document.head.append(script);
}

/** After a "denied" Clarity goes on without cookies: only a reload stops it. */
export function stopClarity(reload = () => location.reload()) {
  if (!window.clarity) return;
  signal('denied');
  for (const name of COOKIES) {
    document.cookie = `${name}=; Max-Age=0; Path=/; Domain=arnaldo.link`;
  }
  reload();
}
