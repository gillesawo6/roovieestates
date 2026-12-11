import { useEffect, useRef, useState } from 'react';
import { canUsePointerEffects, gsap } from '../../lib/gsap';

/**
 * Soft gold light that follows the cursor across its parent section.
 * Place it as a direct child of a positioned, overflow-hidden dark section.
 * Transform-only (compositor), eased follow, never intercepts clicks or selection.
 * Disabled on touch devices and under reduced motion.
 */
export function Spotlight({ size = 720 }) {
  const ref = useRef(null);
  // Only rendered where it can run: on touch devices or under reduced motion the
  // element must not exist at all (an unclipped 700–900px light would widen the page).
  const [enabled, setEnabled] = useState(false);
  useEffect(() => setEnabled(canUsePointerEffects()), []);

  useEffect(() => {
    if (!enabled) return undefined;
    const light = ref.current;
    const host = light?.parentElement;
    if (!host) return undefined;
    host.classList.add('spot-host');
    const half = size / 2;
    const xTo = gsap.quickTo(light, 'x', { duration: 0.7, ease: 'power3.out' });
    const yTo = gsap.quickTo(light, 'y', { duration: 0.7, ease: 'power3.out' });
    const local = (e) => {
      const r = host.getBoundingClientRect();
      return [e.clientX - r.left - half, e.clientY - r.top - half];
    };
    const onEnter = (e) => {
      const [x, y] = local(e);
      gsap.set(light, { x, y });
      gsap.to(light, { opacity: 1, duration: 0.5, ease: 'power2.out', overwrite: 'auto' });
    };
    const onMove = (e) => {
      const [x, y] = local(e);
      xTo(x);
      yTo(y);
    };
    const onLeave = () => gsap.to(light, { opacity: 0, duration: 0.4, ease: 'power2.out', overwrite: 'auto' });
    host.addEventListener('pointerenter', onEnter);
    host.addEventListener('pointermove', onMove, { passive: true });
    host.addEventListener('pointerleave', onLeave);
    return () => {
      host.removeEventListener('pointerenter', onEnter);
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
      host.classList.remove('spot-host');
      gsap.killTweensOf(light);
    };
  }, [size, enabled]);

  if (!enabled) return null;
  return <span ref={ref} className="spotlight" aria-hidden="true" style={{ width: size, height: size }} />;
}
