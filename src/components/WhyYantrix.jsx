import { whyYantrixItems } from '../data/sections';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';
import { GlossTile } from './graphics/Graphics';

export default function WhyYantrix() {
  return (
    <section className="section" id="why-yantrix" aria-labelledby="why-h">
      <div className="container">
        <SectionHeading
          id="why-h"
          eyebrow="The Yantrix Advantage"
          title="Why learn with Yantrix Technologies"
          subtitle="Structured around practical engineering, small batches, and continuous mentor feedback—never passive slide-reading."
        />

        <div className="why-grid">
          {whyYantrixItems.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 40}>
              <article className="why-card">
                <GlossTile icon={item.icon} size="sm" tilt={false} className="why-card__gloss" />
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
