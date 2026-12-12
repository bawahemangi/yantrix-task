import { useEffect, useRef, useState } from 'react';
import { gallery } from '../data/gallery';
import SectionHeading from './ui/SectionHeading';

const photoById = Object.fromEntries(gallery.map((g) => [g.id, g]));

const roadmapSteps = [
  { n: '01', title: 'Choose your specialization', station: 'Select Track', photo: null },
  { n: '02', title: 'Learn technical fundamentals', station: 'Learn', photo: photoById.group },
  { n: '03', title: 'Develop practical skills', station: 'Practise', photo: null },
  { n: '04', title: 'Build real-world projects', station: 'Build', photo: photoById.lab },
  { n: '05', title: 'Practice coding and aptitude', station: 'Assess', photo: null },
  { n: '06', title: 'Prepare for technical interviews', station: 'Prepare', photo: photoById.collage },
  { n: '07', title: 'Improve communication and HR interview skills', station: 'Career launch', photo: null },
];

function RoadmapStep({ step }) {
  const stepRef = useRef(null);
  const [lit, setLit] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setLit(true);
      return;
    }
    const el = stepRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setLit(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLit(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <li ref={stepRef} className={`rm-step ${lit ? 'is-lit' : ''}`}>
      <div className="rm-node" aria-hidden="true">
        <span>{step.n}</span>
      </div>

      <div className="rm-card">
        <span className="rm-card__station">{step.station}</span>
        <h3>{step.title}</h3>
      </div>

      {step.photo && (
        <figure className="rm-photo">
          <img
            src={step.photo.file}
            alt={step.photo.alt}
            width={step.photo.w}
            height={step.photo.h}
            loading="lazy"
            decoding="async"
          />
          <figcaption>{step.photo.caption}</figcaption>
        </figure>
      )}
    </li>
  );
}

export default function LearningMethodology() {
  return (
    <section className="section" id="methodology" aria-labelledby="method-h">
      <div className="container">
        <SectionHeading
          id="method-h"
          eyebrow="Career Roadmap"
          title="Every Step Takes You Closer to Your Goal."
          subtitle="Follow the shared Yantrix Line from specialization selection through live projects to interview readiness."
        />

        <div className="rm-wrap">
          <div className="rm-trunk" aria-hidden="true" />
          <ol className="rm-list">
            {roadmapSteps.map((step) => (
              <RoadmapStep key={step.n} step={step} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
