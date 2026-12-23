import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router';

import { useKeyboardNavigation } from '../navigation/use-keyboard-navigation';
import { useSwipeNavigation } from '../navigation/use-swipe-navigation';
import { usePreferences } from '../preferences/preferences';
import { Sidebar } from '../ui/Sidebar';

export function Layout() {
  const { keys } = usePreferences();
  const { pathname } = useLocation();
  const main = useRef<HTMLElement>(null);
  const firstPage = useRef(pathname);

  useKeyboardNavigation(keys);
  useSwipeNavigation();

  useEffect(() => {
    if (firstPage.current === pathname) return;
    firstPage.current = '';
    window.scrollTo({ top: 0, behavior: 'instant' });
    main.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <div className="app">
      <Sidebar />
      {/* The key restarts the entrance animation on every page. */}
      <main className="content" key={pathname} ref={main} tabIndex={-1}>
        <Outlet />
      </main>
    </div>
  );
}
