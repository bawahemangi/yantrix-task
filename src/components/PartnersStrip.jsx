import { Landmark } from 'lucide-react';

// Logos not available yet: text cards until official assets are supplied.
const mous = ["JSPM's Rajarshi Shahu College of Engineering (Polytechnic), Tathawade", "PDEA's College of Engineering, Hadapsar", "JSPM's Jaywant Institute of Management Studies (JIMS)"];

export default function PartnersStrip() {
  return (
    <section className="partners" aria-labelledby="partners-h">
      <div className="container">
        <h2 id="partners-h" className="partners__title">Our MoU partners</h2>
        <ul className="partners__row">
          {mous.map((m) => <li key={m} className="partners__card"><Landmark size={22} aria-hidden="true" /><span>{m}</span></li>)}
        </ul>
      </div>
    </section>
  );
}
