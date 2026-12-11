import { routes } from '../data/site';
import { privacyPolicy } from '../data/privacy';
import { Seo } from '../components/ui/Seo';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { SplitReveal } from '../components/motion/SplitReveal';
import { Spotlight } from '../components/motion/Spotlight';
import './pages.css';

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export default function PrivacyPolicy() {
  return (
    <>
      <Seo title="Privacy Policy" path={routes.privacy} />
      <section className="type-hero tone-dark" style={{ minHeight: 'clamp(420px, 56svh, 560px)' }} aria-labelledby="pp-title">
        <Spotlight />
        <div className="wrap page-hero__inner">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]} />
          <SplitReveal as="h1" id="pp-title" trigger="load" className="h1 on-media">
            Privacy <em>policy</em>
          </SplitReveal>
          <p className="page-hero__tagline">Effective Date: {privacyPolicy.effective}</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap policy">
          <nav className="policy__toc" aria-label="Privacy policy sections">
            <p className="eyebrow" style={{ marginBottom: '0.75rem' }}>
              On this page
            </p>
            {privacyPolicy.sections.map((s) => (
              <a key={s.title} href={`#${slug(s.title)}`}>
                {s.title}
              </a>
            ))}
          </nav>
          <div className="policy__body">
            <section className="stack">
              {privacyPolicy.intro.map((p) => (
                <p key={p.slice(0, 24)} className="lead" style={{ color: 'var(--text)' }}>
                  {p}
                </p>
              ))}
            </section>
            {privacyPolicy.sections.map((s) => (
              <section key={s.title} id={slug(s.title)} aria-labelledby={`${slug(s.title)}-h`}>
                <h2 id={`${slug(s.title)}-h`} className="h3">
                  {s.title}
                </h2>
                {s.subtitle && <h3 className="h4">{s.subtitle}</h3>}
                {s.paragraphs?.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
                {s.list && (
                  <ul>
                    {s.list.map((li) => (
                      <li key={li.slice(0, 24)}>{li}</li>
                    ))}
                  </ul>
                )}
                {s.after?.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
