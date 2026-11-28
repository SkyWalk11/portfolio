'use client';
import { useEffect } from 'react';

/**
 * Scroll reveal for the whole page: marks every [data-reveal] element with data-in once it
 * enters the viewport. CSS does the motion (and skips it under prefers-reduced-motion). Renders
 * nothing; content is visible without JS because the hidden start state needs html.js.
 */
export function Reveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.setAttribute('data-in', '');
          io.unobserve(e.target);
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.15 },
    );
    document.querySelectorAll('[data-reveal]:not([data-in])').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
