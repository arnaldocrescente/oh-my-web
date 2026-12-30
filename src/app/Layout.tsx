import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router';

import { useClarity } from '../analytics/use-clarity';
import { useKeyboardNavigation } from '../navigation/use-keyboard-navigation';
import { useSwipeNavigation } from '../navigation/use-swipe-navigation';
import { usePreferences } from '../preferences/preferences';
import { ConsentBanner } from '../ui/ConsentBanner';
import { Sidebar } from '../ui/Sidebar';

export function Layout() {
  const { keys, consent } = usePreferences();
  const { pathname } = useLocation();
  const main = useRef<HTMLElement>(null);
  const firstPage = useRef(pathname);

  useKeyboardNavigation(keys);
  useSwipeNavigation();
  useClarity(consent);

  useEffect(() => {
    if (firstPage.current === pathname) return;
    firstPage.current = '';
    window.scrollTo({ top: 0, behavior: 'instant' });
    main.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <div className="app">
      <ConsentBanner />
      <Sidebar />
      {/* The key restarts the entrance animation on every page. */}
      <main className="content" key={pathname} ref={main} tabIndex={-1}>
        <Outlet />
      </main>
    </div>
  );
}
