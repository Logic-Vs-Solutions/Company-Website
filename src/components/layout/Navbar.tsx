
import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const navigation = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">

        <a href="#home" className="navbar-logo">
          COGENCY<span>TECH</span>
          <div className="logo-indicator" />
        </a>

        <nav className={`navbar-links ${menuOpen ? 'active' : ''}`}>
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="nav-link"
            >
              {item.name}
            </a>
          ))}

          <a
            href="#contact"
            className="nav-mobile-cta"
            onClick={() => setMenuOpen(false)}
          >
            Let's Talk <ArrowUpRight size={17} />
          </a>
        </nav>

        <a href="#contact" className="navbar-cta">
          Let's Talk <ArrowUpRight size={17} />
        </a>

        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </div>
    </header>
  );
}
