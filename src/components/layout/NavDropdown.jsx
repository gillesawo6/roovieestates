import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { hasFinePointer } from '../../lib/gsap';

/**
 * Disclosure-pattern dropdown for site navigation (button + list of links).
 * - Click/Enter/Space toggles; ArrowDown/ArrowUp move through items; Escape closes
 *   and returns focus to the trigger; outside click and focus leaving close it.
 * - Fine pointers also get hover intent (60ms open, 180ms grace on leave so a
 *   diagonal move into the panel doesn't close it).
 * - The panel scales from its trigger (origin-aware), enters faster than it exits.
 */
export function NavDropdown({ label, items, extra, onHover }) {
  const id = useId();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const triggerRef = useRef(null);
  const timers = useRef({ open: 0, close: 0, hoverOpenedAt: 0 });
  const childPaths = [...items.map((i) => i.to), ...(extra?.items || []).map((i) => i.to)];
  const isActive = childPaths.includes(pathname);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => {
      if (!wrapRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [open]);

  useEffect(() => () => {
    window.clearTimeout(timers.current.open);
    window.clearTimeout(timers.current.close);
  }, []);

  const links = () => [...(wrapRef.current?.querySelectorAll('.nav-dropdown__item') || [])];

  const focusItem = useCallback((dir) => {
    const list = links();
    if (!list.length) return;
    const i = list.indexOf(document.activeElement);
    const next = i === -1 ? (dir > 0 ? 0 : list.length - 1) : (i + dir + list.length) % list.length;
    list[next].focus();
  }, []);

  const onKeyDown = (e) => {
    if (e.key === 'Escape' && open) {
      e.preventDefault();
      setOpen(false);
      triggerRef.current?.focus();
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const dir = e.key === 'ArrowDown' ? 1 : -1;
      if (!open) {
        setOpen(true);
        requestAnimationFrame(() => focusItem(dir));
      } else focusItem(dir);
    }
  };

  const onPointerEnter = (e) => {
    if (e.pointerType !== 'mouse' || !hasFinePointer()) return;
    window.clearTimeout(timers.current.close);
    timers.current.open = window.setTimeout(() => {
      setOpen(true);
      timers.current.hoverOpenedAt = performance.now();
    }, 60);
  };

  const onPointerLeave = (e) => {
    if (e.pointerType !== 'mouse') return;
    window.clearTimeout(timers.current.open);
    timers.current.close = window.setTimeout(() => setOpen(false), 180);
  };

  const onTriggerClick = () => {
    // A click right after hover-opening confirms rather than toggles closed.
    if (open && performance.now() - timers.current.hoverOpenedAt < 400) return;
    setOpen((o) => !o);
  };

  const onBlur = (e) => {
    if (!wrapRef.current?.contains(e.relatedTarget)) setOpen(false);
  };

  const renderItem = (item) => (
    <li key={item.to}>
      <NavLink to={item.to} className="nav-dropdown__item" onClick={() => setOpen(false)}>
        <span className="nav-dropdown__text">
          <span className="nav-dropdown__label">{item.label}</span>
          {item.description && <span className="nav-dropdown__desc">{item.description}</span>}
        </span>
        <ArrowUpRight className="nav-dropdown__arrow" size={16} aria-hidden="true" />
      </NavLink>
    </li>
  );

  return (
    <div
      ref={wrapRef}
      className={`nav-dropdown ${open ? 'is-open' : ''}`}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onKeyDown={onKeyDown}
      onBlur={onBlur}
    >
      <button
        ref={triggerRef}
        type="button"
        className={`nav-link nav-dropdown__trigger ${isActive ? 'is-active' : ''}`}
        aria-expanded={open}
        aria-controls={id}
        onClick={onTriggerClick}
        onMouseEnter={(e) => onHover?.(e.currentTarget)}
        onFocus={(e) => onHover?.(e.currentTarget)}
      >
        {label}
        <ChevronDown className="nav-dropdown__chevron" size={15} strokeWidth={2} aria-hidden="true" />
      </button>
      <div id={id} className="nav-dropdown__panel" inert={!open}>
        <ul role="list">{items.map(renderItem)}</ul>
        {extra && (
          <div className="nav-dropdown__extra">
            <p className="nav-dropdown__heading">{extra.heading}</p>
            <ul role="list">{extra.items.map(renderItem)}</ul>
          </div>
        )}
      </div>
    </div>
  );
}
