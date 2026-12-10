import { Link, useSearchParams } from 'react-router-dom';
import { Mail, MapPin, Navigation, Phone } from 'lucide-react';
import { business, content, routes, rovieHotel } from '../data/site';
import { photos } from '../lib/media';
import { Seo } from '../components/ui/Seo';
import { PageHero } from '../components/ui/PageHero';
import { Button } from '../components/ui/Button';
import { ContactForm } from '../components/forms/ContactForm';
import { Reveal } from '../components/motion/Reveal';
import { SplitReveal } from '../components/motion/SplitReveal';
import './pages.css';

export default function Contact() {
  const [params] = useSearchParams();
  const enquiry = params.get('enquiry');
  const initialMessage = enquiry ? `Hello, I would like to ask about: ${enquiry.slice(0, 120)}.\n\n` : '';

  return (
    <>
      <Seo title="Contact Us" path={routes.contact} />
      <PageHero
        size="short"
        title={
          <>
            Contact <em>us</em>
          </>
        }
        tagline="Questions about our amenities or room availability? We are all ears."
        image={photos.loungeBlueSofa}
        imageAlt="Living room with a navy sofa, orange accent chairs and a marble floor"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]}
      />

      <section className="section" aria-labelledby="contact-form-title">
        <div className="wrap contact-layout">
          <Reveal className="contact-layout__form panel">
            <p className="eyebrow">Contact us form</p>
            <h2 id="contact-form-title" className="h2" style={{ margin: '0.75rem 0 0.75rem' }}>
              Send us a message
            </h2>
            <p className="muted" style={{ marginBottom: '2rem', maxWidth: '36rem' }}>
              {content.contact.intro}
            </p>
            <ContactForm initialMessage={initialMessage} />
          </Reveal>

          <aside className="contact-layout__aside" aria-label="Contact details">
            <div className="stack" style={{ '--stack': '1rem' }}>
              <p className="eyebrow">Get in touch</p>
              <SplitReveal as="h2" className="h3">
                Contact details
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
                    {business.address.street}
                    <br />
                    {business.address.landmark}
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
            <Reveal className="stack" style={{ '--stack': '0.75rem' }}>
              <Button to={routes.location} variant="dark" icon={MapPin} block>
                View map &amp; directions
              </Button>
              <Button href={business.directionsUrl} variant="ghost" iconStart={Navigation} block>
                Open in Google Maps
              </Button>
            </Reveal>
            <Reveal className="panel" style={{ padding: '1.25rem 1.4rem' }}>
              <p className="contact-list__label">Rovie Hotel, Douala</p>
              <p className="small muted" style={{ margin: '0.35rem 0 0.5rem' }}>
                Our separate property in Ndogpassi, near Douala Airport.
              </p>
              <p className="small">
                <a className="inline-link" href={rovieHotel.phone.href}>
                  {rovieHotel.phone.display}
                </a>{' '}
                ·{' '}
                <Link className="inline-link" to={rovieHotel.path}>
                  About Rovie Hotel
                </Link>
              </p>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}
