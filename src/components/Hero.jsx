import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  BrainCircuit,
  Code2,
  Cpu,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import mark from '../assets/logo-mark.png';

const headlineWords = [
  { text: 'Practical', hl: false },
  { text: 'IT', hl: false },
  { text: 'Training', hl: false },
  { text: 'for', hl: false },
  { text: 'Real', hl: true },
  { text: 'Careers', hl: true },
];

const floatingChips = [
  { icon: Code2, label: 'Full Stack', cls: 'hchip--1' },
  { icon: BrainCircuit, label: 'Data Science & AI', cls: 'hchip--2' },
  { icon: ShieldCheck, label: 'Cybersecurity', cls: 'hchip--3' },
  { icon: Cpu, label: 'Embedded Systems', cls: 'hchip--4' },
];

const heroStats = [
  { target: 7, prefix: '', suffix: '', label: 'Career Courses' },
  { target: 15, prefix: '~', suffix: '', label: 'Learners / Batch' },
  { target: 2, prefix: '', suffix: '', label: 'Centres · Pune & Delhi' },
];

function HeroStatCount({ target, prefix = '', suffix = '' }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVal(target);
      return;
    }
    const start = performance.now();
    const duration = 750;
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(eased * target));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [target]);

  return (
    <strong>
      {prefix}
      {val}
      {suffix}
    </strong>
  );
}

export default function Hero({ onBookDemo }) {
  const [imgErr, setImgErr] = useState(false);

  return (
    <section className="hero-v2" aria-labelledby="hero-h">
      <div className="hero-v2__blobs" aria-hidden="true">
        <span className="hblob hblob--1" />
        <span className="hblob hblob--2" />
        <span className="hblob hblob--3" />
      </div>

      <div className="container hero-v2__in">
        <div className="hero-v2__left">
          <span className="hero-v2__eyebrow">
            <Sparkles size={14} aria-hidden="true" />
            Admissions open &middot; Online &amp; Classroom batches
          </span>

          <h1 id="hero-h" className="hero-v2__title">
            {headlineWords.map((w, idx) => (
              <span
                key={`${w.text}-${idx}`}
                className={`hword ${w.hl ? 'hword--hl' : ''}`}
                style={{ animationDelay: `${idx * 55}ms` }}
              >
                {w.text}{' '}
              </span>
            ))}
          </h1>

          <p className="hero-v2__sub">
            Master Data, Cybersecurity, Embedded Systems and Full Stack with working mentors, live projects, and placement assistance.
          </p>

          <div className="hero-v2__cta">
            <button type="button" className="btn btn--primary btn--lg" onClick={onBookDemo}>
              Book Free Demo <ArrowRight size={17} aria-hidden="true" />
            </button>
            <a className="btn btn--ghost btn--lg" href="#courses">
              Explore Courses
            </a>
          </div>

          <ul className="hero-v2__stats" aria-label="Key institute facts">
            {heroStats.map((s) => (
              <li key={s.label} className="hstat-chip">
                <HeroStatCount target={s.target} prefix={s.prefix} suffix={s.suffix} />
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-v2__right" aria-hidden="true">
          <div className="hero-stage">
            <div className="hero-stage__dots" />
            <div className="hero-stage__blob" />
            <div className="hero-stage__ring" />

            {!imgErr ? (
              <img
                className="hero-stage__person"
                src="/images/hero-person.png"
                alt=""
                width="440"
                height="460"
                onError={() => setImgErr(true)}
              />
            ) : (
              <div className="hero-stage__fallback">
                <div className="hero-stage__disc">
                  <img src={mark} alt="" className="hero-stage__mark" />
                </div>
              </div>
            )}

            {floatingChips.map(({ icon: Icon, label, cls }) => (
              <span key={label} className={`hchip ${cls}`}>
                <span className="hchip__icon">
                  <Icon size={17} />
                </span>
                <span>{label}</span>
              </span>
            ))}

            <span className="hbadge-place">
              <Award size={15} />
              <span>Placement assistance</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
