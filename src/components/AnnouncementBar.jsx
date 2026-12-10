import { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, Layers, Users, Briefcase } from 'lucide-react';
import { courses } from '../data/courses';

const fullStack = courses.find((c) => c.id === 'fs');
const feats = [
  { icon: Layers, label: 'Live projects' },
  { icon: Users, label: 'Mentor-led sessions' },
  { icon: Briefcase, label: 'Placement assistance' },
];

export default function AnnouncementBar() {
  const [open, setOpen] = useState(true);
  if (!open) return null;

  return (
    <section className="promo" aria-label="Featured program">
      <div className="container promo__in">
        <div className="promo__gem" aria-hidden="true"><i /><i /></div>
        <div className="promo__main">
          <h2>Become a Full Stack Developer with AI. <span className="hl-blue">Learn. Build. Deploy.</span></h2>
          <ul className="promo__feats">
            {feats.map(({ icon: Icon, label }) => (
              <li key={label}><Icon size={18} aria-hidden="true" />{label}</li>
            ))}
          </ul>
        </div>
        <div className="promo__side">
          <span>Admissions open</span>
          <Link className="btn btn--primary btn--lg" to={fullStack.route}>Explore program</Link>
        </div>
        <button type="button" className="promo__close" onClick={() => setOpen(false)} aria-label="Dismiss banner">
          <X size={20} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
