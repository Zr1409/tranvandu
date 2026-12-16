import { useEffect } from 'react';

/** Fades in every `.portfolio-reveal` inside `ref` when it enters the viewport (sets data-shown="true"). */
export default function useReveal(ref, deps = []) {
  useEffect(() => {
    const root = ref.current;
    if (!root || !('IntersectionObserver' in window)) return;
    const targets = root.querySelectorAll('.portfolio-reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target;
          el.dataset.shown = 'true';
          el.dataset.state = 'visible';
          el.dataset.mode = 'run';
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 },
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
