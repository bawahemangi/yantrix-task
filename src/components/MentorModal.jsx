import { useEffect, useRef, useState } from 'react';
import { Building2, Code2, Sparkles, X } from 'lucide-react';
import { getInitials } from '../data/mentors';

export default function MentorModal({ mentor, onClose, returnFocusRef }) {
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [mentor?.slug]);

  useEffect(() => {
    if (!mentor) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    closeBtnRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      returnFocusRef?.current?.focus?.();
    };
  }, [mentor, onClose, returnFocusRef]);

  if (!mentor) return null;

  const initials = getInitials(mentor.name);
  const expMatch = mentor.years?.match(/[\d.]+\+?/);
  const expShort = expMatch ? expMatch[0] : mentor.years;

  return (
    <div
      className="mmodal-backdrop"
      role="presentation"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        ref={dialogRef}
        className="mmodal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="mentor-modal-title"
      >
        <button
          ref={closeBtnRef}
          type="button"
          className="mmodal__close"
          onClick={onClose}
          aria-label="Close mentor profile"
        >
          <X size={18} aria-hidden="true" />
        </button>

        <div className="mmodal__head">
          <h2 id="mentor-modal-title">{mentor.name}</h2>
          <p className="mmodal__role">{mentor.role}</p>
        </div>

        <div className="mmodal__grid">
          <div className="mmodal__left">
            <div className="mmodal__photo-box">
              {mentor.photo && !imgError ? (
                <img
                  src={mentor.photo}
                  alt={mentor.name}
                  width="240"
                  height="260"
                  loading="lazy"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="mmodal__avatar" aria-hidden="true">
                  <span>{initials}</span>
                </div>
              )}
            </div>
            <div className="mmodal__exp-box">
              <strong>{expShort}</strong>
              <span>years experience</span>
            </div>
          </div>

          <div className="mmodal__right">
            <span className="mmodal__spec-tag">
              <Sparkles size={13} aria-hidden="true" /> {mentor.spec}
            </span>

            {mentor.blurb && <p className="mmodal__blurb">{mentor.blurb}</p>}

            {mentor.org && mentor.org.length > 0 && !mentor.blurb && (
              <p className="mmodal__blurb">{mentor.org.join(' · ')}</p>
            )}

            {mentor.skills?.length > 0 && (
              <div className="mmodal__block">
                <h3>
                  <Code2 size={14} aria-hidden="true" /> TECHNICAL SKILLS
                </h3>
                <ul className="mmodal__chips">
                  {mentor.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            )}

            {mentor.industry?.length > 0 && (
              <div className="mmodal__block">
                <h3>
                  <Building2 size={14} aria-hidden="true" /> INDUSTRY EXPERIENCE
                </h3>
                <ul className="mmodal__chips">
                  {mentor.industry.map((ind) => (
                    <li key={ind}>{ind}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
