import { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useSmoothScroll } from '../motion/SmoothScroll';
import './ScrollToTop.css';

const R = 22;
const C = 2 * Math.PI * R;

/** Floating liquid-glass control with a gold scroll-progress ring. */
export function ScrollToTop() {
  const { scrollTo } = useSmoothScroll();
  const [visible, setVisible] = useState(false);
  const ringRef = useRef(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      setVisible(y > window.innerHeight * 0.9);
      if (ringRef.current) {
        const p = max > 0 ? Math.min(1, y / max) : 0;
        ringRef.current.style.strokeDashoffset = String(C * (1 - p));
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const onClick = () => {
    scrollTo(0, { duration: 1.6 });
    // Return keyboard focus to the top of the document.
    document.querySelector('.site-header__logo')?.focus({ preventScroll: true });
  };

  return (
    <button
      type="button"
      className={`scroll-top ${visible ? 'is-visible' : ''}`}
      onClick={onClick}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
    >
      <svg className="scroll-top__ring" viewBox="0 0 52 52" aria-hidden="true">
        <circle cx="26" cy="26" r={R} className="scroll-top__track" />
        <circle ref={ringRef} cx="26" cy="26" r={R} className="scroll-top__progress" strokeDasharray={C} strokeDashoffset={C} />
      </svg>
      <ArrowUp className="scroll-top__icon" size={18} strokeWidth={1.75} aria-hidden="true" />
    </button>
  );
}
