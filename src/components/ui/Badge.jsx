/**
 * Reusable Badge / Pill primitive for status, category, and "Trending" / "New" labels.
 */
export default function Badge({ children, variant = 'tint', className = '' }) {
  return <span className={`badge badge--${variant} ${className}`.trim()}>{children}</span>;
}
