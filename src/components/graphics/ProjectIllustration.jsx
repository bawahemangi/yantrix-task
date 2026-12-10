/**
 * Custom inline SVG mini-illustrations for project cards (no generic icons or stock photos).
 */
export default function ProjectIllustration({ theme = 'dashboard' }) {
  switch (theme) {
    case 'radar':
      return (
        <svg viewBox="0 0 240 100" className="proj-svg" aria-hidden="true">
          <circle cx="120" cy="50" r="38" fill="none" stroke="rgba(56,189,248,0.22)" strokeWidth="1.5" />
          <circle cx="120" cy="50" r="24" fill="none" stroke="rgba(56,189,248,0.35)" strokeWidth="1.5" />
          <circle cx="120" cy="50" r="10" fill="rgba(37,99,235,0.45)" stroke="#38bdf8" strokeWidth="1.5" />
          <path d="M120 50 L152 28" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
          <circle cx="144" cy="34" r="3" fill="#93c5fd" />
          <circle cx="96" cy="64" r="2.5" fill="#38bdf8" />
        </svg>
      );
    case 'logs':
      return (
        <svg viewBox="0 0 240 100" className="proj-svg" aria-hidden="true">
          <rect x="28" y="16" width="184" height="68" rx="8" fill="rgba(15,25,56,0.9)" stroke="rgba(147,197,253,0.25)" />
          <circle cx="42" cy="27" r="3" fill="#38bdf8" />
          <circle cx="52" cy="27" r="3" fill="#2563eb" />
          <rect x="40" y="40" width="110" height="5" rx="2.5" fill="rgba(147,197,253,0.45)" />
          <rect x="40" y="52" width="148" height="5" rx="2.5" fill="rgba(56,189,248,0.65)" />
          <rect x="40" y="64" width="90" height="5" rx="2.5" fill="rgba(147,197,253,0.3)" />
        </svg>
      );
    case 'neural':
      return (
        <svg viewBox="0 0 240 100" className="proj-svg" aria-hidden="true">
          <path d="M56 30 L120 24 M56 30 L120 50 M56 70 L120 50 M56 70 L120 76 M120 24 L184 50 M120 50 L184 50 M120 76 L184 50" stroke="rgba(56,189,248,0.45)" strokeWidth="1.5" />
          <circle cx="56" cy="30" r="6" fill="#2563eb" stroke="#93c5fd" />
          <circle cx="56" cy="70" r="6" fill="#2563eb" stroke="#93c5fd" />
          <circle cx="120" cy="24" r="6" fill="#0f1938" stroke="#38bdf8" />
          <circle cx="120" cy="50" r="7" fill="#2563eb" stroke="#fff" strokeWidth="1.5" />
          <circle cx="120" cy="76" r="6" fill="#0f1938" stroke="#38bdf8" />
          <circle cx="184" cy="50" r="8" fill="#38bdf8" />
        </svg>
      );
    case 'circuit':
      return (
        <svg viewBox="0 0 240 100" className="proj-svg" aria-hidden="true">
          <path d="M24 50 H78 L96 30 H144 L162 50 H216" fill="none" stroke="#38bdf8" strokeWidth="2" />
          <path d="M40 72 H104 L120 56 H200" fill="none" stroke="rgba(147,197,253,0.4)" strokeWidth="1.5" />
          <rect x="102" y="34" width="36" height="32" rx="6" fill="#0f1938" stroke="#38bdf8" strokeWidth="1.8" />
          <circle cx="120" cy="50" r="5" fill="#38bdf8" />
        </svg>
      );
    case 'code':
      return (
        <svg viewBox="0 0 240 100" className="proj-svg" aria-hidden="true">
          <rect x="34" y="16" width="172" height="68" rx="8" fill="rgba(15,25,56,0.9)" stroke="rgba(147,197,253,0.28)" />
          <path d="M76 42 L60 52 L76 62" fill="none" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M104 42 L120 52 L104 62" fill="none" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M94 38 L86 66" stroke="#93c5fd" strokeWidth="2" strokeLinecap="round" />
          <rect x="136" y="40" width="52" height="6" rx="3" fill="rgba(147,197,253,0.45)" />
          <rect x="136" y="54" width="38" height="6" rx="3" fill="rgba(56,189,248,0.5)" />
        </svg>
      );
    case 'flowchart':
      return (
        <svg viewBox="0 0 240 100" className="proj-svg" aria-hidden="true">
          <rect x="30" y="36" width="44" height="28" rx="6" fill="#0f1938" stroke="#38bdf8" strokeWidth="1.5" />
          <rect x="98" y="20" width="44" height="24" rx="6" fill="#2563eb" stroke="#93c5fd" strokeWidth="1.5" />
          <rect x="98" y="56" width="44" height="24" rx="6" fill="#0f1938" stroke="rgba(147,197,253,0.45)" strokeWidth="1.5" />
          <rect x="166" y="36" width="44" height="28" rx="6" fill="#0f1938" stroke="#38bdf8" strokeWidth="1.5" />
          <path d="M74 50 H86 V32 H98 M86 50 V68 H98 M142 32 H154 V50 H166 M142 68 H154 V50" fill="none" stroke="#93c5fd" strokeWidth="1.5" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 240 100" className="proj-svg" aria-hidden="true">
          <rect x="44" y="56" width="18" height="26" rx="3" fill="rgba(37,99,235,0.55)" />
          <rect x="74" y="42" width="18" height="40" rx="3" fill="rgba(37,99,235,0.75)" />
          <rect x="104" y="28" width="18" height="54" rx="3" fill="#38bdf8" />
          <rect x="134" y="46" width="18" height="36" rx="3" fill="rgba(147,197,253,0.6)" />
          <rect x="164" y="22" width="18" height="60" rx="3" fill="#2563eb" />
          <path d="M53 46 L83 34 L113 22 L143 36 L173 16" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
}
