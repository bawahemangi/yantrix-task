import { useEffect, useRef, useState } from 'react';

export default function GalleryTile({ item, index, onOpen }) {
  const tileRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }
    const el = tileRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const stagger = Math.min(index * 70, 420);
  const isClipped = item.id === 'auditorium' || item.id === 'lab';
  const isPortrait = item.id === 'trainer';
  const isFeature = item.id === 'auditorium';

  return (
    <button
      ref={tileRef}
      type="button"
      className={[
        'gtile',
        visible ? 'is-visible' : '',
        isClipped ? 'gtile--clipped' : '',
        isPortrait ? 'gtile--portrait' : '',
        isFeature ? 'gtile--feature' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      style={{
        '--col': item.col,
        '--row': item.row,
        '--col-md': Math.ceil(item.col / 2),
        '--stagger': `${stagger}ms`,
      }}
      onClick={(e) => onOpen(index, e.currentTarget)}
      aria-label={`Open photo: ${item.caption}`}
    >
      <span className={`gtile__placeholder ${loaded ? 'is-hidden' : ''}`} aria-hidden="true" />

      {!error ? (
        <img
          src={item.file}
          alt={item.alt}
          width={item.w}
          height={item.h}
          loading={index < 2 ? 'eager' : 'lazy'}
          decoding="async"
          className={`gtile__img ${isPortrait ? 'gtile__img--portrait' : ''} ${loaded ? 'is-loaded' : ''}`}
          onLoad={() => setLoaded(true)}
          onError={() => {
            setError(true);
            setLoaded(true);
          }}
        />
      ) : (
        <span className="gtile__fallback">{item.caption}</span>
      )}

      <span className="gtile__brackets" aria-hidden="true">
        <i className="gtile__br gtile__br--tr" />
        <i className="gtile__br gtile__br--bl" />
      </span>

      <span className="gtile__overlay">
        <span className="gtile__caption">{item.caption}</span>
        {item.event && <span className="gtile__event">{item.event}</span>}
      </span>
    </button>
  );
}
