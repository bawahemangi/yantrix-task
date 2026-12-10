export default function MegaMenu({ menu, onNavigate }) {
  const ext = (i) => (i.external ? { target: '_blank', rel: 'noreferrer' } : {});
  return (
    <div className={`mega mega--${menu.layout}`}>
      <ul className="mega__grid">
        {menu.items.map((i) => {
          const Icon = i.icon;
          return (
            <li key={i.title}>
              <a className="mega__item" href={i.href} onClick={onNavigate} {...ext(i)}>
                <span className="mega__icon"><Icon size={20} /></span>
                <span><strong>{i.title}</strong><small>{i.desc}</small></span>
              </a>
            </li>
          );
        })}
      </ul>
      {menu.footer && (
        <div className="mega__foot">
          <span>{menu.footer.text} <a href={menu.footer.href} target="_blank" rel="noreferrer">{menu.footer.link}</a></span>
          <a className="btn btn--dark" href={menu.footer.cta.href} onClick={onNavigate}>{menu.footer.cta.label}</a>
        </div>
      )}
    </div>
  );
}
