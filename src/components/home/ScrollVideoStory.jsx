import { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { gsap, ScrollTrigger, useGSAP } from '../../lib/gsap';
import { frames, posters, video } from '../../lib/media';
import { canLoadRichMedia } from '../../hooks/useConnection';
import { useMediaQuery, useReducedMotion } from '../../hooks/useMediaQuery';
import { Picture } from '../ui/Picture';
import { Button } from '../ui/Button';
import { VideoDialog } from '../ui/VideoDialog';
import { Reveal } from '../motion/Reveal';
import { SplitReveal } from '../motion/SplitReveal';
import './ScrollVideoStory.css';

/**
 * Chapters of the property film. Times are seconds in the original file
 * (see src/data/video.json for the offset of trimmed encodes).
 * Copy only states facts confirmed on the existing website.
 */
const CHAPTERS = [
  {
    label: 'Arrival',
    title: 'Step inside',
    text: 'Chandelier-lit halls lead to the Rovie gym and to every apartment door. All our apartments and rooms are fully furnished.',
    start: 7.4,
    end: 16,
    still: frames.corridor,
    stillAlt: 'Chandelier-lit hallway inside Rovie Estates',
  },
  {
    label: 'Living',
    title: 'Rooms that feel like home',
    text: 'Our rooms mostly have a TV, an AC unit, a refrigerator, a microwave, diner set furniture and an extravagant living room set.',
    start: 16,
    end: 41.5,
    still: frames.living,
    stillAlt: 'Living room with gold-framed sofas and a white coffee table',
  },
  {
    label: 'Rest',
    title: 'Bedrooms for short or long stays',
    text: 'From studio-type units to two-bedroom apartments, choose the space that suits your stay — a few nights or an extended visit.',
    start: 41.5,
    end: 49.5,
    still: frames.bedroom,
    stillAlt: 'Bedroom with a padded headboard and teal curtains',
  },
  {
    label: 'Unwind',
    title: 'Kitchen, bath and the pool after dark',
    text: 'A fitted kitchen, a jacuzzi bathtub in selected apartments, and the swimming pool lit up for the evening.',
    start: 49.5,
    end: 55.8,
    still: frames.poolNight,
    stillAlt: 'Swimming pool lit in violet at night',
  },
];

/** Scroll progress (0–1) → film time; each chapter gets an equal share of scroll. */
function timeAt(progress) {
  const n = CHAPTERS.length;
  const scaled = Math.min(0.9999, Math.max(0, progress)) * n;
  const i = Math.floor(scaled);
  const local = scaled - i;
  const ch = CHAPTERS[i];
  return { index: i, time: ch.start + (ch.end - ch.start) * local - video.story.offset };
}

function FilmButton({ onClick }) {
  return (
    <Button variant="glass" iconStart={Play} onClick={onClick}>
      Watch the film
    </Button>
  );
}

/* ---------------------------------------------------------------- */
/* Desktop: pinned, scroll-scrubbed film                             */
/* ---------------------------------------------------------------- */
function ScrubStory({ onWatch }) {
  const root = useRef(null);
  const videoRef = useRef(null);
  const target = useRef(CHAPTERS[0].start - video.story.offset);
  const [active, setActive] = useState(0);
  const [videoState, setVideoState] = useState('idle'); // idle | loading | ready | failed

  // Load the film only as the section approaches.
  useEffect(() => {
    const el = root.current;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        setVideoState('loading');
      },
      { rootMargin: '120% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (videoState !== 'loading' || !v) return undefined;
    const onReady = () => {
      v.currentTime = target.current;
      // iOS/iPadOS only paints seeked frames after a play() call.
      v.play()
        .then(() => v.pause())
        .catch(() => {});
      setVideoState('ready');
    };
    const onError = () => setVideoState('failed');
    v.addEventListener('loadeddata', onReady, { once: true });
    v.addEventListener('error', onError, { once: true });
    v.src = video.story.src;
    v.load();
    return () => {
      v.removeEventListener('loadeddata', onReady);
      v.removeEventListener('error', onError);
    };
  }, [videoState]);

  // Smoothly chase the scroll-derived target time without flooding the decoder with seeks.
  useEffect(() => {
    if (videoState !== 'ready') return undefined;
    const v = videoRef.current;
    let raf = 0;
    let shown = v.currentTime;
    const loop = () => {
      const gap = target.current - shown;
      // Big jumps (fast scrolling, anchor links) go straight to the target;
      // small ones are eased so scrubbing feels continuous.
      shown = Math.abs(gap) > 1.5 ? target.current : shown + gap * 0.18;
      if (!v.seeking && Math.abs(v.currentTime - shown) > 0.033) {
        v.currentTime = shown;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [videoState]);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      // The frame opens up to full-bleed as the section arrives.
      gsap.fromTo(
        q('.story__frame'),
        { clipPath: 'inset(9% 7% 9% 7% round 18px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 0px)',
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top top', scrub: true },
        },
      );
      gsap.fromTo(
        q('.story__frame-inner'),
        { scale: 1.12 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top top', scrub: true },
        },
      );
      ScrollTrigger.create({
        trigger: root.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate(self) {
          const { index, time } = timeAt(self.progress);
          target.current = time;
          setActive((prev) => (prev === index ? prev : index));
          root.current.style.setProperty('--story-progress', self.progress.toFixed(4));
        },
      });
    },
    { scope: root },
  );

  // Chapter text choreography.
  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const items = q('.story__chapter');
      items.forEach((el, i) => {
        const on = i === active;
        gsap.to(el, {
          autoAlpha: on ? 1 : 0,
          y: on ? 0 : i < active ? -36 : 36,
          duration: on ? 0.9 : 0.5,
          delay: on ? 0.15 : 0,
          ease: on ? 'expo.out' : 'power2.in',
          overwrite: true,
        });
      });
    },
    { scope: root, dependencies: [active] },
  );

  return (
    <section ref={root} className="story story--scrub tone-dark" aria-labelledby="story-title" style={{ '--chapters': CHAPTERS.length }}>
      <div className="story__sticky">
        <div className="story__frame">
          <div className="story__frame-inner">
            {/* Stills: shown until the film is ready, and if it fails. */}
            {CHAPTERS.map((ch, i) => (
              <Picture
                key={ch.label}
                src={ch.still}
                alt=""
                sizes="100vw"
                className={`story__still ${(videoState !== 'ready' && i === active) ? 'is-active' : ''}`}
              />
            ))}
            <video
              ref={videoRef}
              className={`story__video ${videoState === 'ready' ? 'is-ready' : ''}`}
              muted
              playsInline
              preload="none"
              poster={posters.story}
              disablePictureInPicture
              tabIndex={-1}
              aria-hidden="true"
            />
          </div>
          <div className="story__shade" />
        </div>

        <div className="story__ui wrap">
          <div className="story__head">
            <p className="eyebrow">A walk through Rovie Estates</p>
            <h2 id="story-title" className="visually-hidden">
              A walk through Rovie Estates
            </h2>
            {/* Full chapter text for assistive technology; the animated copy below is visual only. */}
            <ol className="visually-hidden">
              {CHAPTERS.map((ch) => (
                <li key={ch.label}>
                  <h3>{ch.title}</h3>
                  <p>{ch.text}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="story__chapters" aria-hidden="true">
            {CHAPTERS.map((ch, i) => (
              <article key={ch.label} className={`story__chapter ${i === 0 ? 'is-first' : ''}`}>
                <span className="story__num numeral">{String(i + 1).padStart(2, '0')}</span>
                <p className="h2 on-media">{ch.title}</p>
                <p>{ch.text}</p>
              </article>
            ))}
          </div>

          <div className="story__footer">
            <ol className="story__progress" role="list" aria-label="Chapters">
              {CHAPTERS.map((ch, i) => (
                <li key={ch.label} className={i === active ? 'is-active' : i < active ? 'is-done' : ''} style={{ '--i': i }}>
                  <span className="story__progress-bar" aria-hidden="true">
                    <span />
                  </span>
                  <span className="story__progress-label">{ch.label}</span>
                </li>
              ))}
            </ol>
            <FilmButton onClick={onWatch} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- */
/* Mobile / reduced motion / slow connection: stacked chapters       */
/* ---------------------------------------------------------------- */
function StackedStory({ onWatch }) {
  return (
    <section className="story story--stacked tone-dark section" aria-labelledby="story-title">
      <div className="wrap">
        <div className="story__intro">
          <p className="eyebrow">A walk through Rovie Estates</p>
          <SplitReveal as="h2" id="story-title" className="h2">
            From the front door to the pool after dark
          </SplitReveal>
          <FilmButton onClick={onWatch} />
        </div>
        <ol className="story__list" role="list">
          {CHAPTERS.map((ch, i) => (
            <li key={ch.label}>
              <Reveal variant="clip" className="frame story__list-media">
                <Picture src={ch.still} alt={ch.stillAlt} sizes="(min-width: 760px) 50vw, 100vw" />
              </Reveal>
              <Reveal className="story__list-text" stagger={0.08}>
                <span className="story__num numeral">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="h3">{ch.title}</h3>
                <p>{ch.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function ScrollVideoStory() {
  const reduced = useReducedMotion();
  const wide = useMediaQuery('(min-width: 900px) and (hover: hover) and (pointer: fine)');
  const [rich, setRich] = useState(true);
  const [watching, setWatching] = useState(false);

  useEffect(() => setRich(canLoadRichMedia()), []);

  const scrub = wide && !reduced && rich;
  return (
    <>
      {scrub ? <ScrubStory onWatch={() => setWatching(true)} /> : <StackedStory onWatch={() => setWatching(true)} />}
      <VideoDialog
        open={watching}
        onClose={() => setWatching(false)}
        src={video.full.src}
        poster={posters.story}
        title="Rovie Estates property film"
      />
    </>
  );
}
