import { useEffect, useRef } from 'react';
import { Icon } from './Icons';

export function BackToTop() {
  const cancelRef = useRef<(() => void) | null>(null);

  useEffect(() => () => cancelRef.current?.(), []);

  return (
    <a
      className="footer-top"
      href="#top"
      onClick={(e) => {
        if (
          e.defaultPrevented ||
          e.button !== 0 ||
          e.altKey ||
          e.ctrlKey ||
          e.metaKey ||
          e.shiftKey
        ) {
          return;
        }
        const topEl = document.getElementById('top');
        const startY = window.scrollY;
        if (
          !topEl ||
          startY <= 0 ||
          window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ) {
          return;
        }

        e.preventDefault();
        cancelRef.current?.();
        if (window.location.hash !== '#top') {
          window.history.pushState(null, '', '#top');
        }

        const duration = Math.min(2000, 850 + 0.22 * startY);
        const startTime = performance.now();
        const controller = new AbortController();
        const opts: AddEventListenerOptions = { passive: true, signal: controller.signal };
        let rafId = 0;

        const stop = () => {
          cancelAnimationFrame(rafId);
          controller.abort();
          cancelRef.current = null;
        };

        cancelRef.current = stop;
        window.addEventListener('wheel', stop, opts);
        window.addEventListener('pointerdown', stop, opts);
        window.addEventListener('keydown', stop, opts);
        window.addEventListener('popstate', stop, opts);

        const step = (now: number) => {
          const t = Math.min(1, (now - startTime) / duration);
          const eased = t * t * (3 - 2 * t);
          window.scrollTo({ top: startY * (1 - eased), behavior: 'instant' });
          if (t < 1) {
            rafId = requestAnimationFrame(step);
          } else {
            stop();
            topEl.focus({ preventScroll: true });
          }
        };

        rafId = requestAnimationFrame(step);
      }}
    >
      Back to top <Icon name="up" />
    </a>
  );
}
