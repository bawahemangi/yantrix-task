import { Link } from 'react-router-dom';
import { ArrowRight, BrainCircuit, Code2, Cpu, ShieldCheck } from 'lucide-react';

const quickTracks = [
  {
    slug: 'full-stack-development-with-ai',
    title: 'Full Stack with AI',
    benefit: 'Build & deploy React + Node.js apps with LLM features.',
    icon: Code2,
    tone: 'blue',
  },
  {
    slug: 'data-science-with-ai-ml',
    title: 'Data Science & AI',
    benefit: 'Python, ML models, deep learning & RAG workflows.',
    icon: BrainCircuit,
    tone: 'teal',
  },
  {
    slug: 'cybersecurity-with-ai',
    title: 'Cybersecurity with AI',
    benefit: 'Hands-on Kali Linux, Wireshark & AI SOC labs.',
    icon: ShieldCheck,
    tone: 'violet',
  },
  {
    slug: 'embedded-systems-with-ai',
    title: 'Embedded & Edge AI',
    benefit: 'Embedded C, ESP32 circuits & on-device TinyML.',
    icon: Cpu,
    tone: 'amber',
  },
];

export default function QuickPickCards() {
  return (
    <section className="quick-pick" aria-label="Quick pick career tracks">
      <div className="container">
        <div className="quick-pick__grid">
          {quickTracks.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.slug}
                to={`/courses/${item.slug}`}
                className={`qp-card qp-card--${item.tone}`}
              >
                <span className="qp-card__icon" aria-hidden="true">
                  <Icon size={24} />
                </span>
                <div className="qp-card__body">
                  <h3>{item.title}</h3>
                  <p>{item.benefit}</p>
                </div>
                <span className="qp-card__arrow" aria-hidden="true">
                  <ArrowRight size={18} />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
