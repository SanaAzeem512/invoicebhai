import Hero from "./components/Hero";
import SixtyMoment from "./components/SixtyMoment";
import StepMoments from "./components/StepMoments";
import ProfessionMarquee from "./components/ProfessionMarquee";
import InputModes from "./components/InputModes";
import AccuracySection from "./components/AccuracySection";
import Features from "./components/Features";
import TrustBar from "./components/TrustBar";
import Testimonials from "./components/Testimonials";
import Pricing from "./components/Pricing";
import FinalCta from "./components/FinalCta";

export default function Home() {
  return (
    <>
      {/* 1. Hook — product clarity */}
      <Hero />

      {/* 2. Speed claim — 60 splits in */}
      <SixtyMoment />

      {/* 3. Process — horizontal panels */}
      <StepMoments />

      {/* 4. Scope — who it's for */}
      <ProfessionMarquee />

      {/* 5. Flexibility — 3 input modes */}
      <InputModes />

      {/* 6. Trust — accuracy counter */}
      <AccuracySection />

      {/* 7. Depth — technical features */}
      <Features />

      {/* 8. Social stats */}
      <TrustBar />

      {/* 9. Human stories */}
      <Testimonials />

      {/* 10. Pricing */}
      <Pricing />

      {/* 11. Close */}
      <FinalCta />
    </>
  );
}
