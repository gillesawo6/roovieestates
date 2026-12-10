import { useEffect, useRef } from 'react';
import { gsap } from '../../lib/gsap';
import { useFinePointer, useReducedMotion } from '../../hooks/useMediaQuery';

/**
 * Subtle 3D tilt with a soft light highlight. Small angles, transform-only,
 * disabled on touch devices and under reduced motion. Use sparingly.
 */
export function TiltCard({ as: Tag = 'div', max = 5, className = '', children, ...rest }) {
  const ref = useRef(null);
  const fine = useFinePointer();
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!fine || reduced) return undefined;
    const el = ref.current;
    gsap.set(el, { transformPerspective: 1000, transformStyle: 'preserve-3d' });
    const rx = gsap.quickTo(el, 'rotationX', { duration: 0.7, ease: 'power3.out' });
    const ry = gsap.quickTo(el, 'rotationY', { duration: 0.7, ease: 'power3.out' });
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      ry(px * max * 2);
      rx(-py * max * 2);
      el.style.setProperty('--glare-x', `${(px + 0.5) * 100}%`);
      el.style.setProperty('--glare-y', `${(py + 0.5) * 100}%`);
    };
    const onLeave = () => {
      rx(0);
      ry(0);
    };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      gsap.set(el, { clearProps: 'transform' });
    };
  }, [fine, reduced, max]);

  return (
    <Tag ref={ref} className={`tilt ${className}`} {...rest}>
      {children}
      <span className="tilt__glare" aria-hidden="true" />
    </Tag>
  );
}
