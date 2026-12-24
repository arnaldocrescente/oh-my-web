import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router';

import { neighboursOf } from './neighbours';

const MIN_DISTANCE = 70;
const MAX_DURATION = 700;

/** Horizontal swipe between pages, on touch screens. */
export function useSwipeNavigation() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    let start: { x: number; y: number; time: number } | null = null;

    const onStart = (event: TouchEvent) => {
      const touch = event.touches[0];
      const blocked =
        event.touches.length !== 1 ||
        (event.target as Element).closest('dialog, [data-no-swipe]');
      start =
        touch && !blocked
          ? { x: touch.clientX, y: touch.clientY, time: event.timeStamp }
          : null;
    };
    const onEnd = (event: TouchEvent) => {
      const touch = event.changedTouches[0];
      if (!start || !touch) return;
      const dx = touch.clientX - start.x;
      const dy = touch.clientY - start.y;
      const slow = event.timeStamp - start.time > MAX_DURATION;
      start = null;
      if (slow || Math.abs(dx) < MIN_DISTANCE) return;
      if (Math.abs(dx) < Math.abs(dy) * 1.6) return;
      const { previous, next } = neighboursOf(pathname);
      const stop = dx < 0 ? next : previous;
      if (stop) navigate(stop.path);
    };

    document.addEventListener('touchstart', onStart, { passive: true });
    document.addEventListener('touchend', onEnd, { passive: true });
    return () => {
      document.removeEventListener('touchstart', onStart);
      document.removeEventListener('touchend', onEnd);
    };
  }, [navigate, pathname]);
}
