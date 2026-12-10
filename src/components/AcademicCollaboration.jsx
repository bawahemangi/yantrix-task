import { ArrowUpRight } from 'lucide-react';
import { collaborationCopy, partners } from '../data/partners';
import logoLight from '../assets/logo-light.png';
import Reveal from './ui/Reveal';

export default function AcademicCollaboration() {
  return (
    <section className="collab-sec" id="partners" aria-labelledby="partners-h">
      <div className="container">
        <Reveal>
          <div className="collab-card">
            <span className="collab-card__hairline" aria-hidden="true" />
            <span className="collab-card__glow" aria-hidden="true" />

            <span className="collab-card__eyebrow">{collaborationCopy.eyebrow}</span>

            <div className="collab-plate" role="group" aria-label="Academic MoU partners and Yantrix">
              {partners.map((p) => (
                <div key={p.slug} className="collab-tile" title={p.name}>
                  {p.logo ? (
                    <img src={p.logo} alt={p.name} loading="lazy" />
                  ) : (
                    <span className="collab-tile__wordmark">{p.shortName}</span>
                  )}
                </div>
              ))}
              <div className="collab-tile collab-tile--brand">
                <img src={logoLight} alt="Yantrix Technologies" height="34" loading="lazy" />
              </div>
            </div>

            <div className="collab-card__divider" aria-hidden="true" />

            <h2 id="partners-h" className="collab-card__title">
              {collaborationCopy.heading}
            </h2>

            <p className="collab-card__copy">
              {collaborationCopy.leadStart}
              <strong>{collaborationCopy.boldOne}</strong>
              {collaborationCopy.leadMiddle}
              <strong>{collaborationCopy.boldTwo}</strong>
              {collaborationCopy.leadEnd}
            </p>

            <a
              className="collab-btn"
              href={collaborationCopy.ctaHref}
              target="_blank"
              rel="noreferrer"
            >
              <span>{collaborationCopy.ctaLabel}</span>
              <span className="collab-btn__arrow" aria-hidden="true">
                <ArrowUpRight size={16} />
              </span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
