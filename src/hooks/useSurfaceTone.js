import { useEffect, useState } from 'react';

function toneOf(element) {
  const surface = element.dataset.surface;
  if (surface === 'ink' || surface === 'volt' || surface === 'paper') return surface;
  if (surface === 'stage' && element.dataset.tone === 'light') return 'paper';
  return 'ink';
}

/** Surface ('ink' | 'paper' | 'volt') of the section under the header, so the header can adapt its colours. */
export default function useSurfaceTone(pathname) {
  const [tone, setTone] = useState('ink');
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      let next = 'ink';
      for (const element of document.querySelectorAll('[data-surface]')) {
        const rect = element.getBoundingClientRect();
        if (rect.top <= 36 && rect.bottom > 36) {
          next = toneOf(element);
          break;
        }
      }
      setTone((current) => (current === next ? current : next));
    };
    const schedule = () => {
      if (!frame)
        frame = requestAnimationFrame(() => {
          frame = 0;
          measure();
        });
    };
    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    const root = document.getElementById('root');
    const observer = root ? new MutationObserver(schedule) : null;
    observer?.observe(root, { childList: true, subtree: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      observer?.disconnect();
    };
  }, [pathname]);
  return tone;
}
