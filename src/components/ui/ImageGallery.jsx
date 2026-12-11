import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { Picture } from './Picture';
import { TiltCard } from '../motion/TiltCard';
import { CursorLabel } from '../motion/CursorLabel';
import { useDragScroll } from '../motion/useDragScroll';
import { useSmoothScroll } from '../motion/SmoothScroll';
import { gsap, prefersReducedMotion, useGSAP } from '../../lib/gsap';

/**
 * Editorial gallery grid + accessible lightbox (native <dialog>):
 * arrow keys, Escape, swipe, focus returns to the opened thumbnail.
 */
export function ImageGallery({ images, pattern = 'editorial', label = 'Photo gallery' }) {
  const [index, setIndex] = useState(-1);
  const dialogRef = useRef(null);
  const gridRef = useRef(null);
  const openerRef = useRef(null);
  const touch = useRef(null);
  const { lenis } = useSmoothScroll();
  const open = index >= 0;
  const count = images.length;

  const go = useCallback((dir) => setIndex((i) => (i + dir + count) % count), [count]);
  const isRail = pattern === 'rail';
  useDragScroll(gridRef, { itemSelector: '.gallery__item', enabled: isRail });

  const scrollRail = (dir) => {
    const rail = gridRef.current;
    if (!rail) return;
    const item = rail.querySelector('.gallery__item');
    const step = item ? item.getBoundingClientRect().width + 20 : rail.clientWidth * 0.8;
    rail.scrollBy({ left: dir * step, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  };

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      lenis?.stop();
    }
    if (!open && d.open) d.close();
  }, [open, lenis]);

  const onClose = () => {
    setIndex(-1);
    lenis?.start();
    openerRef.current?.focus();
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') go(1);
    if (e.key === 'ArrowLeft') go(-1);
  };

  // One entrance for the whole group: a short clip-wipe cascade, not every tile flying in.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        gridRef.current.children,
        { clipPath: 'inset(18% 0% 0% 0%)', autoAlpha: 0, y: 28 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          autoAlpha: 1,
          y: 0,
          duration: 1.1,
          ease: 'expo.out',
          stagger: { each: 0.055, from: 'start' },
          clearProps: 'clipPath,transform',
          scrollTrigger: { trigger: gridRef.current, start: 'top 84%', once: true },
        },
      );
    },
    { scope: gridRef },
  );

  return (
    <>
      {isRail && (
        <div className="rail-controls wrap">
          <button type="button" className="rail-btn" onClick={() => scrollRail(-1)} aria-label="Scroll photos left">
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <button type="button" className="rail-btn" onClick={() => scrollRail(1)} aria-label="Scroll photos right">
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      )}
      <ul role="list" ref={gridRef} className={`gallery gallery--${pattern}`} aria-label={label}>
        {images.map((img, i) => {
          const button = (
            <button
              type="button"
              className="gallery__button frame frame--zoom"
              onClick={(e) => {
                openerRef.current = e.currentTarget;
                setIndex(i);
              }}
              aria-label={`Open photo ${i + 1} of ${count}: ${img.alt}`}
            >
              <Picture
                src={img.src}
                alt=""
                sizes={isRail ? '(min-width: 1024px) 30vw, 75vw' : '(min-width: 1024px) 33vw, (min-width: 600px) 50vw, 100vw'}
              />
              <span className="gallery__expand" aria-hidden="true">
                <Expand size={16} />
              </span>
            </button>
          );
          return (
            <li key={i} className="gallery__item">
              {isRail ? <TiltCard className="gallery__tilt">{button}</TiltCard> : button}
            </li>
          );
        })}
      </ul>
      <CursorLabel hostRef={gridRef} label={isRail ? 'Drag' : 'View'} selector={isRail ? undefined : '.gallery__button'} />

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label="Photo viewer"
        onClose={onClose}
        onKeyDown={onKeyDown}
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current.close();
        }}
        onTouchStart={(e) => {
          touch.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touch.current == null) return;
          const dx = e.changedTouches[0].clientX - touch.current;
          if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
          touch.current = null;
        }}
      >
        {open && (
          <figure className="lightbox__figure" key={index}>
            <Picture src={images[index].src} alt={images[index].alt} sizes="90vw" loading="eager" />
          </figure>
        )}
        <div className="lightbox__bar">
          <p className="lightbox__count" aria-live="polite">
            {open ? `${index + 1} / ${count}` : ''}
          </p>
          <div className="lightbox__controls">
            <button type="button" className="lightbox__btn glass" onClick={() => go(-1)} aria-label="Previous photo">
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button type="button" className="lightbox__btn glass" onClick={() => go(1)} aria-label="Next photo">
              <ChevronRight size={20} aria-hidden="true" />
            </button>
            <button type="button" className="lightbox__btn glass" onClick={() => dialogRef.current?.close()} aria-label="Close photo viewer">
              <X size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
