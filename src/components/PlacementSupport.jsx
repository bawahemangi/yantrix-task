import { AlertCircle, Building } from 'lucide-react';
import { placementSteps } from '../data/sections';
import { siteConfig } from '../data/siteConfig';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';

const domainChips = [
  'Software Engineering',
  'Data & Analytics',
  'Business Analysis',
  'Cybersecurity & SOC',
  'Embedded & IoT',
  'Product & Tech Consulting',
];

export default function PlacementSupport() {
  return (
    <section className="section" id="placement" aria-labelledby="placement-h">
      <div className="container">
        <SectionHeading
          id="placement-h"
          eyebrow="Career Services"
          title="Structured placement assistance"
          subtitle="From your first resume draft to final mock interviews, our placement cell prepares you for technical and HR rounds."
        />

        <div className="placement-steps">
          {placementSteps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.id} delay={idx * 50}>
                <article className="placement-card">
                  <div className="placement-card__top">
                    <span className="why-card__icon"><Icon size={20} aria-hidden="true" /></span>
                    <span className="placement-card__num">0{idx + 1}</span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <div className="placed-strip">
          <div className="placed-strip__head">
            <Building size={18} aria-hidden="true" />
            <span>Target hiring tracks &amp; career roles</span>
          </div>
          <ul className="placed-strip__chips" aria-label="Target career tracks">
            {domainChips.map((chip) => (
              <li key={chip} className="chip">{chip}</li>
            ))}
          </ul>
          <p className="placement-disclaimer" role="note">
            <AlertCircle size={16} aria-hidden="true" />
            <span>{siteConfig.placementDisclaimer}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
