import { Mail, MapPin, Navigation, Phone } from 'lucide-react';
import { business, content, routes } from '../data/site';
import { photos } from '../lib/media';
import { Seo } from '../components/ui/Seo';
import { PageHero } from '../components/ui/PageHero';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/motion/Reveal';
import { SplitReveal } from '../components/motion/SplitReveal';
import './pages.css';

export default function Location() {
  return (
    <>
      <Seo title="Our Location" path={routes.location} />
      <PageHero
        size="short"
        title={
          <>
            Our <em>location</em>
          </>
        }
        tagline={content.location.intro}
        image={photos.exterior}
        imageAlt="The Rovie Estates building behind Police Molyko, Buea"
        imagePosition="50% 40%"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Our Location' }]}
      />

      <section className="section" aria-labelledby="location-title">
        <div className="wrap contact-layout">
          <Reveal className="contact-layout__form">
            <div className="map-frame">
              <iframe
                src={business.mapEmbed}
                title="Map showing Rovie Estates, 5050 Rovie Street, behind Police Molyko, Buea"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
          <aside className="contact-layout__aside" aria-labelledby="location-title">
            <div className="stack" style={{ '--stack': '1rem' }}>
              <p className="eyebrow">Visit us</p>
              <SplitReveal as="h2" id="location-title" className="h2">
                Behind Police Molyko, Buea
              </SplitReveal>
            </div>
            <Reveal as="ul" role="list" className="contact-list" stagger={0.08}>
              <li>
                <span className="chip-icon">
                  <MapPin size={20} aria-hidden="true" />
                </span>
                <div>
                  <span className="contact-list__label">Address</span>
                  <address style={{ fontStyle: 'normal' }}>
                    {business.address.street}, {business.address.landmark}
                    <br />
                    {business.address.locality}, {business.address.region}
                  </address>
                </div>
              </li>
              <li>
                <span className="chip-icon">
                  <Phone size={20} aria-hidden="true" />
                </span>
                <div>
                  <span className="contact-list__label">Call us for directions</span>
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
            <Reveal className="stack" style={{ '--stack': '0.75rem' }}>
              <Button href={business.directionsUrl} iconStart={Navigation} block magnetic>
                Get directions
              </Button>
              <Button to={routes.contact} variant="ghost" block>
                Send us a message
              </Button>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}
