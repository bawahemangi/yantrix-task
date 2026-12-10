import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Accessible Carousel with keyboard navigation, touch swipe, prev/next buttons, and dot indicators.
 */
export default function Carousel({ items, renderItem, ariaLabel = 'Carousel', className = '' }) {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef(null);

  const count = items.length;
  const goTo = (next) => setIndex((next + count) % count);

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); goTo(index + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(index - 1); }
  };

  const onTouchStart = (e) => { touchStartX.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) goTo(diff > 0 ? index + 1 : index - 1);
    touchStartX.current = null;
  };

  return (
    <div
      className={`carousel ${className}`.trim()}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="carousel__viewport">
        <div
          className="carousel__track"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {items.map((item, idx) => (
            <div
              key={item.id || idx}
              className="carousel__slide"
              role="group"
              aria-roledescription="slide"
              aria-label={`${idx + 1} of ${count}`}
              aria-hidden={idx !== index}
            >
              {renderItem(item, idx === index)}
            </div>
          ))}
        </div>
      </div>

      <div className="carousel__controls">
        <button
          type="button"
          className="carousel__btn"
          aria-label="Previous slide"
          onClick={() => goTo(index - 1)}
        >
          <ChevronLeft size={20} aria-hidden="true" />
        </button>

        <div className="carousel__dots" role="tablist" aria-label="Slide selector">
          {items.map((item, idx) => (
            <button
              key={item.id || idx}
              type="button"
              role="tab"
              aria-selected={idx === index}
              aria-label={`Go to slide ${idx + 1}`}
              className={`carousel__dot ${idx === index ? 'is-active' : ''}`}
              onClick={() => goTo(idx)}
            />
          ))}
        </div>

        <button
          type="button"
          className="carousel__btn"
          aria-label="Next slide"
          onClick={() => goTo(index + 1)}
        >
          <ChevronRight size={20} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
