import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Figure } from "@/components/media/Figure";
import { Icon } from "@/components/ui/Icon";
import { JsonLd, SectionHeading } from "@/components/ui/Primitives";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { services } from "@/content/services";
import { keywordClusters } from "@/content/seo";
import { breadcrumbSchema, itemListSchema, pageMetadata, webPageSchema } from "@/lib/seo";

const breadcrumbs = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
];

export const metadata: Metadata = pageMetadata({
  title: "Construction & Engineering Services in Nepal",
  description:
    "Construction and engineering services in Nepal — buildings, roads, bridges, hydropower, industrial and water infrastructure, EPC and project management.",
  path: "/services",
  keywords: keywordClusters.services,
});

const groups = [
  {
    title: "Construction",
    body: "Vertical and horizontal build capability, delivered with our own supervision and plant.",
    slugs: [
      "building-construction",
      "industrial-construction",
      "water-and-urban-infrastructure",
    ],
  },
  {
    title: "Infrastructure",
    body: "Corridor, structural and energy works in demanding terrain and under live use.",
    slugs: ["roads-and-highways", "bridges-and-civil-structures", "hydropower-and-energy"],
  },
  {
    title: "Engineering & management",
    body: "The functions that decide whether construction can be delivered as designed and as priced.",
    slugs: [
      "engineering-and-design-coordination",
      "procurement",
      "project-management",
      "maintenance-and-rehabilitation",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(breadcrumbs),
          webPageSchema({
            path: "/services",
            type: "CollectionPage",
            name: "Construction & Engineering Services in Nepal",
            description:
              "The ten construction, infrastructure and engineering services Ugratara Infrastructure delivers across Nepal.",
          }),
          itemListSchema({
            name: "Construction and engineering services",
            items: services.map((service) => ({
              name: service.title,
              href: `/services/${service.slug}`,
              description: service.short,
            })),
          }),
        ]}
      />

      <PageHero
        eyebrow="Capabilities"
        title="Ten services. One accountable delivery structure."
        lead="Most projects need several of these at once. Because they sit inside one organisation, the interfaces between them are managed internally rather than negotiated between contracts."
        breadcrumbs={breadcrumbs}
        image={{
          alt: "Multiple construction disciplines working across a large infrastructure site",
          direction: "Wide site overview showing several trades and plant working simultaneously.",
          variant: "industrial",
        }}
      />

      {groups.map((group, groupIndex) => (
        <section
          key={group.title}
          className={
            groupIndex % 2 === 0
              ? "section border-b border-iron bg-ink"
              : "section border-b border-iron bg-graphite"
          }
        >
          <div className="shell-wide">
            <Reveal>
              <SectionHeading
                eyebrow={`0${groupIndex + 1} — ${group.title}`}
                title={group.body}
                size="lg"
              />
            </Reveal>

            <RevealGroup as="ul" className="mt-14 flex flex-col gap-px bg-iron">
              {group.slugs.map((slug) => {
                const service = services.find((s) => s.slug === slug);
                if (!service) return null;

                return (
                  <RevealItem
                    as="li"
                    key={service.slug}
                    className={groupIndex % 2 === 0 ? "bg-ink" : "bg-graphite"}
                  >
                    <Link
                      href={`/services/${service.slug}`}
                      className="group grid gap-8 p-7 transition-colors hover:bg-bone/[0.025] lg:grid-cols-[minmax(0,18rem)_1fr_auto] lg:items-center lg:gap-12 lg:p-8"
                    >
                      <Figure
                        image={service.image}
                        ratio="aspect-[16/10]"
                        sizes="(max-width: 1024px) 100vw, 18rem"
                        seedKey={`services-index-${service.slug}`}
                        imageClassName="transition-transform duration-[900ms] ease-[var(--ease-architect)] group-hover:scale-[1.05]"
                      />

                      <div>
                        <div className="flex items-center gap-3">
                          <Icon name={service.icon} size={22} className="text-copper" />
                          <h3 className="display-md text-[1.375rem]">{service.title}</h3>
                        </div>
                        <p className="prose-body mt-3.5 max-w-[70ch] text-[0.9375rem]">
                          {service.short}
                        </p>
                        <ul className="mt-5 flex flex-wrap gap-2">
                          {service.capabilities.slice(0, 3).map((capability) => (
                            <li
                              key={capability}
                              className="border border-iron px-2.5 py-1 text-[0.6875rem] text-concrete"
                            >
                              {capability}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <span className="inline-flex items-center gap-2.5 text-[0.8125rem] text-bone/70 transition-colors group-hover:text-copper-soft">
                        View service
                        <Icon
                          name="arrow-right"
                          size={16}
                          className="transition-transform duration-300 group-hover:translate-x-1.5"
                        />
                      </span>
                    </Link>
                  </RevealItem>
                );
              })}
            </RevealGroup>
          </div>
        </section>
      ))}

      <CtaBand
        heading="Not sure which of these you need?"
        body="Describe the project and the stage it has reached. We will tell you what the delivery structure should look like — including where you do not need us."
        secondary={{ label: "See our projects", href: "/projects" }}
      />
    </>
  );
}
