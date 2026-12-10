import { useState } from 'react';
import { trainers } from '../data/sections';
import { categories } from '../data/courses';
import SectionHeading from './ui/SectionHeading';
import Tabs from './ui/Tabs';
import Badge from './ui/Badge';
import Reveal from './ui/Reveal';

const filterTabs = categories.map((c) => ({ id: c, label: c }));

export default function TrainersSection() {
  const [active, setActive] = useState('All');
  const shown = active === 'All' ? trainers : trainers.filter((t) => t.specialisation === active);

  return (
    <section className="section section--tint" id="trainers" aria-labelledby="trainers-h">
      <div className="container">
        <SectionHeading
          id="trainers-h"
          eyebrow="Practitioner-Led Faculty"
          title="Learn from working industry mentors"
          subtitle="Sessions are led by active practitioners who teach workflows they ship—with small batches for 1-on-1 attention."
        />

        <Tabs
          tabs={filterTabs}
          activeTab={active}
          onChange={setActive}
          ariaLabel="Filter mentors by specialisation"
        />

        <div className="trainers-grid" role="tabpanel" aria-label={`${active} mentors`}>
          {shown.map((t, idx) => (
            <Reveal key={t.id} delay={idx * 45}>
              <article className="trainer-card">
                <div className="trainer-card__head">
                  <div className="avatar" aria-hidden="true">{t.initials}</div>
                  <div>
                    <h3>{t.name}</h3>
                    <span className="trainer-card__role">{t.role}</span>
                  </div>
                </div>
                <Badge variant="tint">{t.experience}</Badge>
                <p>{t.bio}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="skills__note">
          Meet your assigned batch mentor during your free demo class and counselling session.
        </p>
      </div>
    </section>
  );
}
