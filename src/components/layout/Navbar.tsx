
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navigation = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className={`navbar ${menuOpen ? "menu-open" : ""}`}>
      <div className="container navbar-inner">

        {/* LOGO */}

        <a
          href="#home"
          className="navbar-logo"
          onClick={closeMenu}
          aria-label="CogencyTech home"
        >
          <img
            src="/cogencytech-logo-transparent.png"
            alt="CogencyTech"
            className="navbar-logo-image"
          />
        </a>

        {/* DESKTOP AND MOBILE NAVIGATION */}

        <nav
          id="primary-navigation"
          className={`navbar-links ${menuOpen ? "active" : ""}`}
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={closeMenu}
              className="nav-link"
            >
              {item.name}
            </a>
          ))}

          <a
            href="#contact"
            className="nav-mobile-cta"
            onClick={closeMenu}
          >
            Let's Talk
            <ArrowUpRight size={17} />
          </a>
        </nav>

        {/* DESKTOP CTA */}

        <a href="#contact" className="navbar-cta">
          Let's Talk
          <ArrowUpRight size={17} />
        </a>

        {/* MOBILE MENU BUTTON */}

        <button
          type="button"
          className="mobile-menu-button"
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </div>
    </header>
  );
}
