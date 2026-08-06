import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Figure } from "@/components/media/Figure";
import { Icon } from "@/components/ui/Icon";
import { JsonLd, PlaceholderTag, SectionHeading } from "@/components/ui/Primitives";
import { MaskReveal, Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { EquipmentDirectory } from "@/components/equipment/EquipmentDirectory";
import { equipment, softwareCapabilities, workforceCapability } from "@/content/company-data";
import { offices } from "@/content/site";
import { keywordClusters } from "@/content/seo";
import { breadcrumbSchema, pageMetadata, webPageSchema } from "@/lib/seo";

const breadcrumbs = [
  { name: "Home", href: "/" },
  { name: "Equipment & Capabilities", href: "/equipment" },
];

export const metadata: Metadata = pageMetadata({
  title: "Construction Equipment & Plant Fleet",
  description:
    "Plant fleet, survey and laboratory capability, engineering software and workforce disciplines behind Ugratara Infrastructure's construction work in Nepal.",
  path: "/equipment",
  keywords: keywordClusters.equipment,
});

export default function EquipmentPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(breadcrumbs),
          webPageSchema({
            path: "/equipment",
            name: "Construction Equipment & Plant Fleet",
            description:
              "Plant fleet, survey and laboratory capability, engineering software and workforce disciplines behind Ugratara Infrastructure's construction work in Nepal.",
          }),
        ]}
      />

      <PageHero
        eyebrow="Capabilities"
        title="Plant, people and testing capacity."
        lead="Owned plant with planned maintenance, survey and laboratory capability on site, and the disciplines needed to run a project without subcontracting the responsibility."
        breadcrumbs={breadcrumbs}
        image={{
          alt: "Heavy construction plant working on an earthworks site",
          direction:
            "Excavators, dozers and haul trucks working. Shows scale of fleet, dust, real operations.",
          variant: "earthwork",
        }}
      />

      {/* Directory */}
      <section className="section border-b border-iron bg-ink">
        <div className="shell-wide">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Plant register"
              title="Searchable equipment directory."
              lead="Owned fleet. Specialist plant is contracted per project against the same maintenance and certification requirements."
            />
            <PlaceholderTag label="Register pending verification" />
          </Reveal>

          <div className="mt-12">
            <EquipmentDirectory items={equipment} />
          </div>

          <p className="mt-8 max-w-[70ch] text-xs leading-relaxed text-concrete">
            Quantities, makes and capacities above are placeholders. Plant schedules are checked at
            prequalification, so this register must be replaced with the verified fleet list — and
            kept current — before launch.
          </p>
        </div>
      </section>

      {/* Software & survey */}
      <section className="section border-b border-iron bg-graphite">
        <div className="shell grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <Reveal>
              <SectionHeading
                eyebrow="Engineering software"
                title="Design, analysis and control tools."
              />
            </Reveal>

            <RevealGroup as="ul" className="mt-10 flex flex-col">
              {softwareCapabilities.map((software) => (
                <RevealItem
                  as="li"
                  key={software.name}
                  className="flex items-start justify-between gap-6 border-t border-iron py-4 last:border-b"
                >
                  <span className="text-[0.9375rem] text-bone">{software.name}</span>
                  <span className="max-w-[24ch] text-right text-[0.8125rem] text-concrete">
                    {software.use}
                  </span>
                </RevealItem>
              ))}
            </RevealGroup>

            <Reveal delay={0.1} className="mt-12">
              <SectionHeading
                eyebrow="Survey & testing"
                title="Measurement capability on site."
              />
              <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  "Total station and GNSS/RTK setting-out control",
                  "Digital levelling and settlement monitoring",
                  "Drone photogrammetry for progress and volumes",
                  "Field materials laboratory: concrete, soil, aggregate",
                  "Field density, CBR and gradation testing",
                  "Non-destructive testing for condition assessment",
                ].map((item) => (
                  <li key={item} className="flex gap-3 text-[0.9375rem] leading-relaxed text-bone/75">
                    <Icon name="check" size={16} className="mt-1 shrink-0 text-copper" strokeWidth={1.5} />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="flex flex-col gap-8">
            <MaskReveal>
              <Figure
                image={{
                  alt: "Surveyor using a total station to set out structural works",
                  direction:
                    "Surveyor with total station on site, prism and target visible. Precision work.",
                  variant: "survey",
                }}
                ratio="aspect-[4/3]"
                sizes="(max-width: 1024px) 100vw, 45vw"
                seedKey="equipment-survey"
              />
            </MaskReveal>
            <Figure
              image={{
                alt: "Concrete cube testing in a site materials laboratory",
                direction:
                  "Materials laboratory — cube crushing machine, technician recording results.",
                variant: "industrial",
              }}
              ratio="aspect-[16/9]"
              sizes="(max-width: 1024px) 100vw, 45vw"
              seedKey="equipment-lab"
            />
          </div>
        </div>
      </section>

      {/* Workforce */}
      <section className="surface-paper section border-b border-ink/10">
        <div className="shell-wide">
          <Reveal>
            <SectionHeading
              eyebrow="Workforce expertise"
              title="The disciplines we hold in-house."
              lead="Capability that has to be hired in for every project is not capability. These functions are permanent."
            />
          </Reveal>

          <RevealGroup as="ul" className="mt-14 grid gap-x-12 gap-y-8 md:grid-cols-2 xl:grid-cols-4">
            {workforceCapability.map((item, index) => (
              <RevealItem as="li" key={item.discipline} className="border-t border-ink/15 pt-6">
                <span className="index-num">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-[family-name:var(--font-display)] text-[1.0625rem] font-semibold leading-snug tracking-tight text-ink">
                  {item.discipline}
                </h3>
                <p className="mt-2 text-[0.875rem] leading-relaxed text-ink/65">{item.detail}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Supply chain & locations */}
      <section className="section border-b border-iron bg-ink">
        <div className="shell grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="Supply chain capacity"
              title="Material flow planned against the programme."
            />
            <ul className="mt-8 flex flex-col">
              {[
                "Central plant and procurement yard with covered material storage",
                "Framework pricing for cement, reinforcement, aggregate and bitumen",
                "Prequalified subcontractor pool assessed on quality and safety record",
                "Import and customs documentation handled in-house",
                "Seasonal stock buffers for sites with monsoon access restriction",
                "Material traceability from mill or quarry certificate to installed work",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-4 border-t border-iron py-4 text-[0.9375rem] leading-relaxed text-bone/80 last:border-b"
                >
                  <Icon name="procurement" size={17} className="mt-0.5 shrink-0 text-copper" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <SectionHeading eyebrow="Operational locations" title="Where the capacity sits." />
            <RevealGroup as="ul" className="mt-8 flex flex-col gap-px bg-iron">
              {offices.map((office) => (
                <RevealItem as="li" key={office.name} className="bg-ink px-6 py-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-[0.9375rem] font-medium text-bone">{office.city}</h3>
                    <span className="text-[0.6875rem] uppercase tracking-[0.14em] text-concrete">
                      {office.type === "headquarters"
                        ? "Headquarters"
                        : office.type === "regional"
                          ? "Regional office"
                          : "Plant & procurement"}
                    </span>
                  </div>
                  <p className="mt-2 text-[0.875rem] text-concrete">{office.name}</p>
                </RevealItem>
              ))}
            </RevealGroup>
          </Reveal>
        </div>
      </section>

      <CtaBand
        heading="Need specific plant evidenced for a tender?"
        body="We can issue the plant schedule with ownership documents, inspection certificates and current deployment."
        primary={{ label: "Request the schedule", href: "/contact#general" }}
        secondary={{ label: "Our services", href: "/services" }}
      />
    </>
  );
}
