import { MapPin, Clock, Phone, ExternalLink, CheckCircle2 } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';

const pillars = [
  'Founded in 2024 to bridge academic theory and real industry engineering.',
  'Small batch sizes so every learner gets direct code, project, and lab feedback.',
  'Flexible online live cohorts plus in-person classroom training in Pune and Delhi.',
];

export default function AboutCentres() {
  return (
    <section className="section" id="about" aria-labelledby="about-h">
      <div className="container">
        <div className="about-grid">
          <Reveal>
            <div className="about-copy">
              <SectionHeading
                id="about-h"
                align="left"
                eyebrow="About Yantrix"
                title="Practical IT education built around real engineering"
                subtitle="Yantrix Technologies focuses on fundamentals, guided hands-on practice, and live project delivery so learners graduate with work they can demonstrate."
              />
              <ul className="about-pillars">
                {pillars.map((p) => (
                  <li key={p}>
                    <CheckCircle2 size={18} aria-hidden="true" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <div className="about-cta">
                <a className="btn btn--primary" href="#contact">Book a centre visit or demo</a>
                <a className="btn btn--ghost" href={`${siteConfig.site}/about`} target="_blank" rel="noreferrer noopener">
                  More about Yantrix <ExternalLink size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>

          <div className="centres-col" id="centres">
            {siteConfig.centres.map((c, idx) => (
              <Reveal key={c.id} delay={idx * 60}>
                <article className="centre-card">
                  <div className="centre-card__head">
                    <h3>{c.city}</h3>
                    <span className="tag">{c.area}</span>
                  </div>
                  <ul className="centre-card__list">
                    <li>
                      <MapPin size={17} aria-hidden="true" />
                      <span>{c.address}</span>
                    </li>
                    <li>
                      <Clock size={17} aria-hidden="true" />
                      <span>{c.hours}</span>
                    </li>
                    <li>
                      <Phone size={17} aria-hidden="true" />
                      <a href={siteConfig.tel}>{c.phone}</a>
                    </li>
                  </ul>
                  <a
                    className="centre-card__map"
                    href={c.mapUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    Open in Google Maps <ExternalLink size={14} aria-hidden="true" />
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
