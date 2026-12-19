import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Menu, X } from "lucide-react";
import BrandLogo from "./BrandLogo";

type LandingNavProps = {
  isAuthenticated: boolean;
};

const SECTION_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
];

export default function LandingNav({ isAuthenticated }: LandingNavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const startPath = isAuthenticated ? "/app" : "/register";
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={scrolled ? "landing-nav is-scrolled" : "landing-nav"}>
      <div className="landing-container landing-nav-inner">
        <Link to="/" className="landing-brand-link" aria-label="TaskFlow home">
          <BrandLogo />
        </Link>

        <nav className="landing-nav-links" aria-label="Landing navigation">
          {SECTION_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="landing-nav-actions">
          <Link to="/login" className="landing-nav-login">
            Login
          </Link>
          <Link to={startPath} className="landing-btn landing-btn-primary landing-btn-sm">
            Get Started
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          className="landing-mobile-toggle"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="landing-mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {menuOpen && (
        <div id="landing-mobile-menu" className="landing-mobile-panel">
          <nav className="landing-mobile-links" aria-label="Mobile navigation">
            {SECTION_LINKS.map((link) => (
              <a key={link.href} href={link.href} onClick={closeMenu}>
                {link.label}
              </a>
            ))}
            <Link to="/login" onClick={closeMenu}>
              Login
            </Link>
          </nav>
          <Link
            to={startPath}
            className="landing-btn landing-btn-primary landing-btn-block"
            onClick={closeMenu}
          >
            Get Started
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      )}
    </header>
  );
}
