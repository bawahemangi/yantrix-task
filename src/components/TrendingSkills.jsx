import { useState } from 'react';
import { categories, courses } from '../data/courses';
import CourseCard from './CourseCard';

export default function TrendingSkills() {
  const [active, setActive] = useState('All');
  const shown = active === 'All' ? courses : courses.filter((c) => c.category === active);
  const onKey = (e) => {
    const i = categories.indexOf(active);
    if (e.key === 'ArrowRight') setActive(categories[(i + 1) % categories.length]);
    if (e.key === 'ArrowLeft') setActive(categories[(i - 1 + categories.length) % categories.length]);
  };
  return (
    <section className="skills" id="courses" aria-labelledby="skills-h">
      <div className="container">
        <h2 id="skills-h">Trending skills</h2>
        <p className="skills__sub">Pick a track and see the career programs we teach.</p>
        <div className="tabs" role="tablist" aria-label="Course categories" onKeyDown={onKey}>
          {categories.map((c) => (
            <button key={c} role="tab" aria-selected={active === c} tabIndex={active === c ? 0 : -1} className={`tab ${active === c ? 'is-active' : ''}`} onClick={() => setActive(c)}>{c}</button>
          ))}
        </div>
        <div className="cards" role="tabpanel">{shown.map((c) => <CourseCard key={c.id} course={c} />)}</div>
        <p className="skills__note">Durations are typical ranges and can vary by batch.</p>
      </div>
    </section>
  );
}
