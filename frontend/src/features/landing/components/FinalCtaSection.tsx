import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function FinalCtaSection({ to }: { to: string }) {
  return (
    <section className="landing-final-cta" aria-labelledby="final-cta-title">
      <div className="landing-container">
        <div className="landing-cta-panel">
          <div className="landing-cta-shape landing-cta-shape-one" aria-hidden="true" />
          <div className="landing-cta-shape landing-cta-shape-two" aria-hidden="true" />

          <h2 id="final-cta-title">Your Next Productive Day Starts Here.</h2>
          <p>
            Stop keeping everything in your head. Start organizing your tasks and making progress
            today.
          </p>
          <Link to={to} className="landing-btn landing-btn-light landing-btn-lg">
            Continue
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
