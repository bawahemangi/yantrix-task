import { Building2, ArrowUpRight } from 'lucide-react';
import { getInitials } from '../data/mentors';

export default function MentorCard({ mentor, onOpen }) {
  const initials = getInitials(mentor.name);

  return (
    <article className="mcard">
      <div className="mcard__top">
        <span className="mcard__spec">{mentor.spec}</span>
        <span className="mcard__yrs">{mentor.years} YRS</span>
      </div>

      <div className="mcard__media">
        {mentor.photo ? (
          <img
            src={mentor.photo}
            alt={mentor.name}
            width="240"
            height="240"
            loading="lazy"
          />
        ) : (
          <div className="mcard__avatar" aria-hidden="true">
            <span>{initials}</span>
          </div>
        )}
      </div>

      <div className="mcard__body">
        <h3 className="mcard__name">{mentor.name}</h3>
        <p className="mcard__role">
          <Building2 size={14} aria-hidden="true" />
          <span>{mentor.role}</span>
        </p>
        <span className="mcard__exp">{mentor.years} YEARS OF EXPERIENCE</span>
        {mentor.blurb && <p className="mcard__blurb">{mentor.blurb}</p>}

        <button
          type="button"
          className="mcard__link"
          onClick={(e) => onOpen(mentor, e.currentTarget)}
          aria-label={`View full profile for ${mentor.name}`}
        >
          <span>View full profile</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
