import { Link } from 'react-router-dom';
import { Clock, Layers, BarChart2, ArrowRight } from 'lucide-react';
import { courses } from '../data/courses';
import SectionHeading from './ui/SectionHeading';
import Badge from './ui/Badge';
import Accordion from './ui/Accordion';
import Reveal from './ui/Reveal';

const featuredCourses = courses.filter((c) => c.featured);

export default function FeaturedPrograms() {
  return (
    <section className="section section--tint" id="featured-programs" aria-labelledby="featured-h">
      <div className="container">
        <SectionHeading
          id="featured-h"
          eyebrow="Flagship Tracks"
          title="Featured career programs"
          subtitle="Deep-dive curricula with expandable module outlines, live projects, and mentor-led labs."
        />

        <div className="featured-grid">
          {featuredCourses.map((course, idx) => {
            const Icon = course.icon;
            const accordionItems = course.syllabus.map((mod, mIdx) => ({
              id: `${course.id}-mod-${mIdx}`,
              title: mod.title,
              content: <p>{mod.detail}</p>,
            }));

            return (
              <Reveal key={course.id} delay={idx * 60}>
                <article className="featured-card">
                  <div className="featured-card__head">
                    <span className="card__icon"><Icon size={24} aria-hidden="true" /></span>
                    <div className="card__badges">
                      {course.badge && <Badge variant="trending">{course.badge}</Badge>}
                      <Badge variant="tint">{course.category}</Badge>
                    </div>
                  </div>

                  <h3>{course.title}</h3>
                  <p className="featured-card__blurb">{course.blurb}</p>

                  <ul className="featured-card__meta">
                    <li><Clock size={15} aria-hidden="true" /><span>{course.duration}</span></li>
                    <li><BarChart2 size={15} aria-hidden="true" /><span>{course.level}</span></li>
                    <li><Layers size={15} aria-hidden="true" /><span>{course.modules}</span></li>
                  </ul>

                  <ul className="card__tools" aria-label="Core tools">
                    {course.tools.map((t) => <li key={t}>{t}</li>)}
                  </ul>

                  <div className="featured-card__syllabus">
                    <span className="featured-card__label">Syllabus outline</span>
                    <Accordion items={accordionItems} className="accordion--compact" />
                  </div>

                  <div className="featured-card__cta">
                    <a className="btn btn--primary" href="#contact">Enquire &amp; Book Demo</a>
                    <Link className="btn btn--ghost" to={course.route}>
                      Program page <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
