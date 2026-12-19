import { Link } from "react-router-dom";
import BrandLogo from "./BrandLogo";

type LandingFooterProps = {
  isAuthenticated: boolean;
};

const CURRENT_YEAR = new Date().getFullYear();

const NAVIGATION_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
];

const FEATURE_LINKS = [
  "Task Management",
  "Stay Organized",
  "Track Progress",
  "Priority Management",
  "Simple Workflow",
  "Access Anywhere",
];

export default function LandingFooter({ isAuthenticated }: LandingFooterProps) {
  const startPath = isAuthenticated ? "/app" : "/register";

  return (
    <footer className="landing-footer">
      <div className="landing-container landing-footer-grid">
        <div className="landing-footer-brand">
          <Link to="/" className="landing-brand-link" aria-label="TaskFlow home">
            <BrandLogo />
          </Link>
          <p>
            A calm, focused workspace for organizing your tasks, managing your day and making
            meaningful progress.
          </p>
        </div>

        <div>
          <h3>Navigation</h3>
          <ul>
            {NAVIGATION_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
            <li>
              <Link to="/login">Login</Link>
            </li>
            <li>
              <Link to={startPath}>Get Started</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3>Features</h3>
          <ul>
            {FEATURE_LINKS.map((feature) => (
              <li key={feature}>
                <a href="#features">{feature}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="landing-container landing-footer-bottom">
        <p>© {CURRENT_YEAR} TaskFlow. All rights reserved.</p>
        <p>Organize your day with clarity.</p>
      </div>
    </footer>
  );
}
