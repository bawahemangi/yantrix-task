import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Layers, Monitor, Phone, X } from 'lucide-react';
import { courses } from '../data/courses';
import { mentors } from '../data/mentors';
import { siteConfig } from '../data/siteConfig';
import CountUp from './ui/CountUp';

const roles = [
  'Data Analyst',
  'Security Analyst',
  'Embedded Engineer',
  'Full Stack Developer',
];

export default function Hero({ onBookDemo }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [dataPopoverOpen, setDataPopoverOpen] = useState(false);
  const popoverRef = useRef(null);

  const dataCourses = useMemo(
    () => courses.filter((c) => c.category === 'Data & AI'),
    []
  );
  const cyberCourse = useMemo(() => courses.find((c) => c.id === 'cy'), []);
  const embeddedCourse = useMemo(() => courses.find((c) => c.id === 'es'), []);
  const fullStackCourse = useMemo(() => courses.find((c) => c.id === 'fs'), []);
  const softSkillsCourse = useMemo(() => courses.find((c) => c.id === 'sp'), []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2500);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!dataPopoverOpen) return;
    const onDown = (e) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target)) {
        setDataPopoverOpen(false);
      }
    };
    const onEsc = (e) => {
      if (e.key === 'Escape') setDataPopoverOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onEsc);
    };
  }, [dataPopoverOpen]);

  return (
    <section className="hero-path" aria-labelledby="hero-h">
      <div className="hero-path__dots" aria-hidden="true" />
      <div className="hero-path__glow hero-path__glow--1" aria-hidden="true" />
      <div className="hero-path__glow hero-path__glow--2" aria-hidden="true" />

      <div className="container hero-path__in">
        {/* Left Column */}
        <div className="hero-path__left">
          <span className="hero-path__pill">Admissions open &middot; Online &amp; classroom batches</span>

          <h1 id="hero-h" className="hero-path__title">
            Practical IT Training for{' '}
            <span className="hero-path__hl">Real Careers</span>
          </h1>

          <p className="hero-path__rolling" aria-live="polite">
            <span>Start your journey as a </span>
            <strong key={roleIndex} className="hero-path__role">
              {roles[roleIndex]}
            </strong>
          </p>

          <p className="hero-path__sub">
            Master Data, Cybersecurity, Embedded Systems and Full Stack with working mentors, live projects and placement assistance.
          </p>

          <div className="hero-path__info">
            <ul className="hero-path__rows">
              <li>
                <Monitor size={19} aria-hidden="true" />
                <span>Online and classroom batches</span>
              </li>
              <li>
                <Layers size={19} aria-hidden="true" />
                <span>Hands-on live projects</span>
              </li>
            </ul>
            <p className="hero-path__box">
              Free career counselling and a demo class with every enquiry
            </p>
          </div>

          <div className="hero-path__cta">
            <button type="button" className="btn btn--white btn--lg hero-path__btn-main" onClick={onBookDemo}>
              Book free demo
            </button>
            <a className="btn btn--outline-light btn--lg" href="#courses">
              Explore all programs
            </a>
          </div>

          <a className="hero-path__call" href={siteConfig.tel}>
            <Phone size={15} aria-hidden="true" />
            <span>Call {siteConfig.phoneLabel}</span>
          </a>

          <ul className="hero-path__stats" aria-label="Verified institute facts">
            <li>
              <strong><CountUp from={0} to={courses.length} duration={900} active /></strong>
              <span>career programs</span>
            </li>
            <li>
              <strong><CountUp from={0} to={siteConfig.centres.length} duration={900} active /></strong>
              <span>centres &middot; Pune &amp; Delhi</span>
            </li>
            <li>
              <span>Founded</span>
              <strong><CountUp from={siteConfig.founded - 30} to={siteConfig.founded} duration={1100} active /></strong>
            </li>
          </ul>
        </div>

        {/* Right Column: Staggered 2x2 Track Board */}
        <div className="hero-path__right">
          <div className="track-board">
            <span className="track-board__badge">
              <Award size={14} aria-hidden="true" /> Placement assistance
            </span>

            <div className="track-board__grid">
              {/* 1. Data & AI (with Popover) */}
              <div className="track-card-wrap" ref={popoverRef}>
                <button
                  type="button"
                  className="tcard tcard--ice"
                  aria-expanded={dataPopoverOpen}
                  aria-haspopup="true"
                  onClick={() => setDataPopoverOpen((o) => !o)}
                >
                  <div className="tcard__art tcard__art--bars" aria-hidden="true">
                    <span className="bar b1" />
                    <span className="bar b2" />
                    <span className="bar b3" />
                    <span className="bar b4" />
                    <span className="trend" />
                  </div>
                  <h3>Data &amp; AI</h3>
                  <p>Python, ML, SQL, Power BI &amp; business analysis.</p>
                  <div className="tcard__foot">
                    <span>{dataCourses.length} programs</span>
                    <span className="tcard__arrow" aria-hidden="true">
                      <ArrowRight size={15} />
                    </span>
                  </div>
                </button>

                {dataPopoverOpen && (
                  <div className="tcard-popover" role="dialog" aria-label="Data & AI programs">
                    <div className="tcard-popover__head">
                      <strong>Choose a Data &amp; AI track</strong>
                      <button
                        type="button"
                        onClick={() => setDataPopoverOpen(false)}
                        aria-label="Close"
                      >
                        <X size={15} aria-hidden="true" />
                      </button>
                    </div>
                    <ul>
                      {dataCourses.map((c) => (
                        <li key={c.id}>
                          <Link to={c.route} onClick={() => setDataPopoverOpen(false)}>
                            <span>{c.title}</span>
                            <ArrowRight size={14} aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* 2. Cybersecurity (staggered right column) */}
              <Link to={cyberCourse.route} className="tcard tcard--sky tcard--stagger">
                <div className="tcard__art tcard__art--shield" aria-hidden="true">
                  <span className="shield-shape" />
                  <span className="scan-line" />
                </div>
                <h3>Cybersecurity</h3>
                <p>Networking, ethical hacking &amp; AI security labs.</p>
                <div className="tcard__foot">
                  <span>1 program</span>
                  <span className="tcard__arrow" aria-hidden="true">
                    <ArrowRight size={15} />
                  </span>
                </div>
              </Link>

              {/* 3. Embedded Systems */}
              <Link to={embeddedCourse.route} className="tcard tcard--periwinkle">
                <div className="tcard__art tcard__art--chip" aria-hidden="true">
                  <span className="chip-core" />
                  <span className="pin p1" />
                  <span className="pin p2" />
                  <span className="pin p3" />
                  <span className="pin p4" />
                </div>
                <h3>Embedded Systems</h3>
                <p>Circuits, ESP32 firmware &amp; Edge AI devices.</p>
                <div className="tcard__foot">
                  <span>1 program</span>
                  <span className="tcard__arrow" aria-hidden="true">
                    <ArrowRight size={15} />
                  </span>
                </div>
              </Link>

              {/* 4. Full Stack (staggered right column) */}
              <Link to={fullStackCourse.route} className="tcard tcard--cyan tcard--stagger">
                <div className="tcard__art tcard__art--code" aria-hidden="true">
                  <span className="cline c1" />
                  <span className="cline c2" />
                  <span className="cline c3" />
                </div>
                <h3>Full Stack</h3>
                <p>React, Node.js &amp; LLM-powered web apps.</p>
                <div className="tcard__foot">
                  <span>1 program</span>
                  <span className="tcard__arrow" aria-hidden="true">
                    <ArrowRight size={15} />
                  </span>
                </div>
              </Link>
            </div>

            <Link to={softSkillsCourse.route} className="track-board__slim">
              <span>Soft Skills &amp; Placement Preparation &middot; 3 months</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      <div className="container hero-path__mentors-row">
        <a href="#mentors" className="hero-path__mentors-link">
          Meet our {mentors.length} mentors &rarr;
        </a>
      </div>

      <div className="hero-path__wave" aria-hidden="true">
        <svg viewBox="0 0 1440 56" preserveAspectRatio="none">
          <path d="M0,26 C380,62 1060,-4 1440,26 L1440,56 L0,56 Z" />
        </svg>
      </div>
    </section>
  );
}
