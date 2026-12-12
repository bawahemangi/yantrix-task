import { ArrowRight, Building2, Layers, MessageCircle, Monitor } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { courses } from '../data/courses';
import YantrixLineMap from './YantrixLineMap';

export default function Hero() {
  return (
    <section className="hero-line" aria-labelledby="hero-h">
      <div className="container hero-line__in">
        <div className="hero-line__left">
          <span className="hero-line__brand">From Graduate to Industry-Ready Professional</span>
          <h1 id="hero-h" className="hero-line__title">
            Your Degree Was the Beginning.{' '}
            <span className="hero-line__hl">Your Career Starts Here.</span>
          </h1>
          <p className="hero-line__sub">
            Learn in-demand IT skills. Build real-world projects. Prepare for your first IT opportunity with Yantrix.
          </p>

          <div className="hero-line__cta">
            <a className="btn btn--primary btn--lg" href="#courses">
              Explore Programs <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a
              className="btn btn--ghost btn--lg"
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noreferrer noopener"
            >
              <MessageCircle size={17} aria-hidden="true" /> Talk to an Expert
            </a>
          </div>
        </div>

        <div className="hero-line__right">
          <YantrixLineMap />
        </div>
      </div>

      {/* Slim Verified-Facts Strip */}
      <div className="hero-facts">
        <div className="container">
          <ul className="hero-facts__list" aria-label="Verified Yantrix facts">
            <li>
              <Layers size={16} aria-hidden="true" />
              <span>{courses.length} career programs</span>
            </li>
            <li>
              <Monitor size={16} aria-hidden="true" />
              <span>Online &amp; offline batches</span>
            </li>
            <li>
              <Building2 size={16} aria-hidden="true" />
              <span>{siteConfig.centres.length} centres &middot; Pune &amp; Delhi</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
