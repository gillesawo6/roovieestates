import { useRef } from 'react';
import { gsap, prefersReducedMotion, useGSAP } from '../../lib/gsap';
import { Picture } from './Picture';
import { Breadcrumbs } from './Breadcrumbs';
import { SplitReveal } from '../motion/SplitReveal';

/**
 * Photographic hero for inner pages. Keeps the existing site's breadcrumb
 * trail ("Home » About Us") and tagline, presented editorially.
 */
export function PageHero({ title, tagline, image, imageAlt = '', imagePosition = '50% 50%', crumbs, size = 'default', children }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(ref);
      gsap.fromTo(q('.page-hero__media'), { scale: 1.12 }, { scale: 1, duration: 2.2, ease: 'power2.out' });
      gsap.from(q('.breadcrumbs, .page-hero__tagline, .page-hero__extra'), {
        autoAlpha: 0,
        y: 18,
        duration: 1.1,
        stagger: 0.12,
        delay: 0.5,
        ease: 'expo.out',
      });
      gsap.to(q('.page-hero__media-wrap'), {
        yPercent: 16,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className={`page-hero page-hero--${size} tone-dark`}>
      <div className="page-hero__media-wrap" aria-hidden={!imageAlt}>
        <div className="page-hero__media">
          <Picture src={image} alt={imageAlt} priority sizes="100vw" imgStyle={{ objectPosition: imagePosition }} />
        </div>
      </div>
      <div className="page-hero__shade" aria-hidden="true" />
      <div className="page-hero__inner wrap">
        {crumbs && <Breadcrumbs items={crumbs} />}
        <SplitReveal as="h1" trigger="load" delay={0.25} className="h1 on-media page-hero__title">
          {title}
        </SplitReveal>
        {tagline && <p className="page-hero__tagline">{tagline}</p>}
        {children && <div className="page-hero__extra">{children}</div>}
      </div>
    </section>
  );
}
