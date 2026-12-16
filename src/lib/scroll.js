import Lenis from 'lenis';

/** Shared smooth-scroll instance (null when reduced motion is on). */
let lenis = null;

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function startSmoothScroll() {
  if (prefersReducedMotion()) return () => {};
  const instance = new Lenis({ duration: 1.05, smoothWheel: true, touchMultiplier: 1.5 });
  lenis = instance;
  const resizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => instance.resize()) : null;
  resizeObserver?.observe(document.body);
  let frame = requestAnimationFrame(function loop(time) {
    instance.raf(time);
    frame = requestAnimationFrame(loop);
  });
  return () => {
    resizeObserver?.disconnect();
    cancelAnimationFrame(frame);
    if (lenis === instance) lenis = null;
    instance.destroy();
  };
}

/** Smoothly scroll so that `element` sits at the top of the viewport. */
export function scrollToElement(element) {
  if (!element) return;
  const reduced = prefersReducedMotion();
  // Respect the element's CSS scroll-margin-top (used by sections under the fixed header).
  const margin = Number.parseFloat(window.getComputedStyle(element).scrollMarginTop) || 0;
  const top = () => Math.max(0, element.getBoundingClientRect().top + window.scrollY - margin);
  if (lenis) {
    const instance = lenis;
    instance.resize();
    instance.scrollTo(top(), {
      immediate: reduced,
      force: true,
      onComplete: () => {
        // Lazy images can shift the layout while scrolling: correct once at the end.
        if (!element.isConnected) return;
        instance.resize();
        if (Math.abs(element.getBoundingClientRect().top - margin) > 24) instance.scrollTo(top(), { duration: 0.35, force: true });
      },
    });
    return;
  }
  window.scrollTo({ top: top(), left: 0, behavior: reduced ? 'instant' : 'smooth' });
}

export function scrollToTop(immediate = true) {
  if (lenis) {
    lenis.resize();
    lenis.scrollTo(0, { immediate, force: true });
    return;
  }
  window.scrollTo({ top: 0, left: 0, behavior: immediate ? 'instant' : 'smooth' });
}

export const smoothstep = (edge0, edge1, x) => {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
};
export const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
