import { useEffect, useRef, useState } from 'react';
import { siteConfig } from '../data/siteConfig';

function CountUp({ target, isYear }) {
  const [val, setVal] = useState(isYear ? target : 0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || isYear) {
      setVal(target);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 800;
          const start = performance.now();
          const tick = (now) => {
            const p = Math.min((now - start) / duration, 1);
            setVal(Math.round(p * target));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, isYear]);

  return <span ref={ref}>{val}</span>;
}

export default function StatsBand() {
  return (
    <section className="stats-band" aria-label="Yantrix key facts">
      <div className="container">
        <div className="stats-grid">
          {siteConfig.stats.map((s) => (
            <div key={s.id} className="stat-item">
              <div className="stat-item__num">
                <CountUp target={s.value} isYear={s.isYear} />
                {s.suffix}
              </div>
              <div className="stat-item__label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
