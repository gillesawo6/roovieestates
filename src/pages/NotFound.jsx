import { fullNav, routes } from '../data/site';
import { emblem } from '../lib/media';
import { Seo } from '../components/ui/Seo';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';
import { Spotlight } from '../components/motion/Spotlight';
import './pages.css';

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" path="/404" noindex />
      <section className="type-hero tone-dark" aria-labelledby="nf-title">
        <Spotlight />
        <img className="type-hero__emblem" src={emblem} alt="" aria-hidden="true" width="210" height="210" />
        <div className="wrap page-hero__inner">
          <p className="eyebrow" style={{ color: 'var(--gold)' }}>
            Error 404
          </p>
          <h1 id="nf-title" className="h1 on-media">
            This page has <em>moved</em> or no longer exists
          </h1>
          <p className="page-hero__tagline">Try one of these pages instead, or return to the home page.</p>
          <div className="page-hero__extra">
            <Button to={routes.home} magnetic>
              Go to the home page
            </Button>
          </div>
          <ul role="list" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem 1.5rem', marginTop: '1.5rem' }}>
            {fullNav.slice(1).map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="footer-link">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
