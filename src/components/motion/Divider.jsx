import { useRef } from 'react';
import { gsap, prefersReducedMotion, useGSAP } from '../../lib/gsap';

/** A gold hairline that draws itself from the left when it enters the viewport. */
export function Divider({ className = '' }) {
  const ref = useRef(null);
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        ref.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 1.4, ease: 'power3.inOut', scrollTrigger: { trigger: ref.current, start: 'top 92%', once: true } },
      );
    },
    { scope: ref },
  );
  return <hr ref={ref} className={`divider ${className}`} />;
}
