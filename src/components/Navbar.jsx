import { useState, useEffect } from 'react';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-inner">
        <div className="navbar-logo" onClick={() => scrollTo('hero')}>
          Brew <span>&</span> Co.
        </div>
        <button
          className={`navbar-toggle ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          <li><a href="#hero" onClick={(e) => { e.preventDefault(); scrollTo('hero'); }}>Home</a></li>
          <li><a href="#menu" onClick={(e) => { e.preventDefault(); scrollTo('menu'); }}>Menu</a></li>
          <li><a href="#location" onClick={(e) => { e.preventDefault(); scrollTo('location'); }}>Location</a></li>
          <li>
            <a
              href="#hero"
              className="order-nav-btn"
              onClick={(e) => { e.preventDefault(); scrollTo('hero'); }}
              style={{
                background: 'linear-gradient(135deg, var(--caramel), var(--gold))',
                color: 'var(--cream-light)',
                padding: '0.5rem 1.25rem',
                borderRadius: 'var(--radius-sm)',
                fontWeight: 600,
              }}
            >
              Order Now
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
