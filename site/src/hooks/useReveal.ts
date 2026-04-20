import { useEffect } from 'react';

/**
 * Observes elements with the `.reveal-on-scroll` class and adds `.in`
 * when they intersect the viewport. A simple scroll-reveal system without
 * per-element listeners.
 */
export function useReveal(rootSelector = '.reveal-on-scroll') {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(rootSelector);
    if (!els.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.14, rootMargin: '0px 0px -5% 0px' },
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [rootSelector]);
}
