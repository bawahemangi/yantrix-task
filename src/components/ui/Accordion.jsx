import { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';

/**
 * Accessible Accordion primitive supporting single or multiple open items.
 */
export default function Accordion({ items, allowMultiple = false, defaultOpenIndex = null, className = '' }) {
  const baseId = useId();
  const [openIndices, setOpenIndices] = useState(
    defaultOpenIndex !== null ? [defaultOpenIndex] : []
  );

  const toggle = (idx) => {
    setOpenIndices((prev) => {
      const isOpen = prev.includes(idx);
      if (isOpen) return prev.filter((i) => i !== idx);
      return allowMultiple ? [...prev, idx] : [idx];
    });
  };

  return (
    <div className={`accordion ${className}`.trim()}>
      {items.map((item, idx) => {
        const isOpen = openIndices.includes(idx);
        const btnId = `${baseId}-btn-${idx}`;
        const panelId = `${baseId}-panel-${idx}`;

        return (
          <div key={item.id || idx} className={`accordion__item ${isOpen ? 'is-open' : ''}`}>
            <button
              id={btnId}
              type="button"
              className="accordion__trigger"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggle(idx)}
            >
              <span>{item.title}</span>
              <ChevronDown size={18} aria-hidden="true" className="accordion__chevron" />
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              hidden={!isOpen}
              className="accordion__panel"
            >
              <div className="accordion__body">{item.content}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
