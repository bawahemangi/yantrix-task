import { useState } from 'react';
import { CheckCircle2, Laptop, Users } from 'lucide-react';
import { gallery } from '../data/gallery';
import SectionHeading from './ui/SectionHeading';

const smallGroupPhoto = gallery.find((g) => g.id === 'group');

const modes = {
  offline: {
    id: 'offline',
    label: 'Offline Classroom',
    icon: Users,
    heading: 'Train face-to-face at our Pune & Delhi centres',
    points: [
      'Classroom sessions',
      'Direct mentor interaction',
      'Collaborative learning',
      'Hands-on practice',
    ],
  },
  online: {
    id: 'online',
    label: 'Online Live',
    icon: Laptop,
    heading: 'Interactive live cohorts from wherever you are',
    points: [
      'Learn from anywhere',
      'Live interactive classes',
      'Mentor support',
      'Flexible learning',
    ],
  },
};

export default function LearningEnvironment() {
  const [active, setActive] = useState('offline');
  const current = modes[active];

  return (
    <section className="section section--soft" id="environment" aria-labelledby="env-h">
      <div className="container">
        <SectionHeading
          id="env-h"
          eyebrow="Flexible Modes"
          title="Your Learning. Your Environment."
          subtitle="Switch between classroom and online modes to see how Yantrix delivers every session."
        />

        <div className="env-tabs-wrap">
          <div className="env-tabs" role="tablist" aria-label="Learning environment">
            {Object.values(modes).map((m) => {
              const Icon = m.icon;
              const isSelected = active === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`env-tab ${isSelected ? 'is-active' : ''}`}
                  onClick={() => setActive(m.id)}
                >
                  <Icon size={17} aria-hidden="true" />
                  <span>{m.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div key={active} className="env-panel" role="tabpanel" aria-label={current.label}>
          <div className="env-panel__copy">
            <h3>{current.heading}</h3>
            <ul className="env-points">
              {current.points.map((pt) => (
                <li key={pt}>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="env-panel__visual">
            {active === 'offline' && smallGroupPhoto ? (
              <figure className="env-photo">
                <img
                  src={smallGroupPhoto.file}
                  alt={smallGroupPhoto.alt}
                  width={smallGroupPhoto.w}
                  height={smallGroupPhoto.h}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>{smallGroupPhoto.caption}</figcaption>
              </figure>
            ) : (
              <div className="env-laptop" aria-hidden="true">
                <div className="env-laptop__screen">
                  <div className="env-laptop__bar">
                    <span /><span /><span />
                    <small>Live Mentor Session &middot; Online Cohort</small>
                  </div>
                  <div className="env-laptop__grid">
                    <div className="env-laptop__main">
                      <span className="code-l w1" />
                      <span className="code-l w2" />
                      <span className="code-l w3" />
                      <span className="code-l w4" />
                    </div>
                    <div className="env-laptop__side">
                      <span className="cam-tile">Mentor</span>
                      <span className="cam-tile">Q&amp;A</span>
                    </div>
                  </div>
                </div>
                <div className="env-laptop__base" />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
