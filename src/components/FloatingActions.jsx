import { useEffect, useState } from 'react';
import { ArrowUp, CalendarCheck } from 'lucide-react';

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 480);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="floating-actions">
      <a className="floating-demo" href="#contact">
        <CalendarCheck size={18} aria-hidden="true" />
        <span>Book a demo</span>
      </a>
      {showTop && (
        <button
          type="button"
          className="floating-top"
          onClick={scrollToTop}
          aria-label="Back to top"
        >
          <ArrowUp size={18} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
