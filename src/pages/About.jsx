import { Compass, Target } from 'lucide-react';
import { content, routes } from '../data/site';
import { photos } from '../lib/media';
import { Seo } from '../components/ui/Seo';
import { PageHero } from '../components/ui/PageHero';
import { Picture } from '../components/ui/Picture';
import { TextLink } from '../components/ui/Button';
import { CtaBand } from '../components/ui/CtaBand';
import { Reveal } from '../components/motion/Reveal';
import { SplitReveal } from '../components/motion/SplitReveal';
import { Parallax } from '../components/motion/Parallax';
import { Spotlight } from '../components/motion/Spotlight';
import './pages.css';

export default function About() {
  return (
    <>
      <Seo title="About Us" path={routes.about} />
      <PageHero
        title={
          <>
            About <em>Rovie Estates</em>
          </>
        }
        tagline={content.about.tagline}
        image={photos.exterior}
        imageAlt="The Rovie Estates building in Buea with its rooftop terrace and palms"
        imagePosition="50% 35%"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
      />

      {/* Story */}
      <section className="section" aria-labelledby="about-story">
        <div className="wrap editorial">
          <div className="editorial__head">
            <p className="eyebrow">About ROVIE ESTATES</p>
            <SplitReveal as="h2" id="about-story" className="h2">
              Modern interiors with the familiarity of <em>home</em>
            </SplitReveal>
          </div>
          <div className="editorial__body">
            <Reveal className="prose" stagger={0.12}>
              <p className="lead dropcap" style={{ color: 'var(--text)' }}>
                {content.about.story[0]}
              </p>
              <p>{content.about.story[1]}</p>
            </Reveal>
            <div className="image-pair">
              <Reveal variant="clip" className="frame">
                <Parallax speed={0.1}>
                  <div>
                    <Picture src={photos.goldSofaLounge} alt="Lounge with gold-framed cream sofas and a carved coffee table" sizes="(min-width: 900px) 30vw, 55vw" />
                  </div>
                </Parallax>
              </Reveal>
              <Reveal variant="clip" delay={0.2} className="frame">
                <Picture src={photos.diningRoom} alt="Dining room with a round table and upholstered chairs" sizes="(min-width: 900px) 24vw, 45vw" />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Owner */}
      <section className="section section--dark tone-dark" aria-labelledby="about-owner">
        <Spotlight />
        <div className="wrap owner">
          <Reveal className="owner__number big-number">
            <span className="big-number__value" aria-hidden="true">
              15+
            </span>
            <span className="big-number__label">years of business experience, local and international</span>
          </Reveal>
          <div className="owner__text">
            <p className="eyebrow">About our owner</p>
            <SplitReveal as="h2" id="about-owner" className="h2">
              Experience you can <em>feel</em> in every stay
            </SplitReveal>
            <Reveal as="p">{content.about.owner}</Reveal>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section" aria-labelledby="about-team">
        <div className="wrap team">
          <Reveal variant="clip" className="frame team__media">
            <Parallax speed={0.1}>
              <div>
                <Picture
                  src={photos.team}
                  alt="Members of the Rovie Estates staff in uniform"
                  sizes="(min-width: 900px) 46vw, 100vw"
                  imgStyle={{ objectPosition: '50% 30%' }}
                />
              </div>
            </Parallax>
          </Reveal>
          <div className="team__text">
            <SplitReveal as="h2" id="about-team" className="h2">
              Hospitable, reliable and here for you
            </SplitReveal>
            <Reveal as="p" className="lead">
              Whether you plan to stay briefly or over an extended period, our accommodating and experienced staff will do what
              it takes to help make your stay with us one for the books.
            </Reveal>
            <Reveal>
              <TextLink to={routes.careers}>Join our team</TextLink>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission & vision */}
      <section id="mission" className="section section--alt" aria-labelledby="about-mission">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">We are committed</p>
            <SplitReveal as="h2" id="about-mission" className="h2">
              Mission and vision
            </SplitReveal>
          </div>
          <div className="pillars">
            <Reveal className="pillar">
              <p className="pillar__label">
                <span className="chip-icon">
                  <Target size={20} aria-hidden="true" />
                </span>
                Mission statement
              </p>
              <p className="statement">{content.mission}</p>
            </Reveal>
            <Reveal className="pillar" delay={0.15}>
              <p className="pillar__label">
                <span className="chip-icon">
                  <Compass size={20} aria-hidden="true" />
                </span>
                Vision statement
              </p>
              <p className="statement">{content.vision}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand image={photos.livingDiningSuite} />
    </>
  );
}
