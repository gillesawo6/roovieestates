import { content, routes } from '../data/site';
import { amenitiesGallery, photos } from '../lib/media';
import { Seo } from '../components/ui/Seo';
import { PageHero } from '../components/ui/PageHero';
import { Picture } from '../components/ui/Picture';
import { Button, TextLink } from '../components/ui/Button';
import { ImageGallery } from '../components/ui/ImageGallery';
import { SectionNav } from '../components/ui/SectionNav';
import { CtaBand } from '../components/ui/CtaBand';
import { Reveal } from '../components/motion/Reveal';
import { SplitReveal } from '../components/motion/SplitReveal';
import { Parallax } from '../components/motion/Parallax';
import './pages.css';

const SECTIONS = [
  { id: 'room-types', label: 'Room types' },
  { id: 'in-the-apartments', label: 'In the apartments' },
  { id: 'room-gallery', label: 'Gallery' },
];
const ROOM_PHOTOS = [0, 2, 7, 8, 13, 9, 11, 10, 4, 14].map((i) => amenitiesGallery[i]);

export default function Rooms() {
  return (
    <>
      <Seo title="Rooms" path={routes.rooms} />
      <PageHero
        title={
          <>
            Rooms &amp; <em>apartments</em>
          </>
        }
        tagline={content.rooms.tagline}
        image={photos.goldSofaLounge}
        imageAlt="Apartment lounge with gold-framed sofas, a TV wall and a carved coffee table"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Rooms' }]}
      />

      <SectionNav sections={SECTIONS} label="Rooms sections" />

      {/* Intro + room categories */}
      <section id="room-types" className="section" aria-labelledby="rooms-choose">
        <div className="wrap">
          <div className="section-head section-head--split">
            <div className="stack" style={{ '--stack': '1rem' }}>
              <p className="eyebrow">Our rooms</p>
              <SplitReveal as="h2" id="rooms-choose" className="h2">
                The rooms we have for you to choose from
              </SplitReveal>
            </div>
            <Reveal as="p" className="lead">
              {content.rooms.intro}
            </Reveal>
          </div>

          <Reveal as="ol" role="list" className="room-index" stagger={0.08}>
            {content.rooms.categories.map((c) => (
              <li key={c.label} className="room-index__item">
                <span className="room-index__count">{c.count}</span>
                <div>
                  <h3 className="room-index__label">{c.label}</h3>
                  <p className="room-index__note">Fully furnished, for short or long-term stays</p>
                </div>
                <TextLink to={`${routes.contact}?enquiry=${encodeURIComponent(c.label)}`} aria-label={`Enquire about ${c.label.toLowerCase()}`}>
                  Enquire
                </TextLink>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* In the apartments */}
      <section id="in-the-apartments" className="section section--alt" aria-labelledby="rooms-included">
        <div className="wrap feature-split">
          <Reveal variant="clip" className="frame feature-split__media">
            <Parallax speed={0.1}>
              <div>
                <Picture src={photos.livingDiningSuite} alt="Living and dining suite with silver tufted furniture" sizes="(min-width: 900px) 40vw, 100vw" />
              </div>
            </Parallax>
          </Reveal>
          <div className="feature-split__body">
            <p className="eyebrow">In the apartments</p>
            <SplitReveal as="h2" id="rooms-included" className="h2">
              Everything you need for convenient living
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
            <Reveal>
              <Button to={routes.amenities} variant="ghost">
                See all amenities
              </Button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="room-gallery" className="section" aria-labelledby="rooms-gallery">
        <div className="wrap">
          <div className="section-head section-head--split">
            <div className="stack" style={{ '--stack': '1rem' }}>
              <p className="eyebrow">Inside the rooms</p>
              <SplitReveal as="h2" id="rooms-gallery" className="h2">
                A closer look
              </SplitReveal>
            </div>
            <Reveal as="p" className="lead">
              Living rooms, dining areas, kitchens and bathrooms from our apartments. Select a photo to view it larger.
            </Reveal>
          </div>
          <ImageGallery images={ROOM_PHOTOS} label="Photographs of the rooms" />
        </div>
      </section>

      <CtaBand image={photos.chandelierLounge} />
    </>
  );
}
