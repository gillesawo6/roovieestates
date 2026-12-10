import { useRef } from 'react';
import { gsap, prefersReducedMotion, SplitText, useGSAP } from '../../lib/gsap';

/**
 * Masked line-by-line heading entrance (GSAP SplitText).
 * `trigger="load"` plays immediately (heroes); default waits for scroll.
 * SplitText keeps an aria-label on the element so screen readers get the full text.
 */
export function SplitReveal({ as: Tag = 'h2', trigger = 'scroll', delay = 0, className, children, ...rest }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const el = ref.current;
      SplitText.create(el, {
        type: 'lines',
        mask: 'lines',
        linesClass: 'split-line',
        autoSplit: true,
        onSplit(self) {
          return gsap.from(self.lines, {
            yPercent: 115,
            duration: 1.25,
            ease: 'expo.out',
            stagger: 0.085,
            delay,
            scrollTrigger: trigger === 'scroll' ? { trigger: el, start: 'top 90%', once: true } : undefined,
          });
        },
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
