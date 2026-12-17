import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useLanguage } from '../../i18n/LanguageContext.jsx';
import { quickMenu, sectionLabels } from '../../data/navigation.js';
import { scrollToElement } from '../../lib/scroll.js';

const COLOR_KEY = 'vandu_color_mode';
const RADIUS = 148;
const CENTER_X = 190;
const CENTER_Y = 170;
const STEP_DEG = 24;
const TICKS = Array.from({ length: 60 }, (_, i) => i * 6);

const visibleSections = () =>
  Array.from(document.querySelectorAll('main section[data-surface], footer[data-surface]')).filter(
    (el) => el.offsetHeight > 0,
  );

function labelFor(element, index, t) {
  const id = (element.id || '').toLowerCase();
  if (sectionLabels[id]) return t(sectionLabels[id]);
  if (element.tagName.toLowerCase() === 'footer') return t(sectionLabels.footer);
  const n = String(index + 1).padStart(2, '0');
  return t({ vi: `Mục ${n}`, en: `Section ${n}` });
}

function readColorMode() {
  try {
    return window.localStorage.getItem(COLOR_KEY) === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

/**
 * Right-hand controls: colour mode, language, quick menu,
 * plus the rotating "dial" that shows (and jumps between) the page sections.
 */
/* Small line icons for the top-right controls. */
const iconProps = { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
const MoonIcon = () => (<svg {...iconProps}><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" /></svg>);
const SunIcon = () => (<svg {...iconProps}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>);
const GlobeIcon = () => (<svg {...iconProps}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3Z" /></svg>);
const MenuIcon = () => (<svg {...iconProps}><path d="M4 7h16M4 12h16M4 17h10" /></svg>);
const CloseIcon = () => (<svg {...iconProps}><path d="M6 6l12 12M18 6 6 18" /></svg>);

export default function SectionDial() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { lang, setLang, t } = useLanguage();
  const [sections, setSections] = useState([]);
  const [current, setCurrent] = useState(0);
  const [rotation, setRotation] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [colorMode, setColorMode] = useState(readColorMode);
  const drag = useRef({ active: false, startY: 0, startScrollY: 0, moved: false });

  useEffect(() => {
    document.documentElement.dataset.colorMode = colorMode;
    const theme = document.querySelector('meta[name="theme-color"]');
    if (theme) theme.content = getComputedStyle(document.documentElement).getPropertyValue('--page-bg').trim();
    try {
      window.localStorage.setItem(COLOR_KEY, colorMode);
    } catch {
      /* storage unavailable */
    }
  }, [colorMode]);

  useEffect(() => setMenuOpen(false), [pathname]);

  // Track which section is in view and the dial rotation.
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const list = visibleSections().filter((el) => el.id !== 'skills');
      if (!list.length) return;
      const next = list.map((el, i) => ({ id: el.id || `sec-${i}`, label: labelFor(el, i, t) }));
      setSections((prev) =>
        prev.length === next.length && prev.every((s, i) => s.label === next[i].label) ? prev : next,
      );
      const line = window.innerHeight * 0.42;
      let active = 0;
      list.forEach((el, i) => {
        if (el.getBoundingClientRect().top <= line) active = i;
      });
      setCurrent(active);

      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / max));
      setRotation(progress * Math.max(1, list.length - 1) * STEP_DEG);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    const t1 = setTimeout(measure, 160);
    const t2 = setTimeout(measure, 480);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [pathname, lang]); // eslint-disable-line react-hooks/exhaustive-deps

  const jumpTo = (index) => {
    if (drag.current.moved) return;
    scrollToElement(visibleSections()[index]);
  };

  // Dragging the dial scrubs through the page.
  const onPointerDown = (event) => {
    if (event.button === 0) drag.current = { active: true, startY: event.clientY, startScrollY: window.scrollY, moved: false };
  };
  const onPointerMove = (event) => {
    const d = drag.current;
    if (!d.active) return;
    const dy = event.clientY - d.startY;
    if (!d.moved && Math.abs(dy) > 4) {
      d.moved = true;
      setDragging(true);
      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch {
        /* ignore */
      }
    }
    if (!d.moved) return;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    window.scrollTo({ top: Math.min(max, Math.max(0, d.startScrollY + (dy / 220) * max)), behavior: 'auto' });
  };
  const onPointerUp = (event) => {
    if (!drag.current.active) return;
    drag.current.active = false;
    setDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
    setTimeout(() => {
      drag.current.moved = false;
    }, 0);
  };

  const goToSection = (id) => {
    setMenuOpen(false);
    if (pathname === '/') scrollToElement(document.getElementById(id));
    else navigate(`/#${id}`);
  };

  const controlsTone = colorMode === 'light' ? 'paper' : 'ink';

  return (
    <>
      <div className="arc-controls" data-tone={controlsTone}>
        <button
          type="button"
          className="arc-ctrl-btn arc-ctrl-btn--icon"
          onClick={() => setColorMode((m) => (m === 'dark' ? 'light' : 'dark'))}
          title={colorMode === 'dark' ? 'Light Mode' : 'Dark Mode'}
          aria-label="Toggle Light/Dark mode"
        >
          {colorMode === 'dark' ? <SunIcon /> : <MoonIcon />}
        </button>
        <button type="button" className="arc-ctrl-btn" onClick={() => setLang(lang === 'vi' ? 'en' : 'vi')} title="Switch language">
          <GlobeIcon />
          <span>{lang === 'vi' ? 'VI' : 'EN'}</span>
        </button>
        <button
          type="button"
          className={`arc-ctrl-btn arc-menu-btn ${menuOpen ? 'is-open' : ''}`}
          onClick={() => {
            // Phones use the full-screen menu from the header instead of the popover.
            if (window.matchMedia('(max-width: 780px)').matches) window.dispatchEvent(new Event('site-menu:open'));
            else setMenuOpen((o) => !o);
          }}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />} <span>Menu</span>
        </button>
        {menuOpen && (
          <nav className="arc-popover" aria-label="Site navigation">
            {quickMenu.map((item, index) => {
              const active = item.href ? pathname === item.href : pathname === '/' && sections[current]?.id === item.id;
              return (
                <button
                  key={item.href ?? item.id}
                  type="button"
                  className={`arc-pop-link ${active ? 'is-active' : ''}`}
                  onClick={() => {
                    if (item.href) {
                      setMenuOpen(false);
                      navigate(item.href);
                    } else goToSection(item.id);
                  }}
                >
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <strong>{t(item.label)}</strong>
                </button>
              );
            })}
          </nav>
        )}
      </div>

      {sections.length > 1 && (
        <aside
          className={`arc-dial ${dragging ? 'is-dragging' : ''}`}
          data-tone={controlsTone}
          aria-label={`Section ${current + 1} of ${sections.length}`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          <svg className="arc-dial__track" viewBox="0 0 190 340" aria-hidden="true">
            <g style={{ transform: `rotate(${-rotation}deg)`, transformOrigin: `${CENTER_X}px ${CENTER_Y}px` }}>
              {TICKS.map((deg) => {
                const rad = (deg * Math.PI) / 180;
                const major = deg % 24 === 0;
                const inner = major ? RADIUS - 14 : RADIUS - 8;
                return (
                  <line
                    key={deg}
                    x1={(CENTER_X - Math.cos(rad) * RADIUS).toFixed(1)}
                    y1={(CENTER_Y + Math.sin(rad) * RADIUS).toFixed(1)}
                    x2={(CENTER_X - Math.cos(rad) * inner).toFixed(1)}
                    y2={(CENTER_Y + Math.sin(rad) * inner).toFixed(1)}
                    stroke="currentColor"
                    strokeOpacity={major ? 0.55 : 0.28}
                    strokeWidth={major ? 1.4 : 1}
                  />
                );
              })}
            </g>
          </svg>
          <div className="arc-dial__items">
            {sections.map((section, index) => {
              const offset = index - current;
              if (Math.abs(offset) > 2) return null;
              const deg = offset * STEP_DEG;
              const rad = (deg * Math.PI) / 180;
              const right = Math.cos(rad) * RADIUS - 3;
              const dy = Math.sin(rad) * RADIUS;
              const isCurrent = offset === 0;
              return (
                <button
                  key={`${section.id}-${index}`}
                  type="button"
                  className={`arc-dial__item ${isCurrent ? 'is-current' : ''}`}
                  style={{
                    right: `${right.toFixed(1)}px`,
                    transform: `translate3d(0, calc(-50% + ${dy.toFixed(1)}px), 0) rotate(${(deg * 0.35).toFixed(1)}deg)`,
                    opacity: isCurrent ? 1 : Math.abs(offset) === 1 ? 0.44 : 0.2,
                  }}
                  onClick={() => jumpTo(index)}
                  title={section.label}
                >
                  <span className="arc-dial__label">{section.label}</span>
                  <span className="arc-dial__num">{String(index + 1).padStart(2, '0')}</span>
                  <span className="arc-dial__dot" aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </aside>
      )}
    </>
  );
}
