import HeroSection from "@/components/HeroSection";
import HistorySection from "@/components/HistorySection";
import ArchitectureSection from "@/components/ArchitectureSection";
import LegacySection from "@/components/LegacySection";
import FooterSection from "@/components/FooterSection";

const Index = () => {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <HeroSection />
      <HistorySection />
      <ArchitectureSection />
      <LegacySection />
      <FooterSection />
    </main>
  );
};

export default Index;
