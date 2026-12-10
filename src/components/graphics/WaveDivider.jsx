/**
 * Subtle curved SVG wave divider between light/tinted sections.
 */
export default function WaveDivider({ flip = false, to = 'tint' }) {
  return (
    <div className={`wave-div wave-div--${to} ${flip ? 'is-flipped' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 1440 56" preserveAspectRatio="none">
        <path d="M0,28 C360,58 1080,-2 1440,28 L1440,56 L0,56 Z" />
      </svg>
    </div>
  );
}
