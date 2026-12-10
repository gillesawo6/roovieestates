import { ClipboardList, FileText, Send } from 'lucide-react';
import { content, routes } from '../data/site';
import { photos } from '../lib/media';
import { Seo } from '../components/ui/Seo';
import { PageHero } from '../components/ui/PageHero';
import { CareersForm } from '../components/forms/CareersForm';
import { Reveal } from '../components/motion/Reveal';
import { SplitReveal } from '../components/motion/SplitReveal';
import './pages.css';

const STEPS = [
  { icon: ClipboardList, title: 'Tell us about you', text: 'Your name, contact details and the position you are applying for.' },
  { icon: FileText, title: 'Attach your resume', text: 'Accepted file formats: .doc, .docx, .pdf (max 10MB).' },
  { icon: Send, title: 'Send your application', text: 'Add a short message if you like, then submit.' },
];

export default function Careers() {
  return (
    <>
      <Seo title="Careers" path={routes.careers} />
      <PageHero
        size="short"
        title={
          <>
            Careers at <em>Rovie</em>
          </>
        }
        tagline="Join a team people know for exemplary customer service."
        image={photos.team}
        imageAlt="Members of the Rovie Estates staff in uniform"
        imagePosition="50% 28%"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Careers' }]}
      />

      <section className="section" aria-labelledby="careers-title">
        <div className="wrap contact-layout">
          <div className="contact-layout__aside careers__intro">
            <p className="eyebrow">Work with us</p>
            <SplitReveal as="h2" id="careers-title" className="h2">
              Become the latest addition to our staff
            </SplitReveal>
            <Reveal as="p" className="lead">
              {content.careers.intro}
            </Reveal>
            <Reveal as="ol" role="list" className="contact-list" stagger={0.08}>
              {STEPS.map(({ icon: Icon, title, text }) => (
                <li key={title}>
                  <span className="chip-icon">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <div>
                    <span className="contact-list__label">{title}</span>
                    <span className="muted small">{text}</span>
                  </div>
                </li>
              ))}
            </Reveal>
          </div>
          <Reveal className="panel careers__form">
            <h3 className="h3" style={{ marginBottom: '1.5rem' }}>
              Careers form
            </h3>
            <CareersForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
