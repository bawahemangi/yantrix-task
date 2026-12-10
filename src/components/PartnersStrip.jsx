import { Landmark } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export default function PartnersStrip() {
  return (
    <section className="partners" aria-labelledby="partners-h">
      <div className="container">
        <h2 id="partners-h" className="partners__title">Our MoU Academic Partners</h2>
        <ul className="partners__row">
          {siteConfig.mous.map((m) => (
            <li key={m} className="partners__card">
              <Landmark size={22} aria-hidden="true" />
              <span>{m}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
