import { ArrowLeft, MapPin, Phone } from 'lucide-react';
import { business, routes, rovieHotel } from '../data/site';
import { emblem } from '../lib/media';
import { Seo } from '../components/ui/Seo';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Button, TextLink } from '../components/ui/Button';
import { Reveal } from '../components/motion/Reveal';
import { SplitReveal } from '../components/motion/SplitReveal';
import { Spotlight } from '../components/motion/Spotlight';
import './pages.css';

/*
 * Rovie Hotel is a separate property in Douala. Its identity is kept apart
 * from the Buea estate: no Buea photographs or facilities are shown here.
 * The existing page has no photographs yet ("Insert photos here..").
 */
export default function RovieHotel() {
  return (
    <>
      <Seo
        title="Rovie Hotel Ndogpassi near Douala Airport"
        description="Rovie Hotel in Ndogpassi Village, Douala, near Douala Airport. Residential services offered alongside ROVIE ESTATES in Buea. Call +237 650 30 12 10."
        path={routes.rovieHotel}
      />
      <section className="type-hero tone-dark" aria-labelledby="rh-title">
        <Spotlight />
        <img className="type-hero__emblem" src={emblem} alt="" aria-hidden="true" width="210" height="210" />
        <div className="wrap page-hero__inner">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Rovie Hotel Ndogpassi near Douala Airport' }]} />
          <p className="eyebrow" style={{ color: 'var(--gold)' }}>
            Our property in Douala
          </p>
          <SplitReveal as="h1" id="rh-title" trigger="load" delay={0.15} className="h1 on-media page-hero__title">
            Rovie Hotel, <em>Ndogpassi</em>
          </SplitReveal>
          <p className="page-hero__tagline">Near Douala Airport · {rovieHotel.area}</p>
          <div className="page-hero__extra">
            <Button href={rovieHotel.phone.href} iconStart={Phone} magnetic>
              Call {rovieHotel.phone.display}
            </Button>
            <Button href={rovieHotel.areaMapUrl} variant="glass" iconStart={MapPin}>
              See the area
            </Button>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="rh-about">
        <div className="wrap editorial">
          <div className="editorial__head">
            <p className="eyebrow">Two addresses</p>
            <SplitReveal as="h2" id="rh-about" className="h2">
              Residential services in Douala, too
            </SplitReveal>
          </div>
          <div className="editorial__body">
            <Reveal as="p" className="lead">
              We also offer residential services in the Rovie Hotel, Ndogpassi Village, Douala, Cameroon, convenient for travellers
              arriving at or leaving from Douala Airport.
            </Reveal>
            <Reveal className="pillars" style={{ gridTemplateColumns: '1fr 1fr' }}>
              <div className="pillar">
                <p className="pillar__label">Rovie Hotel · Douala</p>
                <p className="muted">{rovieHotel.area}</p>
                <p>
                  Rovie Hotel Contact Number:{' '}
                  <a className="inline-link" href={rovieHotel.phone.href}>
                    {rovieHotel.phone.display}
                  </a>
                </p>
              </div>
              <div className="pillar">
                <p className="pillar__label">Rovie Estates · Buea</p>
                <p className="muted">
                  {business.address.street}, {business.address.landmark}, {business.address.locality}
                </p>
                <p>
                  <a className="inline-link" href={business.phone.href}>
                    {business.phone.display}
                  </a>
                </p>
              </div>
            </Reveal>
            <Reveal>
              <TextLink to="/" icon={ArrowLeft}>
                Back to Rovie Estates, Buea
              </TextLink>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
