import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, X } from 'lucide-react';
import { interchangeStations, transitLines } from '../data/lineMap';
import { siteConfig } from '../data/siteConfig';

export default function YantrixLineMap() {
  const [hoveredId, setHoveredId] = useState(null);
  const [pinnedId, setPinnedId] = useState(null);
  const [introDone, setIntroDone] = useState(false);

  const activeId = hoveredId || pinnedId;
  const activeLine = transitLines.find((l) => l.id === activeId) || null;

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setIntroDone(true);
      return;
    }
    const id = window.setTimeout(() => setIntroDone(true), 2400);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    const onEsc = (e) => {
      if (e.key === 'Escape') {
        setPinnedId(null);
        setHoveredId(null);
      }
    };
    document.addEventListener('keydown', onEsc);
    return () => document.removeEventListener('keydown', onEsc);
  }, []);

  const togglePin = (id) => {
    setPinnedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="ylmap" aria-label="Interactive Yantrix career transit map">
      <div className="ylmap__board">
        {/* Left Terminals in DOM order */}
        <div className="ylmap__terminals" role="group" aria-label="Program lines">
          {transitLines.map((line) => {
            const Icon = line.icon;
            const isSelected = activeId === line.id;
            const isDimmed = Boolean(activeId && activeId !== line.id);

            return (
              <button
                key={line.id}
                type="button"
                className={`ylterm ${isSelected ? 'is-active' : ''} ${isDimmed ? 'is-dimmed' : ''}`}
                style={{ '--line-color': line.color }}
                aria-pressed={pinnedId === line.id}
                onMouseEnter={() => setHoveredId(line.id)}
                onMouseLeave={() => setHoveredId(null)}
                onFocus={() => setHoveredId(line.id)}
                onBlur={() => setHoveredId(null)}
                onClick={() => togglePin(line.id)}
              >
                <span className="ylterm__icon" aria-hidden="true">
                  <Icon size={16} />
                </span>
                <span className="ylterm__name">{line.shortName}</span>
                <span
                  className={`ylterm__swatch ${line.dash ? 'is-dashed' : ''}`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>

        {/* Desktop / Tablet Inline SVG Map */}
        <div className="ylmap__svg-wrap" aria-hidden="true">
          <svg viewBox="0 0 680 360" className={`ylmap__svg ${introDone ? 'is-ready' : ''}`}>
            {/* Transit Lines */}
            {transitLines.map((line, idx) => {
              const isSelected = activeId === line.id;
              const isDimmed = Boolean(activeId && activeId !== line.id);

              return (
                <g key={line.id}>
                  <path
                    d={line.path}
                    fill="none"
                    stroke={line.color}
                    strokeWidth={isSelected ? 11 : 10}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray={line.dash || undefined}
                    className={`ylpath ${isSelected ? 'is-active' : ''} ${isDimmed ? 'is-dimmed' : ''}`}
                    style={{ '--draw-delay': `${idx * 160}ms` }}
                    onMouseEnter={() => setHoveredId(line.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onClick={() => togglePin(line.id)}
                  />
                  {isSelected && (
                    <circle
                      r="6"
                      fill="#f59e0b"
                      stroke="#ffffff"
                      strokeWidth="2"
                      className="ylmarker"
                      style={{ offsetPath: `path("${line.path}")` }}
                    />
                  )}
                </g>
              );
            })}

            {/* Interchange Stations */}
            {interchangeStations.map((st, idx) => (
              <g
                key={st.id}
                className={`ylstation ${introDone ? 'is-popped' : ''}`}
                style={{ '--pop-delay': `${1800 + idx * 140}ms` }}
              >
                <circle
                  cx={st.x}
                  cy={st.y}
                  r={st.isTerminal ? 12 : 9}
                  fill={st.isTerminal ? '#02040c' : '#ffffff'}
                  stroke="#f59e0b"
                  strokeWidth="4"
                />
                <text
                  x={st.x}
                  y={st.y + 30}
                  textAnchor="middle"
                  className={`ylstation__label ${st.isTerminal ? 'is-terminal' : ''}`}
                >
                  {st.label}
                </text>
              </g>
            ))}
          </svg>
        </div>

        {/* Mobile Interchange Summary */}
        <div className="ylmap__mobile-stations" aria-hidden="true">
          {interchangeStations.map((st) => (
            <span key={st.id} className={`ylm-pill ${st.isTerminal ? 'is-terminal' : ''}`}>
              {st.label}
            </span>
          ))}
        </div>
      </div>

      {/* Course Detail Card (Bottom Sheet on Mobile) */}
      {activeLine ? (
        <div className="ylcard" role="region" aria-label={`${activeLine.title} details`}>
          <div className="ylcard__head">
            <div>
              <span className="ylcard__cat">{activeLine.category}</span>
              <h3>{activeLine.title}</h3>
            </div>
            {pinnedId && (
              <button
                type="button"
                className="ylcard__close"
                onClick={() => setPinnedId(null)}
                aria-label="Clear selected program"
              >
                <X size={16} aria-hidden="true" />
              </button>
            )}
          </div>

          <p className="ylcard__meta">
            <span>{activeLine.duration}</span>
            <span>&middot;</span>
            <span>{activeLine.level}</span>
            <span>&middot;</span>
            <span>{activeLine.modules}</span>
          </p>

          <ul className="ylcard__tools" aria-label="Core tools">
            {activeLine.tools.slice(0, 3).map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>

          <div className="ylcard__cta">
            <Link className="btn btn--primary btn--sm" to={activeLine.route}>
              View program <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <a
              className="btn btn--ghost btn--sm"
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noreferrer noopener"
            >
              <MessageCircle size={14} aria-hidden="true" /> Enquire
            </a>
          </div>
        </div>
      ) : (
        <p className="ylmap__hint">
          Hover, focus, or tap any program line to preview its route &amp; tools.
        </p>
      )}
    </div>
  );
}
