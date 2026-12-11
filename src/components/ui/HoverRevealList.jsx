import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { canUsePointerEffects, gsap } from '../../lib/gsap';
import { Picture } from './Picture';
import { Reveal } from '../motion/Reveal';
import './HoverRevealList.css';

/**
 * Editorial index where each row reveals its own photograph beside the cursor.
 * - Fine pointers: one floating frame follows the pointer (eased, transform-only)
 *   and leans slightly with horizontal velocity; rows dim except the hovered one.
 * - Touch / reduced motion: each row shows its thumbnail inline instead.
 * Each row is a real link, so keyboard users get the same destinations.
 */
export function HoverRevealList({ items, startIndex = 1, as = 'h3' }) {
  const listRef = useRef(null);
  const floatRef = useRef(null);
  const [active, setActive] = useState(-1);
  const [pointerFx, setPointerFx] = useState(false);
  const TitleTag = as;

  // The floating photo only runs where inline thumbnails are hidden (wide screens, precise pointer).
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 761px)');
    const update = () => setPointerFx(canUsePointerEffects() && mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!pointerFx) return undefined;
    const list = listRef.current;
    const el = floatRef.current;
    const xTo = gsap.quickTo(el, 'x', { duration: 0.55, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.55, ease: 'power3.out' });
    const rTo = gsap.quickTo(el, 'rotation', { duration: 0.6, ease: 'power3.out' });
    let lastX = 0;
    let first = true;
    const onMove = (e) => {
      const r = list.getBoundingClientRect();
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      const px = e.clientX - r.left;
      // Sit beside the cursor (never over the row being read); flip near the right edge.
      const x = px > r.width * 0.55 ? px - w - 36 : px + 36;
      const y = e.clientY - r.top - h / 2;
      if (first) {
        gsap.set(el, { x, y });
        first = false;
      }
      xTo(x);
      yTo(y);
      rTo(gsap.utils.clamp(-6, 6, (e.clientX - lastX) * 0.35));
      lastX = e.clientX;
    };
    const onLeave = () => {
      first = true;
      setActive(-1);
    };
    list.addEventListener('pointermove', onMove, { passive: true });
    list.addEventListener('pointerleave', onLeave);
    return () => {
      list.removeEventListener('pointermove', onMove);
      list.removeEventListener('pointerleave', onLeave);
      gsap.killTweensOf(el);
    };
  }, [pointerFx]);

  return (
    <div className={`reveal-list ${pointerFx ? 'has-pointer-fx' : ''} ${active >= 0 ? 'is-hovering' : ''}`}>
      <Reveal as="ol" role="list" ref={listRef} className="reveal-list__rows" stagger={0.07}>
        {items.map((item, i) => (
          <li key={item.id} id={item.anchor} className={i === active ? 'is-active' : ''}>
            <Link
              to={item.to}
              className="reveal-row"
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(-1)}
            >
              <span className="reveal-row__num" aria-hidden="true">
                {String(i + startIndex).padStart(2, '0')}
              </span>
              <TitleTag className="reveal-row__title">{item.title}</TitleTag>
              <span className="reveal-row__text">{item.text}</span>
              <span className="reveal-row__thumb frame" aria-hidden="true">
                <Picture src={item.image} alt="" sizes="(max-width: 760px) 90vw, 160px" />
              </span>
              <ArrowUpRight className="reveal-row__arrow" size={22} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </Reveal>
      {pointerFx && (
        <div ref={floatRef} className={`reveal-list__float ${active >= 0 ? 'is-visible' : ''}`} aria-hidden="true">
          {items.map((item, i) => (
            <Picture
              key={item.id}
              src={item.image}
              alt=""
              sizes="340px"
              className={`reveal-list__img ${i === active ? 'is-active' : ''}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
