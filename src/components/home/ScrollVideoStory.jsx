import { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { gsap, ScrollTrigger, useGSAP } from '../../lib/gsap';
import { frames, posters, video } from '../../lib/media';
import { canLoadRichMedia } from '../../hooks/useConnection';
import { useReducedMotion } from '../../hooks/useMediaQuery';
import { Picture } from '../ui/Picture';
import { Button } from '../ui/Button';
import { VideoDialog } from '../ui/VideoDialog';
import { Reveal } from '../motion/Reveal';
import { SplitReveal } from '../motion/SplitReveal';
import { Spotlight } from '../motion/Spotlight';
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
    text: 'From studio-type units to two-bedroom apartments, choose the space that suits your stay, whether a few nights or an extended visit.',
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

/** Film time → { chapter index, overall progress 0–1 } (inverse of timeAt). */
function progressAtTime(time) {
  const t = time + video.story.offset;
  const n = CHAPTERS.length;
  let i = CHAPTERS.findIndex((ch) => t < ch.end);
  if (i === -1) i = n - 1;
  const ch = CHAPTERS[i];
  const local = Math.min(1, Math.max(0, (t - ch.start) / (ch.end - ch.start)));
  return { index: i, progress: (i + local) / n };
}

/* Scrub engine tuning */
const FOLLOW_TAU = 0.11; // s — critically damped follow of the scroll target
const MAX_SPEED = 22; // film-seconds per second — a fling plays as fast-forward, never a jump cut
const MIN_STEP = 1 / 60; // don't ask the decoder for sub-frame changes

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
  const videoStateRef = useRef(videoState);
  videoStateRef.current = videoState;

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

  // The whole walkthrough is downloaded into memory first, so a seek can never stall
  // on the network mid-scroll. Stills are shown until it is ready.
  // The in-memory source must outlive the loading → ready state change; it is only
  // released when the section unmounts (revoking it earlier starves the decoder).
  const objectUrlRef = useRef('');
  useEffect(
    () => () => {
      if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = '';
    },
    [],
  );

  useEffect(() => {
    const v = videoRef.current;
    if (videoState !== 'loading' || !v) return undefined;
    const controller = new AbortController();
    const onReady = async () => {
      // iOS/iPadOS only paints seeked frames after a play() call. Finish that unlock
      // (play → pause) BEFORE the first seek: seeking an element that is still in a
      // pending "playing" state can stall the seek indefinitely in Chromium.
      try {
        await v.play();
      } catch {
        // Autoplay refused: seeking still works on desktop browsers.
      }
      v.pause();
      v.currentTime = Math.max(0, target.current);
      setVideoState('ready');
    };
    const onError = () => setVideoState('failed');
    v.addEventListener('loadeddata', onReady, { once: true });
    v.addEventListener('error', onError, { once: true });
    fetch(video.story.src, { signal: controller.signal })
      .then((r) => (r.ok ? r.blob() : Promise.reject(new Error(String(r.status)))))
      .then((blob) => {
        objectUrlRef.current = URL.createObjectURL(blob);
        v.src = objectUrlRef.current;
        v.load();
      })
      .catch((err) => {
        if (err.name !== 'AbortError') setVideoState('failed');
      });
    return () => {
      controller.abort();
      v.removeEventListener('loadeddata', onReady);
      v.removeEventListener('error', onError);
    };
  }, [videoState]);

  /*
   * Scrub engine.
   * - `shown` follows the scroll target with a frame-rate-independent critically damped
   *   follow, capped at MAX_SPEED: however fast the visitor scrolls, the film moves
   *   continuously (a fling reads as fast-forward, never a jump cut).
   * - Exactly one seek is in flight; the next is issued the moment the previous frame
   *   is decoded ('seeked'), so the decoder is never flooded and never idle.
   * - Chapter text and progress bars follow the frame actually on screen.
   * - The loop only runs while the section is in view.
   */
  useEffect(() => {
    if (videoState !== 'ready') return undefined;
    const v = videoRef.current;
    const el = root.current;
    const bars = [...el.querySelectorAll('.story__progress-bar > span')];
    const n = CHAPTERS.length;
    const duration = v.duration || Infinity;
    let raf = 0;
    let running = false;
    let last = performance.now();
    let shown = v.currentTime;
    let lastBarProgress = -1;

    /*
     * Seeking: at most one seek in flight and at most one new seek per animation
     * frame. If a seek hasn't landed within 450ms (a rare Chromium media-pipeline
     * stall under rapid seeking), the element's pipeline is reset by re-attaching the
     * in-memory source, and scrubbing resumes from the current position.
     */
    let seekStartedAt = 0;
    let recovering = false;
    let recoveries = 0;
    const recover = () => {
      recoveries += 1;
      if (recoveries > 3 || !objectUrlRef.current) {
        setVideoState('failed'); // stills take over; the page stays usable
        return;
      }
      recovering = true;
      const resume = () => {
        recovering = false;
        seekStartedAt = performance.now();
        v.currentTime = Math.min(Math.max(0, shown), duration - 0.05);
      };
      v.addEventListener('loadeddata', resume, { once: true });
      v.removeAttribute('src');
      v.load();
      v.src = objectUrlRef.current;
      v.load();
    };
    const seek = (now) => {
      if (recovering) return;
      if (!v.paused) v.pause(); // scrubbing only ever seeks a paused element
      if (v.seeking) {
        if (now - seekStartedAt > 450) recover();
        return;
      }
      if (Math.abs(v.currentTime - shown) < MIN_STEP) return;
      seekStartedAt = now;
      recoveries = 0; // the pipeline is healthy again
      v.currentTime = Math.min(Math.max(0, shown), duration - 0.05);
    };

    const paintUi = () => {
      const { index, progress } = progressAtTime(v.currentTime);
      setActive((prev) => (prev === index ? prev : index));
      if (Math.abs(progress - lastBarProgress) < 0.0005) return;
      lastBarProgress = progress;
      bars.forEach((bar, i) => {
        const fill = Math.min(1, Math.max(0, progress * n - i));
        bar.style.transform = `scaleX(${fill.toFixed(4)})`;
      });
    };

    const tick = (now) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const gap = target.current - shown;
      const eased = gap * (1 - Math.exp(-dt / FOLLOW_TAU));
      const maxStep = MAX_SPEED * dt;
      shown += Math.max(-maxStep, Math.min(maxStep, eased));
      if (Math.abs(target.current - shown) < 0.002) shown = target.current;
      seek(now);
      raf = requestAnimationFrame(tick);
    };

    // 'seeked' only updates the UI; the next seek is issued by the frame loop.
    const onSeeked = () => paintUi();
    v.addEventListener('seeked', onSeeked);

    const start = () => {
      if (running) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };
    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
    io.observe(el);
    paintUi();

    return () => {
      stop();
      io.disconnect();
      v.removeEventListener('seeked', onSeeked);
    };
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
      // Scroll only moves the target. Until the film is ready, chapters and bars follow the
      // scroll directly (stills mode); afterwards the scrub engine drives them from the frame.
      // Bars are transformed directly (no inherited CSS variable → no restyle of the subtree).
      const bars = q('.story__progress-bar > span');
      const n = CHAPTERS.length;
      ScrollTrigger.create({
        trigger: root.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate(self) {
          const { index, time } = timeAt(self.progress);
          target.current = time;
          if (videoStateRef.current === 'ready') return;
          setActive((prev) => (prev === index ? prev : index));
          bars.forEach((bar, i) => {
            const fill = Math.min(1, Math.max(0, self.progress * n - i));
            bar.style.transform = `scaleX(${fill.toFixed(4)})`;
          });
        },
      });
    },
    { scope: root },
  );

  // Scene change: a brief dip masks the hard cut in the footage, and the chapter
  // copy blurs out / sharpens in (blur bridges the crossfade so it reads as one move).
  const firstRender = useRef(true);
  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const items = q('.story__chapter');
      items.forEach((el, i) => {
        const on = i === active;
        gsap.to(el, {
          autoAlpha: on ? 1 : 0,
          y: on ? 0 : i < active ? -32 : 32,
          filter: on ? 'blur(0px)' : 'blur(8px)',
          duration: on ? 0.8 : 0.35,
          delay: on ? 0.12 : 0,
          ease: on ? 'expo.out' : 'power2.out',
          overwrite: true,
        });
      });
      if (firstRender.current) {
        firstRender.current = false;
        return;
      }
      gsap.fromTo(q('.story__dip'), { opacity: 0 }, { opacity: 0.55, duration: 0.18, ease: 'power2.out', yoyo: true, repeat: 1, overwrite: true });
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
          <div className="story__dip" aria-hidden="true" />
        </div>
        <Spotlight size={900} />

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
  const [rich, setRich] = useState(true);
  const [watching, setWatching] = useState(false);

  useEffect(() => setRich(canLoadRichMedia()), []);

  // The scroll-scrubbed film runs on every screen size and input type (the scrub encode
  // seeks in ~8ms). Stills are only used under reduced motion, Data Saver or 2G.
  const scrub = !reduced && rich;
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
