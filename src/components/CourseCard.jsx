import { Clock, Layers, BarChart2 } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export default function CourseCard({ course }) {
  const Icon = course.icon;
  return (
    <article className="card">
      <div className="card__top">
        <span className="card__icon"><Icon size={22} /></span>
        <span className="tag">{course.category}</span>
      </div>
      <h3>{course.title}</h3>
      <p>{course.blurb}</p>
      <ul className="card__meta">
        <li><Clock size={15} />{course.duration}</li>
        <li><BarChart2 size={15} />{course.level}</li>
        <li><Layers size={15} />{course.modules}</li>
      </ul>
      <ul className="card__tools">{course.tools.map((t) => <li key={t}>{t}</li>)}</ul>
      <div className="card__cta">
        <a className="btn btn--ghost btn--sm" href={course.url} target="_blank" rel="noreferrer">View syllabus</a>
        <a className="btn btn--primary btn--sm" href={siteConfig.whatsapp} target="_blank" rel="noreferrer">Enquire</a>
      </div>
    </article>
  );
}
