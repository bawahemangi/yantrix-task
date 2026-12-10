import { useEffect, useRef, useState } from 'react';
import { AlertCircle, Briefcase, CalendarDays, Layers, Users } from 'lucide-react';
import { statsMotionConfig, yantrixNumbers } from '../data/stats';
import CountUp from './ui/CountUp';

const iconMap = {
  CalendarDays,
  Layers,
  Briefcase,
  Users,
};

function StatCard({ item, active, index }) {
  const [landed, setLanded] = useState(false);
  const Icon = iconMap[item.icon] || Layers;
  const delay = index * statsMotionConfig.staggerMs;

  const isRange = typeof item.to === 'number' && typeof item.from === 'number' && item.separator;

  return (
    <article
      className={`yn-card ${active ? 'is-active' : ''} ${landed ? 'is-landed' : ''}`}
      style={{ '--stagger': `${delay}ms` }}
    >
      <div className="yn-card__icon-wrap" aria-hidden="true">
        <span className="yn-card__ring" />
        <span className="yn-card__icon">
          <Icon size={24} />
        </span>
      </div>

      <div className="yn-card__num">
        {isRange ? (
          <span className="yn-range">
            <span className="sr-only">{`${item.from}${item.separator}${item.to}`}</span>
            <CountUp
              from={0}
              to={item.from}
              duration={statsMotionConfig.durationMs}
              active={active}
              delay={delay}
            />
            <span className="yn-range__sep" aria-hidden="true">{item.separator}</span>
            <CountUp
              from={0}
              to={item.to}
              duration={statsMotionConfig.durationMs}
              active={active}
              delay={delay}
              onDone={() => setLanded(true)}
            />
          </span>
        ) : (
          <CountUp
            from={item.from ?? 0}
            to={item.value}
            duration={statsMotionConfig.durationMs}
            suffix={item.suffix || ''}
            active={active}
            delay={delay}
            onDone={() => setLanded(true)}
          />
        )}
      </div>

      <h3 className="yn-card__label">{item.label}</h3>
      <p className="yn-card__desc">{item.desc}</p>
    </article>
  );
}

export default function StatsSection() {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(
    () => typeof IntersectionObserver === 'undefined'
  );

  useEffect(() => {
    if (active) return;
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [active]);

  return (
    <section ref={sectionRef} className="yn-sec" id="yantrix-numbers" aria-labelledby="yn-h">
      <div className="yn-bg" aria-hidden="true">
        <div className="yn-bg__dots" />
        <span className="yn-bg__blob yn-bg__blob--1" />
        <span className="yn-bg__blob yn-bg__blob--2" />
      </div>

      <div className="container yn-in">
        <header className="yn-head">
          <span className="yn-eyebrow">YANTRIX IN NUMBERS</span>
          <h2 id="yn-h">IT institute, serious standards</h2>
          <p>Real, verifiable facts. No inflated counts, no fake promises. Just focused, practical IT training.</p>
        </header>

        <div className="yn-grid">
          {yantrixNumbers.map((item, idx) => (
            <StatCard key={item.id} item={item} active={active} index={idx} />
          ))}
        </div>

        <p className="yn-disclaimer" role="note">
          <AlertCircle size={15} aria-hidden="true" />
          <span>Placement assistance, not guaranteed &mdash; Yantrix Technologies provides structured career guidance and interview preparation.</span>
        </p>
      </div>
    </section>
  );
}
