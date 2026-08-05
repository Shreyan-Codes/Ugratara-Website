import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { Stats } from "@/components/sections/Stats";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { WhyUgratara } from "@/components/sections/WhyUgratara";
import { SafetyBand } from "@/components/sections/SafetyBand";
import { SustainabilityBand } from "@/components/sections/SustainabilityBand";
import { Clients } from "@/components/sections/Clients";
import { Testimonials } from "@/components/sections/Testimonials";
import { InsightsTeaser } from "@/components/sections/InsightsTeaser";
import { CtaBand } from "@/components/sections/CtaBand";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Construction & Infrastructure Company in Nepal",
  description:
    "Ugratara Infrastructure delivers buildings, roads, bridges, hydropower and industrial projects across Nepal — engineering, procurement, construction and project management under one accountable team.",
  path: "/",
  keywords: [
    "construction company in Nepal",
    "infrastructure company in Nepal",
    "EPC contractor Nepal",
    "civil engineering contractor Nepal",
  ],
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <Stats />
      <ServicesOverview />
      <FeaturedProjects />
      <WhyUgratara />
      <SafetyBand />
      <SustainabilityBand />
      <Clients />
      <Testimonials />
      <InsightsTeaser />
      <CtaBand />
    </>
  );
}
