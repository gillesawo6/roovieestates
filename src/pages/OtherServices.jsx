import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { routes } from '../data/site';
import { frames, photos, posters, video } from '../lib/media';
import { canLoadRichMedia } from '../hooks/useConnection';
import { useReducedMotion } from '../hooks/useMediaQuery';
import { Seo } from '../components/ui/Seo';
import { Picture } from '../components/ui/Picture';
import { Button } from '../components/ui/Button';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { VideoDialog } from '../components/ui/VideoDialog';
import { CtaBand } from '../components/ui/CtaBand';
import { Reveal } from '../components/motion/Reveal';
import { SplitReveal } from '../components/motion/SplitReveal';
import './pages.css';

const FEATURED = [
  {
    id: 'rooftop-bar',
    size: 'large',
    eyebrow: 'Roof top bar',
    title: 'Drinks on the terrace, high above Molyko',
    text: 'The rooftop bar and restaurant are part of the building — a short ride in the panoramic elevator from your apartment.',
    image: photos.rooftopTerrace,
    alt: 'Rooftop bar terrace with palms, red and teal umbrellas and the Rovie Estates sign',
  },
  {
    id: 'swimming-pool',
    size: 'side',
    eyebrow: 'Swimming pool',
    title: 'The pool, lit up after dark',
    text: 'Cool off in the evening, without leaving the building.',
    image: frames.poolNight,
    alt: 'Swimming pool lit in violet at night',
  },
  {
    id: 'gym',
    size: 'side',
    eyebrow: 'Gym',
    title: 'The Rovie gym',
    text: 'A gym and fitness center to keep your routine going, whether you stay a week or a year.',
    image: frames.gym,
    alt: 'Entrance to the Rovie gym with its illuminated sign',
  },
];

const INDEX = [
  {
    id: 'beauty-and-spa',
    title: 'Beauty and Spa',
    text: 'Spa and beauty services inside the building, for time to unwind without going anywhere.',
    image: photos.spa,
    alt: 'Guests relaxing during a spa treatment',
  },
  {
    id: 'restaurant',
    title: 'Restaurant',
    text: 'Restaurants and bars at the terrace mean a good meal is never far from your door.',
    image: photos.restaurant,
    alt: 'Restaurant dining room with wooden tables and pendant lights',
  },
  {
    id: 'dry-cleaning',
    title: 'Dry Cleaning Services',
    text: 'Dry cleaning keeps your clothes ready for meetings, events and longer stays.',
    image: photos.dryCleaning,
    alt: 'Freshly dry-cleaned shirts on hangers',
  },
];

function ServicesHero({ onWatch }) {
  const reduced = useReducedMotion();
  const ref = useRef(null);
  const [useVideo, setUseVideo] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => setUseVideo(!reduced && canLoadRichMedia()), [reduced]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPaused(false);
    } else {
      v.pause();
      setPaused(true);
    }
  };

  return (
    <section className="video-hero tone-dark" aria-labelledby="services-title">
      <div className="video-hero__media" aria-hidden="true">
        <Picture src={frames.poolNight} alt="" priority sizes="100vw" />
        {useVideo && (
          <video
            ref={ref}
            className={playing ? 'is-playing' : ''}
            src={video.full.src}
            poster={posters.services}
            muted
            loop
            playsInline
            autoPlay
            preload="auto"
            onPlaying={() => setPlaying(true)}
            tabIndex={-1}
          />
        )}
      </div>
      <div className="page-hero__shade" aria-hidden="true" />
      <div className="wrap page-hero__inner">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Other Services' }]} />
        <SplitReveal as="h1" id="services-title" trigger="load" delay={0.2} className="h1 on-media page-hero__title">
          Other <em>services</em>
        </SplitReveal>
        <p className="page-hero__tagline">
          Beauty and spa, a gym, a swimming pool, the rooftop bar, a restaurant and dry cleaning — all within the building.
        </p>
        <div className="page-hero__extra">
          <Button variant="glass" iconStart={Play} onClick={onWatch}>
            Watch the film
          </Button>
          {useVideo && (
            <button type="button" className="hero__playback glass" onClick={toggle} aria-label={paused ? 'Play background video' : 'Pause background video'}>
              {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

export default function OtherServices() {
  const [watching, setWatching] = useState(false);
  return (
    <>
      <Seo title="Other Services" path={routes.services} />
      <ServicesHero onWatch={() => setWatching(true)} />

      <section className="section section--tight" aria-label="Introduction">
        <div className="wrap wrap--narrow">
          <SplitReveal as="p" className="statement">
            Our residents can easily access services from different establishments in the building, making their needs within
            their reach.
          </SplitReveal>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }} aria-label="Featured services">
        <div className="wrap service-feature">
          {FEATURED.map((s, i) => (
            <Reveal key={s.id} as="article" id={s.id} className={`service-card service-card--${s.size}`} variant="clip" delay={i * 0.12}>
              <div className="service-card__media">
                <Picture src={s.image} alt={s.alt} sizes={s.size === 'large' ? '(min-width: 900px) 58vw, 100vw' : '(min-width: 900px) 40vw, 100vw'} />
              </div>
              <div className="service-card__body">
                <p className="eyebrow">{s.eyebrow}</p>
                <h2 className="h3">{s.title}</h2>
                <p>{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="more-services">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">More services</p>
            <SplitReveal as="h2" id="more-services" className="h2">
              Taken care of, inside and out
            </SplitReveal>
          </div>
          <Reveal as="ol" role="list" className="service-index" stagger={0.08}>
            {INDEX.map((s, i) => (
              <li key={s.id} id={s.id} className="service-index__item">
                <span className="service-index__num" aria-hidden="true">
                  {String(i + 4).padStart(2, '0')}
                </span>
                <h3 className="service-index__title">{s.title}</h3>
                <p>{s.text}</p>
                <div className="service-index__thumb frame frame--zoom">
                  <Picture src={s.image} alt={s.alt} sizes="(min-width: 760px) 140px, 90vw" />
                </div>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <CtaBand image={photos.livingRoom} />

      <VideoDialog open={watching} onClose={() => setWatching(false)} src={video.full.src} poster={posters.services} title="Rovie Estates services film" />
    </>
  );
}
