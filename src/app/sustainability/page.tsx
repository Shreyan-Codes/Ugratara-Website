import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Figure } from "@/components/media/Figure";
import { Icon } from "@/components/ui/Icon";
import { JsonLd, SectionHeading } from "@/components/ui/Primitives";
import { MaskReveal, Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import {
  governance as governanceItems,
} from "@/content/site";
import {
  socialImpact,
  sustainabilityGoals,
  sustainabilityNote,
  sustainabilityPillars,
} from "@/content/commitments";
import { keywordClusters } from "@/content/seo";
import { breadcrumbSchema, pageMetadata, webPageSchema } from "@/lib/seo";

const breadcrumbs = [
  { name: "Home", href: "/" },
  { name: "Sustainability", href: "/sustainability" },
];

export const metadata: Metadata = pageMetadata({
  title: "Sustainable Construction & Environment",
  description:
    "Environmental controls, resource efficiency, ethical procurement, local employment and climate resilience across Ugratara Infrastructure's construction sites.",
  path: "/sustainability",
  keywords: keywordClusters.sustainability,
});

export default function SustainabilityPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(breadcrumbs),
          webPageSchema({
            path: "/sustainability",
            name: "Sustainable Construction & Environment",
            description:
              "Environmental controls, resource efficiency, ethical procurement, local employment and climate resilience across Ugratara Infrastructure's construction sites.",
          }),
        ]}
      />

      <PageHero
        eyebrow="Sustainability"
        title="Measured, not claimed."
        lead="Construction consumes material, moves earth and disturbs water. The honest response is to reduce what can be reduced, control what cannot, and publish only figures that have been verified."
        breadcrumbs={breadcrumbs}
        image={{
          alt: "Revegetated slope and drainage works alongside a completed road section",
          direction:
            "Completed works with restoration visible — planting established, drainage functioning. Real, unmanicured.",
          variant: "earthwork",
        }}
        size="large"
      />

      {/* Honest framing */}
      <section className="section border-b border-iron bg-ink">
        <div className="shell grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="Our position"
              title="No environmental claim without a number behind it."
            />
            <p className="lead mt-8">{sustainabilityNote}</p>
            <p className="prose-body mt-6">
              Most of what improves environmental performance on a construction site is unglamorous:
              a sediment trap installed before excavation starts, a formwork system that survives
              forty uses instead of eight, platform levels set so that no fill has to be imported.
            </p>
            <p className="prose-body mt-5">
              These decisions are made at design and method-statement stage. By the time a project is
              on site, most of its environmental footprint has already been fixed.
            </p>
          </Reveal>

          <MaskReveal>
            <Figure
              image={{
                alt: "Sediment control and settlement pond protecting a watercourse below construction works",
                direction:
                  "Sediment control in use — silt fence, settlement pond, discharge point. Evidence of the control working.",
                variant: "hydro",
              }}
              ratio="aspect-[4/3]"
              sizes="(max-width: 1024px) 100vw, 45vw"
              seedKey="sustainability-sediment"
            />
          </MaskReveal>
        </div>
      </section>

      {/* Pillars */}
      <section className="surface-paper section border-b border-ink/10">
        <div className="shell-wide">
          <Reveal>
            <SectionHeading
              eyebrow="Approach"
              title="Six areas where construction decisions change the outcome."
            />
          </Reveal>

          <RevealGroup as="ul" className="mt-16 grid gap-x-14 gap-y-14 md:grid-cols-2 xl:grid-cols-3">
            {sustainabilityPillars.map((pillar, index) => (
              <RevealItem as="li" key={pillar.title} className="border-t-2 border-copper/70 pt-7">
                <span className="index-num">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-[1.375rem] font-semibold tracking-tight text-ink">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink/70">{pillar.body}</p>
                <ul className="mt-5 flex flex-col gap-2.5">
                  {pillar.measures.map((measure) => (
                    <li key={measure} className="flex gap-3 text-[0.875rem] leading-relaxed text-ink/70">
                      <Icon name="check" size={15} className="mt-1 shrink-0 text-copper" strokeWidth={1.5} />
                      {measure}
                    </li>
                  ))}
                </ul>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Social impact */}
      <section className="section border-b border-iron bg-graphite">
        <div className="shell-wide">
          <Reveal>
            <SectionHeading
              eyebrow="Social impact"
              title="The people the project affects."
              lead="Communities live alongside construction for months or years. What they experience during that period is part of the project's outcome, not a side effect of it."
            />
          </Reveal>

          <RevealGroup as="ul" className="mt-14 grid gap-px border border-iron bg-iron sm:grid-cols-2 xl:grid-cols-4">
            {socialImpact.map((item) => (
              <RevealItem as="li" key={item.title} className="bg-graphite p-7">
                <Icon name="handshake" size={22} className="text-copper/80" />
                <h3 className="mt-5 text-[1.0625rem] font-semibold leading-snug text-bone">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[0.875rem] leading-relaxed text-concrete">{item.body}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Climate resilience */}
      <section className="section border-b border-iron bg-ink">
        <div className="shell grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="Climate resilience"
              title="Designing for the rainfall we now get."
            />
            <p className="prose-body mt-8">
              A large share of the rehabilitation work we are asked to carry out is drainage that was
              sized against historic rainfall data. Where the client's design permits, we recalculate
              cross-drainage capacity against updated records before reconstruction — because
              rebuilding the same pavement over the same undersized culvert guarantees the same
              failure.
            </p>
            <ul className="mt-8 flex flex-col">
              {[
                "Cross-drainage capacity checked against updated rainfall records",
                "Slope drainage and bio-engineering specified as permanent works, not temporary control",
                "Platform levels set from flood records rather than site convenience",
                "Durability specification matched to actual exposure conditions",
                "Maintenance access designed into structures so inspection actually happens",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-4 border-t border-iron py-4 text-[0.9375rem] leading-relaxed text-bone/80 last:border-b"
                >
                  <Icon name="check" size={16} className="mt-1 shrink-0 text-copper" strokeWidth={1.5} />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <SectionHeading eyebrow="Governance" title="Who is accountable for this." />
            <RevealGroup as="ul" className="mt-8 flex flex-col gap-px bg-iron">
              {governanceItems.map((item) => (
                <RevealItem as="li" key={item.title} className="bg-ink px-6 py-5">
                  <h3 className="text-[0.9375rem] font-semibold text-bone">{item.title}</h3>
                  <p className="mt-2 text-[0.875rem] leading-relaxed text-bone/65">{item.body}</p>
                </RevealItem>
              ))}
            </RevealGroup>
          </Reveal>
        </div>
      </section>

      {/* Goals */}
      <section className="section border-b border-iron bg-graphite">
        <div className="shell-wide">
          <Reveal>
            <SectionHeading
              eyebrow="Future goals"
              title="Baseline first, targets second."
              lead="Setting a reduction target before you can measure the baseline produces a number that means nothing. This is the sequence we are following."
            />
          </Reveal>

          <RevealGroup as="ol" className="mt-14 grid gap-px border border-iron bg-iron md:grid-cols-3">
            {sustainabilityGoals.map((goal) => (
              <RevealItem as="li" key={goal.horizon} className="bg-graphite p-8">
                <span className="inline-flex border border-copper/40 bg-copper/10 px-2.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-copper-soft">
                  {goal.horizon}
                </span>
                <h3 className="display-md mt-5 text-[1.25rem]">{goal.title}</h3>
                <p className="prose-body mt-3 text-[0.9375rem]">{goal.body}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <CtaBand
        heading="Sustainability requirements on your project?"
        body="Tell us the standard you need to meet — lender ESG conditions, client environmental specification or local consent requirements — and we will tell you what it means for the method."
        secondary={{ label: "Safety & quality", href: "/safety-quality" }}
      />
    </>
  );
}
