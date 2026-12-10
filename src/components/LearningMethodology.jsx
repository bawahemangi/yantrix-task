import { useEffect, useRef, useState } from 'react';
import { methodologySteps } from '../data/sections';
import SectionHeading from './ui/SectionHeading';

export default function LearningMethodology() {
  const sectionRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setProgress(100);
      return;
    }

    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw = ((vh * 0.72 - rect.top) / Math.max(rect.height * 0.75, 1)) * 100;
      setProgress(Math.max(12, Math.min(100, raw)));
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section ref={sectionRef} className="section section--soft" id="methodology" aria-labelledby="method-h">
      <div className="container">
        <SectionHeading
          id="method-h"
          eyebrow="4-Step Learning Loop"
          title="How you learn at Yantrix"
          subtitle="Every cohort follows a clear four-stage progression from core concepts to interview readiness."
        />

        <div className="timeline">
          <div className="timeline__track" aria-hidden="true">
            <span className="timeline__fill" style={{ width: `${progress}%` }} />
          </div>

          <ol className="timeline__grid">
            {methodologySteps.map((s) => {
              const Icon = s.icon;
              return (
                <li key={s.id} className="timeline__step">
                  <div className="timeline__top">
                    <span className="timeline__num">{s.step}</span>
                    <span className="timeline__icon"><Icon size={20} aria-hidden="true" /></span>
                  </div>
                  <h3>{s.title}</h3>
                  <span className="timeline__sub">{s.subtitle}</span>
                  <p>{s.desc}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
