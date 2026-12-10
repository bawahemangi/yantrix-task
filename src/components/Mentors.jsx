import { useMemo, useRef, useState } from 'react';
import { mentors, mentorsFor, specialisations } from '../data/mentors';
import MentorCard from './MentorCard';
import MentorModal from './MentorModal';

export default function Mentors({ courseId = null, compact = false }) {
  const [activeSpec, setActiveSpec] = useState('All mentors');
  const [selectedMentor, setSelectedMentor] = useState(null);
  const returnFocusRef = useRef(null);
  const tabListRef = useRef(null);

  const visibleMentors = useMemo(() => {
    if (courseId) return mentorsFor(courseId);
    const named = mentors.filter((m) => Boolean(m.name && m.name.trim()));
    if (activeSpec === 'All mentors') return named;
    return named.filter((m) => m.spec === activeSpec);
  }, [courseId, activeSpec]);

  const stats = useMemo(() => {
    const named = mentors.filter((m) => Boolean(m.name && m.name.trim()));
    const totalYears = named.reduce((sum, m) => sum + (parseFloat(m.years) || 0), 0);
    const distinctSpecs = new Set(named.map((m) => m.spec)).size;
    return {
      count: named.length,
      years: Math.floor(totalYears),
      specs: distinctSpecs,
    };
  }, []);

  const handleOpen = (mentor, triggerEl) => {
    returnFocusRef.current = triggerEl;
    setSelectedMentor(mentor);
  };

  const handleTabKeyDown = (e) => {
    const idx = specialisations.indexOf(activeSpec);
    if (idx === -1) return;
    let next = idx;
    if (e.key === 'ArrowRight') next = (idx + 1) % specialisations.length;
    else if (e.key === 'ArrowLeft') next = (idx - 1 + specialisations.length) % specialisations.length;
    else return;

    e.preventDefault();
    setActiveSpec(specialisations[next]);
    const btns = tabListRef.current?.querySelectorAll('[role="tab"]');
    btns?.[next]?.focus();
  };

  if (compact) {
    return (
      <div className="mentors-compact">
        {visibleMentors.length > 0 ? (
          <div className="mentors-grid mentors-grid--compact">
            {visibleMentors.map((m) => (
              <MentorCard key={m.slug} mentor={m} onOpen={handleOpen} />
            ))}
          </div>
        ) : (
          <div className="mentors-fallback">
            <p>Sessions are led by Yantrix Technology working industry mentors with small batch sizes (~15 learners).</p>
          </div>
        )}
        <MentorModal
          mentor={selectedMentor}
          onClose={() => setSelectedMentor(null)}
          returnFocusRef={returnFocusRef}
        />
      </div>
    );
  }

  return (
    <section className="mentors-sec" id="mentors" aria-labelledby="mentors-h">
      <div className="mentors-sec__glow" aria-hidden="true" />
      <div className="container mentors-sec__in">
        <div className="mentors-sec__head">
          <span className="mentors-pill">
            <i aria-hidden="true" /> OUR TRAINERS
          </span>
          <h2 id="mentors-h">Learn from people who do this work every day</h2>
          <p className="mentors-sec__sub">
            Our trainers are working professionals. They teach what the industry actually uses, from real projects they have shipped.
          </p>

          <ul className="mentors-stats" aria-label="Trainer highlights">
            <li><i aria-hidden="true" /> {stats.count} mentors</li>
            <li><i aria-hidden="true" /> {stats.years}+ years of experience</li>
            <li><i aria-hidden="true" /> {stats.specs} specialisations</li>
          </ul>
        </div>

        <div
          ref={tabListRef}
          className="mentors-filters"
          role="tablist"
          aria-label="Filter mentors by specialisation"
          onKeyDown={handleTabKeyDown}
        >
          {specialisations.map((spec) => {
            const active = activeSpec === spec;
            return (
              <button
                key={spec}
                type="button"
                role="tab"
                aria-selected={active}
                tabIndex={active ? 0 : -1}
                className={`mentors-chip ${active ? 'is-active' : ''}`}
                onClick={() => setActiveSpec(spec)}
              >
                {spec}
              </button>
            );
          })}
        </div>

        <div className="mentors-grid" role="tabpanel" aria-label={`${activeSpec} trainers`}>
          {visibleMentors.map((m) => (
            <MentorCard key={m.slug} mentor={m} onOpen={handleOpen} />
          ))}
        </div>
      </div>

      <MentorModal
        mentor={selectedMentor}
        onClose={() => setSelectedMentor(null)}
        returnFocusRef={returnFocusRef}
      />
    </section>
  );
}
