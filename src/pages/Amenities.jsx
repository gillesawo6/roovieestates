import {
  AirVent,
  ArrowUpDown,
  ArrowUpRight,
  Cctv,
  Dumbbell,
  Flower2,
  Martini,
  Microwave,
  PhoneCall,
  Refrigerator,
  ShieldCheck,
  Siren,
  Sofa,
  Tv,
  UtensilsCrossed,
  Waves,
  Wifi,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { content, routes, rovieHotel } from '../data/site';
import { amenitiesGallery, frames, photos } from '../lib/media';
import { Seo } from '../components/ui/Seo';
import { PageHero } from '../components/ui/PageHero';
import { Picture } from '../components/ui/Picture';
import { Button } from '../components/ui/Button';
import { ImageGallery } from '../components/ui/ImageGallery';
import { CtaBand } from '../components/ui/CtaBand';
import { Reveal } from '../components/motion/Reveal';
import { SplitReveal } from '../components/motion/SplitReveal';
import { Parallax } from '../components/motion/Parallax';
import './pages.css';

const IN_ROOM_ICONS = [Tv, AirVent, Refrigerator, Microwave, UtensilsCrossed, Sofa];
const OTHER_ICONS = [Wifi, Waves, Dumbbell, Martini, Cctv, Siren, ShieldCheck, PhoneCall, ArrowUpDown, Flower2];

export default function Amenities() {
  return (
    <>
      <Seo title="Amenities" path={routes.amenities} />
      <PageHero
        title={
          <>
            State-of-the-art <em>amenities</em>
          </>
        }
        tagline={content.amenities.tagline}
        image={photos.livingDiningSuite}
        imageAlt="Living and dining suite with silver tufted furniture and a round marble table"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Amenities' }]}
      />

      <section className="section section--tight" aria-label="Introduction">
        <div className="wrap wrap--narrow">
          <SplitReveal as="p" className="statement">
            {content.amenities.intro}
          </SplitReveal>
        </div>
      </section>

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
            <Reveal as="ul" role="list" className="feature-list" stagger={0.06}>
              {content.amenities.inRoom.map((item, i) => {
                const Icon = IN_ROOM_ICONS[i];
                return (
                  <li key={item}>
                    <span className="chip-icon">
                      <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                );
              })}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Restaurants, bars and fitness (anchor kept from the existing site) */}
      <section id="restaurants-bars-and-fitness-center" className="section section--dark tone-dark" aria-labelledby="terrace-title">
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
            <p className="eyebrow">On the terrace</p>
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

      {/* All amenities */}
      <section className="section" aria-labelledby="other-title">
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
          <Reveal as="ul" role="list" className="feature-list" stagger={0.05}>
            {content.amenities.other.map((item, i) => {
              const Icon = OTHER_ICONS[i];
              return (
                <li key={item}>
                  <span className="chip-icon">
                    <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  {item}
                </li>
              );
            })}
          </Reveal>
        </div>
      </section>

      {/* Gallery (the existing site's 15 photographs) */}
      <section id="gallery" className="section section--alt" aria-labelledby="gallery-title">
        <div className="wrap">
          <div className="section-head section-head--split">
            <div className="stack" style={{ '--stack': '1rem' }}>
              <p className="eyebrow">Photo gallery</p>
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
