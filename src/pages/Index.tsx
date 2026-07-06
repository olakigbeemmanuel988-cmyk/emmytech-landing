import Navbar from "./home/_components/navbar.tsx";
import HeroSection from "./home/_components/hero-section.tsx";
import FeaturesSection from "./home/_components/features-section.tsx";
import TechShowcase from "./home/_components/tech-showcase.tsx";
import SocialProofSection from "./home/_components/social-proof.tsx";
import PricingSection from "./home/_components/pricing-section.tsx";
import Footer from "./home/_components/footer.tsx";

export default function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <TechShowcase />
        <SocialProofSection />
        <PricingSection />
      </main>
      <Footer />
    </div>
  );
}
