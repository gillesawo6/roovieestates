import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { content, routes, rovieHotel } from '../data/site';
import { amenitiesGallery, frames, photos } from '../lib/media';
import { Seo } from '../components/ui/Seo';
import { PageHero } from '../components/ui/PageHero';
import { Picture } from '../components/ui/Picture';
import { Button } from '../components/ui/Button';
import { ImageGallery } from '../components/ui/ImageGallery';
import { SectionNav } from '../components/ui/SectionNav';
import { CtaBand } from '../components/ui/CtaBand';
import { Reveal } from '../components/motion/Reveal';
import { SplitReveal } from '../components/motion/SplitReveal';
import { Parallax } from '../components/motion/Parallax';
import { Spotlight } from '../components/motion/Spotlight';
import './pages.css';

/**
 * The ten "other amenities" from the existing page, grouped into two chapters.
 * Every item is kept verbatim; only the order and grouping are editorial.
 */
const [WIFI, POOL, GYM, ROOFTOP, CCTV, POLICE, GUARD, PHONE, ELEVATOR, SPA] = content.amenities.other;
const CHAPTERS = [
  {
    id: 'comfort',
    title: 'Comfort and leisure',
    items: [WIFI, POOL, GYM, ROOFTOP, SPA],
    image: frames.poolNight,
    alt: 'Swimming pool lit in violet at night',
  },
  {
    id: 'safety',
    title: 'Safety and access',
    items: [CCTV, POLICE, GUARD, PHONE, ELEVATOR],
    image: photos.panoramicElevator,
    alt: 'Atrium with the panoramic elevator and wrought-iron balconies',
  },
];

const SECTIONS = [
  { id: 'furnished-apartments', label: 'In every apartment' },
  { id: 'restaurants-bars-and-fitness-center', label: 'Terrace & fitness' },
  { id: 'in-the-building', label: 'In the building' },
  { id: 'gallery', label: 'Gallery' },
];

function AmenityChapters() {
  const [active, setActive] = useState(0);
  const refs = useRef([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number(e.target.dataset.index));
        });
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  let n = 0;
  return (
    <div className="amenity-chapters">
      <div className="amenity-chapters__media frame" aria-hidden="true">
        {CHAPTERS.map((c, i) => (
          <Picture key={c.id} src={c.image} alt="" sizes="(min-width: 900px) 40vw, 100vw" className={i === active ? 'is-active' : ''} />
        ))}
      </div>
      <div className="amenity-chapters__body">
        {CHAPTERS.map((c, i) => (
          <section
            key={c.id}
            ref={(el) => (refs.current[i] = el)}
            data-index={i}
            className={`amenity-chapter ${i === active ? 'is-active' : ''}`}
            aria-labelledby={`chapter-${c.id}`}
          >
            <Reveal variant="clip" className="frame amenity-chapter__inline">
              <Picture src={c.image} alt={c.alt} sizes="100vw" />
            </Reveal>
            <h3 id={`chapter-${c.id}`} className="h3">
              {c.title}
            </h3>
            <Reveal as="ol" role="list" className="amenity-chapter__list" stagger={0.06}>
              {c.items.map((item) => {
                n += 1;
                return (
                  <li key={item}>
                    <span className="amenity-chapter__num" aria-hidden="true">
                      {String(n).padStart(2, '0')}
                    </span>
                    <span>{item}</span>
                  </li>
                );
              })}
            </Reveal>
          </section>
        ))}
      </div>
    </div>
  );
}

