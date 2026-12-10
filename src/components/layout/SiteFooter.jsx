import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { business, content, fullNav, rovieHotel, routes } from '../../data/site';
import { emblem, logoTransparent } from '../../lib/media';
import facebookIcon from '../../assets/brand/social-facebook.png';
import xIcon from '../../assets/brand/social-x.png';
import { Button } from '../ui/Button';
import { SplitReveal } from '../motion/SplitReveal';
import './SiteFooter.css';

const SOCIAL_ICONS = { Facebook: facebookIcon, Twitter: xIcon };

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer tone-dark">
      <img className="site-footer__emblem" src={emblem} alt="" aria-hidden="true" width="210" height="210" loading="lazy" />
      <div className="wrap">
        <div className="site-footer__cta">
          <SplitReveal as="p" className="h2 site-footer__statement">
            {content.footerNote.replace(' Communicate with us today!', '')}
          </SplitReveal>
          <div className="site-footer__cta-actions">
            <Button to={routes.contact} magnetic>
              Communicate with us today
            </Button>
            <Button href={business.phone.href} variant="glass" iconStart={Phone}>
              {business.phone.display}
            </Button>
          </div>
        </div>

        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Link to="/" className="site-footer__logo" aria-label="Rovie Estates — home">
              <img src={logoTransparent} alt="Rovie Estates" width="376" height="193" loading="lazy" />
            </Link>
            <address>
              {business.address.street}
              <br />
              {business.address.landmark}
              <br />
              {business.address.locality}, {business.address.region}
            </address>
          </div>

          <nav aria-labelledby="footer-nav-title">
            <h2 id="footer-nav-title" className="site-footer__title">
              Site navigation
            </h2>
            <ul role="list" className="site-footer__links">
              {fullNav.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="footer-link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="site-footer__title">Contact details</h2>
            <ul role="list" className="site-footer__contact">
              <li>
                <Phone size={17} aria-hidden="true" />
                <a href={business.phone.href} className="footer-link">
                  {business.phone.display}
                </a>
              </li>
              <li>
                <Mail size={17} aria-hidden="true" />
                <a href={business.email.href} className="footer-link">
                  {business.email.display}
                </a>
              </li>
              <li>
                <MapPin size={17} aria-hidden="true" />
                <Link to={routes.location} className="footer-link">
                  View map &amp; directions
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="site-footer__title">Also in Douala</h2>
            <Link to={rovieHotel.path} className="site-footer__douala">
              <span>Rovie Hotel Ndogpassi near Douala Airport</span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <p className="site-footer__douala-phone">
              Rovie Hotel:{' '}
              <a href={rovieHotel.phone.href} className="footer-link">
                {rovieHotel.phone.display}
              </a>
            </p>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>
            © {year} ROVIE ESTATES. All rights reserved.
          </p>
          <div className="site-footer__bottom-links">
            <Link to={routes.privacy} className="footer-link">
              Privacy policy
            </Link>
            <ul role="list" className="site-footer__social" aria-label="Social media">
              {business.social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} (opens in a new tab)`}>
                    <img src={SOCIAL_ICONS[s.label]} alt="" width="28" height="28" loading="lazy" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
