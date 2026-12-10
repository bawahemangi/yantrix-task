import { Clock, Layers, BarChart2, ArrowUpRight } from 'lucide-react';
import Badge from './ui/Badge';

export default function CourseCard({ course }) {
  const Icon = course.icon;
  return (
    <article className="card">
      <div className="card__top">
        <span className="card__icon"><Icon size={22} aria-hidden="true" /></span>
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
      </ul>
      <ul className="card__tools" aria-label="Tools covered">
        {course.tools.map((t) => <li key={t}>{t}</li>)}
      </ul>
      <div className="card__cta">
        <a className="btn btn--ghost btn--sm" href={course.url} target="_blank" rel="noreferrer noopener">
          View syllabus <ArrowUpRight size={14} aria-hidden="true" />
        </a>
        <a className="btn btn--primary btn--sm" href="#contact">Enquire</a>
      </div>
    </article>
  );
}
