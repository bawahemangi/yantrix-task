import { useState } from 'react';
import { getInitials } from '../data/mentors';

export default function MentorCard({ mentor, delay = 0, onOpen }) {
  const [imgError, setImgError] = useState(false);
  const initials = getInitials(mentor.name);

  return (
    <article
      className="expert-card"
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      <button
        type="button"
        className="expert-card__btn"
        onClick={(e) => onOpen?.(mentor, e.currentTarget)}
        aria-label={`View full profile for ${mentor.name}`}
      >
        <div className="expert-card__media">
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
      </button>
    </article>
  );
}
