import Starfield from "@/components/Starfield";
import ScrollReveal from "@/components/ScrollReveal";
import Navigation from "@/components/Navigation";
import Ticker from "@/components/Ticker";
import HeroSection from "@/components/HeroSection";
import LionsSection from "@/components/LionsSection";
import FeaturesSection from "@/components/FeaturesSection";
import ScreensSection from "@/components/ScreensSection";
import EarnSection from "@/components/EarnSection";
import CollabSection from "@/components/CollabSection";
import SignupSection from "@/components/SignupSection";
import DownloadSection from "@/components/DownloadSection";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <main>
      <Starfield />
      <ScrollReveal />

      <Navigation />
      <Ticker />
      <HeroSection />
      <LionsSection />

      <FeaturesSection />
      <ScreensSection />
      <EarnSection />
      <CollabSection />
      <SignupSection />
      <DownloadSection />
      <FinalCTA />
      <Footer />
    </main>
  );
}