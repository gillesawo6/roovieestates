import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { business, content, fullNav, rovieHotel, routes } from '../../data/site';
import { logoTransparent } from '../../lib/media';
import facebookIcon from '../../assets/brand/social-facebook.png';
import xIcon from '../../assets/brand/social-x.png';
import { gsap, prefersReducedMotion, useGSAP } from '../../lib/gsap';
import { Button } from '../ui/Button';
import { SplitReveal } from '../motion/SplitReveal';
import { Spotlight } from '../motion/Spotlight';
import { useSmoothScroll } from '../motion/SmoothScroll';
import './SiteFooter.css';

const SOCIAL_ICONS = { Facebook: facebookIcon, Twitter: xIcon };
const SOCIAL_LABELS = { Facebook: 'Facebook', Twitter: 'X (Twitter)' };

/** Local time in Buea (West Africa Time, Africa/Douala), refreshed each minute. */
function useBueaTime() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Douala' });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

export function SiteFooter() {
  const year = new Date().getFullYear();
  const time = useBueaTime();
  const ref = useRef(null);
  const { scrollTo } = useSmoothScroll();

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(ref);
      // The wordmark rises out of the baseline as the page comes to rest.
      gsap.fromTo(
        q('.site-footer__wordmark span'),
        { yPercent: 60, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: { trigger: q('.site-footer__wordmark')[0], start: 'top bottom', end: 'bottom bottom', scrub: true },
        },
      );
      gsap.from(q('.site-footer__col'), {
        y: 24,
        autoAlpha: 0,
        duration: 1,
        stagger: 0.08,
        ease: 'expo.out',
        scrollTrigger: { trigger: q('.site-footer__grid')[0], start: 'top 88%', once: true },
      });
    },
    { scope: ref },
  );

  const toTop = () => {
    scrollTo(0, { duration: 1.6 });
    document.querySelector('.site-header__logo')?.focus({ preventScroll: true });
  };

  return (
    <footer ref={ref} className="site-footer tone-dark">
      <Spotlight size={820} />
      <div className="wrap">
        <div className="site-footer__cta">
          <div className="site-footer__cta-copy">
            <SplitReveal as="p" className="h2 site-footer__statement">
              {content.footerNote.replace(' Communicate with us today!', '')}
            </SplitReveal>
          </div>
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
          <div className="site-footer__col site-footer__brand">
            <Link to="/" className="site-footer__logo" aria-label="Rovie Estates — home">
              <img src={logoTransparent} alt="Rovie Estates" width="376" height="193" loading="lazy" />
            </Link>
            <p className="site-footer__tagline">Fully furnished apartments for short and long-term stays in Buea, Cameroon.</p>
          </div>

          <div className="site-footer__col">
            <h2 className="site-footer__title">Visit</h2>
            <address>
              {business.address.street}
              <br />
              {business.address.landmark}
              <br />
              {business.address.locality}, {business.address.region}
            </address>
            <Link to={routes.location} className="footer-link footer-link--icon">
              <MapPin size={16} aria-hidden="true" />
              <span>Map &amp; directions</span>
            </Link>
            {time && (
              <p className="site-footer__clock">
                <span className="site-footer__clock-dot" aria-hidden="true" />
                Buea · {time} WAT
              </p>
            )}
          </div>

          <nav className="site-footer__col" aria-labelledby="footer-nav-title">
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

          <div className="site-footer__col">
            <h2 className="site-footer__title">Contact details</h2>
            <ul role="list" className="site-footer__contact">
              <li>
                <a href={business.phone.href} className="footer-link footer-link--icon">
                  <Phone size={16} aria-hidden="true" />
                  <span>{business.phone.display}</span>
                </a>
              </li>
              <li>
                <a href={business.email.href} className="footer-link footer-link--icon">
                  <Mail size={16} aria-hidden="true" />
                  <span>{business.email.display}</span>
                </a>
              </li>
            </ul>
            <Link to={rovieHotel.path} className="site-footer__douala">
              <span className="site-footer__douala-label">Also in Douala</span>
              <span className="site-footer__douala-name">Rovie Hotel Ndogpassi near Douala Airport</span>
              <span className="site-footer__douala-phone">{rovieHotel.phone.display}</span>
              <ArrowUpRight className="site-footer__douala-arrow" size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      <p className="site-footer__wordmark" aria-hidden="true">
        <span>Rovie Estates</span>
      </p>

      <div className="wrap site-footer__bottom">
        <p>© {year} ROVIE ESTATES. All rights reserved.</p>
        <div className="site-footer__bottom-links">
          <Link to={routes.privacy} className="footer-link">
            Privacy policy
          </Link>
          <ul role="list" className="site-footer__social" aria-label="Social media">
            {business.social.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${SOCIAL_LABELS[s.label]} (opens in a new tab)`}>
                  <img src={SOCIAL_ICONS[s.label]} alt="" width="28" height="28" loading="lazy" />
                </a>
              </li>
            ))}
          </ul>
          <button type="button" className="footer-top" onClick={toTop}>
            Back to top
            <ArrowUp size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
