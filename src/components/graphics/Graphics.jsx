import { useRef, useState } from 'react';

/**
 * Small caps eyebrow label above section headings.
 */
export function Eyebrow({ children, light = false, className = '' }) {
  return (
    <span className={`eyebrow ${light ? 'eyebrow--light' : ''} ${className}`.trim()}>
      {children}
    </span>
  );
}

/**
 * Glassmorphism card container for dark or light sections.
 */
export function GlassCard({ children, dark = false, className = '' }) {
  return (
    <div className={`glass-card ${dark ? 'glass-card--dark' : ''} ${className}`.trim()}>
      {children}
    </div>
  );
}

/**
 * Glossy 3D-style icon tile with optional max-6-deg hover tilt on desktop.
 */
export function GlossTile({ icon: Icon, size = 'md', tilt = true, className = '' }) {
  const ref = useRef(null);
  const [style, setStyle] = useState({});

  const handleMove = (e) => {
    if (!tilt) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setStyle({
      transform: `perspective(600px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg)`,
    });
  };

  const reset = () => setStyle({});

  return (
    <div
      ref={ref}
      className={`gloss-tile gloss-tile--${size} ${className}`.trim()}
      style={style}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      aria-hidden="true"
    >
      <div className="gloss-tile__shine" />
      {Icon && <Icon size={size === 'lg' ? 54 : size === 'sm' ? 22 : 30} strokeWidth={1.75} />}
    </div>
  );
}

/**
 * Faint vertical grid lines + blue radial glow for dark sections.
 */
export function GridBackground({ className = '' }) {
  return <div className={`grid-bg ${className}`.trim()} aria-hidden="true" />;
}

/**
 * Soft blue mesh background accent for light sections.
 */
export function MeshBackground({ className = '' }) {
  return <div className={`mesh-bg ${className}`.trim()} aria-hidden="true" />;
}

/**
 * Subtle hairline divider between sections.
 */
export function SectionDivider({ dark = false }) {
  return <div className={`sec-divider ${dark ? 'sec-divider--dark' : ''}`} aria-hidden="true" />;
}
