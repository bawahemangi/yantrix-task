import { useState } from 'react';
import { FolderGit2, CheckCircle2 } from 'lucide-react';
import { projectTracks } from '../data/sections';
import SectionHeading from './ui/SectionHeading';
import Tabs from './ui/Tabs';

const trackTabs = projectTracks.map((t) => ({ id: t.id, label: t.label }));

export default function LearnByDoing() {
  const [activeTrack, setActiveTrack] = useState(projectTracks[0].id);
  const current = projectTracks.find((t) => t.id === activeTrack) || projectTracks[0];

  return (
    <section className="section" id="learn-by-doing" aria-labelledby="lbd-h">
      <div className="container">
        <SectionHeading
          id="lbd-h"
          eyebrow="Project-Based Learning"
          title="Learn by doing, not just watching"
          subtitle="Explore sample hands-on projects and deliverables you build across each Yantrix track."
        />

        <Tabs
          tabs={trackTabs}
          activeTab={activeTrack}
          onChange={setActiveTrack}
          ariaLabel="Project tracks"
        />

        <div className="projects-grid" role="tabpanel" aria-label={`${current.label} projects`}>
          {current.projects.map((p) => (
            <article key={p.title} className="project-card">
              <div className="project-card__head">
                <span className="card__icon"><FolderGit2 size={20} aria-hidden="true" /></span>
                <span className="project-card__track">{current.label}</span>
              </div>
              <h3>{p.title}</h3>
              <p className="project-card__outcome">
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>{p.outcome}</span>
              </p>
              <ul className="card__tools" aria-label="Tools used">
                {p.tools.map((tool) => <li key={tool}>{tool}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
