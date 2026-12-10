import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, X } from 'lucide-react';
import { courses } from '../data/courses';

const STORAGE_KEY = 'yantrix_promo_dismissed';
const fullStack = courses.find((c) => c.id === 'fs');

function readDismissed() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

export default function AnnouncementBar() {
  const [open, setOpen] = useState(() => !readDismissed());
  if (!open) return null;

  const dismiss = () => {
    setOpen(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // Ignore storage errors in restricted contexts
    }
  };

  return (
    <div className="promo-slim" role="region" aria-label="Admissions announcement">
      <div className="container promo-slim__in">
        <p className="promo-slim__text">
          <Sparkles size={15} aria-hidden="true" />
          <span>New online &amp; classroom batches open — free demo class with every enquiry.</span>
          <Link to={fullStack.route} className="promo-slim__link">Explore programs &rarr;</Link>
        </p>
        <button
          type="button"
          className="promo-slim__close"
          onClick={dismiss}
          aria-label="Dismiss announcement"
        >
          <X size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
