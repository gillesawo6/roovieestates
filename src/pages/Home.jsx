import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { business, content, routes, rovieHotel } from '../data/site';
import { amenitiesGallery, emblem, frames, photos } from '../lib/media';
import { Seo } from '../components/ui/Seo';
import { Picture } from '../components/ui/Picture';
import { Button, TextLink } from '../components/ui/Button';
import { ImageGallery } from '../components/ui/ImageGallery';
import { CtaBand } from '../components/ui/CtaBand';
import { Reveal } from '../components/motion/Reveal';
import { SplitReveal } from '../components/motion/SplitReveal';
import { Parallax } from '../components/motion/Parallax';
import { CinematicHero } from '../components/home/CinematicHero';
import { ScrollVideoStory } from '../components/home/ScrollVideoStory';
import { AlternatingImageReveal } from '../components/home/AlternatingImageReveal';
import './Home.css';

const AMENITY_TOUR = [
  {
    id: 'tour-furnished',
    from: 'right',
    layout: 'wide',
    eyebrow: 'Furnished apartments',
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
    eyebrow: 'Restaurants, bars & fitness',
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
    eyebrow: 'Bathrooms',
    title: 'Bathrooms made for slow mornings',
    text: 'Marble-look tiling, illuminated mirrors, glass showers and — in selected apartments — a jacuzzi bathtub.',
    image: photos.jacuzziBath,
    alt: 'Corner jacuzzi bathtub beneath a decorative window grille',
    ratio: '4 / 5',
    sizes: '(min-width: 1024px) 42vw, 100vw',
    link: `${routes.amenities}#gallery`,
    linkLabel: 'View the photo gallery',
  },
  {
    id: 'tour-wellness',
    from: 'left',
    layout: 'pair',
    eyebrow: 'Pool, spa & gym',
    title: 'A swimming pool, a spa and a gym under one roof',
    text: 'With various establishments and amenities in the building, our residents don’t have to walk far to get what they need.',
    image: photos.pool,
    alt: 'Jacuzzi pool scattered with pink balloons',
    ratio: '4 / 3',
    sizes: '(min-width: 1024px) 28vw, 50vw',
    secondary: photos.spa,
    secondaryAlt: 'Guests relaxing during a spa treatment',
    secondaryRatio: '4 / 3',
    link: routes.services,
    linkLabel: 'Discover our other services',
  },
];

const RAIL_PHOTOS = [5, 7, 2, 8, 0, 13, 14, 1].map((i) => amenitiesGallery[i]);

export default function Home() {
  return (
    <>
      <Seo path="/" />
      <CinematicHero />

      {/* ---------- Introducing ---------- */}
      <section className="section intro" aria-labelledby="intro-title">
        <div className="wrap intro__grid">
          <div className="intro__text">
            <p className="eyebrow">Introducing</p>
            <SplitReveal as="h2" id="intro-title" className="h1">
              Rovie <em>Estates</em>
            </SplitReveal>
            <Reveal className="prose intro__prose" stagger={0.12}>
              {content.home.intro.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </Reveal>
            <Reveal as="dl" className="intro__facts" stagger={0.08}>
              {content.rooms.categories.slice(1).map((c) => (
                <div key={c.label}>
                  <dt className="numeral">{c.count}</dt>
                  <dd>{c.label}</dd>
                </div>
              ))}
            </Reveal>
            <Reveal delay={0.2}>
              <TextLink to={routes.rooms}>Choose your room</TextLink>
            </Reveal>
          </div>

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

      {/* ---------- Scroll-driven property film ---------- */}
      <ScrollVideoStory />

      {/* ---------- What we do / Amenities we offer ---------- */}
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

          <Reveal className="amenities-tour__footer">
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
      </section>

      {/* ---------- Inside the apartments ---------- */}
      <section className="section section--alt inside" aria-labelledby="inside-title">
        <div className="wrap section-head section-head--split inside__head">
          <div className="stack" style={{ '--stack': '1rem' }}>
            <p className="eyebrow">Inside the apartments</p>
            <SplitReveal as="h2" id="inside-title" className="h2">
              Marble floors, chandeliers and room to breathe
            </SplitReveal>
          </div>
          <Reveal className="inside__side">
            <p className="lead">Photographs from our apartments. Select one to view it larger.</p>
            <TextLink to={`${routes.amenities}#gallery`}>Open the full gallery</TextLink>
          </Reveal>
        </div>
        <ImageGallery images={RAIL_PHOTOS} pattern="rail" label="Photographs of the apartments" />
      </section>

      {/* ---------- Mission ---------- */}
      <section className="section mission" aria-labelledby="mission-title">
        <div className="wrap wrap--narrow mission__inner">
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
          <Reveal className="mission__foot">
            <span className="mission__label">Our mission statement</span>
            <TextLink to={`${routes.about}#mission`}>About us</TextLink>
          </Reveal>
        </div>
      </section>

      {/* ---------- Get in touch ---------- */}
      <section className="section section--tight contact-teaser" aria-labelledby="contact-title">
        <div className="wrap split">
          <div className="contact-teaser__text">
            <p className="eyebrow">Get in touch</p>
            <SplitReveal as="h2" id="contact-title" className="h2">
              Contact details
            </SplitReveal>
            <Reveal as="ul" role="list" className="contact-list" stagger={0.08}>
              <li>
                <span className="chip-icon">
                  <MapPin size={20} aria-hidden="true" />
                </span>
                <div>
                  <span className="contact-list__label">Address</span>
                  <Link to={routes.location}>
                    {business.address.street}, {business.address.landmark}, {business.address.locality},{' '}
                    {business.address.region}
                  </Link>
                </div>
              </li>
              <li>
                <span className="chip-icon">
                  <Phone size={20} aria-hidden="true" />
                </span>
                <div>
                  <span className="contact-list__label">Phone</span>
                  <a href={business.phone.href}>{business.phone.display}</a>
                </div>
              </li>
              <li>
                <span className="chip-icon">
                  <Mail size={20} aria-hidden="true" />
                </span>
                <div>
                  <span className="contact-list__label">Email address</span>
                  <a href={business.email.href}>{business.email.display}</a>
                </div>
              </li>
            </Reveal>
            <Reveal className="contact-teaser__actions">
              <Button to={routes.location} variant="dark" icon={MapPin}>
                View map &amp; directions
              </Button>
              <Button to={routes.contact} variant="ghost">
                Send us a message
              </Button>
            </Reveal>
          </div>
          <Reveal variant="clip" className="frame contact-teaser__media">
            <Parallax speed={0.12}>
              <div>
                <Picture
                  src={photos.exterior}
                  alt="Rovie Estates building with its rooftop terrace, behind Police Molyko in Buea"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  imgStyle={{ objectPosition: '45% 50%' }}
                />
              </div>
            </Parallax>
          </Reveal>
        </div>
      </section>

      <CtaBand image={photos.goldSofaLounge} />
    </>
  );
}
