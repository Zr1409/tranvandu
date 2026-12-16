import { useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import useSurfaceTone from '../../hooks/useSurfaceTone.js';
import { scrollToElement, scrollToTop, startSmoothScroll } from '../../lib/scroll.js';
import ProgressLine from './ProgressLine.jsx';
import SectionDial from './SectionDial.jsx';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import SiteBrand from './SiteBrand.jsx';

/** Scroll to the #hash after navigation, or to the top for a new page. */
function useScrollOnNavigate() {
  const { pathname, hash, search } = useLocation();
  useEffect(() => {
    // "/?category=ux-ui#projects": the projects section scrolls to that group itself.
    if (hash === '#projects' && new URLSearchParams(search).has('category')) return undefined;
    if (!hash) {
      scrollToTop(true);
      return undefined;
    }
    const id = decodeURIComponent(hash.slice(1));
    const tryScroll = () => {
      const target = document.getElementById(id);
      if (target) scrollToElement(target);
      return Boolean(target);
    };
    if (tryScroll()) return undefined;
    const timer = setTimeout(tryScroll, 120);
    return () => clearTimeout(timer);
  }, [pathname, hash]); // eslint-disable-line react-hooks/exhaustive-deps
}

/** Same-page "#section" links scroll smoothly instead of jumping. */
function onMainClick(event) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const anchor = event.target.closest?.('a[href^="#"]');
  if (!anchor) return;
  const target = document.getElementById(anchor.getAttribute('href').slice(1));
  if (!target) return;
  event.preventDefault();
  scrollToElement(target);
}

/** Frame shared by every page: header, side controls, cursor, footer. */
export default function SiteLayout() {
  const { pathname } = useLocation();
  const surface = useSurfaceTone(pathname);

  useEffect(() => startSmoothScroll(), []);
  useEffect(() => {
    document.addEventListener('click', onMainClick);
    return () => document.removeEventListener('click', onMainClick);
  }, []);
  useScrollOnNavigate();

  return (
    <div data-variant="pavilion">
      <ProgressLine surface={surface} />
      <SectionDial />
      <Header surface={surface} />
      <Link className="site-brand-desktop" data-field={surface} to="/#hero" aria-label="vandu DEV">
        <SiteBrand />
      </Link>
      <Outlet />
      <Footer />
    </div>
  );
}
