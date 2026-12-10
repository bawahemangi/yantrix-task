import { useState } from 'react';
import {
  BrainCircuit,
  Cloud,
  Code2,
  Cpu,
  GraduationCap,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { getInitials } from '../data/mentors';

const specMeta = {
  'Cyber Security': { key: 'cyber', icon: ShieldCheck },
  'Data Science': { key: 'data', icon: BrainCircuit },
  'Full Stack': { key: 'fullstack', icon: Code2 },
  'Embedded Systems': { key: 'embedded', icon: Cpu },
  'Soft Skills': { key: 'soft', icon: Sparkles },
  'Cloud & DevOps': { key: 'cloud', icon: Cloud },
  'Technical Training': { key: 'training', icon: GraduationCap },
};

export default function MentorCard({ mentor, delay = 0, onOpen }) {
  const [imgError, setImgError] = useState(false);
  const initials = getInitials(mentor.name);
  const meta = specMeta[mentor.spec] || { key: 'data', icon: Sparkles };
  const SpecIcon = meta.icon;

  const expMatch = mentor.years?.match(/[\d.]+\+?/);
  const expBadge = expMatch ? `${expMatch[0]} yrs` : null;

  const handleMouseMove = (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <article
      className={`expert-card expert-card--${meta.key}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      onMouseMove={handleMouseMove}
    >
      <button
        type="button"
        className="expert-card__btn"
        onClick={(e) => onOpen?.(mentor, e.currentTarget)}
        aria-label={`View full profile for ${mentor.name}`}
      >
        <div className="expert-card__badges">
          <span className="expert-card__spec-chip">
            <SpecIcon size={12} aria-hidden="true" />
            <span>{mentor.spec}</span>
          </span>
          {expBadge && <span className="expert-card__exp-chip">{expBadge}</span>}
        </div>

        <div className="expert-card__media">
          <div className="expert-card__halo" aria-hidden="true" />
          <div className="expert-card__ring" aria-hidden="true" />
          {mentor.photo && !imgError ? (
            <img
              src={mentor.photo}
              alt={mentor.name}
              width="260"
              height="286"
              loading="lazy"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="expert-card__placeholder" aria-hidden="true">
              <span>{initials}</span>
            </div>
          )}
        </div>

        <div className="expert-card__info">
          <h3 className="expert-card__name">{mentor.name}</h3>

          {mentor.org && mentor.org.length > 0 && (
            <p className="expert-card__org">
              {mentor.org.map((line, i) => (
                <span key={line}>
                  {i > 0 && <br />}
                  {line}
                </span>
              ))}
            </p>
          )}

          <p className="expert-card__years">{mentor.years}</p>
          <p className="expert-card__role">{mentor.role}</p>
        </div>

        {mentor.socials?.length > 0 && (
          <div className="expert-card__socials" aria-hidden="true">
            {mentor.socials.map((s) => (
              <span key={s.label}>{s.label}</span>
            ))}
          </div>
        )}
      </button>
    </article>
  );
}
