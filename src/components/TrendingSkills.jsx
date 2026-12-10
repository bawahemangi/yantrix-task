import { useState } from 'react';
import { categories, courses } from '../data/courses';
import CourseCard from './CourseCard';
import Tabs from './ui/Tabs';
import SectionHeading from './ui/SectionHeading';

const categoryTabs = categories.map((c) => ({ id: c, label: c }));

export default function TrendingSkills() {
  const [active, setActive] = useState('All');
  const shown = active === 'All' ? courses : courses.filter((c) => c.category === active);

  return (
    <section className="skills" id="courses" aria-labelledby="skills-h">
      <div className="container">
        <SectionHeading
          id="skills-h"
          eyebrow="Career-Ready Curriculum"
          title="Trending skills & programs"
          subtitle="Pick a track to explore the career programs we teach online and at our centres."
        />
        <Tabs
          tabs={categoryTabs}
          activeTab={active}
          onChange={setActive}
          ariaLabel="Course categories"
        />
        <div className="cards" role="tabpanel" aria-label={`${active} courses`}>
          {shown.map((c) => <CourseCard key={c.id} course={c} />)}
        </div>
        <p className="skills__note">Durations are typical ranges and can vary by weekday or weekend batch.</p>
      </div>
    </section>
  );
}
