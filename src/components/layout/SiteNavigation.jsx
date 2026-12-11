import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { business, fullNav, moreNav, primaryNav, rovieHotel, routes } from '../../data/site';
import { logoTransparent, photos, frames } from '../../lib/media';
import { Picture } from '../ui/Picture';
import { Button } from '../ui/Button';
import { useSmoothScroll } from '../motion/SmoothScroll';
import { NavDropdown } from './NavDropdown';
import './SiteNavigation.css';

/** Preview photograph shown beside each menu entry. */
const MENU_PREVIEW = {
  [routes.home]: photos.exterior,
  [routes.about]: photos.team,
  [routes.rooms]: photos.goldSofaLounge,
  [routes.amenities]: photos.panoramicElevator,
  [routes.services]: frames.poolNight,
  [routes.offers]: photos.livingDiningSuite,
  [routes.careers]: frames.corridor,
  [routes.contact]: photos.rooftopTerrace,
};

function useHeaderState(menuOpen, progressRef) {
  const [state, setState] = useState({ scrolled: false, hidden: false });
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max).toFixed(4) : 0})`;
      const goingDown = y > lastY + 4;
      const goingUp = y < lastY - 4;
      setState((prev) => {
        const scrolled = y > 32;
        let hidden = prev.hidden;
        if (goingDown && y > 520) hidden = true;
        else if (goingUp || y < 120) hidden = false;
        return prev.scrolled === scrolled && prev.hidden === hidden ? prev : { scrolled, hidden };
      });
      if (goingDown || goingUp) lastY = y;
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [progressRef]);
  return { ...state, hidden: state.hidden && !menuOpen };
}

/** Sliding gold indicator under the desktop links. */
function useLinkIndicator(listRef, pathname) {
  const [indicator, setIndicator] = useState({ x: 0, w: 0, visible: false });
  const moveTo = useCallback((el) => {
    if (!el) return setIndicator((p) => ({ ...p, visible: false }));
    setIndicator({ x: el.offsetLeft, w: el.offsetWidth, visible: true });
  }, []);
  const reset = useCallback(() => {
    moveTo(listRef.current?.querySelector(':scope > li > a[aria-current="page"], :scope > li .nav-dropdown__trigger.is-active'));
  }, [listRef, moveTo]);
  useLayoutEffect(() => {
    reset();
  }, [pathname, reset]);
  useEffect(() => {
    if (!document.fonts) return undefined;
    document.fonts.ready.then(reset);
    window.addEventListener('resize', reset);
    return () => window.removeEventListener('resize', reset);
  }, [reset]);
  return { indicator, moveTo, reset };
}

export function SiteNavigation() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [everOpened, setEverOpened] = useState(false);
  const [preview, setPreview] = useState(routes.home);
  const progressRef = useRef(null);
  const { scrolled, hidden } = useHeaderState(open, progressRef);
  const listRef = useRef(null);
  const menuRef = useRef(null);
  const toggleRef = useRef(null);
  const { lenis } = useSmoothScroll();
  const { indicator, moveTo, reset } = useLinkIndicator(listRef, pathname);
  const isHome = pathname === '/';

  // Let sticky page chrome (e.g. SectionNav) know whether the header is on screen.
  useEffect(() => {
    document.documentElement.dataset.header = hidden ? 'hidden' : 'shown';
  }, [hidden]);

  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) toggleRef.current?.focus();
  }, []);

  // Close the menu whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock scrolling, trap focus and support Escape while the menu is open.
  useEffect(() => {
    if (!open) return undefined;
    setEverOpened(true);
    lenis?.stop();
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    const menu = menuRef.current;
    const focusFirst = window.setTimeout(() => menu?.querySelector('a, button')?.focus(), 60);
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== 'Tab' || !menu) return;
      const focusables = [toggleRef.current, ...menu.querySelectorAll('a[href], button:not([disabled])')].filter(Boolean);
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(focusFirst);
      document.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = prevOverflow;
      lenis?.start();
    };
  }, [open, lenis, close]);

  const headerClass = [
    'site-header',
    scrolled || open ? 'is-solid' : 'is-top',
    hidden ? 'is-hidden' : '',
    open ? 'menu-open' : '',
    isHome ? 'on-home' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <header className={headerClass}>
        <div className="site-header__bar wrap">
          <Link to="/" className="site-header__logo" aria-label="Rovie Estates — home">
            <img src={logoTransparent} alt="Rovie Estates" width="376" height="193" />
          </Link>

          <nav aria-label="Primary" className="site-header__nav">
            <ul role="list" ref={listRef} onMouseLeave={reset}>
              {primaryNav.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className="nav-link"
                    onMouseEnter={(e) => moveTo(e.currentTarget)}
                    onFocus={(e) => moveTo(e.currentTarget)}
                    onBlur={reset}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
              <li>
                <NavDropdown
                  label="More"
                  items={moreNav}
                  extra={{
                    heading: 'Also in Douala',
                    items: [{ label: 'Rovie Hotel, Ndogpassi', description: 'Near Douala Airport', to: rovieHotel.path }],
                  }}
                  onHover={moveTo}
                />
              </li>
            </ul>
            <span
              className="nav-indicator"
              aria-hidden="true"
              style={{
                transform: `translateX(${indicator.x}px)`,
                width: `${indicator.w}px`,
                opacity: indicator.visible ? 1 : 0,
              }}
            />
          </nav>

          <div className="site-header__actions">
            <a className="header-phone" href={business.phone.href} aria-label={`Call Rovie Estates on ${business.phone.display}`}>
              <Phone size={17} strokeWidth={1.75} aria-hidden="true" />
              <span>{business.phone.display}</span>
            </a>
            <Button to={routes.contact} size="sm" className="header-cta" showIcon={false}>
              Contact us
            </Button>
            <button
              ref={toggleRef}
              type="button"
              className="menu-toggle"
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => (open ? close(false) : setOpen(true))}
            >
              <span className="menu-toggle__label" aria-hidden="true">
                {open ? 'Close' : 'Menu'}
              </span>
              <span className="menu-toggle__icon" aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
        <span ref={progressRef} className="site-header__progress" aria-hidden="true" />
      </header>

      <div
        id="site-menu"
        ref={menuRef}
        className={`site-menu tone-dark ${open ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        hidden={!open && !everOpened}
        inert={!open}
      >
        <div className="site-menu__inner wrap">
          <nav aria-label="Site menu" className="site-menu__nav">
            <ol role="list" onMouseLeave={() => setPreview(pathname in MENU_PREVIEW ? pathname : routes.home)}>
              {fullNav.map((item, i) => (
                <li key={item.to} style={{ '--i': i }}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className="menu-link"
                    onMouseEnter={() => setPreview(item.to)}
                    onFocus={() => setPreview(item.to)}
                    onClick={() => close(false)}
                  >
                    <span className="menu-link__num" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="menu-link__label">{item.label}</span>
                  </NavLink>
                </li>
              ))}
            </ol>
          </nav>

          <aside className="site-menu__aside">
            <div className="site-menu__preview" aria-hidden="true">
              {everOpened &&
                Object.entries(MENU_PREVIEW).map(([to, src]) => (
                  <Picture
                    key={to}
                    src={src}
                    alt=""
                    sizes="(min-width: 1024px) 30vw, 1px"
                    className={`site-menu__preview-img ${preview === to ? 'is-active' : ''}`}
                  />
                ))}
            </div>
            <div className="site-menu__details">
              <div>
                <p className="site-menu__title">Visit</p>
                <p>
                  {business.address.street}, {business.address.landmark}
                  <br />
                  {business.address.locality}, {business.address.region}
                </p>
                <Link to={routes.location} className="site-menu__link" onClick={() => close(false)}>
                  <MapPin size={16} aria-hidden="true" /> Map &amp; directions
                </Link>
              </div>
              <div>
                <p className="site-menu__title">Talk to us</p>
                <a href={business.phone.href} className="site-menu__link">
                  {business.phone.display}
                </a>
                <a href={business.email.href} className="site-menu__link">
                  {business.email.display}
                </a>
              </div>
              <div className="site-menu__douala">
                <p className="site-menu__title">Also in Douala</p>
                <Link to={rovieHotel.path} className="site-menu__link" onClick={() => close(false)}>
                  Rovie Hotel Ndogpassi near Douala Airport <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
