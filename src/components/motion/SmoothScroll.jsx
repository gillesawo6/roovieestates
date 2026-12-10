import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap, ScrollTrigger } from '../../lib/gsap';
import { useFinePointer, useReducedMotion } from '../../hooks/useMediaQuery';

const SmoothScrollContext = createContext({ lenis: null, scrollTo: () => {} });

/**
 * Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync.
 * Only enabled for mouse/trackpad users without a reduced-motion preference;
 * touch devices keep native scrolling.
 */
export function SmoothScrollProvider({ children }) {
  const reduced = useReducedMotion();
  const fine = useFinePointer();
  const [lenis, setLenis] = useState(null);

  useEffect(() => {
    if (reduced || !fine) return undefined;
    const instance = new Lenis({
      lerp: 0.11,
      wheelMultiplier: 1,
      smoothWheel: true,
      syncTouch: false,
    });
    instance.on('scroll', ScrollTrigger.update);
    const tick = (time) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    setLenis(instance);
    return () => {
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      instance.destroy();
      setLenis(null);
    };
  }, [reduced, fine]);

  const scrollTo = useCallback(
    (target, options = {}) => {
      if (lenis) {
        lenis.scrollTo(target, { duration: 1.4, ...options });
        return;
      }
      const behavior = reduced || options.immediate ? 'auto' : 'smooth';
      if (typeof target === 'number') window.scrollTo({ top: target, behavior });
      else {
        const el = typeof target === 'string' ? document.querySelector(target) : target;
        el?.scrollIntoView({ behavior, block: 'start' });
      }
    },
    [lenis, reduced],
  );

  const value = useMemo(() => ({ lenis, scrollTo }), [lenis, scrollTo]);
  return <SmoothScrollContext.Provider value={value}>{children}</SmoothScrollContext.Provider>;
}

export const useSmoothScroll = () => useContext(SmoothScrollContext);
