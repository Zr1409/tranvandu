import { useEffect } from 'react';
import { clamp, smoothstep } from '../lib/scroll.js';

/**
 * Scroll-driven hero animation.
 * The hero is a tall "track"; while it scrolls past, the PORTFOLIO poster fades out,
 * the ring stack zooms and spreads its layers (--explode), and the skill labels appear one by one.
 */
export default function useHeroScroll(ref, deps = []) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;
    const track = root.querySelector('[data-hero-part="track"]');
    const scene = root.querySelector('[data-hero-part="scene"]');
    if (!track || !scene) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const q = (sel) => scene.querySelector(sel);
    const ui = q('[data-hero-part="ui"]');
    const wordFull = q('[data-hero-part="word-full"]');
    const metas = Array.from(scene.querySelectorAll('[data-hero-part="pf-meta"]'));
    const object = q('[data-hero-part="object"]');
    const laptop = q('[data-hero-part="laptop"]');
    const glow = q('.Hero-module__23tpTW__glow');
    const layers = Array.from(scene.querySelectorAll('[data-hero-part="layer"]'));
    const svgLayers = Array.from(scene.querySelectorAll('.hl-layer'));

    // Place the skill labels next to the computer layers they describe.
    const placeLabels = () => {
      if (!laptop || !layers.length || !svgLayers.length) return;
      const box = layers[0].offsetParent?.getBoundingClientRect() ?? scene.getBoundingClientRect();
      const rects = svgLayers.map((el) => el.getBoundingClientRect());
      const top = Math.min(...rects.map((r) => r.top)) - box.top;
      const bottom = Math.max(...rects.map((r) => r.bottom)) - box.top;
      const right = Math.max(...rects.map((r) => r.right)) - box.left;
      if (bottom - top < 10) return;
      const narrow = window.innerWidth <= 780;
      const byTop = layers.length === rects.length ? [...rects].sort((a, b) => a.top - b.top) : [];
      const gutter = narrow ? 24 : Math.max(120, box.width * 0.1);
      const startX = narrow ? 24 : right + Math.max(24, box.width * 0.035);
      layers.forEach((label, i) => {
        const width = narrow ? (box.width - gutter * 2 - 16) / 2 : Math.max(120, box.width - gutter - startX);
        label.style.setProperty('--w', `${width.toFixed(1)}px`);
        const x = narrow ? startX + (i % 2) * (width + 16) : startX;
        const half = label.offsetHeight / 2;
        // Wide screens: each label sits level with the middle of its own layer (top layer first).
        const own = byTop[i];
        const y = narrow
          ? Math.min(bottom + 24, box.height - 116) + Math.floor(i / 2) * 52 + half
          : own
            ? clamp((own.top + own.bottom) / 2 - box.top, half + 8, box.height - half - 8)
            : top + half + (i / Math.max(1, layers.length - 1)) * (bottom - top - label.offsetHeight);
        label.style.setProperty('--x', `${x.toFixed(1)}px`);
        label.style.setProperty('--y', `${y.toFixed(1)}px`);
      });
    };
    placeLabels();

    let frame = 0;
    let inScene = false;
    let pointerX = 0;
    let pointerY = 0;
    let easedX = 0;
    let easedY = 0;
    const onPointerMove = (event) => {
      if (event.pointerType !== 'mouse') return;
      pointerX = (event.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    const update = () => {
      const rect = track.getBoundingClientRect();
      const distance = Math.max(1, rect.height - window.innerHeight);
      const p = clamp(-rect.top, 0, distance) / distance;

      const scrolled = p > 0.012;
      if (scrolled !== inScene) {
        inScene = scrolled;
        if (scrolled) scene.dataset.phase = 'scene';
        else delete scene.dataset.phase;
      }
      if (laptop) {
        const explode = smoothstep(0.04, 0.36, p) * (1 - smoothstep(0.76, 0.96, p) * 0.82);
        laptop.style.setProperty('--explode', explode.toFixed(4));
      }
      const fade = smoothstep(0, 0.16, p);
      if (ui) {
        ui.style.opacity = String(1 - fade);
        ui.style.transform = `translate3d(0, ${fade * 48}px, 0)`;
        ui.style.pointerEvents = fade > 0.7 ? 'none' : '';
      }
      if (wordFull) {
        wordFull.style.opacity = String(1 - fade);
        wordFull.style.transform = `translate3d(0, ${-fade * 40}px, 0)`;
      }
      metas.forEach((el) => {
        el.style.opacity = String(1 - fade);
        el.style.pointerEvents = fade > 0.7 ? 'none' : '';
      });
      if (object) {
        const scale = 1 + smoothstep(0.02, 0.24, p) * 0.1 - smoothstep(0.75, 0.96, p) * 0.06;
        const shiftX =
          window.innerWidth > 780
            ? (1 - smoothstep(0, 0.2, p)) * 22 - smoothstep(0.18, 0.34, p) * 9 + smoothstep(0.74, 0.9, p) * 9
            : 0;
        const shiftY = smoothstep(0.02, 0.22, p) * 1.5 - smoothstep(0.76, 0.96, p) * 4;
        const tiltX = inScene ? easedX * 5 : easedX * 9;
        const tiltY = inScene ? easedY * 3 : easedY * 5;
        object.style.transform = `translate3d(calc(${shiftX.toFixed(2)}vw + ${tiltX.toFixed(1)}px), calc(${shiftY.toFixed(2)}vh + ${tiltY.toFixed(1)}px), 0) scale(${scale.toFixed(4)})`;
      }
      if (glow) glow.style.opacity = String(clamp(0.85 + Math.sin(p * Math.PI) * 0.35, 0.5, 1));
      if (layers.length) {
        const showing = p >= 0.24 && p <= 0.74;
        if (showing) placeLabels();
        layers.forEach((label, i) => {
          label.dataset.on = showing && p >= 0.24 + i * 0.075 ? 'true' : 'false';
        });
      }
    };

    const loop = () => {
      if (!reduced) {
        easedX += (pointerX - easedX) * 0.08;
        easedY += (pointerY - easedY) * 0.08;
      }
      update();
      frame = requestAnimationFrame(loop);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', placeLabels, { passive: true });
    frame = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', placeLabels);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
