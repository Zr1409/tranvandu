import { useEffect, useRef } from 'react';

/** Small hover ring for interactive controls on desktop. */
export default function Cursor() {
  const ref = useRef(null);

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cursor = ref.current;
    if (!canHover || reduced || !cursor) return;

    let targetX = -100;
    let targetY = -100;
    let x = -100;
    let y = -100;
    let frame = 0;
    let visible = false;

    const onMove = (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!visible) {
        visible = true;
        x = targetX;
        y = targetY;
        cursor.dataset.shown = 'true';
      }
      const target = event.target;
      const control = target?.closest?.('a, button, [role="button"], input, textarea, select');
      cursor.dataset.mode = control && !control.hasAttribute('data-native-cursor') ? 'action' : 'native';
    };
    const onDown = () => {
      cursor.dataset.down = 'true';
    };
    const onUp = () => {
      delete cursor.dataset.down;
    };
    const onLeave = () => {
      visible = false;
      delete cursor.dataset.shown;
      delete cursor.dataset.down;
    };
    const tick = () => {
      x += (targetX - x) * 0.22;
      y += (targetY - y) * 0.22;
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      frame = requestAnimationFrame(tick);
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerdown', onDown, { passive: true });
    document.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('pointerup', onUp);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div ref={ref} className="Cursor-module___SCqCG__cursor" data-mode="native" aria-hidden="true">
      <span className="Cursor-module___SCqCG__disc" />
    </div>
  );
}
