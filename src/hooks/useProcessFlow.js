import { useEffect } from 'react';

/**
 * Process section: as each step passes 55% of the viewport it becomes "active",
 * the side panel shows its name, the stacked layers of the visual build up,
 * and the meter / connector lines fill up.
 */
export default function useProcessFlow(ref, deps = []) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;
    const steps = Array.from(root.querySelectorAll('[data-flow="step"]'));
    const fills = Array.from(root.querySelectorAll('[data-flow="fill"]'));
    const nodes = Array.from(root.querySelectorAll('[data-flow="node"]'));
    const dots = Array.from(root.querySelectorAll('[data-flow="dot"]'));
    const states = Array.from(root.querySelectorAll('[data-flow="state"]'));
    const layers = Array.from(root.querySelectorAll('[data-flow="layer"]'));
    const meter = root.querySelector('[data-flow="meter"]');
    if (!steps.length) return undefined;

    let frame = 0;
    let current = -1;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.55;
      let active = 0;
      steps.forEach((step, i) => {
        if (step.getBoundingClientRect().top <= line) active = i;
      });
      // Connector lines fill smoothly between consecutive steps.
      fills.forEach((fill, i) => {
        const step = steps[i];
        const next = steps[i + 1];
        if (!step) return;
        const top = step.getBoundingClientRect().top;
        const span = next ? next.getBoundingClientRect().top - top : step.offsetHeight;
        const progress = Math.min(1, Math.max(0, (line - top) / Math.max(1, span)));
        fill.style.transform = `scaleY(${progress})`;
      });
      nodes.forEach((node, i) => {
        node.dataset.state = i < active ? 'done' : i === active ? 'active' : 'todo';
      });
      if (active === current) return;
      current = active;
      steps.forEach((step, i) => {
        step.dataset.state = i < active ? 'done' : i === active ? 'active' : 'todo';
      });
      dots.forEach((dot, i) => {
        dot.dataset.state = i < active ? 'done' : i === active ? 'active' : 'todo';
      });
      layers.forEach((layer, i) => {
        layer.dataset.state = i < active ? 'done' : i === active ? 'active' : 'todo';
      });
      states.forEach((state, i) => {
        state.dataset.on = i === active ? 'true' : 'false';
      });
      if (meter) meter.style.transform = `scaleX(${steps.length > 1 ? active / (steps.length - 1) : 1})`;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
