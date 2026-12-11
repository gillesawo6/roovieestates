import { Mail, Phone } from 'lucide-react';
import { business, content, routes } from '../../data/site';
import { photos } from '../../lib/media';
import { Picture } from './Picture';
import { Button, TextLink } from './Button';
import { Parallax } from '../motion/Parallax';
import { SplitReveal } from '../motion/SplitReveal';
import { Reveal } from '../motion/Reveal';
import { Spotlight } from '../motion/Spotlight';

/** "Book a Room Today!" — the closing call to action used across the existing site. */
export function CtaBand({ image = photos.goldSofaLounge, imageAlt = '', title = content.bookCta.title, text = content.bookCta.text }) {
  return (
    <section className="cta-band tone-dark" aria-labelledby="cta-title">
      <Parallax speed={0.16} className="cta-band__media" aria-hidden="true">
        <div>
          <Picture src={image} alt={imageAlt} sizes="100vw" />
        </div>
      </Parallax>
      <div className="cta-band__shade" aria-hidden="true" />
      <Spotlight size={820} />
      <div className="wrap cta-band__inner">
        <div className="cta-band__copy">
          <SplitReveal as="h2" id="cta-title" className="h1 on-media">
            {title}
          </SplitReveal>
        </div>
        <Reveal className="cta-band__panel glass" delay={0.15}>
          <p>{text}</p>
          <div className="cta-band__actions">
            <Button href={business.phone.href} iconStart={Phone} magnetic>
              Call {business.phone.display}
            </Button>
            <Button to={routes.contact} variant="glass" iconStart={Mail}>
              Send an enquiry
            </Button>
          </div>
          <TextLink to={routes.location}>View map &amp; directions</TextLink>
        </Reveal>
      </div>
    </section>
  );
}
