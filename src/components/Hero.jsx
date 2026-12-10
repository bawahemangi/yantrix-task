import { Code2, BrainCircuit, ShieldCheck, Cpu, Monitor, Layers } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import mark from '../assets/logo-mark.png';

const cards = [
  { icon: Code2, text: 'Full Stack Development', cls: 'fc1' },
  { icon: BrainCircuit, text: 'Data Science', cls: 'fc2' },
  { icon: ShieldCheck, text: 'Cybersecurity', cls: 'fc3' },
  { icon: Cpu, text: 'Embedded Systems', cls: 'fc4' },
];

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero__in">
        <div>
          <span className="pill">Admissions open for online and classroom batches</span>
          <h1>Practical IT Training for <span className="hl">Real Careers</span></h1>
          <p className="hero__sub">Learn Data, Cybersecurity, Embedded Systems and Full Stack from working mentors.</p>
          <div className="hero__info">
            <ul className="hero__rows">
              <li><Monitor size={22} />Online and classroom batches</li>
              <li><Layers size={22} />Hands-on live projects</li>
            </ul>
            <p className="hero__box">Free career counselling and<br />a demo class with every enquiry</p>
          </div>
          <div className="hero__cta">
            <a className="btn btn--primary btn--lg" href={siteConfig.whatsapp} target="_blank" rel="noreferrer">Book free demo</a>
            <a className="btn btn--ghost btn--lg" href="#courses">Explore courses</a>
            <span className="hero__note">Call {siteConfig.phoneLabel}</span>
          </div>
        </div>
        <div className="hv" aria-hidden="true">
          <div className="hv__disc" />
          <img className="hv__mark" src={mark} alt="" />
          {cards.map(({ icon: Icon, text, cls }) => <span key={text} className={`fc ${cls}`}><Icon size={26} />{text}</span>)}
        </div>
      </div>
    </section>
  );
}
