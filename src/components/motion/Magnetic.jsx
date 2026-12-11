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
    // The icon leads the button slightly in the direction of the pointer.
    const icon = el.querySelector('.btn__icon, .btn svg');
    const ixTo = icon ? gsap.quickTo(icon, 'x', { duration: 0.45, ease: 'power3.out' }) : null;
    const iyTo = icon ? gsap.quickTo(icon, 'y', { duration: 0.45, ease: 'power3.out' }) : null;
    const clamp = gsap.utils.clamp(-max, max);
    const iconClamp = gsap.utils.clamp(-4, 4);
    const onMove = (e) => {
      const r = hit.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      xTo(clamp(dx * strength));
      yTo(clamp(dy * strength));
      ixTo?.(iconClamp(dx * 0.08));
      iyTo?.(iconClamp(dy * 0.08));
    };
    const onLeave = () => {
      // Settles from wherever it is now (interruptible), no hard reset.
      gsap.to(el, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1, 0.55)', overwrite: true });
      if (icon) gsap.to(icon, { x: 0, y: 0, duration: 0.5, ease: 'power3.out', overwrite: true });
    };
    hit.addEventListener('pointermove', onMove);
    hit.addEventListener('pointerleave', onLeave);
    return () => {
      hit.removeEventListener('pointermove', onMove);
      hit.removeEventListener('pointerleave', onLeave);
      gsap.killTweensOf(el);
      gsap.set(el, { clearProps: 'transform' });
      if (icon) {
        gsap.killTweensOf(icon);
        gsap.set(icon, { clearProps: 'transform' });
      }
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
