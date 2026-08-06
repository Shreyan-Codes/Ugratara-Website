import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Figure } from "@/components/media/Figure";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { JsonLd, PlaceholderTag, SectionHeading } from "@/components/ui/Primitives";
import { MaskReveal, Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { TrackedLink } from "@/components/ui/TrackedLink";
import {
  certifications,
  coreValues,
  downloads,
  geographicPresence,
  governance,
  leadershipPhilosophy,
  messaging,
  organisationStructure,
  site,
  timeline,
} from "@/content/site";
import { team } from "@/content/team";
import { AnalyticsEvent } from "@/lib/analytics";
import { brandKeywords, keywordClusters } from "@/content/seo";
import { breadcrumbSchema, pageMetadata, webPageSchema } from "@/lib/seo";

const breadcrumbs = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
];

export const metadata: Metadata = pageMetadata({
  title: "About Ugratara Infrastructure | Construction Company in Nepal",
  absoluteTitle: true,
  description:
    "Company overview, mission, values, timeline, organisation structure, certifications and governance of Ugratara Infrastructure, a construction company in Nepal.",
  path: "/about",
  keywords: [...keywordClusters.about, ...brandKeywords],
});

const statusLabel: Record<string, string> = {
  held: "Held",
  "in-progress": "In progress",
  planned: "Planned",
};

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(breadcrumbs),
          webPageSchema({
            path: "/about",
            type: "AboutPage",
            name: "About Ugratara Infrastructure",
            description:
              "Company overview, mission, values, timeline, organisation structure, certifications and governance of Ugratara Infrastructure, a construction company in Nepal.",
          }),
        ]}
      />

      <PageHero
        eyebrow="About us"
        title="A contractor organised around accountability."
        lead="Ugratara Infrastructure was built to remove the gap between what is designed, what is priced and what is delivered — by keeping engineering, procurement and construction under one team that answers for the outcome."
        breadcrumbs={breadcrumbs}
        image={{
          alt: "Construction team coordinating on an active infrastructure project site",
          direction:
            "Wide site view with the project team present. Shows scale and organisation, not a hero shot.",
          variant: "urban",
        }}
        size="large"
      />

      {/* ------------------------------------------------------------------ */}
      {/* Overview & founding story                                          */}
      {/* ------------------------------------------------------------------ */}
      <section className="section border-b border-iron bg-ink">
        <div className="shell grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <Reveal>
              <SectionHeading eyebrow="Company overview" title="Where the company came from." />
            </Reveal>
            <Reveal delay={0.1} className="mt-8 flex flex-col gap-5">
              <p className="lead">
                [PLACEHOLDER — founding narrative to be confirmed] Ugratara Infrastructure began as a
                civil works contractor delivering building and municipal road packages in the
                Kathmandu valley.
              </p>
              <p className="prose-body">
                The work that followed — bridges, hill roads, hydropower civils, industrial
                facilities — required something the original structure could not provide: engineers
                with authority on site, procurement planned against the programme rather than the
                activity, and reporting that told clients the truth early enough to act on it.
              </p>
              <p className="prose-body">
                The company was reorganised around those three requirements. Today, project delivery,
                engineering coordination, HSEQ and procurement operate as distinct functions, with
                HSEQ reporting independently to the executive so that safety and quality findings
                cannot be filtered by the people whose programme they affect.
              </p>
              <p className="prose-body">
                We work across Nepal — from dense urban sites where the constraint is access, to
                remote energy projects where the constraint is the season.
              </p>
            </Reveal>
          </div>

          <div className="flex flex-col gap-5">
            <MaskReveal>
              <Figure
                image={{
                  alt: "Completed infrastructure asset in daily public use",
                  direction:
                    "A completed project in use — traffic, pedestrians, working building. Proof, not promise.",
                  variant: "bridge",
                }}
                ratio="aspect-[4/3]"
                sizes="(max-width: 1024px) 100vw, 48vw"
                seedKey="about-story"
              />
            </MaskReveal>
            <Reveal delay={0.1} className="grid gap-px border border-iron bg-iron sm:grid-cols-3">
              {[
                { label: "Established", value: site.founded },
                { label: "Headquarters", value: "Kathmandu, Nepal" },
                { label: "Operating model", value: "EPC & construct-only" },
              ].map((item) => (
                <div key={item.label} className="bg-ink px-5 py-5">
                  <p className="text-[0.6875rem] uppercase tracking-[0.16em] text-concrete">
                    {item.label}
                  </p>
                  <p className="mt-2 text-[0.9375rem] text-bone">{item.value}</p>
                </div>
              ))}
            </Reveal>
            <PlaceholderTag label="Founding details pending confirmation" className="w-fit" />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Mission & vision                                                    */}
      {/* ------------------------------------------------------------------ */}
      <section className="surface-paper section border-b border-ink/10">
        <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-20">
          {[
            { label: "Mission", body: messaging.mission, icon: "compass" as const },
            { label: "Vision", body: messaging.vision, icon: "gauge" as const },
          ].map((item, index) => (
            <Reveal key={item.label} delay={index * 0.1}>
              <div className="flex flex-col gap-6 border-t-2 border-copper pt-8">
                <div className="flex items-center gap-4">
                  <Icon name={item.icon} size={26} className="text-copper" />
                  <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-ink/50">
                    {item.label}
                  </span>
                </div>
                <p className="font-[family-name:var(--font-display)] text-[1.375rem] font-medium leading-[1.45] tracking-tight text-ink lg:text-[1.625rem]">
                  {item.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Core values                                                         */}
      {/* ------------------------------------------------------------------ */}
      <section className="section border-b border-iron bg-ink">
        <div className="shell-wide">
          <Reveal>
            <SectionHeading
              eyebrow="Core values"
              title="Seven commitments, written as behaviour."
              lead="Values that cannot be observed on a site are decoration. Each of these describes something a client, an auditor or a worker can check."
            />
          </Reveal>

          <RevealGroup as="ul" className="mt-16 grid gap-x-12 gap-y-10 md:grid-cols-2 xl:grid-cols-4">
            {coreValues.map((value, index) => (
              <RevealItem
                as="li"
                key={value.title}
                className="flex flex-col gap-3.5 border-t border-iron pt-6"
              >
                <span className="index-num">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="display-md text-[1.1875rem]">{value.title}</h3>
                <p className="prose-body text-[0.9375rem]">{value.body}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Leadership philosophy                                               */}
      {/* ------------------------------------------------------------------ */}
      <section className="section border-b border-iron bg-graphite">
        <div className="shell grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="Leadership philosophy"
              title="How decisions get made."
              lead="Three rules that determine how the company is run day to day."
            />
            <Button href="/leadership" variant="outline" icon="arrow-right" className="mt-10">
              Meet the leadership team
            </Button>
          </Reveal>

          <RevealGroup as="ul" className="flex flex-col">
            {leadershipPhilosophy.map((item, index) => (
              <RevealItem
                as="li"
                key={item.title}
                className="flex gap-6 border-t border-iron py-7 last:border-b"
              >
                <span className="index-num pt-1.5">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="display-md text-[1.25rem]">{item.title}</h3>
                  <p className="prose-body mt-3 text-[0.9375rem]">{item.body}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Timeline                                                            */}
      {/* ------------------------------------------------------------------ */}
      <section className="section border-b border-iron bg-ink">
        <div className="shell-wide">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Company timeline" title="How the capability was built." />
            <PlaceholderTag label="Milestones pending confirmation" />
          </Reveal>

          <RevealGroup as="ol" className="mt-16 grid gap-px border border-iron bg-iron md:grid-cols-2 xl:grid-cols-4">
            {timeline.map((entry) => (
              <RevealItem as="li" key={entry.year} className="bg-ink px-6 py-8">
                <p className="font-[family-name:var(--font-display)] text-[2rem] font-semibold tracking-tight text-copper">
                  {entry.year}
                </p>
                <h3 className="mt-4 text-[1rem] font-semibold leading-snug text-bone">
                  {entry.title}
                </h3>
                <p className="mt-2.5 text-[0.875rem] leading-relaxed text-concrete">{entry.body}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Presence & structure                                                */}
      {/* ------------------------------------------------------------------ */}
      <section className="section border-b border-iron bg-graphite">
        <div className="shell grid gap-16 lg:grid-cols-2 lg:gap-20">
          <div>
            <Reveal>
              <SectionHeading
                eyebrow="Geographic presence"
                title="Where we operate."
                lead="Regional offices carry local knowledge; the central engineering, plant and procurement functions support every project regardless of location."
              />
            </Reveal>

            <RevealGroup as="ul" className="mt-10 flex flex-col">
              {geographicPresence.map((region) => (
                <RevealItem
                  as="li"
                  key={region.region}
                  className="flex items-start gap-4 border-t border-iron py-5 last:border-b"
                >
                  <Icon name="pin" size={17} className="mt-0.5 shrink-0 text-copper" />
                  <div>
                    <p className="text-[0.9375rem] font-medium text-bone">{region.region}</p>
                    <p className="mt-1 text-[0.875rem] text-concrete">{region.detail}</p>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>

          <div>
            <Reveal>
              <SectionHeading
                eyebrow="Organisation structure"
                title="Five functions, one delivery line."
                lead="HSEQ reports independently to the executive so that safety and quality findings are never filtered by the programme they affect."
              />
            </Reveal>

            <RevealGroup as="ul" className="mt-10 flex flex-col gap-px bg-iron">
              {organisationStructure.map((unit) => (
                <RevealItem as="li" key={unit.unit} className="bg-graphite px-6 py-6">
                  <h3 className="text-[1rem] font-semibold text-bone">{unit.unit}</h3>
                  <p className="mt-2 text-[0.875rem] leading-relaxed text-bone/65">{unit.body}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {unit.reports.map((report) => (
                      <li
                        key={report}
                        className="border border-iron px-2.5 py-1 text-[0.6875rem] uppercase tracking-[0.12em] text-concrete"
                      >
                        {report}
                      </li>
                    ))}
                  </ul>
                </RevealItem>
              ))}
            </RevealGroup>

            <p className="mt-6 text-xs text-concrete">
              Team size and named appointments: see{" "}
              <Link href="/leadership" className="text-copper-soft underline underline-offset-4">
                Leadership &amp; Team
              </Link>{" "}
              ({team.length} senior profiles published).
            </p>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Certifications & governance                                         */}
      {/* ------------------------------------------------------------------ */}
      <section className="section border-b border-iron bg-ink">
        <div className="shell grid gap-16 lg:grid-cols-2 lg:gap-20">
          <div>
            <Reveal>
              <SectionHeading
                eyebrow="Certifications"
                title="What we hold, and what we are working towards."
                lead="Certification status is stated honestly. Marks are only displayed once the certificate is held and current."
              />
            </Reveal>

            <RevealGroup as="ul" className="mt-10 flex flex-col">
              {certifications.map((cert) => (
                <RevealItem
                  as="li"
                  key={cert.name}
                  className="flex flex-col gap-2 border-t border-iron py-5 last:border-b"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-[0.9375rem] font-medium text-bone">{cert.name}</h3>
                    <span
                      className={
                        cert.status === "held"
                          ? "text-[0.6875rem] uppercase tracking-[0.14em] text-copper-soft"
                          : "text-[0.6875rem] uppercase tracking-[0.14em] text-concrete"
                      }
                    >
                      {statusLabel[cert.status]}
                    </span>
                  </div>
                  <p className="text-[0.875rem] text-concrete">{cert.scope}</p>
                  <p className="text-xs text-concrete/70">Issuer: {cert.issuer}</p>
                </RevealItem>
              ))}
            </RevealGroup>
            <PlaceholderTag label="Certification status to be verified" className="mt-6" />
          </div>

          <div>
            <Reveal>
              <SectionHeading
                eyebrow="Corporate governance"
                title="Controls that outlast any single project."
              />
            </Reveal>

            <RevealGroup as="ul" className="mt-10 flex flex-col gap-px bg-iron">
              {governance.map((item) => (
                <RevealItem as="li" key={item.title} className="bg-ink px-6 py-6">
                  <h3 className="text-[1rem] font-semibold text-bone">{item.title}</h3>
                  <p className="mt-2 text-[0.875rem] leading-relaxed text-bone/65">{item.body}</p>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Downloads                                                           */}
      {/* ------------------------------------------------------------------ */}
      <section id="profile" className="section border-b border-iron bg-graphite scroll-mt-28">
        <div className="shell-wide">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Company documents"
              title="Download the company profile."
              lead="Capability statement, policies and the plant schedule — the documents most often requested at prequalification."
            />
            <PlaceholderTag label="Files pending supply" />
          </Reveal>

          <RevealGroup as="ul" className="mt-14 grid gap-px border border-iron bg-iron md:grid-cols-2 xl:grid-cols-3">
            {downloads.map((download) => {
              const cardContent = (
                <>
                  <div className="flex items-start justify-between gap-4">
                    <Icon
                      name="download"
                      size={22}
                      className={download.isPlaceholder ? "text-concrete" : "text-copper"}
                    />
                    <span className="text-[0.6875rem] uppercase tracking-[0.14em] text-concrete">
                      {download.fileType} · {download.fileSize}
                    </span>
                  </div>
                  <h3 className="mt-5 text-[1.0625rem] font-semibold leading-snug text-bone">
                    {download.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-[0.875rem] leading-relaxed text-concrete">
                    {download.description}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-[0.8125rem] text-bone/70 transition-colors group-hover:text-copper-soft">
                    {download.isPlaceholder ? "File pending" : "Download"}
                    <Icon name="arrow-right" size={14} />
                  </span>
                </>
              );

              return (
                <RevealItem as="li" key={download.title} className="bg-graphite">
                  {download.isPlaceholder ? (
                    <div
                      aria-disabled="true"
                      className="flex h-full cursor-not-allowed flex-col p-7 opacity-70"
                    >
                      {cardContent}
                    </div>
                  ) : (
                    <TrackedLink
                      href={download.href}
                      event={AnalyticsEvent.FileDownloaded}
                      props={{ file: download.title, location: "about" }}
                      download
                      className="group flex h-full flex-col p-7 transition-colors hover:bg-ink/40"
                    >
                      {cardContent}
                    </TrackedLink>
                  )}
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>
      </section>

      <CtaBand
        heading="Considering us for a project?"
        body="Send the brief, the drawings or the tender documents. We will tell you honestly whether it is work we should be bidding."
        secondary={{ label: "Our capabilities", href: "/services" }}
      />
    </>
  );
}
