import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Search, X } from 'lucide-react';
import { navItems } from '../data/navigation';
import { courses } from '../data/courses';
import { siteConfig } from '../data/siteConfig';
import Logo from './Logo';
import MegaMenu from './MegaMenu';
import Modal from './ui/Modal';
import CourseEnquiryForm from './CourseEnquiryForm';

export default function Navbar() {
  const [open, setOpen] = useState(null);
  const [closing, setClosing] = useState(null);
  const [drawer, setDrawer] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [callbackOpen, setCallbackOpen] = useState(false);
  const [q, setQ] = useState('');

  const ref = useRef(null);
  const navBtnRefs = useRef([]);
  const hoverTimerRef = useRef(null);
  const exitTimerRef = useRef(null);
  const { pathname } = useLocation();

  const clearTimers = () => {
    window.clearTimeout(hoverTimerRef.current);
    window.clearTimeout(exitTimerRef.current);
  };

  const openMenu = (id) => {
    clearTimers();
    setClosing(null);
    setOpen(id);
  };

  const closeMenuImmediate = () => {
    clearTimers();
    setOpen(null);
    setClosing(null);
    setDrawer(false);
  };

  const scheduleClose = () => {
    clearTimers();
    hoverTimerRef.current = window.setTimeout(() => {
      setOpen((curr) => {
        if (!curr) return null;
        setClosing(curr);
        exitTimerRef.current = window.setTimeout(() => setClosing(null), 180);
        return null;
      });
    }, 150);
  };

  useEffect(() => {
    closeMenuImmediate();
  }, [pathname]);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const away = (e) => {
      if (ref.current && !ref.current.contains(e.target)) closeMenuImmediate();
    };
    const esc = (e) => {
      if (e.key === 'Escape') closeMenuImmediate();
    };
    document.addEventListener('mousedown', away);
    document.addEventListener('keydown', esc);
    return () => {
      clearTimers();
      document.removeEventListener('mousedown', away);
      document.removeEventListener('keydown', esc);
    };
  }, []);

  const term = q.trim().toLowerCase();
  const results = term
    ? courses.filter((c) => [c.title, c.category, ...c.tools].join(' ').toLowerCase().includes(term)).slice(0, 5)
    : [];

  const handleNavKeyDown = (e, idx) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = (idx + 1) % navItems.length;
      navBtnRefs.current[next]?.focus();
      if (navItems[next].menu) openMenu(navItems[next].id);
      else closeMenuImmediate();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = (idx - 1 + navItems.length) % navItems.length;
      navBtnRefs.current[prev]?.focus();
      if (navItems[prev].menu) openMenu(navItems[prev].id);
      else closeMenuImmediate();
    } else if (e.key === 'ArrowDown' && navItems[idx].menu) {
      e.preventDefault();
      openMenu(navItems[idx].id);
    }
  };

  const isHeroTop = pathname === '/' && !scrolled;

  return (
    <>
      <header className={`nav ${isHeroTop ? 'nav--hero' : ''} ${scrolled ? 'is-scrolled' : ''}`} id="top" ref={ref}>
        <div className="container nav__in">
          <Logo variant={isHeroTop ? 'dark' : 'light'} />
          <nav aria-label="Primary" className="nav__links">
            <ul className="nav__list">
              {navItems.map((n, idx) => {
                const isShowing = open === n.id || closing === n.id;
                return (
                  <li
                    key={n.id}
                    onMouseEnter={() => n.menu && openMenu(n.id)}
                    onMouseLeave={() => n.menu && scheduleClose()}
                  >
                    {n.menu ? (
                      <button
                        ref={(el) => { navBtnRefs.current[idx] = el; }}
                        type="button"
                        className={`nav__link ${open === n.id ? 'is-open' : ''}`}
                        aria-expanded={open === n.id}
                        aria-haspopup="true"
                        onClick={() => (open === n.id ? closeMenuImmediate() : openMenu(n.id))}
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
                    {n.menu && isShowing && (
                      <MegaMenu
                        menu={n.menu}
                        isClosing={closing === n.id && open !== n.id}
                        onNavigate={closeMenuImmediate}
                        onRequestCallback={() => setCallbackOpen(true)}
                      />
                    )}
                  </li>
                );
              })}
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
                            <a href={i.href} onClick={closeMenuImmediate} target="_blank" rel="noreferrer noopener">
                              <span>{i.title}</span>
                              {i.badge && <span className="mega__badge">{i.badge}</span>}
                            </a>
                          ) : i.href.startsWith('/') ? (
                            <Link to={i.href} onClick={closeMenuImmediate}>
                              <span>{i.title}</span>
                              {i.badge && <span className="mega__badge">{i.badge}</span>}
                            </Link>
                          ) : (
                            <a href={i.href} onClick={closeMenuImmediate}>
                              <span>{i.title}</span>
                              {i.badge && <span className="mega__badge">{i.badge}</span>}
                            </a>
                          )}
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <summary className="drawer__plain">
                    <a href={n.href} onClick={closeMenuImmediate}>{n.label}</a>
                  </summary>
                )}
              </details>
            ))}
            <div className="drawer__actions">
              <a className="btn btn--ghost drawer__cta" href="#contact" onClick={closeMenuImmediate}>Enquire</a>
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

      <Modal
        isOpen={callbackOpen}
        onClose={() => setCallbackOpen(false)}
        title="Request a Program Callback"
      >
        <CourseEnquiryForm
          courseTitle="Yantrix Career Program"
          submitLabel="Request Callback"
        />
      </Modal>
    </>
  );
}
