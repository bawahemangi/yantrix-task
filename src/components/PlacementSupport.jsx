import {
  AlertCircle,
  BookOpen,
  Compass,
  FileCheck2,
  Linkedin,
  MessagesSquare,
  Mic,
  Terminal,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';

const interviewSteps = [
  { id: 'resume', icon: FileCheck2, title: 'Resume preparation', desc: 'Structure projects, skills, and ATS formatting clearly.' },
  { id: 'linkedin', icon: Linkedin, title: 'LinkedIn profile guidance', desc: 'Align your headline, summary, and featured work.' },
  { id: 'aptitude', icon: BookOpen, title: 'Aptitude preparation', desc: 'Practise quantitative, logical, and screening questions.' },
  { id: 'tech', icon: Terminal, title: 'Technical interview preparation', desc: 'Rehearse core concepts, code walkthroughs, and domain questions.' },
  { id: 'hr', icon: Compass, title: 'HR interview preparation', desc: 'Prepare structured answers for behavioural and role-fit rounds.' },
  { id: 'mocks', icon: Mic, title: 'Mock interviews', desc: 'Receive actionable mentor feedback before real interviews.' },
  { id: 'comms', icon: MessagesSquare, title: 'Communication & soft skills', desc: 'Build clarity and confidence for technical discussions.' },
];

export default function PlacementSupport() {
  return (
    <section className="section" id="placement" aria-labelledby="placement-h">
      <div className="container">
        <SectionHeading
          id="placement-h"
          eyebrow="Placement Assistance"
          title="Walk Into Interviews With Confidence."
          subtitle="A structured seven-step preparation journey from your resume draft to mock interviews."
        />

        <ol className="interview-grid">
          {interviewSteps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.id} delay={idx * 45}>
                <li className="interview-card">
                  <div className="interview-card__top">
                    <span className="why-card__icon"><Icon size={20} aria-hidden="true" /></span>
                    <span className="interview-card__num">0{idx + 1}</span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </li>
              </Reveal>
            );
          })}
        </ol>

        <p className="why-disclaimer" role="note">
          <AlertCircle size={15} aria-hidden="true" />
          <span>{siteConfig.placementDisclaimer}</span>
        </p>
      </div>
    </section>
  );
}
