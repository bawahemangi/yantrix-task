import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Menu, Search, X } from 'lucide-react';
import { navItems } from '../data/navigation';
import { courses } from '../data/courses';
import { siteConfig } from '../data/siteConfig';
import Logo from './Logo';
import MegaMenu from './MegaMenu';
import Badge from './ui/Badge';

export default function Navbar() {
  const [open, setOpen] = useState(null);
  const [drawer, setDrawer] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [q, setQ] = useState('');
  const ref = useRef(null);
  const navBtnRefs = useRef([]);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 16);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const away = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(null);
    };
    const esc = (e) => {
      if (e.key === 'Escape') {
        setOpen(null);
        setDrawer(false);
      }
    };
    document.addEventListener('mousedown', away);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('mousedown', away);
      document.removeEventListener('keydown', esc);
    };
  }, []);

  const term = q.trim().toLowerCase();
  const results = term
    ? courses.filter((c) => [c.title, c.category, ...c.tools].join(' ').toLowerCase().includes(term)).slice(0, 5)
    : [];

  const close = () => {
    setOpen(null);
    setDrawer(false);
  };

  const handleNavKeyDown = (e, idx) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = (idx + 1) % navItems.length;
      navBtnRefs.current[next]?.focus();
      setOpen(navItems[next].menu ? navItems[next].id : null);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = (idx - 1 + navItems.length) % navItems.length;
      navBtnRefs.current[prev]?.focus();
      setOpen(navItems[prev].menu ? navItems[prev].id : null);
    } else if (e.key === 'ArrowDown' && navItems[idx].menu) {
      e.preventDefault();
      setOpen(navItems[idx].id);
    }
  };

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''}`} id="top" ref={ref}>
      <div className="container nav__in">
        <Logo />
        <nav aria-label="Primary" className="nav__links">
          <ul>
            {navItems.map((n, idx) => (
              <li
                key={n.id}
                onMouseEnter={() => n.menu && setOpen(n.id)}
                onMouseLeave={() => setOpen(null)}
              >
                {n.menu ? (
                  <button
                    ref={(el) => { navBtnRefs.current[idx] = el; }}
                    type="button"
                    className={`nav__link ${open === n.id ? 'is-open' : ''}`}
                    aria-expanded={open === n.id}
                    aria-haspopup="true"
                    onClick={() => setOpen(open === n.id ? null : n.id)}
                    onKeyDown={(e) => handleNavKeyDown(e, idx)}
                  >
                    {n.label}<ChevronDown size={16} aria-hidden="true" />
                  </button>
                ) : (
                  <a
                    ref={(el) => { navBtnRefs.current[idx] = el; }}
                    className="nav__link"
                    href={n.href}
                    onKeyDown={(e) => handleNavKeyDown(e, idx)}
                  >
                    {n.label}
                  </a>
                )}
                {n.menu && open === n.id && <MegaMenu menu={n.menu} onNavigate={close} />}
              </li>
            ))}
          </ul>
        </nav>

        <div className="search">
          <Search size={16} aria-hidden="true" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search programs and tools"
            aria-label="Search programs"
          />
          {term && (
            <ul className="search__results" role="listbox" aria-label="Search results">
              {results.length ? (
                results.map((c) => (
                  <li key={c.id}>
                    <Link to={c.route} onClick={() => setQ('')}>
                      {c.title}
                      <small>{c.category}</small>
                    </Link>
                  </li>
                ))
              ) : (
                <li className="search__empty">No match. Try &ldquo;Python&rdquo; or &ldquo;security&rdquo;.</li>
              )}
            </ul>
          )}
        </div>

        <div className="nav__actions">
          <a className="btn btn--ghost" href="#contact">Enquire</a>
          <a className="btn btn--primary" href={siteConfig.whatsapp} target="_blank" rel="noreferrer noopener">
            Book free demo
          </a>
        </div>

        <button
          type="button"
          className="burger"
          onClick={() => setDrawer(!drawer)}
          aria-label={drawer ? 'Close menu' : 'Open menu'}
          aria-expanded={drawer}
        >
          {drawer ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>

      {drawer && (
        <div className="drawer" role="dialog" aria-label="Mobile navigation">
          {navItems.map((n) => (
            <details key={n.id} className="drawer__group">
              {n.menu ? (
                <>
                  <summary>{n.label}<ChevronDown size={16} aria-hidden="true" /></summary>
                  <ul>
                    {n.menu.items.map((i) => (
                      <li key={i.title}>
                        {i.external ? (
                          <a href={i.href} onClick={close} target="_blank" rel="noreferrer noopener">
                            <span>{i.title}</span>
                            {i.badge && <Badge variant="trending">{i.badge}</Badge>}
                          </a>
                        ) : i.href.startsWith('/') ? (
                          <Link to={i.href} onClick={close}>
                            <span>{i.title}</span>
                            {i.badge && <Badge variant="trending">{i.badge}</Badge>}
                          </Link>
                        ) : (
                          <a href={i.href} onClick={close}>
                            <span>{i.title}</span>
                            {i.badge && <Badge variant="trending">{i.badge}</Badge>}
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <summary className="drawer__plain">
                  <a href={n.href} onClick={close}>{n.label}</a>
                </summary>
              )}
            </details>
          ))}
          <div className="drawer__actions">
            <a className="btn btn--ghost drawer__cta" href="#contact" onClick={close}>Enquire</a>
            <a
              className="btn btn--primary drawer__cta"
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noreferrer noopener"
            >
              Book free demo
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
