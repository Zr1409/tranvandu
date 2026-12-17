import { useEffect, useId, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../../i18n/LanguageContext.jsx';
import useClock from '../../hooks/useClock.js';
import profile from '../../data/profile.js';
import { drawerLinks, headerLinks } from '../../data/navigation.js';
import SiteBrand from './SiteBrand.jsx';
import LanguageSwitch from './LanguageSwitch.jsx';
import { ArrowIcon } from '../ui/Icons.jsx';

function MenuIcon({ path }) {
  return (
    <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        d={path}
      />
    </svg>
  );
}

function ContactButton({ className, iconSize, onClick, children }) {
  return (
    <Link to="/contact" className={className} onClick={onClick}>
      <span className="Button-module__ByLyja__label">{children}</span>
      <span className="Button-module__ByLyja__arrow">
        <ArrowIcon size={iconSize} className="Button-module__ByLyja__icon" />
      </span>
    </Link>
  );
}

/** Top bar: logo, main links, clock, language switch, contact button and the full-screen menu. */
export default function Header({ surface }) {
  const { pathname } = useLocation();
  const { t } = useLanguage();
  const time = useClock(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const menuId = useId();
  const menuRef = useRef(null);
  const close = () => setMenuOpen(false);

  // Hide the header while scrolling down, show it again when scrolling up.
  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const y = window.scrollY;
        const delta = y - lastY;
        if (y < 96 || menuOpen) setHidden(false);
        else if (delta > 8) setHidden(true);
        else if (delta < -8) setHidden(false);
        lastY = y;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, [menuOpen]);

  useEffect(() => setMenuOpen(false), [pathname]);

  // The Menu button in the top-right control pill opens this menu on phones.
  useEffect(() => {
    const open = () => setMenuOpen(true);
    window.addEventListener('site-menu:open', open);
    return () => window.removeEventListener('site-menu:open', open);
  }, []);

  // The drawer uses the native Popover API.
  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;
    try {
      if (menuOpen) menu.showPopover?.();
      else menu.hidePopover?.();
    } catch {
      /* popover not supported */
    }
  }, [menuOpen]);

  const toolsCurrent = (href) => (href === '/tools' && pathname === '/tools' ? 'page' : undefined);
  const clock = (className) => (
    <p className={className}>
      <span aria-hidden="true">{t(profile.cityShort)} </span>
      <span className="Header-module__R7PPWG__clock">{time}</span>
    </p>
  );

  return (
    <header className="Header-module__R7PPWG__header" data-field={surface} data-hidden={hidden ? 'true' : undefined}>
      <a className="SkipLink-module__p4ZfUq__skip Header-module__R7PPWG__skip" href="#main-content">
        {t({ vi: 'Đi tới nội dung chính', en: 'Skip to content' })}
      </a>

      <div className="Header-module__R7PPWG__bar">
        <Link className="Header-module__R7PPWG__logo site-brand-mobile" to="/#hero" aria-label="vandu DEV">
          <SiteBrand />
        </Link>
        <nav className="Header-module__R7PPWG__nav" aria-label={t({ vi: 'Điều hướng chính', en: 'Main menu' })}>
          <ul className="Header-module__R7PPWG__navList" role="list">
            {headerLinks.map((link) => (
              <li key={link.href}>
                <Link className="Header-module__R7PPWG__navLink" to={link.href} aria-current={toolsCurrent(link.href)} onClick={close}>
                  {t(link.label)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="Header-module__R7PPWG__aside">
          {clock('Header-module__R7PPWG__time')}
          <LanguageSwitch />
          <ContactButton
            className="Button-module__ByLyja__button Button-module__ByLyja__primary Button-module__ByLyja__sm Header-module__R7PPWG__barCta"
            iconSize={16}
            onClick={close}
          >
            {t({ vi: 'Liên hệ ngay', en: 'Get in touch' })}
          </ContactButton>
          <button
            className="Header-module__R7PPWG__menuButton"
            type="button"
            aria-controls={menuId}
            aria-expanded={menuOpen}
            aria-label={t({ vi: 'Mở menu', en: 'Open menu' })}
            onClick={() => setMenuOpen(true)}
          >
            <MenuIcon path="M3.5 7.25h13M3.5 12.75h13" />
          </button>
        </div>
      </div>

      <div
        ref={menuRef}
        id={menuId}
        className="Header-module__R7PPWG__menu"
        popover="manual"
        role="dialog"
        aria-modal="true"
        aria-label={t({ vi: 'Menu chính', en: 'Main menu' })}
        data-lenis-prevent=""
      >
        <div className="Header-module__R7PPWG__menuTop">
          <Link className="Header-module__R7PPWG__logo site-brand-drawer" to="/#hero" aria-label="vandu DEV" onClick={close}>
            <SiteBrand />
          </Link>
          <button className="Header-module__R7PPWG__menuClose" type="button" aria-label={t({ vi: 'Đóng menu', en: 'Close menu' })} onClick={close}>
            <MenuIcon path="m5.25 5.25 9.5 9.5M14.75 5.25l-9.5 9.5" />
          </button>
        </div>
        <nav className="Header-module__R7PPWG__menuNav" aria-label={t({ vi: 'Các mục trên trang', en: 'Page sections' })}>
          <ul className="Header-module__R7PPWG__menuList" role="list">
            {drawerLinks.map((link, index) => (
              <li key={link.href} style={{ '--i': index }}>
                <Link className="Header-module__R7PPWG__menuLink" to={link.href} aria-current={toolsCurrent(link.href)} onClick={close}>
                  <span className="Header-module__R7PPWG__menuMask">
                    <span className="Header-module__R7PPWG__menuWord">{t(link.label)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="Header-module__R7PPWG__menuFoot">
          <div className="Header-module__R7PPWG__menuMeta">
            <LanguageSwitch />
            {clock('Header-module__R7PPWG__menuTime')}
          </div>
          <ContactButton className="Button-module__ByLyja__button Button-module__ByLyja__inverse Header-module__R7PPWG__menuCta" iconSize={18} onClick={close}>
            {t({ vi: 'Liên hệ ngay', en: 'Get in touch' })}
          </ContactButton>
        </div>
      </div>
    </header>
  );
}
