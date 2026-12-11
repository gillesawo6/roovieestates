import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useSmoothScroll } from '../motion/SmoothScroll';
import './SectionNav.css';

/**
 * Sticky in-page navigation ("Where am I? Where can I go?").
 * Scrollspy marks the section in view; a gold pill slides to the active link.
 * Links are real #anchors, so they work without JavaScript too.
 */
export function SectionNav({ sections, label = 'On this page' }) {
  const [active, setActive] = useState(sections[0]?.id);
  const trackRef = useRef(null);
  const pillRef = useRef(null);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const targets = sections.map((s) => document.getElementById(s.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-35% 0px -55% 0px' },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [sections]);

  useLayoutEffect(() => {
    const track = trackRef.current;
    const link = track?.querySelector(`[data-id="${active}"]`);
    const pill = pillRef.current;
    if (!link || !pill) return;
    const left = link.getBoundingClientRect().left - track.getBoundingClientRect().left;
    pill.style.width = `${link.offsetWidth}px`;
    pill.style.transform = `translateX(${left}px)`;
    // Keep the active link visible when the nav scrolls horizontally on phones.
    link.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }, [active]);

  const onClick = (e, id) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    history.replaceState(null, '', `#${id}`);
    scrollTo(el, { offset: -120 });
    setActive(id);
  };

  return (
    <nav className="section-nav" aria-label={label}>
      <div className="section-nav__inner glass--light">
        <div className="section-nav__track" ref={trackRef}>
          <span ref={pillRef} className="section-nav__pill" aria-hidden="true" />
          <ul role="list">
          {sections.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                data-id={s.id}
                aria-current={active === s.id ? 'location' : undefined}
                onClick={(e) => onClick(e, s.id)}
              >
                {s.label}
              </a>
            </li>
          ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
