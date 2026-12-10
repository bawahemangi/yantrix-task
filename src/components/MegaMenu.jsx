import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function MegaMenu({ menu, isClosing = false, onNavigate, onRequestCallback }) {
  return (
    <div
      className={`mega mega--${menu.layout} ${isClosing ? 'is-closing' : ''}`}
      role="region"
      aria-label="Submenu"
    >
      <ul className="mega__grid">
        {menu.items.map((i) => {
          const Icon = i.icon;
          const inner = (
            <>
              <span className="mega__icon" aria-hidden="true">
                <Icon size={21} />
              </span>
              <span className="mega__text">
                <span className="mega__title-row">
                  <strong className="mega__title">{i.title}</strong>
                  {i.badge && <span className="mega__badge">{i.badge}</span>}
                </span>
                <small className="mega__desc">{i.desc}</small>
              </span>
            </>
          );

          return (
            <li key={i.title}>
              {i.external ? (
                <a
                  className="mega__item"
                  href={i.href}
                  onClick={onNavigate}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  {inner}
                </a>
              ) : i.href.startsWith('/') ? (
                <Link className="mega__item" to={i.href} onClick={onNavigate}>
                  {inner}
                </Link>
              ) : (
                <a className="mega__item" href={i.href} onClick={onNavigate}>
                  {inner}
                </a>
              )}
            </li>
          );
        })}
      </ul>

      {menu.footer && (
        <div className="mega__foot">
          <span className="mega__foot-left">
            {menu.footer.text}{' '}
            <button
              type="button"
              className="mega__callback"
              onClick={() => {
                onNavigate();
                onRequestCallback?.();
              }}
            >
              {menu.footer.link}
            </button>
          </span>
          <Link className="btn btn--dark btn--sm mega__foot-cta" to="/#courses" onClick={onNavigate}>
            Explore all programs <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      )}
    </div>
  );
}
