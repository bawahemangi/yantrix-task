import { useEffect, useMemo, useRef, useState } from 'react';

function splitRows(items) {
  const rowCount = items.length <= 6 ? 1 : items.length <= 12 ? 2 : 3;
  const rows = Array.from({ length: rowCount }, () => []);
  items.forEach((item, idx) => {
    rows[idx % rowCount].push(item);
  });

  // Ensure each row has enough tiles to cover > 2x viewport seamlessly
  return rows.map((row) => {
    const filled = [...row];
    while (filled.length < 8) {
      filled.push(...row);
    }
    return filled;
  });
}

const durations = ['46s', '56s', '64s'];

export default function LogoMarquee({
  items,
  ariaLabel = 'Companies where Yantrix learners have been placed',
}) {
  const wrapRef = useRef(null);
  const [inView, setInView] = useState(false);

  const rows = useMemo(() => splitRows(items), [items]);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!items || items.length === 0) return null;

  return (
    <div
      ref={wrapRef}
      className={`lmarquee ${inView ? 'is-running' : ''}`}
    >
      {/* Plain screen-reader list */}
      <ul className="sr-only" aria-label={ariaLabel}>
        {items.map((c) => (
          <li key={c.name}>{c.name}</li>
        ))}
      </ul>

      <div className="lmarquee__rows">
        {rows.map((row, rIdx) => {
          const reverse = rIdx % 2 === 1;
          return (
            <div
              key={rIdx}
              className={`lmarquee__row ${rIdx === 2 ? 'lmarquee__row--third' : ''}`}
            >
              <ul
                className={`lmarquee__track ${reverse ? 'is-reverse' : ''}`}
                style={{ '--duration': durations[rIdx % durations.length] }}
                aria-hidden="true"
              >
                {row.map((c, idx) => (
                  <li key={`${c.name}-a-${idx}`} className="lmarquee__tile">
                    {c.logo ? (
                      <img src={c.logo} alt={c.name} width="140" height="36" loading="lazy" />
                    ) : (
                      <span>{c.name}</span>
                    )}
                  </li>
                ))}
                {row.map((c, idx) => (
                  <li key={`${c.name}-b-${idx}`} className="lmarquee__tile" aria-hidden="true">
                    {c.logo ? (
                      <img src={c.logo} alt="" width="140" height="36" loading="lazy" />
                    ) : (
                      <span>{c.name}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
