import { useEffect, useMemo, useRef, useState } from 'react';
import { BarChart3, Code2, Cpu, ShieldCheck } from 'lucide-react';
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

function CountUpStat({ target, suffix = '', active }) {
  const [val, setVal] = useState(0);
  const ran = useRef(false);

  useEffect(() => {
    if (!active || ran.current) return;
    ran.current = true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVal(target);
      return;
    }

    const duration = 850;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(eased * target));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [active, target]);

  return (
    <span>
      {val}
      {suffix}
    </span>
  );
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
  const [inView, setInView] = useState(false);
  const [statsVisible, setStatsVisible] = useState(false);
  const sectionRef = useRef(null);
  const statsRef = useRef(null);
  const returnFocusRef = useRef(null);

  const list = useMemo(() => (courseId ? mentorsFor(courseId) : mentors), [courseId]);
  const rows = useMemo(() => chunkRows(list, 4), [list]);

  const stats = useMemo(() => {
    const totalYears = mentors.reduce((sum, m) => sum + (parseFloat(m.years) || 0), 0);
    const distinctSpecs = new Set(mentors.map((m) => m.spec)).size;
    return {
      count: mentors.length,
      years: Math.floor(totalYears),
      specs: distinctSpecs,
    };
  }, []);

  // Pause decorative background animations when off-screen
  useEffect(() => {
    if (compact) return;
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.02 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [compact]);

  // Trigger count-up once when stats strip enters viewport
  useEffect(() => {
    if (compact) return;
    const el = statsRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [compact]);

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
    <section
      ref={sectionRef}
      className={`experts-sec ${inView ? 'is-inview' : ''}`}
      id="mentors"
      aria-labelledby="mentors-h"
    >
      <div className="experts-bg" aria-hidden="true">
        <div className="experts-bg__dots" />
        <div className="experts-bg__orb experts-bg__orb--1" />
        <div className="experts-bg__orb experts-bg__orb--2" />
        <div className="experts-bg__orb experts-bg__orb--3" />
        <div className="experts-bg__fade" />
        <Code2 className="experts-float experts-float--1" size={44} />
        <ShieldCheck className="experts-float experts-float--2" size={40} />
        <BarChart3 className="experts-float experts-float--3" size={42} />
        <Cpu className="experts-float experts-float--4" size={38} />
      </div>

      <div className="container experts-sec__in">
        <header className="experts-head">
          <span className="experts-eyebrow">Our Trainers</span>
          <h2 id="mentors-h" className="experts-sec__title">
            Meet Our <span className="experts-title-grad">Experts</span>
          </h2>
          <span className="experts-accent-line" aria-hidden="true" />

          <div ref={statsRef} className="experts-stats" aria-label="Trainer statistics">
            <div className="experts-stat">
              <strong><CountUpStat target={stats.count} active={statsVisible} /></strong>
              <span>Mentors</span>
            </div>
            <div className="experts-stat">
              <strong><CountUpStat target={stats.years} suffix="+" active={statsVisible} /></strong>
              <span>Combined Years</span>
            </div>
            <div className="experts-stat">
              <strong><CountUpStat target={stats.specs} active={statsVisible} /></strong>
              <span>Specialisations</span>
            </div>
          </div>
        </header>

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
