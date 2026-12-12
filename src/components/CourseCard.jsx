import { Link } from 'react-router-dom';
import { ArrowRight, BarChart2, Clock, Layers, Monitor } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import Badge from './ui/Badge';

function CourseVisual({ id }) {
  switch (id) {
    case 'cy':
      return (
        <svg viewBox="0 0 120 44" className="cvis" aria-hidden="true">
          <path d="M24 8 L36 12 V22 C36 29 30 34 24 36 C18 34 12 29 12 22 V12 Z" fill="rgba(37,99,235,0.14)" stroke="#1d4ed8" strokeWidth="2" />
          <circle cx="62" cy="22" r="4" fill="#2563eb" />
          <circle cx="88" cy="12" r="4" fill="#0284c7" />
          <circle cx="96" cy="30" r="4" fill="#38bdf8" />
          <path d="M40 22 H58 M66 20 L84 13 M66 24 L92 29" stroke="#2563eb" strokeWidth="1.5" strokeDasharray="3 2" />
        </svg>
      );
    case 'es':
      return (
        <svg viewBox="0 0 120 44" className="cvis" aria-hidden="true">
          <rect x="44" y="10" width="32" height="24" rx="5" fill="#1d4ed8" />
          <rect x="52" y="16" width="16" height="12" rx="2" fill="#93c5fd" />
          <path d="M22 16 H44 M22 28 H44 M76 16 H98 M76 28 H98" stroke="#0284c7" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'da':
      return (
        <svg viewBox="0 0 120 44" className="cvis" aria-hidden="true">
          <rect x="24" y="24" width="10" height="14" rx="2" fill="#93c5fd" />
          <rect x="40" y="18" width="10" height="20" rx="2" fill="#60a5fa" />
          <rect x="56" y="12" width="10" height="26" rx="2" fill="#2563eb" />
          <rect x="72" y="20" width="10" height="18" rx="2" fill="#38bdf8" />
          <rect x="88" y="8" width="10" height="30" rx="2" fill="#1d4ed8" />
        </svg>
      );
    case 'ds':
      return (
        <svg viewBox="0 0 120 44" className="cvis" aria-hidden="true">
          <path d="M18 34 Q46 28 62 20 T102 10" fill="none" stroke="#2563eb" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="28" cy="31" r="3.5" fill="#0284c7" />
          <circle cx="52" cy="23" r="3.5" fill="#1d4ed8" />
          <circle cx="76" cy="16" r="3.5" fill="#38bdf8" />
          <circle cx="98" cy="11" r="4" fill="#0f172a" />
        </svg>
      );
    case 'ba':
      return (
        <svg viewBox="0 0 120 44" className="cvis" aria-hidden="true">
          <rect x="16" y="15" width="22" height="14" rx="4" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.5" />
          <rect x="50" y="7" width="22" height="12" rx="4" fill="#2563eb" />
          <rect x="50" y="25" width="22" height="12" rx="4" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />
          <rect x="84" y="15" width="22" height="14" rx="4" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="1.5" />
          <path d="M38 22 H44 V13 H50 M44 22 V31 H50 M72 13 H78 V22 H84 M72 31 H78 V22" fill="none" stroke="#2563eb" strokeWidth="1.5" />
        </svg>
      );
    case 'fs':
      return (
        <svg viewBox="0 0 120 44" className="cvis" aria-hidden="true">
          <rect x="20" y="7" width="80" height="30" rx="6" fill="#0f172a" />
          <circle cx="29" cy="14" r="2" fill="#38bdf8" />
          <circle cx="36" cy="14" r="2" fill="#60a5fa" />
          <rect x="28" y="21" width="38" height="4" rx="2" fill="#38bdf8" />
          <rect x="28" y="28" width="54" height="4" rx="2" fill="#93c5fd" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 120 44" className="cvis" aria-hidden="true">
          <rect x="20" y="10" width="44" height="20" rx="10" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.5" />
          <rect x="56" y="16" width="44" height="20" rx="10" fill="#2563eb" />
          <rect x="30" y="18" width="24" height="4" rx="2" fill="#1d4ed8" />
          <rect x="66" y="24" width="24" height="4" rx="2" fill="#ffffff" />
        </svg>
      );
  }
}

export default function CourseCard({ course }) {
  return (
    <article className="card card--v2">
      <div className="card__vis-wrap">
        <CourseVisual id={course.id} />
        <div className="card__badges">
          {course.badge && <Badge variant="trending">{course.badge}</Badge>}
          <Badge variant="tint">{course.category}</Badge>
        </div>
      </div>

      <h3>{course.title}</h3>
      <p>{course.blurb}</p>

      <ul className="card__meta">
        <li><Clock size={15} aria-hidden="true" />{course.duration}</li>
        <li><BarChart2 size={15} aria-hidden="true" />{course.level}</li>
        <li><Layers size={15} aria-hidden="true" />{course.modules}</li>
        <li><Monitor size={15} aria-hidden="true" />Online &amp; Offline</li>
      </ul>

      <ul className="card__tools" aria-label="Technologies covered">
        {course.tools.map((t) => <li key={t}>{t}</li>)}
      </ul>

      <div className="card__cta">
        <Link className="btn btn--ghost btn--sm" to={course.route}>
          View details <ArrowRight size={14} aria-hidden="true" />
        </Link>
        <a
          className="btn btn--primary btn--sm"
          href={siteConfig.whatsapp}
          target="_blank"
          rel="noreferrer noopener"
        >
          Enquire now
        </a>
      </div>
    </article>
  );
}
