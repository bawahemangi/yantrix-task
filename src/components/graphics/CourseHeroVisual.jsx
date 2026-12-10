import { useRef, useState } from 'react';
import { GlossTile } from './Graphics';

/**
 * Layered dark course hero visual with GlossTile, vertical light stripes,
 * course-specific SVG background, orbiting tool chips, and subtle desktop mouse-parallax.
 */
export default function CourseHeroVisual({ slug, icon, chips = [] }) {
  const containerRef = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 14;
    setOffset({ x, y });
  };

  const reset = () => setOffset({ x: 0, y: 0 });

  return (
    <div
      ref={containerRef}
      className="chv"
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      aria-hidden="true"
    >
      <div className="chv__stripes" />
      <div className="chv__glow" />

      {/* Course-specific subtle backdrop vector */}
      <CourseBackdropSvg slug={slug} />

      <div
        className="chv__center"
        style={{ transform: `translate(${offset.x * 0.5}px, ${offset.y * 0.5}px)` }}
      >
        <GlossTile icon={icon} size="lg" tilt />
      </div>

      {chips.slice(0, 4).map((label, idx) => (
        <span
          key={label}
          className={`chv__chip chv__chip--${idx + 1}`}
          style={{
            transform: `translate(${offset.x * (idx % 2 === 0 ? -0.7 : 0.7)}px, ${offset.y * (idx < 2 ? -0.6 : 0.6)}px)`,
          }}
        >
          {label}
        </span>
      ))}
    </div>
  );
}

function CourseBackdropSvg({ slug }) {
  if (slug === 'cybersecurity-with-ai') {
    return (
      <svg viewBox="0 0 360 360" className="chv__svg">
        <circle cx="180" cy="180" r="145" fill="none" stroke="rgba(56,189,248,0.16)" strokeDasharray="6 6" />
        <circle cx="180" cy="180" r="105" fill="none" stroke="rgba(37,99,235,0.28)" />
        <path d="M60 90 L120 130 M300 90 L240 130 M70 270 L130 220 M290 270 L230 220" stroke="rgba(56,189,248,0.22)" />
        <rect x="42" y="246" width="112" height="44" rx="8" fill="rgba(10,18,41,0.75)" stroke="rgba(56,189,248,0.25)" />
        <rect x="54" y="260" width="76" height="4" rx="2" fill="rgba(56,189,248,0.55)" />
        <rect x="54" y="272" width="54" height="4" rx="2" fill="rgba(147,197,253,0.35)" />
      </svg>
    );
  }
  if (slug === 'data-science-with-ai-ml') {
    return (
      <svg viewBox="0 0 360 360" className="chv__svg">
        <path d="M60 260 Q140 210 180 180 T300 95" fill="none" stroke="rgba(56,189,248,0.32)" strokeWidth="2" />
        <circle cx="80" cy="240" r="4" fill="#38bdf8" />
        <circle cx="120" cy="205" r="4" fill="#93c5fd" />
        <circle cx="240" cy="135" r="4" fill="#38bdf8" />
        <circle cx="285" cy="105" r="5" fill="#93c5fd" />
        <circle cx="180" cy="180" r="130" fill="none" stroke="rgba(37,99,235,0.22)" />
      </svg>
    );
  }
  if (slug === 'embedded-systems-with-ai') {
    return (
      <svg viewBox="0 0 360 360" className="chv__svg">
        <path d="M40 140 H110 M40 180 H110 M40 220 H110 M250 140 H320 M250 180 H320 M250 220 H320" stroke="rgba(56,189,248,0.25)" strokeWidth="2" />
        <path d="M140 40 V110 M180 40 V110 M220 40 V110 M140 250 V320 M180 250 V320 M220 250 V320" stroke="rgba(37,99,235,0.3)" strokeWidth="2" />
        <circle cx="180" cy="180" r="128" fill="none" stroke="rgba(56,189,248,0.14)" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 360 360" className="chv__svg">
      <circle cx="180" cy="180" r="140" fill="none" stroke="rgba(56,189,248,0.15)" />
      <circle cx="180" cy="180" r="102" fill="none" stroke="rgba(37,99,235,0.26)" strokeDasharray="4 6" />
      <rect x="64" y="72" width="84" height="52" rx="10" fill="rgba(10,18,41,0.55)" stroke="rgba(147,197,253,0.18)" />
      <rect x="212" y="236" width="84" height="52" rx="10" fill="rgba(10,18,41,0.55)" stroke="rgba(56,189,248,0.2)" />
    </svg>
  );
}
