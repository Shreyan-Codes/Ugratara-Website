import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { Stats } from "@/components/sections/Stats";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { WhyUgratara } from "@/components/sections/WhyUgratara";
import { ServiceAreas } from "@/components/sections/ServiceAreas";
import { SafetyBand } from "@/components/sections/SafetyBand";
import { SustainabilityBand } from "@/components/sections/SustainabilityBand";
import { Clients } from "@/components/sections/Clients";
import { Testimonials } from "@/components/sections/Testimonials";
import { InsightsTeaser } from "@/components/sections/InsightsTeaser";
import { Faq } from "@/components/sections/Faq";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/ui/Primitives";
import { brandKeywords, faqs, primaryKeywords } from "@/content/seo";
import { services } from "@/content/services";
import { sectors } from "@/content/sectors";
import { faqSchema, itemListSchema, pageMetadata, webPageSchema } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  // Absolute so the head term leads the SERP line instead of the brand — the
  // brand is still present, and brand queries match the domain regardless.
  title: "Construction & Infrastructure Company in Nepal | Ugratara Infrastructure",
  absoluteTitle: true,
  description:
    "Ugratara Infrastructure is a construction and infrastructure company in Nepal, delivering buildings, roads, bridges, hydropower and industrial projects.",
  path: "/",
  keywords: [...primaryKeywords, ...brandKeywords],
});

export default function HomePage() {
  const schemas: object[] = [
    webPageSchema({
      path: "/",
      name: "Construction & Infrastructure Company in Nepal",
      description:
        "Ugratara Infrastructure delivers buildings, roads, bridges, hydropower, water and industrial projects across Nepal — engineering, procurement, construction and project management under one accountable team.",
    }),
    itemListSchema({
      name: "Construction and infrastructure services in Nepal",
      description: "Capabilities delivered by Ugratara Infrastructure across Nepal.",
      items: services.map((service) => ({
        name: service.title,
        href: `/services/${service.slug}`,
        description: service.short,
      })),
    }),
    itemListSchema({
      name: "Sectors served",
      description: "Markets Ugratara Infrastructure builds for in Nepal.",
      items: sectors.map((sector) => ({
        name: sector.title,
        href: `/sectors/${sector.slug}`,
        description: sector.short,
      })),
    }),
    faqSchema(faqs, "/"),
  ];

  return (
    <>
      <JsonLd data={schemas} />
      <Hero />
      <Intro />
      <Stats />
      <ServicesOverview />
      <FeaturedProjects />
      <WhyUgratara />
      <ServiceAreas />
      <SafetyBand />
      <SustainabilityBand />
      <Clients />
      <Testimonials />
      <InsightsTeaser />
      <Faq />
      <CtaBand />
    </>
  );
}
