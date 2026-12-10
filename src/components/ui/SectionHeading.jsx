/**
 * Consistent section header with optional eyebrow, heading, and subtitle.
 */
export default function SectionHeading({
  id,
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
}) {
  return (
    <div className={`sec-head sec-head--${align} ${light ? 'sec-head--light' : ''}`}>
      {eyebrow && <span className="sec-head__eyebrow">{eyebrow}</span>}
      <h2 id={id}>{title}</h2>
      {subtitle && <p className="sec-head__sub">{subtitle}</p>}
    </div>
  );
}
