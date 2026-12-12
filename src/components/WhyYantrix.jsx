import { AlertCircle, Briefcase, FolderGit2, Monitor, Users } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';
import { GlossTile } from './graphics/Graphics';

const advantages = [
  {
    id: 'modes',
    icon: Monitor,
    title: 'Online & Offline Batches',
    desc: 'Join live interactive online cohorts or train in person at our Koregaon Park (Pune) and Laxmi Nagar (Delhi) centres.',
  },
  {
    id: 'projects',
    icon: FolderGit2,
    title: 'Live Projects',
    desc: 'Apply every module on practical builds, security labs, dashboards, or hardware prototypes you can demonstrate.',
  },
  {
    id: 'placement',
    icon: Briefcase,
    title: 'Placement Assistance',
    desc: 'Get resume and LinkedIn reviews, aptitude drills, mock interviews, and structured job-search guidance.',
  },
  {
    id: 'trainers',
    icon: Users,
    title: 'Experienced Trainers',
    desc: 'Learn in small batches from working practitioners who teach real workflows and review your work.',
  },
];

export default function WhyYantrix() {
  return (
    <section className="section sec-deco" id="why-yantrix" aria-labelledby="why-h">
      <div className="container">
        <SectionHeading
          id="why-h"
          eyebrow="The Yantrix Advantage"
          title="More Than Training. A Pathway to Your IT Career."
          subtitle="Structured around practical engineering, small batches, and continuous mentor feedback."
        />

        <div className="why-grid why-grid--four">
          {advantages.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 55}>
              <article className="why-card">
                <GlossTile icon={item.icon} size="sm" tilt={false} className="why-card__gloss" />
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="why-disclaimer" role="note">
          <AlertCircle size={15} aria-hidden="true" />
          <span>Placement assistance is provided; placement is not guaranteed.</span>
        </p>
      </div>
    </section>
  );
}
