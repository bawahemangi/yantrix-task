import { useState } from 'react';
import { courses } from '../data/courses';
import CourseCard from './CourseCard';
import Tabs from './ui/Tabs';
import SectionHeading from './ui/SectionHeading';

const explorerTabs = [
  { id: 'all', label: 'All Programs' },
  { id: 'cyber', label: 'Cybersecurity' },
  { id: 'dev', label: 'Development' },
  { id: 'data', label: 'Data & AI' },
  { id: 'biz', label: 'Business & Career' },
];

function filterCourses(tabId) {
  switch (tabId) {
    case 'cyber':
      return courses.filter((c) => c.id === 'cy');
    case 'dev':
      return courses.filter((c) => c.id === 'fs' || c.id === 'es');
    case 'data':
      return courses.filter((c) => c.id === 'ds' || c.id === 'da');
    case 'biz':
      return courses.filter((c) => c.id === 'ba' || c.id === 'sp');
    default:
      return courses;
  }
}

export default function TrendingSkills() {
  const [active, setActive] = useState('all');
  const shown = filterCourses(active);

  return (
    <section className="skills" id="courses" aria-labelledby="skills-h">
      <div className="container">
        <SectionHeading
          id="skills-h"
          eyebrow="Course Explorer"
          title="Discover Your Future in Technology."
          subtitle="Filter by career track and explore curricula taught online and at our Pune & Delhi centres."
        />
        <Tabs
          tabs={explorerTabs}
          activeTab={active}
          onChange={setActive}
          ariaLabel="Course explorer categories"
        />
        <div key={active} className="cards cards--fade" role="tabpanel" aria-label={`${active} courses`}>
          {shown.map((c) => <CourseCard key={c.id} course={c} />)}
        </div>
        <p className="skills__note">Durations are typical ranges and can vary by weekday or weekend batch.</p>
      </div>
    </section>
  );
}
