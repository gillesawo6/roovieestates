import { useEffect, useRef } from 'react';
import { gsap } from '../../lib/gsap';
import { useFinePointer, useReducedMotion } from '../../hooks/useMediaQuery';

/**
 * Magnetic hover for selected primary buttons (desktop pointers only).
 * The outer span is the stable hit area; the inner span follows the cursor
 * by a limited amount and springs back when the pointer leaves.
 */
export function Magnetic({ children, strength = 0.28, max = 12, className = '' }) {
  const outer = useRef(null);
  const inner = useRef(null);
  const fine = useFinePointer();
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!fine || reduced) return undefined;
    const hit = outer.current;
    const el = inner.current;
    const xTo = gsap.quickTo(el, 'x', { duration: 0.55, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.55, ease: 'power3.out' });
    const clamp = gsap.utils.clamp(-max, max);
    const onMove = (e) => {
      const r = hit.getBoundingClientRect();
      xTo(clamp((e.clientX - (r.left + r.width / 2)) * strength));
      yTo(clamp((e.clientY - (r.top + r.height / 2)) * strength));
    };
    const onLeave = () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.5)', overwrite: true });
    };
    hit.addEventListener('pointermove', onMove);
    hit.addEventListener('pointerleave', onLeave);
    return () => {
      hit.removeEventListener('pointermove', onMove);
      hit.removeEventListener('pointerleave', onLeave);
      gsap.killTweensOf(el);
      gsap.set(el, { clearProps: 'transform' });
    };
  }, [fine, reduced, strength, max]);

  return (
    <span ref={outer} className={`magnetic ${className}`}>
      <span ref={inner} className="magnetic__inner">
        {children}
      </span>
    </span>
  );
}
