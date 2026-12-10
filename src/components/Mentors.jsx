import { useEffect, useMemo, useRef, useState } from 'react';
import { mentors, mentorsFor } from '../data/mentors';
import MentorCard from './MentorCard';
import MentorModal from './MentorModal';

function chunkRows(items, size = 4) {
  const rows = [];
  for (let i = 0; i < items.length; i += size) {
    rows.push(items.slice(i, i + size));
  }
  return rows;
}

function ExpertRow({ row, onOpen }) {
  const rowRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }

    const el = rowRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -20px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={rowRef} className={`experts-row ${visible ? 'is-visible' : ''}`}>
      {row.map((mentor, idx) => (
        <MentorCard key={mentor.slug} mentor={mentor} delay={idx * 85} onOpen={onOpen} />
      ))}
    </div>
  );
}

export default function Mentors({ courseId = null, compact = false }) {
  const [selectedMentor, setSelectedMentor] = useState(null);
  const returnFocusRef = useRef(null);

  const list = useMemo(() => (courseId ? mentorsFor(courseId) : mentors), [courseId]);
  const rows = useMemo(() => chunkRows(list, 4), [list]);

  const handleOpen = (mentor, triggerEl) => {
    returnFocusRef.current = triggerEl;
    setSelectedMentor(mentor);
  };

  if (compact) {
    return (
      <div className="experts-compact">
        <div className="experts-row is-visible">
          {list.map((m, idx) => (
            <MentorCard key={m.slug} mentor={m} delay={idx * 70} onOpen={handleOpen} />
          ))}
        </div>
        <MentorModal
          mentor={selectedMentor}
          onClose={() => setSelectedMentor(null)}
          returnFocusRef={returnFocusRef}
        />
      </div>
    );
  }

  return (
    <section className="experts-sec" id="mentors" aria-labelledby="mentors-h">
      <div className="container">
        <h2 id="mentors-h" className="experts-sec__title">Meet Our Expert</h2>
        <div className="experts-rows">
          {rows.map((row, rIdx) => (
            <ExpertRow key={row[0]?.slug || rIdx} row={row} onOpen={handleOpen} />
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
