import { ArrowUpRight, CalendarDays, CalendarRange, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { business, content, routes, rovieHotel } from '../data/site';
import { services } from '../data/services';
import { amenitiesGallery, emblem, frames, photos } from '../lib/media';
import { Seo } from '../components/ui/Seo';
import { Picture } from '../components/ui/Picture';
import { Button, TextLink } from '../components/ui/Button';
import { ImageGallery } from '../components/ui/ImageGallery';
import { HoverRevealList } from '../components/ui/HoverRevealList';
import { CtaBand } from '../components/ui/CtaBand';
import { Reveal } from '../components/motion/Reveal';
import { SplitReveal } from '../components/motion/SplitReveal';
import { Parallax } from '../components/motion/Parallax';
import { Spotlight } from '../components/motion/Spotlight';
import { Divider } from '../components/motion/Divider';
import { CinematicHero } from '../components/home/CinematicHero';
import { ScrollVideoStory } from '../components/home/ScrollVideoStory';
import { AlternatingImageReveal } from '../components/home/AlternatingImageReveal';
import './Home.css';

/** "What we do / Amenities we offer": alternating chapters (right, left, full-bleed, right). */
const AMENITY_TOUR = [
  {
    id: 'tour-furnished',
    from: 'right',
    layout: 'wide',
    title: 'Furnished apartments for a comfortable stay',
    text: content.amenities.furnishedText,
    image: photos.livingRoom,
    alt: 'Living room with tufted silver armchairs, a carved coffee table and teal curtains',
    link: `${routes.amenities}#furnished-apartments`,
    linkLabel: 'See what each apartment includes',
  },
  {
    id: 'tour-terrace',
    from: 'left',
    layout: 'duo',
    title: 'Restaurants and bars at the terrace with a fitness center',
    text: content.amenities.terraceText,
    image: photos.rooftopTerrace,
    alt: 'Rooftop terrace of Rovie Estates with palms, umbrellas and the illuminated Rovie Estates sign',
    ratio: '765 / 416',
    secondary: frames.gym,
    secondaryAlt: 'Entrance to the Rovie gym with its illuminated sign',
    secondaryRatio: '4 / 3',
    link: `${routes.amenities}#restaurants-bars-and-fitness-center`,
    linkLabel: 'Explore the terrace',
  },
  {
    variant: 'immersive',
    id: 'tour-security',
    eyebrow: 'Safety and access',
    title: 'Peace of mind on every floor',
    image: photos.panoramicElevator,
    alt: 'Atrium of Rovie Estates with the panoramic elevator and wrought-iron balconies',
    list: [
      'Panoramic elevator',
      'Security-monitoring camera system',
      'Private security guard',
      'Telephone access control system',
      'Police posts opposite the building',
    ],
  },
  {
    id: 'tour-bathrooms',
    from: 'right',
    layout: 'portrait',
    title: 'Bathrooms made for slow mornings',
    text: 'Marble-look tiling, illuminated mirrors and glass showers. Selected apartments also have a jacuzzi bathtub.',
    image: photos.jacuzziBath,
    alt: 'Corner jacuzzi bathtub beneath a decorative window grille',
    ratio: '4 / 5',
    sizes: '(min-width: 1024px) 42vw, 100vw',
    link: `${routes.amenities}#gallery`,
    linkLabel: 'View the photo gallery',
  },
];

const RAIL_PHOTOS = [5, 7, 2, 8, 0, 13, 14, 1].map((i) => amenitiesGallery[i]);

export default function Home() {
  return (
    <>
      <Seo path="/" />
      <CinematicHero />

      {/* ---------- 01 · Introducing ---------- */}
      <section className="section intro" aria-labelledby="intro-title">
        <div className="wrap intro__grid">
          <Reveal className="intro__text" enter={false} exit>
            <p className="eyebrow">Introducing</p>
            <SplitReveal as="h2" id="intro-title" className="h1">
              Rovie <em>Estates</em>
            </SplitReveal>
            <Reveal className="prose intro__prose" stagger={0.12}>
              {content.home.intro.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </Reveal>
            <TextLink to={routes.about}>Find out more about us</TextLink>
          </Reveal>

          <div className="intro__media">
            <Reveal variant="clip" className="frame intro__frame-main">
              <Parallax speed={0.14}>
                <div>
                  <Picture
                    src={photos.chandelierLounge}
                    alt="Lounge with a crystal chandelier, navy armchairs and a framed painting"
                    sizes="(min-width: 1024px) 34vw, 80vw"
                  />
                </div>
              </Parallax>
            </Reveal>
            <Reveal variant="clip" delay={0.25} className="frame intro__frame-small">
              <Picture src={photos.livingDining} alt="Living and dining area with silver furniture and a marble floor" sizes="(min-width: 1024px) 24vw, 55vw" />
            </Reveal>
            <img className="intro__emblem" src={emblem} alt="" aria-hidden="true" width="210" height="210" loading="lazy" />
          </div>
        </div>
      </section>

      {/* ---------- 02 · The film ---------- */}
      <ScrollVideoStory />

      {/* ---------- 03 · What we do / Amenities we offer ---------- */}
      <section className="section amenities-tour" aria-labelledby="amenities-title">
        <div className="wrap">
          <header className="section-head section-head--split">
            <div className="stack" style={{ '--stack': '1rem' }}>
              <p className="eyebrow">{content.home.amenitiesEyebrow}</p>
              <SplitReveal as="h2" id="amenities-title" className="h2">
                {content.home.amenitiesTitle}
              </SplitReveal>
            </div>
            <Reveal as="p" className="lead">
              {content.home.amenitiesLead}
            </Reveal>
          </header>

          <AlternatingImageReveal items={AMENITY_TOUR} />

          <div className="amenities-tour__footer">
            <Divider />
            <Reveal className="amenities-tour__footer-row">
              <Link to={rovieHotel.path} className="douala-note">
                <span className="douala-note__label">Also in Douala</span>
                <span className="douala-note__text">{content.home.doualaNote}</span>
                <ArrowUpRight size={20} aria-hidden="true" />
              </Link>
              <Button to={routes.amenities} magnetic>
                View more amenities
              </Button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- 04 · Accommodation ---------- */}
      <section className="section section--alt accommodation" aria-labelledby="accommodation-title">
        <div className="wrap accommodation__grid">
          <div className="accommodation__head">
            <p className="eyebrow">Accommodation</p>
            <SplitReveal as="h2" id="accommodation-title" className="h2">
              {content.rooms.tagline}
            </SplitReveal>
            <Reveal as="p" className="lead">
              From studio-type units to bedroom apartments, every one fully furnished for a short visit or an extended stay.
            </Reveal>
            <Reveal>
              <Button to={routes.rooms} variant="dark" magnetic>
                Explore the rooms
              </Button>
            </Reveal>
          </div>
          <Reveal as="ol" role="list" className="accommodation__index" stagger={0.07}>
            {content.rooms.categories.map((c) => (
              <li key={c.label}>
                <Link to={routes.rooms} className="accommodation__row">
                  <span className="accommodation__count">{c.count}</span>
                  <span className="accommodation__label">{c.label}</span>
                  <ArrowUpRight size={20} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </Reveal>
        </div>
        <div className="accommodation__rail">
          <ImageGallery images={RAIL_PHOTOS} pattern="rail" label="Photographs of the apartments" />
        </div>
      </section>

      {/* ---------- 05 · Services ---------- */}
      <section className="section section--dark tone-dark services-preview" aria-labelledby="services-title">
        <Spotlight size={820} />
        <div className="wrap">
          <header className="section-head section-head--split">
            <div className="stack" style={{ '--stack': '1rem' }}>
              <p className="eyebrow">Other services</p>
              <SplitReveal as="h2" id="services-title" className="h2">
                Everything within the building
              </SplitReveal>
            </div>
            <Reveal className="stack" style={{ '--stack': '1rem' }}>
              <p className="lead">{content.amenities.terraceText}</p>
              <TextLink to={routes.services}>See all services</TextLink>
            </Reveal>
          </header>
          <HoverRevealList items={services} />
        </div>
      </section>

      {/* ---------- 06 · Mission ---------- */}
      <section className="section mission" aria-labelledby="mission-title">
        <div className="wrap wrap--narrow">
          <Reveal className="mission__inner" enter={false} exit>
            <p className="eyebrow">We are committed</p>
            <h2 id="mission-title" className="visually-hidden">
              Our mission statement
            </h2>
            <span className="quote-mark" aria-hidden="true">
              “
            </span>
            <SplitReveal as="p" className="statement">
              {content.mission}
            </SplitReveal>
            <div className="mission__foot">
              <span className="mission__label">Our mission statement</span>
              <TextLink to={`${routes.about}#mission`}>About us</TextLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- 07 · Offers ---------- */}
      <section className="section section--tight offers-preview" aria-labelledby="offers-title">
        <div className="wrap offers-preview__grid">
          <div className="offers-preview__head">
            <p className="eyebrow">Offers</p>
            <SplitReveal as="h2" id="offers-title" className="h2">
              Reside without worrying about your budget
            </SplitReveal>
            <Reveal as="p" className="lead">
              ROVIE ESTATES promises to be transparent with our clients. Ask our staff for the current rate for any room type.
            </Reveal>
          </div>
          <Reveal className="offers-preview__cards" stagger={0.1}>
            <Link to={routes.offers} className="offer-card">
              <span className="chip-icon">
                <CalendarDays size={22} strokeWidth={1.6} aria-hidden="true" />
              </span>
              <span className="offer-card__title">Short stays</span>
              <span className="offer-card__text">A few nights in Buea, in a fully furnished apartment.</span>
              <span className="offer-card__link">
                View offers <ArrowUpRight size={16} aria-hidden="true" />
              </span>
            </Link>
            <Link to={routes.offers} className="offer-card">
              <span className="chip-icon">
                <CalendarRange size={22} strokeWidth={1.6} aria-hidden="true" />
              </span>
              <span className="offer-card__title">Extended stays</span>
              <span className="offer-card__text">Stay over an extended period with everything you need for convenient living.</span>
              <span className="offer-card__link">
                View offers <ArrowUpRight size={16} aria-hidden="true" />
              </span>
            </Link>
          </Reveal>
        </div>
        <div className="wrap offers-preview__call">
          <Divider />
          <Reveal className="offers-preview__call-row">
            <p>Rates for every room type are shared on request.</p>
            <Button href={business.phone.href} variant="ghost" iconStart={Phone}>
              Call {business.phone.display}
            </Button>
          </Reveal>
        </div>
      </section>

      <CtaBand image={photos.goldSofaLounge} />
    </>
  );
}
