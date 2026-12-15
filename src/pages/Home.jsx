import Hero from "@/components/home/Hero";
import StillPaskoSection from "@/components/home/StillPaskoSection";
import HowItWorks from "@/components/home/HowItWorks";
import AudienceSection from "@/components/home/AudienceSection";
import FaqSection from "@/components/home/FaqSection";
import CtaSection from "@/components/home/CtaSection";

export default function Home() {
  return (
    <>
      <Hero />
      <StillPaskoSection />
      <HowItWorks />
      <AudienceSection />
      <FaqSection />
      <CtaSection />
    </>
  );
}
