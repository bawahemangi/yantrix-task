import { MessageCircle, Sparkles } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';

// VERIFY WITH YANTRIX: Replace this prepared placeholder once verified student testimonials are supplied.
export default function SuccessStories() {
  return (
    <section className="section section--soft" id="success-stories" aria-labelledby="stories-h">
      <div className="container">
        <SectionHeading
          id="stories-h"
          eyebrow="Learner Stories"
          title="Real People. Real Progress. Real Careers."
          subtitle="Verified learner stories and project showcases from Yantrix cohorts."
        />

        <Reveal>
          <div className="stories-placeholder">
            <span className="stories-placeholder__icon" aria-hidden="true">
              <Sparkles size={24} />
            </span>
            <h3>Verified learner stories coming soon</h3>
            <p>
              We publish only verified student testimonials and outcomes confirmed by our learners. Want to speak with our academic team or attend a live demo class to see how cohorts run?
            </p>
            <div className="stories-placeholder__cta">
              <a className="btn btn--primary" href="#contact">Book a Free Demo</a>
              <a
                className="btn btn--ghost"
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noreferrer noopener"
              >
                <MessageCircle size={16} aria-hidden="true" /> Talk on WhatsApp
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
