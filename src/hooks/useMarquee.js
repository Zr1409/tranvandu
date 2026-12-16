import { useEffect, useState } from 'react';

/**
 * Endless horizontal marquee. Speeds up while the page is being scrolled.
 * Returns [paused, togglePaused].
 */
export default function useMarquee(trackRef, groupRef) {
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    const track = trackRef.current;
    const group = groupRef.current;
    if (!track || !group) return undefined;
    let offset = 0;
    let last = performance.now();
    let lastScroll = window.scrollY;
    let boost = 0;
    let frame = 0;
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const y = window.scrollY;
      boost = Math.min(260, boost * 0.9 + Math.abs(y - lastScroll) * 3.5);
      lastScroll = y;
      const width = group.getBoundingClientRect().width;
      if (!paused && width > 0) {
        offset = (offset + (72 + boost) * dt) % width;
        track.style.transform = `translate3d(${-offset}px, 0, 0)`;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [trackRef, groupRef, paused]);

  return [paused, () => setPaused((p) => !p)];
}
