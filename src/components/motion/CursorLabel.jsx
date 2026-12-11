import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { canUsePointerEffects, gsap } from '../../lib/gsap';

/**
 * A labelled cursor companion ("View", "Drag") for image exploration only.
 * It follows the pointer inside `hostRef`, optionally only over `selector`,
 * and hides the native cursor just there. Keyboard and touch are unaffected.
 */
export function CursorLabel({ hostRef, label, selector }) {
  const ref = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => setEnabled(canUsePointerEffects()), []);

  useEffect(() => {
    const host = hostRef.current;
    const el = ref.current;
    if (!enabled || !host || !el) return undefined;
    const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' });
    let shown = false;
    const show = (on) => {
      if (on === shown) return;
      shown = on;
      host.classList.toggle('cursor-label-active', on);
      gsap.to(el, { scale: on ? 1 : 0.6, opacity: on ? 1 : 0, duration: on ? 0.24 : 0.18, ease: 'power3.out', overwrite: 'auto' });
    };
    const onMove = (e) => {
      if (!shown) gsap.set(el, { x: e.clientX, y: e.clientY });
      xTo(e.clientX);
      yTo(e.clientY);
      show(selector ? Boolean(e.target.closest?.(selector)) : true);
    };
    const onLeave = () => show(false);
    const onDown = () => shown && gsap.to(el, { scale: 0.88, duration: 0.14, ease: 'power3.out' });
    const onUp = () => shown && gsap.to(el, { scale: 1, duration: 0.24, ease: 'power3.out' });
    host.addEventListener('pointermove', onMove, { passive: true });
    host.addEventListener('pointerleave', onLeave);
    host.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('scroll', onLeave, { passive: true });
    return () => {
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
      host.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('scroll', onLeave);
      host.classList.remove('cursor-label-active');
      gsap.killTweensOf(el);
    };
  }, [enabled, hostRef, selector]);

  if (!enabled) return null;
  return createPortal(
    <span ref={ref} className="cursor-label" aria-hidden="true">
      <span>{label}</span>
    </span>,
    document.body,
  );
}
