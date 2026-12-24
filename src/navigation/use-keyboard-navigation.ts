import { useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router';

import { directionOf, type KeyScheme } from './key-intent';
import { neighboursOf } from './neighbours';

const SCROLL_SPEED = 1100; // px per second

/** Fields keep their own keys. Widgets call preventDefault() on theirs. */
const OWN_KEYS = 'input, textarea, select, [contenteditable]';

const isBusy = (target: EventTarget | null) =>
  document.querySelector('dialog[open]') !== null ||
  (target instanceof Element && target.closest(OWN_KEYS) !== null);

/** Scrolls smoothly for as long as a key is held. */
function createScroller() {
  let frame = 0;
  return {
    start(sign: 1 | -1) {
      cancelAnimationFrame(frame);
      let last = performance.now();
      const step = (now: number) => {
        window.scrollBy({
          top: (sign * SCROLL_SPEED * (now - last)) / 1000,
          behavior: 'instant',
        });
        last = now;
        frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    },
    stop: () => cancelAnimationFrame(frame),
  };
}

/**
 * Left/right move between pages, up/down scroll, Escape leaves a detail page.
 * With arrows, up/down are left to the browser.
 */
export function useKeyboardNavigation(scheme: KeyScheme) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const current = useRef(pathname);
  useEffect(() => {
    current.current = pathname;
  }, [pathname]);

  useEffect(() => {
    const scroller = createScroller();
    const goTo = (path: string) => {
      // Ahead of the render, so that quick presses are not lost.
      current.current = path;
      navigate(path);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || isBusy(event.target)) return;
      const { previous, next, parent } = neighboursOf(current.current);

      if (event.key === 'Escape') {
        if (parent) goTo(parent.path);
        return;
      }
      const direction = directionOf(event, scheme);
      if (!direction) return;

      if (direction === 'left' || direction === 'right') {
        const stop = direction === 'left' ? previous : next;
        event.preventDefault();
        // One press, one page: holding the key must not race through the site.
        if (stop && !event.repeat) goTo(stop.path);
        return;
      }
      if (scheme === 'wasd') {
        event.preventDefault();
        if (!event.repeat) scroller.start(direction === 'down' ? 1 : -1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', scroller.stop);
    window.addEventListener('blur', scroller.stop);
    return () => {
      scroller.stop();
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', scroller.stop);
      window.removeEventListener('blur', scroller.stop);
    };
  }, [navigate, scheme]);
}
