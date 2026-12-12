import { ArrowRight, Mail, MessageCircle, Phone } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export default function FinalCtaBand() {
  return (
    <section className="final-cta" aria-labelledby="final-cta-h">
      <div className="container final-cta__in">
        <div className="final-cta__copy">
          <span className="final-cta__eyebrow">From Graduate to Industry-Ready Professional</span>
          <h2 id="final-cta-h">Your Future in Tech Doesn&rsquo;t Have to Wait.</h2>
          <p>
            Explore our 7 career programs or speak directly with an admissions counsellor in Pune or Delhi.
          </p>

          <div className="final-cta__contact">
            <a href={siteConfig.tel}>
              <Phone size={15} aria-hidden="true" /> {siteConfig.phoneLabel}
            </a>
            <a href={`mailto:${siteConfig.email}`}>
              <Mail size={15} aria-hidden="true" /> {siteConfig.email}
            </a>
          </div>
        </div>

        <div className="final-cta__actions">
          <a className="btn btn--white btn--lg" href="#courses">
            Explore Programs <ArrowRight size={17} aria-hidden="true" />
          </a>
          <a className="btn btn--primary btn--lg" href="#contact">
            Enquire Now
          </a>
          <a
            className="btn btn--outline-light btn--lg"
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noreferrer noopener"
          >
            <MessageCircle size={17} aria-hidden="true" /> WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
