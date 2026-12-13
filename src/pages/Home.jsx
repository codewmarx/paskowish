import Header from "@/components/Header";
import Hero from "@/components/Hero";
import StillPaskoSection from "@/components/StillPaskoSection";
import HowItWorks from "@/components/HowItWorks";
import AudienceSection from "@/components/AudienceSection";
import FaqSection from "@/components/FaqSection";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FFF6E5] text-[#141414]">
      <Header />
      <main>
        <Hero />
        <StillPaskoSection />
        <HowItWorks />
        <AudienceSection />
        <FaqSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
