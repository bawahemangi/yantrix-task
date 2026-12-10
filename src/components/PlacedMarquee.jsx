import { placedCompanies } from '../data/placedCompanies';
import LogoMarquee from './ui/LogoMarquee';
import Reveal from './ui/Reveal';

export default function PlacedMarquee() {
  if (!placedCompanies || placedCompanies.length === 0) return null;

  return (
    <section className="placed-sec" id="placed" aria-labelledby="placed-h">
      <div className="container">
        <Reveal>
          <header className="placed-sec__head">
            <h2 id="placed-h">Where Our Learners Are Placed</h2>
            <p>Placement assistance is provided; placement is not guaranteed.</p>
          </header>
        </Reveal>
      </div>

      <LogoMarquee items={placedCompanies} />
    </section>
  );
}
