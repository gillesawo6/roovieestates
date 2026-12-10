import { useRef } from 'react';
import { gsap, prefersReducedMotion, useGSAP } from '../../lib/gsap';

const VARIANTS = {
  up: { from: { y: 40, autoAlpha: 0 }, to: { y: 0, autoAlpha: 1 } },
  fade: { from: { autoAlpha: 0 }, to: { autoAlpha: 1 } },
  clip: { from: { clipPath: 'inset(100% 0% 0% 0%)' }, to: { clipPath: 'inset(0% 0% 0% 0%)' } },
  scale: { from: { scale: 0.94, autoAlpha: 0 }, to: { scale: 1, autoAlpha: 1 } },
};

/**
 * Scroll-triggered entrance. Plays once; content is never left hidden
 * under reduced motion or if JavaScript fails (states are set by GSAP only).
 *
 * `stagger` animates direct children in sequence instead of the wrapper.
 */
export function Reveal({
  as: Tag = 'div',
  variant = 'up',
  stagger = 0,
  delay = 0,
  duration = 1.15,
  start = 'top 86%',
  className,
  children,
  ...rest
}) {
  const ref = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const el = ref.current;
      const targets = stagger ? Array.from(el.children) : [el];
      const { from, to } = VARIANTS[variant] ?? VARIANTS.up;
      gsap.fromTo(targets, from, {
        ...to,
        duration,
        delay,
        stagger,
        ease: 'expo.out',
        clearProps: variant === 'clip' ? 'clipPath' : 'transform',
        scrollTrigger: { trigger: el, start, once: true },
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  );
}
