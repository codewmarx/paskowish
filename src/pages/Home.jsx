import Header from "@/components/Header";
import Hero from "@/components/Hero";
import LatestWishes from "@/components/LatestWishes";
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
        <LatestWishes />
        <HowItWorks />
        <AudienceSection />
        <FaqSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
