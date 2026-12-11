import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Pause, Play } from 'lucide-react';
import { gsap, prefersReducedMotion, SplitText, useGSAP } from '../../lib/gsap';
import { photos, posters, video } from '../../lib/media';
import { business, content, routes } from '../../data/site';
import { canLoadRichMedia } from '../../hooks/useConnection';
import { useReducedMotion } from '../../hooks/useMediaQuery';
import { Picture } from '../ui/Picture';
import { Button } from '../ui/Button';
import { Spotlight } from '../motion/Spotlight';
import './CinematicHero.css';

/**
 * Full-screen hero. The sharp exterior photograph renders first (LCP);
 * the property film's exterior sequence (aerial → night → facade) fades in
 * over it once it can play, looping between `loopStart` and `loopEnd`.
 * Video is skipped under reduced motion, Data Saver or slow connections.
 */
export function CinematicHero() {
  const root = useRef(null);
  const videoRef = useRef(null);
  const reduced = useReducedMotion();
  const [useVideo, setUseVideo] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);
  const userPaused = useRef(false);

  useEffect(() => {
    setUseVideo(!reduced && canLoadRichMedia());
  }, [reduced]);

  // Segment loop + pause when off-screen.
  useEffect(() => {
    const v = videoRef.current;
    if (!useVideo || !v) return undefined;
    const start = video.hero.loopStart - video.hero.offset;
    const end = video.hero.loopEnd - video.hero.offset;
    let handle = 0;

    const loopCheck = (_now, meta) => {
      if (meta.mediaTime >= end - 0.04) v.currentTime = start;
      handle = v.requestVideoFrameCallback(loopCheck);
    };
    const onTime = () => {
      if (v.currentTime >= end - 0.15) v.currentTime = start;
    };
    if ('requestVideoFrameCallback' in v) handle = v.requestVideoFrameCallback(loopCheck);
    else v.addEventListener('timeupdate', onTime);

    const onPlaying = () => setPlaying(true);
    v.addEventListener('playing', onPlaying);

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !userPaused.current) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.05 },
    );
    io.observe(v);

    return () => {
      io.disconnect();
      v.removeEventListener('playing', onPlaying);
      v.removeEventListener('timeupdate', onTime);
      if (handle && 'cancelVideoFrameCallback' in v) v.cancelVideoFrameCallback(handle);
    };
  }, [useVideo]);

  const togglePlayback = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      v.play().catch(() => {});
      setPaused(false);
    } else {
      userPaused.current = true;
      v.pause();
      setPaused(true);
    }
  };

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);
      const title = q('.hero__title')[0];
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
      tl.fromTo(q('.hero__media'), { scale: 1.14 }, { scale: 1, duration: 2.6, ease: 'power2.out' }, 0);
      tl.from(q('.hero__eyebrow'), { autoAlpha: 0, y: 16, duration: 1 }, 0.35);
      SplitText.create(title, {
        type: 'lines',
        mask: 'lines',
        linesClass: 'split-line',
        autoSplit: true,
        onSplit(self) {
          return gsap.from(self.lines, { yPercent: 118, duration: 1.4, stagger: 0.1, ease: 'expo.out', delay: 0.45 });
        },
      });
      tl.from(q('.hero__lead, .hero__actions'), { autoAlpha: 0, y: 24, duration: 1.2, stagger: 0.12 }, 0.95);
      tl.from(q('.hero__aside, .hero__scroll'), { autoAlpha: 0, y: 12, duration: 1, stagger: 0.1 }, 1.25);

      // Gentle exit as the visitor scrolls on.
      gsap.to(q('.hero__content'), {
        yPercent: -14,
        autoAlpha: 0.15,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to(q('.hero__media-wrap'), {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="hero tone-dark" aria-labelledby="hero-title">
      <div className="hero__media-wrap" aria-hidden="true">
        <div className="hero__media">
          <Picture
            src={photos.exterior}
            alt=""
            priority
            sizes="100vw"
            className="hero__poster"
            imgStyle={{ objectPosition: '50% 38%' }}
          />
          {useVideo && (
            <video
              ref={videoRef}
              className={`hero__video ${playing ? 'is-playing' : ''}`}
              src={video.hero.src}
              poster={posters.hero}
              muted
              playsInline
              autoPlay
              preload="auto"
              disablePictureInPicture
              tabIndex={-1}
            />
          )}
        </div>
        <div className="hero__shade" />
      </div>
      <Spotlight size={900} />

      <div className="hero__content wrap">
        <p className="hero__eyebrow eyebrow">Apartment hotel in Buea, Cameroon</p>
        <h1 id="hero-title" className="hero__title display on-media">
          Modern living for the most <em>sophisticated</em> residents
        </h1>
        <p className="hero__lead">{content.home.heroLead}</p>
        <div className="hero__actions">
          <Button to={routes.about} magnetic>
            Find out more
          </Button>
          <Button to={routes.rooms} variant="glass">
            Explore the rooms
          </Button>
        </div>
      </div>

      <div className="hero__aside wrap">
        <Link to={routes.location} className="hero__location glass">
          <MapPin size={16} aria-hidden="true" />
          <span>
            {business.address.landmark}, {business.address.locality}
          </span>
        </Link>
        {useVideo && (
          <button
            type="button"
            className="hero__playback glass"
            onClick={togglePlayback}
            aria-label={paused ? 'Play background video' : 'Pause background video'}
          >
            {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
          </button>
        )}
      </div>

      <div className="hero__scroll" aria-hidden="true">
        <span>Scroll</span>
        <span className="hero__scroll-line" />
      </div>
    </section>
  );
}