export default function Amenities() {
  return (
    <>
      <Seo title="Amenities" path={routes.amenities} />
      <PageHero
        title={
          <>
            Amenities for modern <em>living</em>
          </>
        }
        tagline={content.amenities.tagline}
        image={photos.livingDiningSuite}
        imageAlt="Living and dining suite with silver tufted furniture and a round marble table"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Amenities' }]}
      />

      <section className="section section--tight" aria-label="Introduction">
        <div className="wrap wrap--narrow">
          <Reveal enter={false} exit>
            <SplitReveal as="p" className="statement">
              {content.amenities.intro}
            </SplitReveal>
          </Reveal>
        </div>
      </section>

      <SectionNav sections={SECTIONS} label="Amenities sections" />

      {/* Furnished apartments (anchor kept from the existing site) */}
      <section id="furnished-apartments" className="section section--alt" aria-labelledby="furnished-title">
        <div className="wrap feature-split">
          <Reveal variant="clip" className="frame feature-split__media">
            <Parallax speed={0.1}>
              <div>
                <Picture src={photos.loungeMarbleFloor} alt="Bright lounge with a marble floor, TV console and dining table" sizes="(min-width: 900px) 40vw, 100vw" />
              </div>
            </Parallax>
          </Reveal>
          <div className="feature-split__body">
            <p className="eyebrow">In every apartment</p>
            <SplitReveal as="h2" id="furnished-title" className="h2">
              {content.amenities.furnishedTitle}
            </SplitReveal>
            <Reveal as="p" className="lead">
              {content.amenities.furnishing}
            </Reveal>
            <p className="word-list__label">Our rooms mostly have</p>
            <Reveal as="ul" role="list" className="word-list" stagger={0.05}>
              {content.amenities.inRoom.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Restaurants, bars and fitness (anchor kept from the existing site) */}
      <section id="restaurants-bars-and-fitness-center" className="section section--dark tone-dark" aria-labelledby="terrace-title">
        <Spotlight />
        <div className="wrap terrace">
          <div className="terrace__media">
            <Reveal variant="clip" className="frame terrace__main">
              <Picture
                src={photos.rooftopTerrace}
                alt="Rooftop terrace with palms, umbrellas and the illuminated Rovie Estates sign"
                sizes="(min-width: 900px) 56vw, 100vw"
              />
            </Reveal>
            <Reveal variant="clip" delay={0.3} className="frame terrace__inset">
              <Picture src={frames.gym} alt="Entrance to the Rovie gym" sizes="(min-width: 900px) 24vw, 42vw" />
            </Reveal>
          </div>
          <div className="terrace__text">
            <SplitReveal as="h2" id="terrace-title" className="h2">
              {content.amenities.terraceTitle}
            </SplitReveal>
            <Reveal as="p" className="lead">
              {content.amenities.terraceText}
            </Reveal>
            <Reveal>
              <Button to={routes.services} variant="glass">
                See our other services
              </Button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* All other amenities, as two chapters */}
      <section id="in-the-building" className="section" aria-labelledby="other-title">
        <div className="wrap">
          <div className="section-head section-head--split">
            <div className="stack" style={{ '--stack': '1rem' }}>
              <p className="eyebrow">In the building</p>
              <SplitReveal as="h2" id="other-title" className="h2">
                Our other amenities include the following
              </SplitReveal>
            </div>
            <Reveal className="stack">
              <p className="lead">{content.home.doualaNote}</p>
              <Link to={rovieHotel.path} className="text-link">
                <span className="text-link__label">Rovie Hotel, Ndogpassi</span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
          <AmenityChapters />
        </div>
      </section>

      {/* Gallery (the existing site's 15 photographs) */}
      <section id="gallery" className="section section--alt" aria-labelledby="gallery-title">
        <div className="wrap">
          <div className="section-head section-head--split">
            <div className="stack" style={{ '--stack': '1rem' }}>
              <SplitReveal as="h2" id="gallery-title" className="h2">
                Inside Rovie Estates
              </SplitReveal>
            </div>
            <Reveal as="p" className="lead">
              Fifteen photographs of our lounges, dining rooms, bathrooms and kitchens. Select any photo to view it larger.
            </Reveal>
          </div>
          <ImageGallery images={amenitiesGallery} label="Photo gallery of Rovie Estates" />
        </div>
      </section>

      <CtaBand image={photos.panoramicElevator} />
    </>
  );
}
