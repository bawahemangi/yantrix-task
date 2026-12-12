import { useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function MouCard({ item, index, onOpen }) {
  const cardRef = useRef(null);
  const [error, setError] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-y * 3).toFixed(2)),
      ry: Number((x * 3).toFixed(2)),
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <article
      ref={cardRef}
      className={`mou-card ${index === 1 ? 'mou-card--stagger' : ''}`}
      style={{
        '--rx': `${tilt.rx}deg`,
        '--ry': `${tilt.ry}deg`,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
    >
      <button
        type="button"
        className="mou-card__btn"
        onClick={(e) => onOpen(index, e.currentTarget)}
        aria-label={`View MoU poster for ${item.name}`}
      >
        <div className="mou-card__poster">
          {!error ? (
            <img
              src={item.poster}
              alt={item.alt}
              width="640"
              height="800"
              loading="lazy"
              decoding="async"
              onError={() => setError(true)}
            />
          ) : (
            <div className="mou-card__fallback">
              <span>{item.name}</span>
            </div>
          )}
        </div>

        <div className="mou-card__body">
          <span className="mou-badge">
            <CheckCircle2 size={14} aria-hidden="true" /> MoU signed
          </span>
          <h3>{item.name}</h3>
          <p>{item.detail}</p>
        </div>
      </button>
    </article>
  );
}
