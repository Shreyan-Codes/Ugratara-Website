import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Figure } from "@/components/media/Figure";
import { Icon } from "@/components/ui/Icon";
import { JsonLd, PlaceholderTag, SectionHeading } from "@/components/ui/Primitives";
import { MaskReveal, Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { TrackedLink } from "@/components/ui/TrackedLink";
import {
  environmentalManagement,
  hsePolicy,
  performanceData,
  qualitySystem,
  safetyPractices,
} from "@/content/commitments";
import { certifications, downloads } from "@/content/site";
import { AnalyticsEvent } from "@/lib/analytics";
import { keywordClusters } from "@/content/seo";
import { breadcrumbSchema, pageMetadata, webPageSchema } from "@/lib/seo";

const breadcrumbs = [
  { name: "Home", href: "/" },
  { name: "Safety & Quality", href: "/safety-quality" },
];

export const metadata: Metadata = pageMetadata({
  title: "Safety, Quality & Environment",
  description:
    "HSE policy, quality assurance, inspection and test plans, environmental management, training, audits and incident reporting on Ugratara Infrastructure sites.",
  path: "/safety-quality",
  keywords: keywordClusters.safety,
});

const policyDownloads = downloads.filter((d) =>
  ["Health, Safety & Environment Policy", "Quality Policy & ITP Framework"].includes(d.title),
);

export default function SafetyQualityPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(breadcrumbs),
          webPageSchema({
            path: "/safety-quality",
            name: "Safety, Quality & Environment",
            description:
              "HSE policy, quality assurance, inspection and test plans, environmental management, training, audits and incident reporting on Ugratara Infrastructure sites.",
          }),
        ]}
      />

      <PageHero
        eyebrow="Safety, quality & environment"
        title="No deadline is more important than safety."
        lead={hsePolicy.statement}
        breadcrumbs={breadcrumbs}
        image={{
          alt: "Construction crew receiving a pre-shift safety briefing on site",
          direction:
            "Genuine pre-task briefing. Full PPE, supervisor speaking, crew engaged. Not a posed group photo.",
          variant: "industrial",
        }}
        size="large"
      />

      {/* HSE policy */}
      <section className="section border-b border-iron bg-ink">
        <div className="shell grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          <div>
            <Reveal>
              <SectionHeading
                eyebrow="HSE policy"
                title="What the policy actually commits us to."
                lead="A safety policy that cannot be tested is decoration. Each commitment below has an observable consequence on site."
              />
            </Reveal>

            <RevealGroup as="ul" className="mt-10 flex flex-col">
              {hsePolicy.commitments.map((commitment) => (
                <RevealItem
                  as="li"
                  key={commitment}
                  className="flex items-start gap-4 border-t border-iron py-5 text-[0.9375rem] leading-relaxed text-bone/80 last:border-b"
                >
                  <Icon name="shield" size={18} className="mt-0.5 shrink-0 text-copper" />
                  {commitment}
                </RevealItem>
              ))}
            </RevealGroup>

            <Reveal delay={0.1} className="mt-10 flex flex-wrap gap-4">
              {policyDownloads.map((download) => (
                download.isPlaceholder ? (
                  <span
                    key={download.title}
                    aria-disabled="true"
                    className="inline-flex cursor-not-allowed items-center gap-3 border border-iron px-4 py-3 text-[0.8125rem] text-bone/45"
                  >
                    <Icon name="download" size={16} className="text-concrete" />
                    {download.title} — pending
                  </span>
                ) : (
                  <TrackedLink
                    key={download.title}
                    href={download.href}
                    event={AnalyticsEvent.FileDownloaded}
                    props={{ file: download.title, location: "safety-quality" }}
                    download
                    className="inline-flex items-center gap-3 border border-iron px-4 py-3 text-[0.8125rem] text-bone/80 transition-colors hover:border-copper/50 hover:text-bone"
                  >
                    <Icon name="download" size={16} className="text-copper" />
                    {download.title}
                  </TrackedLink>
                )
              ))}
            </Reveal>
            <PlaceholderTag label="Policy documents pending supply" className="mt-4" />
          </div>

          <MaskReveal>
            <Figure
              image={{
                alt: "Site supervisor inspecting scaffold and edge protection before handover",
                direction:
                  "Scaffold inspection with tag system visible. Technical, close, evidence of process.",
                variant: "tower",
              }}
              ratio="aspect-[4/5]"
              sizes="(max-width: 1024px) 100vw, 45vw"
              seedKey="hse-inspection"
            />
          </MaskReveal>
        </div>
      </section>

      {/* Safety practices */}
      <section className="section border-b border-iron bg-graphite">
        <div className="shell-wide">
          <Reveal>
            <SectionHeading
              eyebrow="Safety management"
              title="Five systems that operate on every site."
            />
          </Reveal>

          <RevealGroup as="ul" className="mt-14 grid gap-px border border-iron bg-iron md:grid-cols-2 xl:grid-cols-3">
            {safetyPractices.map((practice, index) => (
              <RevealItem as="li" key={practice.title} className="bg-graphite p-7 lg:p-8">
                <span className="index-num">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="display-md mt-4 text-[1.1875rem]">{practice.title}</h3>
                <p className="prose-body mt-3 text-[0.875rem]">{practice.body}</p>
                <ul className="mt-5 flex flex-col gap-2.5">
                  {practice.points.map((point) => (
                    <li key={point} className="flex gap-3 text-[0.875rem] leading-relaxed text-bone/70">
                      <Icon name="check" size={15} className="mt-1 shrink-0 text-copper" strokeWidth={1.5} />
                      {point}
                    </li>
                  ))}
                </ul>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Quality system */}
      <section className="surface-paper section border-b border-ink/10">
        <div className="shell-wide">
          <Reveal>
            <SectionHeading
              eyebrow="Quality assurance & control"
              title="Prevention, verification, and a record that survives audit."
              lead="Quality assurance stops defects being built. Quality control catches the ones that get through. Both produce documents the client can retrieve years later."
            />
          </Reveal>

          <RevealGroup as="ul" className="mt-16 grid gap-x-12 gap-y-12 md:grid-cols-2">
            {qualitySystem.map((item, index) => (
              <RevealItem as="li" key={item.title} className="border-t-2 border-copper/70 pt-7">
                <span className="index-num">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-[1.375rem] font-semibold tracking-tight text-ink">
                  {item.title}
                </h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink/70">{item.body}</p>
                <ul className="mt-5 flex flex-col gap-2.5">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-3 text-[0.875rem] leading-relaxed text-ink/70">
                      <Icon name="check" size={15} className="mt-1 shrink-0 text-copper" strokeWidth={1.5} />
                      {point}
                    </li>
                  ))}
                </ul>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Environmental management */}
      <section className="section border-b border-iron bg-ink">
        <div className="shell-wide">
          <Reveal>
            <SectionHeading
              eyebrow="Environmental management"
              title="Controls written into the method statement."
              lead="Environmental protection that is not in the method statement does not happen on site."
            />
          </Reveal>

          <RevealGroup as="ul" className="mt-14 grid gap-px border border-iron bg-iron sm:grid-cols-2 xl:grid-cols-3">
            {environmentalManagement.map((item) => (
              <RevealItem as="li" key={item.title} className="bg-ink p-7">
                <Icon name="leaf" size={22} className="text-copper/80" />
                <h3 className="mt-5 text-[1.0625rem] font-semibold leading-snug text-bone">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[0.875rem] leading-relaxed text-concrete">{item.body}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Performance data + certifications */}
      <section className="section border-b border-iron bg-graphite">
        <div className="shell grid gap-16 lg:grid-cols-2 lg:gap-20">
          <div>
            <Reveal className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading
                eyebrow="Performance data"
                title="What we report, monthly."
                lead="Leading indicators are reported alongside injury statistics. A site with no near-miss reports is not a safe site — it is a site where people are not reporting."
              />
            </Reveal>

            <RevealGroup as="ul" className="mt-10 flex flex-col">
              {performanceData.map((metric) => (
                <RevealItem
                  as="li"
                  key={metric.metric}
                  className="flex flex-wrap items-baseline justify-between gap-4 border-t border-iron py-4 last:border-b"
                >
                  <div>
                    <p className="text-[0.9375rem] text-bone">{metric.metric}</p>
                    <p className="mt-1 text-xs text-concrete">{metric.basis}</p>
                  </div>
                  <p className="font-[family-name:var(--font-mono)] text-[0.8125rem] text-copper">
                    {metric.value}
                  </p>
                </RevealItem>
              ))}
            </RevealGroup>

            <p className="mt-6 max-w-[60ch] text-xs leading-relaxed text-concrete">
              Values are withheld until they are verified. Publishing an unaudited safety statistic
              is worse than publishing none — see docs/PLACEHOLDERS.md for the sign-off process.
            </p>
          </div>

          <div>
            <Reveal>
              <SectionHeading
                eyebrow="Compliance & certification"
                title="Status stated honestly."
              />
            </Reveal>

            <RevealGroup as="ul" className="mt-10 flex flex-col gap-px bg-iron">
              {certifications.map((cert) => (
                <RevealItem as="li" key={cert.name} className="bg-graphite px-6 py-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-[0.9375rem] font-medium text-bone">{cert.name}</h3>
                    <span
                      className={
                        cert.status === "held"
                          ? "text-[0.6875rem] uppercase tracking-[0.14em] text-copper-soft"
                          : "text-[0.6875rem] uppercase tracking-[0.14em] text-concrete"
                      }
                    >
                      {cert.status === "held" ? "Held" : cert.status === "in-progress" ? "In progress" : "Planned"}
                    </span>
                  </div>
                  <p className="mt-2 text-[0.875rem] text-concrete">{cert.scope}</p>
                </RevealItem>
              ))}
            </RevealGroup>
            <PlaceholderTag label="Certification status to be verified" className="mt-6" />
          </div>
        </div>
      </section>

      <CtaBand
        heading="Need our HSEQ documentation for prequalification?"
        body="Policies, procedures, certification status and performance data can be issued as a prequalification pack."
        primary={{ label: "Request the pack", href: "/contact#general" }}
        secondary={{ label: "Sustainability", href: "/sustainability" }}
      />
    </>
  );
}
