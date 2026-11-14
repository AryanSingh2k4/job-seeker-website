import { Hero } from "@/components/hero";
import { SourceStrip } from "@/components/step-visuals";
import { HowItWorks } from "@/components/how-it-works";
import { Features } from "@/components/features";
import { ScoreDemo } from "@/components/score-demo";
import { Stats } from "@/components/stats";
import { Privacy } from "@/components/privacy";
import { Pricing } from "@/components/pricing";
import { Faq } from "@/components/faq";
import { Download } from "@/components/download";
import { FinalCta } from "@/components/final-cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SourceStrip />
      <HowItWorks />
      <Features />
      <ScoreDemo />
      <Stats />
      <Privacy />
      <Pricing />
      <Faq />
      <Download />
      <FinalCta />
    </>
  );
}