import { useEffect } from 'react';
import { gsap, prefersReducedMotion } from '../../lib/gsap';

/** Apple's momentum projection (Designing Fluid Interfaces): where a flick would come to rest. */
function project(velocityPxPerSec, decelerationRate = 0.998) {
  return ((velocityPxPerSec / 1000) * decelerationRate) / (1 - decelerationRate);
}

/**
 * Mouse drag-to-scroll for a horizontal rail (touch keeps native scrolling).
 * - 10px hysteresis before committing to a drag, so clicks still open items.
 * - 1:1 tracking with pointer capture while dragging.
 * - On release the throw is projected from the pointer's velocity and
 *   snaps to the nearest item, continuing at the release speed.
 * - A drag never triggers the click on the item under the pointer.
 */
export function useDragScroll(ref, { itemSelector = ':scope > *', enabled = true } = {}) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return undefined;
    let pointerId = null;
    let dragging = false;
    let suppressClick = false;
    let startX = 0;
    let startScroll = 0;
    let history = [];
    let tween = null;

    const snapTargets = () => {
      const pad = parseFloat(getComputedStyle(el).scrollPaddingLeft) || 0;
      const max = el.scrollWidth - el.clientWidth;
      return [...el.querySelectorAll(itemSelector)].map((item) => Math.min(max, Math.max(0, item.offsetLeft - pad)));
    };

    const onDown = (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      tween?.kill();
      el.classList.remove('is-dragging');
      pointerId = e.pointerId;
      startX = e.clientX;
      startScroll = el.scrollLeft;
      history = [{ x: e.clientX, t: e.timeStamp }];
      suppressClick = false;
    };

    const onMove = (e) => {
      if (e.pointerId !== pointerId) return;
      const dx = e.clientX - startX;
      if (!dragging && Math.abs(dx) > 10) {
        dragging = true;
        suppressClick = true;
        el.classList.add('is-dragging');
        try {
          el.setPointerCapture(e.pointerId);
        } catch {
          // Pointer already released (e.g. synthetic events): keep tracking without capture.
        }
      }
      if (!dragging) return;
      el.scrollLeft = startScroll - dx;
      history.push({ x: e.clientX, t: e.timeStamp });
      while (history.length > 2 && e.timeStamp - history[0].t > 100) history.shift();
    };

    const onUp = (e) => {
      if (e.pointerId !== pointerId) return;
      pointerId = null;
      if (!dragging) return;
      dragging = false;
      if (el.hasPointerCapture?.(e.pointerId)) el.releasePointerCapture(e.pointerId);
      const first = history[0];
      const last = history[history.length - 1];
      const dt = Math.max(1, last.t - first.t);
      const scrollVelocity = (-(last.x - first.x) / dt) * 1000; // px/s, in scroll direction
      const projected = el.scrollLeft + project(scrollVelocity);
      const targets = snapTargets();
      const target = targets.reduce((best, t) => (Math.abs(t - projected) < Math.abs(best - projected) ? t : best), targets[0] ?? 0);
      const distance = Math.abs(target - el.scrollLeft);
      const done = () => el.classList.remove('is-dragging');
      if (prefersReducedMotion() || distance < 1) {
        el.scrollLeft = target;
        done();
        return;
      }
      tween = gsap.to(el, {
        scrollLeft: target,
        duration: Math.min(0.9, 0.3 + distance / 2200),
        ease: 'power3.out',
        onComplete: done,
        onInterrupt: done,
      });
    };

    const onClickCapture = (e) => {
      if (!suppressClick) return;
      e.preventDefault();
      e.stopPropagation();
      suppressClick = false;
    };
    const onDragStart = (e) => e.preventDefault();

    el.addEventListener('pointerdown', onDown);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerup', onUp);
    el.addEventListener('pointercancel', onUp);
    el.addEventListener('click', onClickCapture, true);
    el.addEventListener('dragstart', onDragStart);
    return () => {
      tween?.kill();
      el.removeEventListener('pointerdown', onDown);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerup', onUp);
      el.removeEventListener('pointercancel', onUp);
      el.removeEventListener('click', onClickCapture, true);
      el.removeEventListener('dragstart', onDragStart);
    };
  }, [ref, itemSelector, enabled]);
}
