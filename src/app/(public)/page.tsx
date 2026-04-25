import { FinalCta } from "@/components/home/final-cta";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { ImpactStats } from "@/components/home/impact-stats";
import { Mission } from "@/components/home/mission";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Mission />
      <HowItWorks />
      <ImpactStats />
      <FinalCta />
    </>
  );
}
