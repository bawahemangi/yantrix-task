import { CheckCircle2, Code2, Terminal } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';

const buildPoints = [
  'Translate concepts into working applications, dashboards, labs, or hardware builds.',
  'Debug real errors alongside working mentors instead of copying static tutorials.',
  'Organise clean repositories and documentation you can walk through in interviews.',
];

export default function LearnByDoing() {
  return (
    <section className="section section--soft" id="learn-by-doing" aria-labelledby="lbd-h">
      <div className="container">
        <SectionHeading
          id="lbd-h"
          eyebrow="Hands-On Practice"
          title="Learn by Building. Grow by Doing."
          subtitle="Every module reinforces fundamentals with real-world problem solving and guided implementation."
        />

        <div className="devws">
          {/* CSS Developer Workspace Visual (Code Window + Terminal + Browser Frame) */}
          <div className="devws__visual" aria-hidden="true">
            <div className="devws__code">
              <div className="devws__bar">
                <span /><span /><span />
                <small><Code2 size={12} /> workspace</small>
              </div>
              <div className="devws__lines">
                <span className="dl w1" />
                <span className="dl w2" />
                <span className="dl w3" />
                <span className="dl w4" />
                <span className="dl w2" />
              </div>
            </div>

            <div className="devws__bottom">
              <div className="devws__term">
                <div className="devws__bar">
                  <small><Terminal size={12} /> terminal</small>
                </div>
                <div className="devws__lines">
                  <span className="dl dl--cyan w3" />
                  <span className="dl w1" />
                </div>
              </div>

              <div className="devws__browser">
                <div className="devws__bar">
                  <small>preview</small>
                </div>
                <div className="devws__preview-grid">
                  <span className="pbox pbox--a" />
                  <span className="pbox pbox--b" />
                </div>
              </div>
            </div>
          </div>

          <div className="devws__copy">
            <h3>Practical engineering from day one</h3>
            <p>
              Instead of passive slide-reading, you spend class and lab time writing code, running security checks, analysing datasets, or testing circuits with direct mentor feedback.
            </p>
            <ul className="devws__list">
              {buildPoints.map((pt) => (
                <li key={pt}>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
