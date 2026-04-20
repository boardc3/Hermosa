import { useEffect, useState } from 'react';
import './Navbar.css';

const links = [
  { href: '#the-house',       label: 'The House' },
  { href: '#amenities',       label: 'Amenities' },
  { href: '#gallery',         label: 'Gallery' },
  { href: '#neighborhood',    label: 'Neighborhood' },
  { href: '#journal',         label: 'Journal' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''} ${open ? 'nav--open' : ''}`}>
      <div className="nav__inner container">
        <a href="#top" className="nav__brand" aria-label="448 Hermosa Place — Home">
          <span className="nav__mark serif-italic">The</span>
          <span className="nav__name">HERMOSA</span>
          <span className="nav__mark serif-italic">house</span>
        </a>

        <nav className="nav__links" aria-label="Primary">
          {links.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </nav>

        <div className="nav__actions">
          <a href="#inquire" className="btn btn--primary nav__cta">Reserve · Inquire</a>
        </div>

        <button
          className="nav__toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((s) => !s)}
        >
          <span /><span /><span />
        </button>
      </div>

      <div className="nav__drawer" role="dialog" aria-hidden={!open}>
        <nav className="nav__drawer-links" aria-label="Mobile">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <a href="#inquire" className="btn btn--primary" onClick={() => setOpen(false)}>
            Reserve · Inquire
          </a>
        </nav>
      </div>
    </header>
  );
}
