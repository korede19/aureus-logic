import AccessSection from "@/components/sections/accessSection";
import FAQSection from "@/components/sections/faqSection";
import HeatmapsSection from "@/components/sections/heatmapSection";
import HeroSection from "@/components/sections/heroSection";
import IntelligenceSection from "@/components/sections/intelligenceSection";


export default function Home() {
  return (
    <>
      <HeroSection />
      <IntelligenceSection />
      <HeatmapsSection />
      <AccessSection />
      <FAQSection />
    </>
  );
}