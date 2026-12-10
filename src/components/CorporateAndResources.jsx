import { Building2, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import SectionHeading from './ui/SectionHeading';
import { GridBackground } from './graphics/Graphics';

export default function CorporateAndResources() {
  return (
    <>
      <section className="corp-band" aria-labelledby="corp-h">
        <GridBackground />
        <div className="container corp-band__in">
          <div className="corp-band__copy">
            <span className="corp-band__eyebrow">
              <Building2 size={16} aria-hidden="true" /> Institutional &amp; Team Upskilling
            </span>
            <h2 id="corp-h">Corporate &amp; College Training Programs</h2>
            <p>
              Partner with Yantrix for campus MoU workshops, faculty development, and custom technical bootcamps.
            </p>
          </div>
          <div className="corp-band__cta">
            <a className="btn btn--primary btn--lg" href="#contact">Request Institutional Callback</a>
          </div>
        </div>
      </section>

      <section className="section section--tint" id="resources" aria-labelledby="res-h">
        <div className="container">
          <SectionHeading
            id="res-h"
            eyebrow="Resources & Events"
            title="Webinars, guides &amp; updates"
            subtitle="Explore free sessions and official updates directly on the Yantrix Technologies portal."
          />

          <div className="resources-grid">
            {siteConfig.resources.map((r) => (
              <a
                key={r.id}
                className="resource-card"
                href={r.href}
                target="_blank"
                rel="noreferrer noopener"
              >
                <h3>{r.title}</h3>
                <p>{r.desc}</p>
                <span className="resource-card__link">
                  {r.cta} <ArrowUpRight size={16} aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
