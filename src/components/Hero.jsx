import { Code2, BrainCircuit, ShieldCheck, Cpu, Monitor, Layers } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import mark from '../assets/logo-mark.png';
import { GlossTile } from './graphics/Graphics';

const cards = [
  { icon: Code2, text: 'Full Stack Development', cls: 'fc1' },
  { icon: BrainCircuit, text: 'Data Science & AI', cls: 'fc2' },
  { icon: ShieldCheck, text: 'Cybersecurity', cls: 'fc3' },
  { icon: Cpu, text: 'Embedded Systems', cls: 'fc4' },
];

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero__in">
        <div>
          <span className="pill">Admissions open · Online &amp; Classroom batches</span>
          <h1>Practical IT Training for <span className="hl">Real Careers</span></h1>
          <p className="hero__sub">
            Learn Data, Cybersecurity, Embedded Systems and Full Stack from working industry mentors with live projects and dedicated placement assistance.
          </p>
          <div className="hero__info">
            <ul className="hero__rows">
              <li><Monitor size={20} aria-hidden="true" />Online &amp; classroom (Pune &amp; Delhi)</li>
              <li><Layers size={20} aria-hidden="true" />Hands-on live projects &amp; 1-on-1 mentorship</li>
            </ul>
            <p className="hero__box">Free career counselling &amp;<br />demo class with every enquiry</p>
          </div>
          <div className="hero__cta">
            <a className="btn btn--primary btn--lg" href="#contact">Book free demo</a>
            <a className="btn btn--ghost btn--lg" href="#courses">Explore courses</a>
            <a className="hero__note" href={siteConfig.tel}>Call {siteConfig.phoneLabel}</a>
          </div>
        </div>
        <div className="hv" aria-hidden="true">
          <div className="hv__disc" />
          <img className="hv__mark" src={mark} alt="" />
          {cards.map(({ icon, text, cls }) => (
            <span key={text} className={`fc ${cls}`}>
              <GlossTile icon={icon} size="sm" tilt={false} />
              <span>{text}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
