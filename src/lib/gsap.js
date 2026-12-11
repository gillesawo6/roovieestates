import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

// Mobile browsers resize the viewport when the address bar shows/hides;
// don't recalculate every trigger for that.
ScrollTrigger.config({ ignoreMobileResize: true });

/**
 * GSAP mirror of the CSS motion tokens (styles/tokens.css).
 * - `reveal` is editorial scroll choreography (slower by design).
 * - `ui` is for anything a visitor directly triggers.
 */
export const MOTION = {
  ease: { out: 'expo.out', inOut: 'power3.inOut', settle: 'power3.out', spring: 'elastic.out(1, 0.55)' },
  dur: { press: 0.14, fast: 0.18, ui: 0.24, slow: 0.48, reveal: 1.1, cinematic: 1.6 },
  stagger: { tight: 0.05, base: 0.08, loose: 0.12 },
};

gsap.defaults({ ease: MOTION.ease.settle, duration: MOTION.dur.reveal });

export const EASE_OUT = MOTION.ease.out;

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function hasFinePointer() {
  return typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}

/** Pointer-driven decoration only runs for precise pointers without a reduced-motion preference. */
export function canUsePointerEffects() {
  return hasFinePointer() && !prefersReducedMotion();
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
