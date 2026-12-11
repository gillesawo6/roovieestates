import { CalendarDays, CalendarRange, Phone } from 'lucide-react';
import { business, content, routes } from '../data/site';
import { photos } from '../lib/media';
import { Seo } from '../components/ui/Seo';
import { PageHero } from '../components/ui/PageHero';
import { Button, TextLink } from '../components/ui/Button';
import { CtaBand } from '../components/ui/CtaBand';
import { Reveal } from '../components/motion/Reveal';
import { SplitReveal } from '../components/motion/SplitReveal';
import './pages.css';

/*
 * The existing Offers page lists no prices yet ("Prices here…").
 * Rates are therefore shown as "on request" — never invented. Add real rates
 * to each category below when the business publishes them.
 */
export default function Offers() {
  return (
    <>
      <Seo title="Offers" path={routes.offers} />
      <PageHero
        size="short"
        title={
          <>
            Offers &amp; <em>rates</em>
          </>
        }
        tagline={content.offers.tagline}
        image={photos.diningRoom}
        imageAlt="Dining room with a round table and upholstered chairs"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Offers' }]}
      />

      <section className="section" aria-labelledby="offers-regular">
        <div className="wrap">
          <div className="section-head section-head--split">
            <div className="stack" style={{ '--stack': '1rem' }}>
              <p className="eyebrow">Regular offers</p>
              <SplitReveal as="h2" id="offers-regular" className="h2">
                Transparent rates for every room type
              </SplitReveal>
            </div>
            <Reveal as="p" className="lead">
              {content.offers.intro}
            </Reveal>
          </div>

          <Reveal as="ol" role="list" className="room-index" stagger={0.08}>
            {content.rooms.categories.map((c) => (
              <li key={c.label} className="room-index__item">
                <span className="room-index__count">{c.count}</span>
                <div>
                  <h3 className="room-index__label">{c.label}</h3>
                  <p className="room-index__note">Rate on request. Call or message us with your dates.</p>
                </div>
                <TextLink to={`${routes.contact}?enquiry=${encodeURIComponent(`Rates for ${c.label}`)}`} aria-label={`Ask about rates for ${c.label.toLowerCase()}`}>
                  Ask about this rate
                </TextLink>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="offers-stays">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Short or long-term</p>
            <SplitReveal as="h2" id="offers-stays" className="h2">
              Stay briefly or over an extended period
            </SplitReveal>
          </div>
          <div className="stay-types">
            <Reveal className="panel stay-type">
              <span className="chip-icon">
                <CalendarDays size={22} strokeWidth={1.6} aria-hidden="true" />
              </span>
              <h3 className="h3">Short stays</h3>
              <p>Visiting Buea for a few nights? Tell us your dates and room preference and our staff will confirm availability and the rate.</p>
              <Button href={business.phone.href} variant="dark" iconStart={Phone}>
                Call {business.phone.display}
              </Button>
            </Reveal>
            <Reveal className="panel stay-type" delay={0.12}>
              <span className="chip-icon">
                <CalendarRange size={22} strokeWidth={1.6} aria-hidden="true" />
              </span>
              <h3 className="h3">Extended stays</h3>
              <p>Planning a longer stay? Our fully furnished apartments are made for living, not just sleeping. Ask us about longer bookings.</p>
              <Button to={`${routes.contact}?enquiry=${encodeURIComponent('Extended stay')}`} variant="ghost">
                Send an enquiry
              </Button>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand image={photos.goldSofaLounge} />
    </>
  );
}
