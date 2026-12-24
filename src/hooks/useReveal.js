import { useEffect } from 'react';

// Scroll-reveal — a direct port of the original site's shared/reveal.js.
// Adds .in to every .rv element as it scrolls into view, with the same
// 900ms safety net so content can never stay hidden if the observer is
// missed. Run once from App after all sections have mounted.
export function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px 500px 0px' }
    );
    document.querySelectorAll('.rv').forEach((el) => io.observe(el));
    // Safety net: never leave content hidden if the observer is missed
    const t = setTimeout(() => {
      document.querySelectorAll('.rv:not(.in)').forEach((el) => el.classList.add('in'));
    }, 900);
    return () => {
      io.disconnect();
      clearTimeout(t);
    };
  }, []);
}
