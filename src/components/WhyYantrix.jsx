import { AlertCircle } from 'lucide-react';
import { whyYantrixItems } from '../data/sections';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';
import { GlossTile } from './graphics/Graphics';

export default function WhyYantrix() {
  return (
    <section className="section sec-deco" id="why-yantrix" aria-labelledby="why-h">
      <div className="container">
        <SectionHeading
          id="why-h"
          eyebrow="The Yantrix Advantage"
          title="Why learn with Yantrix Technologies"
          subtitle="Structured around practical engineering, small batches, and continuous mentor feedback."
        />

        <div className="why-grid">
          {whyYantrixItems.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 45}>
              <article className="why-card">
                <GlossTile icon={item.icon} size="sm" tilt={false} className="why-card__gloss" />
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="why-disclaimer" role="note">
          <AlertCircle size={15} aria-hidden="true" />
          <span>Placement assistance, not guaranteed &mdash; we prepare you with mocks, resumes, and job guidance.</span>
        </p>
      </div>
    </section>
  );
}
