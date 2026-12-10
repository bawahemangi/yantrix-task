/**
 * Reusable Button primitive supporting anchor and button elements.
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  external = false,
  className = '',
  ...props
}) {
  const classes = `btn btn--${variant} ${size !== 'md' ? `btn--${size}` : ''} ${className}`.trim();

  if (href) {
    return (
      <a
        className={classes}
        href={href}
        {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={props.type || 'button'} className={classes} {...props}>
      {children}
    </button>
  );
}
