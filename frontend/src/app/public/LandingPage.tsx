import BenefitsSection from "../../features/landing/components/BenefitsSection";
import FeaturesSection from "../../features/landing/components/FeaturesSection";
import FinalCtaSection from "../../features/landing/components/FinalCtaSection";
import HeroSection from "../../features/landing/components/HeroSection";
import HowItWorksSection from "../../features/landing/components/HowItWorksSection";
import LandingFooter from "../../features/landing/components/LandingFooter";
import LandingNav from "../../features/landing/components/LandingNav";
import ProductPreview from "../../features/landing/components/ProductPreview";
import { useAuth } from "../../features/auth/useAuth";
import "../../styles/landing.css";

export default function LandingPage() {
  const { status } = useAuth();
  const isAuthenticated = status === "authenticated";
  const startPath = isAuthenticated ? "/app" : "/register";
  const continuePath = isAuthenticated ? "/app" : "/login";
  const primaryLabel = isAuthenticated ? "Continue" : "Get Started";

  return (
    <div className="landing" id="home">
      <LandingNav isAuthenticated={isAuthenticated} />

      <main>
        <HeroSection primaryTo={startPath} primaryLabel={primaryLabel} />
        <ProductPreview />
        <FeaturesSection />
        <HowItWorksSection />
        <BenefitsSection />
        <FinalCtaSection to={continuePath} />
      </main>

      <LandingFooter isAuthenticated={isAuthenticated} />
    </div>
  );
}
