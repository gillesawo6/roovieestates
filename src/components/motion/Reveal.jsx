import { useCallback, useRef } from 'react';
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
 * `exit` adds a scrubbed fade-out as the block leaves through the top of the
 * viewport (reverses when scrolling back). Use for statements and section
 * intros only — never for forms or long reading text.
 */
export function Reveal({
  as: Tag = 'div',
  variant = 'up',
  stagger = 0,
  delay = 0,
  duration = 1.15,
  start = 'top 86%',
  enter = true,
  exit = false,
  className,
  children,
  ref: forwardedRef,
  ...rest
}) {
  const ref = useRef(null);
  // React 19 passes `ref` as a prop: merge it with the internal one.
  const setRef = useCallback(
    (node) => {
      ref.current = node;
      if (typeof forwardedRef === 'function') forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    },
    [forwardedRef],
  );

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const el = ref.current;
      const targets = stagger ? Array.from(el.children) : [el];
      const { from, to } = VARIANTS[variant] ?? VARIANTS.up;
      if (enter) gsap.fromTo(targets, from, {
        ...to,
        duration,
        delay,
        stagger,
        ease: 'expo.out',
        // Hand control back to CSS once settled (hover/dim states can then style opacity freely).
        clearProps: variant === 'clip' ? 'clipPath' : 'transform,opacity,visibility',
        scrollTrigger: { trigger: el, start, once: true },
      });
      if (exit) {
        // yPercent + opacity are separate channels from the entrance's y, so the two never fight.
        gsap.fromTo(
          el,
          { opacity: 1, yPercent: 0 },
          {
            opacity: 0.12,
            yPercent: -6,
            ease: 'none',
            immediateRender: false,
            scrollTrigger: { trigger: el, start: 'bottom 32%', end: 'bottom -5%', scrub: true },
          },
        );
      }
    },
    { scope: ref },
  );

  return (
    <Tag ref={setRef} className={className} {...rest}>
      {children}
    </Tag>
  );
}
