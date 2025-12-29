import AccessSection from "@/components/sections/accessSection";
import FAQSection from "@/components/sections/faqSection";
import FounderSection from "@/components/sections/founderSection";
import HeatmapsSection from "@/components/sections/heatmapSection";
import HeroSection from "@/components/sections/heroSection";
import IntelligenceSection from "@/components/sections/intelligenceSection";
import TestimonialsSection from "@/components/sections/testimonialSection";


export default function Home() {
  return (
    <>
      <HeroSection />
      <FounderSection />
      <IntelligenceSection />
      <HeatmapsSection />
      <TestimonialsSection />
      <AccessSection />
      <FAQSection />
    </>
  );
}