import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download } from 'lucide-react';
import logoDark from '../../assets/logo-dark.png';

/**
 * Sticky dark top bar for course detail pages (GUVI-style).
 */
export default function StickyNav({ links, onDownloadSyllabus, onEnroll }) {
  const [activeId, setActiveId] = useState(links[0]?.id || '');

  useEffect(() => {
    const sections = links.map((l) => document.getElementById(l.id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible?.target?.id) setActiveId(visible.target.id);
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0.05 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [links]);

  return (
    <header className="course-nav" id="top">
      <div className="container course-nav__in">
        <Link to="/" className="course-nav__logo" aria-label="Yantrix Technologies Home">
          <img src={logoDark} alt="Yantrix Technologies" height="36" />
        </Link>

        <nav aria-label="Course sections" className="course-nav__links">
          <ul>
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  className={activeId === l.id ? 'is-active' : ''}
                  onClick={() => setActiveId(l.id)}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="course-nav__actions">
          <button type="button" className="btn btn--outline-light btn--sm course-nav__dl" onClick={onDownloadSyllabus}>
            <Download size={15} aria-hidden="true" /> Download Syllabus
          </button>
          <button type="button" className="btn btn--white btn--sm" onClick={onEnroll}>
            Enroll Now <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
