import { useEffect, useLayoutEffect } from 'react';
import { Outlet, ScrollRestoration, useLocation, useNavigation } from 'react-router-dom';
import { SmoothScrollProvider } from '../motion/SmoothScroll';
import { ScrollTrigger } from '../../lib/gsap';
import { SiteNavigation } from './SiteNavigation';
import { SiteFooter } from './SiteFooter';
import { ScrollToTop } from './ScrollToTop';
import './Layout.css';

/** Recalculate scroll-driven animations once a new page has settled. */
function useRefreshOnRouteChange(pathname) {
  useLayoutEffect(() => {
    const t1 = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    const t2 = window.setTimeout(() => ScrollTrigger.refresh(), 900);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [pathname]);
  useEffect(() => {
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);
    document.fonts?.ready.then(onLoad);
    return () => window.removeEventListener('load', onLoad);
  }, []);
}

/** After a page with a #hash settles (images, fonts, split text), line the target up again. */
function useHashAlignment(location) {
  useEffect(() => {
    if (!location.hash) return undefined;
    const t = window.setTimeout(() => {
      const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      el?.scrollIntoView({ block: 'start' });
    }, 750);
    return () => window.clearTimeout(t);
  }, [location.pathname, location.hash, location.key]);
}

export function Layout() {
  const location = useLocation();
  const navigation = useNavigation();
  useRefreshOnRouteChange(location.pathname);
  useHashAlignment(location);

  return (
    <SmoothScrollProvider>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className={`route-progress ${navigation.state === 'loading' ? 'is-loading' : ''}`} aria-hidden="true" />
      <SiteNavigation />
      <main id="main" tabIndex={-1} key={location.pathname} className="page-enter">
        <Outlet />
      </main>
      <SiteFooter />
      <ScrollToTop />
      {/* Initial page loads all share the key "default"; key those by path so one URL never inherits another's scroll position. */}
      <ScrollRestoration getKey={(loc) => (loc.key === 'default' ? loc.pathname : loc.key)} />
    </SmoothScrollProvider>
  );
}
