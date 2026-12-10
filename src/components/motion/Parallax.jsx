import { useRef } from 'react';
import { gsap, prefersReducedMotion, useGSAP } from '../../lib/gsap';

/**
 * Restrained parallax for photography: the first child drifts inside an
 * overflow-hidden frame while the frame scrolls through the viewport.
 * Never used on text.
 */
export function Parallax({ speed = 0.12, className = '', children, ...rest }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const inner = ref.current.firstElementChild;
      if (!inner) return;
      const isTouch = !window.matchMedia('(hover: hover)').matches;
      const amount = (isTouch ? speed * 0.6 : speed) * 50;
      gsap.set(inner, { scale: 1 + (amount * 2.2) / 100, willChange: 'transform' });
      gsap.fromTo(
        inner,
        { yPercent: -amount },
        {
          yPercent: amount,
          ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      );
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={`parallax ${className}`} {...rest}>
      {children}
    </div>
  );
}
