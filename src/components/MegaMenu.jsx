import Badge from './ui/Badge';

export default function MegaMenu({ menu, onNavigate }) {
  const ext = (i) => (i.external ? { target: '_blank', rel: 'noreferrer noopener' } : {});

  return (
    <div className={`mega mega--${menu.layout}`} role="region" aria-label="Submenu">
      <ul className="mega__grid">
        {menu.items.map((i) => {
          const Icon = i.icon;
          return (
            <li key={i.title}>
              <a className="mega__item" href={i.href} onClick={onNavigate} {...ext(i)}>
                <span className="mega__icon"><Icon size={20} aria-hidden="true" /></span>
                <span className="mega__text">
                  <span className="mega__title-row">
                    <strong>{i.title}</strong>
                    {i.badge && <Badge variant="trending">{i.badge}</Badge>}
                  </span>
                  <small>{i.desc}</small>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
      {menu.footer && (
        <div className="mega__foot">
          <span>
            {menu.footer.text}{' '}
            <a href={menu.footer.href} onClick={onNavigate}>{menu.footer.link}</a>
          </span>
          <a
            className="btn btn--dark btn--sm"
            href={menu.footer.cta.href}
            onClick={onNavigate}
            {...(menu.footer.cta.external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
          >
            {menu.footer.cta.label}
          </a>
        </div>
      )}
    </div>
  );
}
