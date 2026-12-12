import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

/**
 * Shared accessible Lightbox dialog for ActionGallery and MouSection.
 * Supports keyboard navigation (ArrowLeft/ArrowRight/Escape/Tab trap),
 * touch swipe, neighbouring image preloading, and 200ms cross-fade.
 */
export default function Lightbox({
  items,
  index,
  onChange,
  onClose,
  returnFocusRef,
  ariaLabel = 'Image lightbox',
}) {
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  const touchStartX = useRef(null);
  const [fadeKey, setFadeKey] = useState(0);

  const isOpen = index !== null && index >= 0 && index < items.length;
  const current = isOpen ? items[index] : null;
  const count = items.length;

  const go = (next) => {
    if (!count) return;
    setFadeKey((k) => k + 1);
    onChange((next + count) % count);
  };

  // Preload neighbouring images
  useEffect(() => {
    if (!isOpen || count < 2) return;
    const prevItem = items[(index - 1 + count) % count];
    const nextItem = items[(index + 1) % count];
    if (prevItem?.src) {
      const img = new Image();
      img.src = prevItem.src;
    }
    if (nextItem?.src) {
      const img = new Image();
      img.src = nextItem.src;
    }
  }, [count, index, isOpen, items]);

  // Body scroll lock, focus trap & keyboard handling
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'ArrowRight' && count > 1) {
        e.preventDefault();
        go(index + 1);
        return;
      }
      if (e.key === 'ArrowLeft' && count > 1) {
        e.preventDefault();
        go(index - 1);
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'button, [href], [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      returnFocusRef?.current?.focus?.();
    };
  }, [count, index, isOpen, onClose, returnFocusRef]);

  if (!isOpen || !current) return null;

  return (
    <div
      className="lb-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null || count < 2) return;
        const diff = touchStartX.current - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 40) go(diff > 0 ? index + 1 : index - 1);
        touchStartX.current = null;
      }}
    >
      <div
        ref={dialogRef}
        className="lb"
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel}
      >
        <div className="lb__top">
          <span className="lb__counter" aria-live="polite">
            {index + 1} / {count}
          </span>
          <button
            ref={closeBtnRef}
            type="button"
            className="lb__close"
            onClick={onClose}
            aria-label="Close lightbox"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="lb__stage">
          {count > 1 && (
            <button
              type="button"
              className="lb__nav lb__nav--prev"
              onClick={() => go(index - 1)}
              aria-label="Previous image"
            >
              <ChevronLeft size={24} aria-hidden="true" />
            </button>
          )}

          <figure key={fadeKey} className="lb__figure">
            <img src={current.src} alt={current.alt || current.caption} />
          </figure>

          {count > 1 && (
            <button
              type="button"
              className="lb__nav lb__nav--next"
              onClick={() => go(index + 1)}
              aria-label="Next image"
            >
              <ChevronRight size={24} aria-hidden="true" />
            </button>
          )}
        </div>

        {(current.caption || current.event) && (
          <div className="lb__caption">
            {current.caption && <strong>{current.caption}</strong>}
            {current.event && <span>{current.event}</span>}
          </div>
        )}
      </div>
    </div>
  );
}
