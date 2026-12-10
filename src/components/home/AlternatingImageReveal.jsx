import { useRef } from 'react';
import { gsap, prefersReducedMotion, useGSAP } from '../../lib/gsap';
import { Picture } from '../ui/Picture';
import { TextLink } from '../ui/Button';
import { Parallax } from '../motion/Parallax';
import './AlternatingImageReveal.css';

/**
 * Alternating image-and-text compositions. Images enter from the side named
 * in `from` with a clip-path wipe, a short horizontal travel and an inner
 * scale settle; the text follows as one choreographed group.
 */
function TourRow({ item, index }) {
  const ref = useRef(null);
  const fromRight = item.from === 'right';

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(ref);
      const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 76%', once: true } });
      tl.fromTo(
        q('.tour-row__frame--main'),
        { clipPath: fromRight ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)', x: fromRight ? 80 : -80 },
        { clipPath: 'inset(0% 0% 0% 0%)', x: 0, duration: 1.6, ease: 'power4.inOut' },
        0,
      )
        .fromTo(
          q('.tour-row__frame--main picture'),
          { scale: 1.32, xPercent: fromRight ? -8 : 8 },
          { scale: 1, xPercent: 0, duration: 2.2, ease: 'power3.out' },
          0.1,
        )
        .fromTo(
          q('.tour-row__frame--secondary'),
          { clipPath: 'inset(100% 0% 0% 0%)', y: 50 },
          { clipPath: 'inset(0% 0% 0% 0%)', y: 0, duration: 1.4, ease: 'power4.out' },
          0.7,
        )
        .from(q('.tour-row__text > *'), { y: 32, autoAlpha: 0, duration: 1.1, stagger: 0.09, ease: 'expo.out' }, 0.55);
    },
    { scope: ref },
  );

  return (
    <article
      ref={ref}
      id={item.id}
      className={`tour-row tour-row--from-${item.from} tour-row--${item.layout || 'wide'}`}
    >
      <div className="tour-row__media">
        <div className="tour-row__frame tour-row__frame--main frame" style={{ aspectRatio: item.ratio || '16 / 10' }}>
          <Parallax speed={0.1}>
            <div className="tour-row__zoom">
              <Picture src={item.image} alt={item.alt} sizes={item.sizes || '(min-width: 1024px) 58vw, 100vw'} imgStyle={item.imageStyle} />
            </div>
          </Parallax>
        </div>
        {item.secondary && (
          <div className="tour-row__frame tour-row__frame--secondary frame" style={{ aspectRatio: item.secondaryRatio || '4 / 5' }}>
            <Picture src={item.secondary} alt={item.secondaryAlt} sizes="(min-width: 1024px) 22vw, 45vw" />
          </div>
        )}
      </div>
      <div className="tour-row__text">
        <span className="tour-row__index numeral" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
        {item.eyebrow && <p className="eyebrow">{item.eyebrow}</p>}
        <h3 className="h3">{item.title}</h3>
        <p className="tour-row__copy">{item.text}</p>
        {item.link && <TextLink to={item.link}>{item.linkLabel}</TextLink>}
      </div>
    </article>
  );
}

function ImmersiveRow({ item }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(ref);
      gsap.fromTo(
        q('.tour-immersive__media'),
        { clipPath: 'inset(12% 9% 12% 9% round 22px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 0px)',
          ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top 92%', end: 'top 12%', scrub: true },
        },
      );
      gsap.fromTo(
        q('.tour-immersive__media picture'),
        { scale: 1.22 },
        { scale: 1.02, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } },
      );
      gsap.from(q('.tour-immersive__panel'), {
        y: 60,
        autoAlpha: 0,
        duration: 1.3,
        ease: 'expo.out',
        scrollTrigger: { trigger: ref.current, start: 'top 35%', once: true },
      });
    },
    { scope: ref },
  );

  return (
    <article ref={ref} className="tour-immersive tone-dark" id={item.id}>
      <div className="tour-immersive__media">
        <Picture src={item.image} alt={item.alt} sizes="100vw" />
      </div>
      <div className="tour-immersive__shade" aria-hidden="true" />
      <div className="wrap tour-immersive__inner">
        <div className="tour-immersive__panel glass">
          {item.eyebrow && <p className="eyebrow">{item.eyebrow}</p>}
          <h3 className="h3 on-media">{item.title}</h3>
          {item.text && <p className="tour-immersive__copy">{item.text}</p>}
          {item.list && (
            <ul role="list" className="tour-immersive__list">
              {item.list.map((entry) => (
                <li key={entry}>{entry}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </article>
  );
}

export function AlternatingImageReveal({ items }) {
  let n = -1;
  return (
    <div className="tour">
      {items.map((item) => {
        if (item.variant === 'immersive') return <ImmersiveRow key={item.title} item={item} />;
        n += 1;
        return <TourRow key={item.title} item={item} index={n} />;
      })}
    </div>
  );
}
