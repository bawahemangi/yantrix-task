import { useState } from 'react';
import { Landmark } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

// VERIFY WITH YANTRIX: Place official college MoU logos in public/partners/*.png
const partnerItems = [
  { name: siteConfig.mous[0], logo: '/partners/jspm-rscoe.png' },
  { name: siteConfig.mous[1], logo: '/partners/pdea-coe.png' },
  { name: siteConfig.mous[2], logo: '/partners/jspm-jims.png' },
];

function PartnerCard({ item }) {
  const [err, setErr] = useState(false);
  return (
    <li className="trust-card">
      <span className="trust-card__logo">
        {!err ? (
          <img
            src={item.logo}
            alt={item.name}
            width="44"
            height="44"
            loading="lazy"
            onError={() => setErr(true)}
          />
        ) : (
          <Landmark size={22} aria-hidden="true" />
        )}
      </span>
      <span className="trust-card__name">{item.name}</span>
    </li>
  );
}

export default function PartnersStrip() {
  return (
    <section className="trust-strip" aria-labelledby="partners-h">
      <div className="container">
        <p className="trust-strip__eyebrow">Accreditations &amp; Partnerships</p>
        <h2 id="partners-h" className="trust-strip__title">Academic MoU Partners</h2>

        <div className="trust-marquee">
          <ul className="trust-row">
            {partnerItems.map((item) => (
              <PartnerCard key={item.name} item={item} />
            ))}
          </ul>
          {/* Duplicate for seamless mobile marquee */}
          <ul className="trust-row trust-row--clone" aria-hidden="true">
            {partnerItems.map((item) => (
              <PartnerCard key={`clone-${item.name}`} item={item} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
