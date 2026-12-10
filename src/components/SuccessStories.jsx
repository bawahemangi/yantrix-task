import { ArrowRight, Quote } from 'lucide-react';
import { transitionStories, testimonials } from '../data/sections';
import SectionHeading from './ui/SectionHeading';
import Carousel from './ui/Carousel';
import Badge from './ui/Badge';
import Reveal from './ui/Reveal';

export default function SuccessStories() {
  return (
    <section className="section section--soft" id="success-stories" aria-labelledby="stories-h">
      <div className="container">
        <SectionHeading
          id="stories-h"
          eyebrow="Learner Journeys"
          title="From classroom fundamentals to career readiness"
          subtitle="How structured practice, live projects, and mock interviews help learners build real confidence."
        />

        <div className="stories-grid">
          {transitionStories.map((s, idx) => (
            <Reveal key={s.id} delay={idx * 50}>
              <article className="story-card">
                <div className="story-card__head">
                  <div className="avatar avatar--sm" aria-hidden="true">{s.initials}</div>
                  <div>
                    <h3>{s.name}</h3>
                    <Badge variant="tint">{s.track}</Badge>
                  </div>
                </div>
                <div className="story-card__shift" aria-label={`Transition from ${s.before} to ${s.after}`}>
                  <span className="story-card__before">{s.before}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                  <span className="story-card__after">{s.after}</span>
                </div>
                <p>{s.summary}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="testimonials-wrap">
          <Carousel
            items={testimonials}
            ariaLabel="Learner testimonials"
            renderItem={(t) => (
              <blockquote className="testimonial-card">
                <Quote size={28} className="testimonial-card__quote-icon" aria-hidden="true" />
                <p className="testimonial-card__text">&ldquo;{t.quote}&rdquo;</p>
                <footer className="testimonial-card__foot">
                  <div className="avatar avatar--sm" aria-hidden="true">{t.initials}</div>
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.course}</span>
                  </div>
                </footer>
              </blockquote>
            )}
          />
        </div>
      </div>
    </section>
  );
}
