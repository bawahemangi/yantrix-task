import { useState } from 'react';
import { Search } from 'lucide-react';
import { faqs } from '../data/sections';
import SectionHeading from './ui/SectionHeading';
import Accordion from './ui/Accordion';

export default function FaqSection() {
  const [query, setQuery] = useState('');
  const term = query.trim().toLowerCase();

  const filtered = term
    ? faqs.filter((f) => f.q.toLowerCase().includes(term) || f.a.toLowerCase().includes(term))
    : faqs;

  const items = filtered.map((f) => ({
    id: f.id,
    title: f.q,
    content: <p>{f.a}</p>,
  }));

  return (
    <section className="section" id="faq" aria-labelledby="faq-h">
      <div className="container faq-wrap">
        <SectionHeading
          id="faq-h"
          eyebrow="Got Questions?"
          title="Frequently asked questions"
          subtitle="Everything you need to know about batches, mentorship, projects, and placement support."
        />

        <div className="faq-search">
          <Search size={18} aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions (e.g. demo, online, placement, Pune)"
            aria-label="Search frequently asked questions"
          />
        </div>

        {items.length > 0 ? (
          <Accordion items={items} defaultOpenIndex={0} className="faq-accordion" />
        ) : (
          <p className="faq-empty">
            No matching questions found. Try another keyword or ask our team below.
          </p>
        )}
      </div>
    </section>
  );
}
