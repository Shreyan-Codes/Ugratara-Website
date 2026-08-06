import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Figure } from "@/components/media/Figure";
import { Icon } from "@/components/ui/Icon";
import { JsonLd, SectionHeading } from "@/components/ui/Primitives";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { sectors } from "@/content/sectors";
import { keywordClusters } from "@/content/seo";
import { breadcrumbSchema, itemListSchema, pageMetadata, webPageSchema } from "@/lib/seo";

const breadcrumbs = [
  { name: "Home", href: "/" },
  { name: "Sectors", href: "/sectors" },
];

export const metadata: Metadata = pageMetadata({
  title: "Construction Sectors in Nepal",
  description:
    "Sectors served across Nepal — commercial, residential, transport, energy, industrial, public infrastructure, water and environmental, and urban development.",
  path: "/sectors",
  keywords: keywordClusters.sectors,
});

export default function SectorsPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(breadcrumbs),
          webPageSchema({
            path: "/sectors",
            type: "CollectionPage",
            name: "Construction Sectors in Nepal",
            description:
              "The eight markets Ugratara Infrastructure builds for across Nepal, and the constraints specific to each.",
          }),
          itemListSchema({
            name: "Sectors served",
            items: sectors.map((sector) => ({
              name: sector.title,
              href: `/sectors/${sector.slug}`,
              description: sector.short,
            })),
          }),
        ]}
      />

      <PageHero
        eyebrow="Sectors"
        title="Each sector carries its own constraints."
        lead="Approvals, tolerances, seasonal windows and public interface differ by sector. Teams are organised around those differences rather than treating every project as the same problem."
        breadcrumbs={breadcrumbs}
        image={{
          alt: "Range of infrastructure assets across transport, energy and the built environment",
          direction: "Wide landscape showing road, structure and building assets together.",
          variant: "highway",
        }}
      />

      <section className="section bg-ink">
        <div className="shell-wide">
          <RevealGroup as="ul" className="grid gap-px border border-iron bg-iron md:grid-cols-2">
            {sectors.map((sector, index) => (
              <RevealItem as="li" key={sector.slug} className="bg-ink">
                <Link
                  href={`/sectors/${sector.slug}`}
                  className="group flex h-full flex-col focus-visible:outline-offset-[-3px]"
                >
                  <Figure
                    image={sector.image}
                    ratio="aspect-[16/9]"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    seedKey={`sector-${sector.slug}`}
                    imageClassName="transition-transform duration-[900ms] ease-[var(--ease-architect)] group-hover:scale-[1.04]"
                  >
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-ink/30 transition-colors duration-500 group-hover:bg-ink/15"
                    />
                  </Figure>

                  <div className="flex flex-1 flex-col p-7 lg:p-9">
                    <div className="flex items-center justify-between gap-4">
                      <span className="index-num">{String(index + 1).padStart(2, "0")}</span>
                      <Icon name={sector.icon} size={24} className="text-copper/70" />
                    </div>

                    <h2 className="display-md mt-5 text-[1.5rem]">{sector.title}</h2>
                    <p className="prose-body mt-3.5 flex-1 text-[0.9375rem]">{sector.short}</p>

                    <ul className="mt-6 flex flex-wrap gap-2">
                      {sector.clientTypes.slice(0, 3).map((client) => (
                        <li
                          key={client}
                          className="border border-iron px-2.5 py-1 text-[0.6875rem] text-concrete"
                        >
                          {client}
                        </li>
                      ))}
                    </ul>

                    <span className="mt-7 inline-flex items-center gap-2.5 text-[0.8125rem] text-bone/70 transition-colors group-hover:text-copper-soft">
                      Sector detail
                      <Icon
                        name="arrow-right"
                        size={15}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <CtaBand secondary={{ label: "View services", href: "/services" }} />
    </>
  );
}
