import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight, Check, Sparkles } from "lucide-react";

type HeroSectionProps = {
  primaryTo: string;
  primaryLabel: string;
};

const HERO_POINTS = ["Clear daily priorities", "Progress at a glance", "Works on every device"];

export default function HeroSection({ primaryTo, primaryLabel }: HeroSectionProps) {
  return (
    <section className="landing-hero" aria-labelledby="hero-title">
      <div className="landing-hero-glow" aria-hidden="true" />
      <div className="landing-container landing-hero-inner">
        <span className="landing-pill">
          <Sparkles size={14} aria-hidden="true" />
          Your day, beautifully organized
        </span>

        <h1 id="hero-title">
          Take Control of Your Day. <span className="landing-gradient-text">Get More Done.</span>
        </h1>

        <p className="landing-hero-text">
          Organize your tasks, focus on what matters and turn your daily goals into meaningful
          progress. Everything you need to stay productive, all in one place.
        </p>

        <div className="landing-hero-actions">
          <Link to={primaryTo} className="landing-btn landing-btn-primary landing-btn-lg">
            {primaryLabel}
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <a href="#features" className="landing-btn landing-btn-secondary landing-btn-lg">
            Explore Features
            <ArrowDown size={17} aria-hidden="true" />
          </a>
        </div>

        <ul className="landing-hero-points" aria-label="Product highlights">
          {HERO_POINTS.map((point) => (
            <li key={point}>
              <Check size={15} strokeWidth={2.5} aria-hidden="true" />
              {point}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
