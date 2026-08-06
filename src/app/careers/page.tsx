import type { Metadata } from "next";
import { CareerApplicationForm } from "@/components/forms/CareerApplicationForm";
import { Figure } from "@/components/media/Figure";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import {
  JsonLd,
  PlaceholderTag,
  SectionHeading,
} from "@/components/ui/Primitives";
import {
  careerBenefits,
  employerProposition,
  equalOpportunityStatement,
  jobPostings,
} from "@/content/careers";
import { keywordClusters } from "@/content/seo";
import { breadcrumbSchema, jobPostingSchema, pageMetadata, webPageSchema } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

const breadcrumbs = [
  { name: "Home", href: "/" },
  { name: "Careers", href: "/careers" },
];

export const metadata: Metadata = pageMetadata({
  title: "Careers | Civil Engineering & Construction Jobs in Nepal",
  absoluteTitle: true,
  description:
    "Civil engineering, construction, commercial and HSEQ careers at Ugratara Infrastructure in Nepal — current vacancies, graduate routes and internships.",
  path: "/careers",
  keywords: keywordClusters.careers,
});

type CareersPageProps = {
  searchParams: Promise<{ position?: string | string[] }>;
};

export default async function CareersPage({ searchParams }: CareersPageProps) {
  const query = await searchParams;
  const requestedPosition = Array.isArray(query.position) ? query.position[0] : query.position;
  const defaultPosition = jobPostings.some((job) => job.title === requestedPosition)
    ? requestedPosition
    : undefined;
  const positionTitles = jobPostings.map((job) => job.title);

  const verifiedJobSchemas = jobPostings
    .filter((job) => !job.isPlaceholder)
    .map((job) =>
      jobPostingSchema({
        title: job.title,
        description: job.summary,
        datePosted: job.postedAt,
        validThrough: job.closesAt,
        employmentType: job.employmentType,
        location: job.location,
      }),
    );

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(breadcrumbs),
          webPageSchema({
            path: "/careers",
            type: "CollectionPage",
            name: "Careers — Civil Engineering & Construction Jobs in Nepal",
            description:
              "Civil engineering, construction, commercial and HSEQ careers at Ugratara Infrastructure in Nepal, including graduate routes and internships.",
          }),
          ...verifiedJobSchemas,
        ]}
      />

      <PageHero
        eyebrow="Careers"
        title="Build work you can point at."
        lead="Join teams delivering structures, corridors, energy assets and public infrastructure. Responsibility starts on site, supported by named supervision and a clear route to professional growth."
        breadcrumbs={breadcrumbs}
        image={{
          alt: "Engineers coordinating construction work together on an infrastructure site",
          direction:
            "Early-career and senior engineers reviewing setting-out information on site, correct PPE, candid documentary composition.",
          variant: "survey",
        }}
      />

      <section className="surface-paper section border-b border-ink/10">
        <div className="shell grid gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="Why Ugratara"
              title={employerProposition.headline}
              lead={employerProposition.body}
            />

            <RevealGroup as="ul" className="mt-12 grid gap-x-10 gap-y-9 sm:grid-cols-2">
              {employerProposition.pillars.map((pillar, index) => (
                <RevealItem as="li" key={pillar.title} className="border-t border-ink/15 pt-5">
                  <span className="index-num">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 font-[family-name:var(--font-display)] text-[1.0625rem] font-semibold leading-snug tracking-tight text-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-[0.875rem] leading-relaxed text-ink/65">
                    {pillar.body}
                  </p>
                </RevealItem>
              ))}
            </RevealGroup>
          </Reveal>

          <Reveal delay={0.1}>
            <Figure
              image={{
                alt: "Graduate engineer using survey equipment under supervision on a project site",
                direction:
                  "Graduate engineer at a total station with a senior engineer nearby, active civil works behind them.",
                variant: "survey",
              }}
              ratio="aspect-[4/5]"
              sizes="(max-width: 1024px) 100vw, 42vw"
              seedKey="careers-development"
            >
              <div className="absolute inset-x-0 bottom-0 bg-ink/85 p-5">
                <p className="text-[0.6875rem] uppercase tracking-[0.16em] text-copper-soft">
                  Development route
                </p>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-bone/80">
                  Site responsibility, structured supervision and support toward professional
                  registration.
                </p>
              </div>
            </Figure>
          </Reveal>
        </div>
      </section>

      <section className="section border-b border-iron bg-ink">
        <div className="shell grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="What we provide"
              title="Support that follows the posting."
              lead="Remote work, professional development and performance expectations are documented before an employee accepts a role."
            />
          </Reveal>

          <RevealGroup as="ul" className="grid gap-px border border-iron bg-iron sm:grid-cols-2">
            {careerBenefits.map((benefit) => (
              <RevealItem as="li" key={benefit} className="flex gap-3.5 bg-ink p-5 text-[0.9375rem] leading-relaxed text-bone/75">
                <Icon name="check" size={16} className="mt-1 shrink-0 text-copper" strokeWidth={1.5} />
                <span>{benefit}</span>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section
        id="positions"
        className="scroll-mt-24 section border-b border-iron bg-graphite"
        aria-labelledby="positions-heading"
      >
        <div className="shell-wide">
          <Reveal className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <span className="eyebrow">Open positions</span>
              <h2 id="positions-heading" className="display-xl mt-6 max-w-[15ch]">
                Current opportunities.
              </h2>
              <p className="lead mt-6 max-w-[60ch]">
                These records demonstrate the vacancy format. Confirm role status, dates and site
                locations before publishing or advertising them.
              </p>
            </div>
            <PlaceholderTag label="Sample vacancies" />
          </Reveal>

          <RevealGroup as="ul" className="mt-14 flex flex-col gap-px bg-iron">
            {jobPostings.map((job, index) => (
              <RevealItem as="li" key={job.slug} className="bg-graphite">
                <article id={job.slug} className="scroll-mt-28 p-6 lg:p-8">
                  <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="index-num">{String(index + 1).padStart(2, "0")}</span>
                        <span className="text-[0.6875rem] uppercase tracking-[0.16em] text-copper-soft">
                          {job.department}
                        </span>
                        {job.isPlaceholder && <PlaceholderTag label="Sample vacancy" />}
                      </div>
                      <h3 className="display-md mt-4 text-[1.5rem]">{job.title}</h3>
                      <p className="prose-body mt-4 max-w-[72ch] text-[0.9375rem]">
                        {job.summary}
                      </p>
                    </div>

                    <Button
                      href={"/careers?position=" + encodeURIComponent(job.title) + "#application"}
                      variant="outline"
                      icon="arrow-right"
                      aria-label={"Apply for " + job.title}
                    >
                      Apply for this role
                    </Button>
                  </div>

                  <dl className="mt-7 grid gap-px border border-iron bg-iron sm:grid-cols-2 xl:grid-cols-4">
                    <JobFact label="Location" value={job.location} />
                    <JobFact label="Contract" value={job.employmentType} />
                    <JobFact label="Experience" value={job.experience} />
                    <JobFact label="Applications close" value={formatDate(job.closesAt)} />
                  </dl>

                  <details className="group mt-6 border-t border-iron pt-5">
                    <summary className="flex cursor-pointer list-none items-center gap-3 text-[0.8125rem] font-medium text-bone/75 transition-colors hover:text-copper-soft">
                      <Icon
                        name="plus"
                        size={15}
                        className="text-copper transition-transform group-open:rotate-45"
                      />
                      Responsibilities and requirements
                    </summary>
                    <div className="mt-7 grid gap-8 border-t border-iron pt-7 lg:grid-cols-3">
                      <JobList title="Responsibilities" items={job.responsibilities} />
                      <JobList title="Requirements" items={job.requirements} />
                      <JobList title="Preferred" items={job.preferred} />
                    </div>
                  </details>
                </article>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section
        id="application"
        className="scroll-mt-24 section border-b border-iron bg-ink"
        aria-labelledby="application-heading"
      >
        <div className="shell grid gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <Reveal>
            <span className="eyebrow">Apply</span>
            <h2 id="application-heading" className="display-lg mt-6">
              Send us the work you have done.
            </h2>
            <p className="prose-body mt-6">
              Tell us which projects you have worked on, what you were directly responsible for and
              the kind of work you want to do next. A CV is useful; specific project evidence is
              better.
            </p>
            <div className="mt-8 border-l border-copper/50 pl-5">
              <p className="text-[0.8125rem] leading-relaxed text-concrete">
                Recruitment records are retained only for the period described in the privacy
                policy. File type and size are checked before upload.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <CareerApplicationForm
              positions={positionTitles}
              defaultPosition={defaultPosition}
            />
          </Reveal>
        </div>
      </section>

      <section className="surface-paper section-tight border-b border-ink/10">
        <div className="shell grid gap-8 lg:grid-cols-[0.55fr_1.45fr] lg:items-start">
          <Reveal>
            <div className="flex items-center gap-3">
              <Icon name="handshake" size={24} className="text-copper" />
              <h2 className="font-[family-name:var(--font-display)] text-[1.25rem] font-semibold tracking-tight text-ink">
                Equal opportunity
              </h2>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-[0.9375rem] leading-relaxed text-ink/70">
              {equalOpportunityStatement}
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand
        heading="Not seeing your role?"
        body="Send a general application and tell us the discipline, project type and location where you can contribute."
        primary={{ label: "Make a general application", href: "/careers#application" }}
        secondary={{ label: "Read our field notes", href: "/insights" }}
      />
    </>
  );
}

function JobFact({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-graphite px-4 py-4">
      <dt className="text-[0.625rem] uppercase tracking-[0.16em] text-concrete">{label}</dt>
      <dd className="mt-1.5 text-[0.8125rem] leading-snug text-bone/85">{value}</dd>
    </div>
  );
}

function JobList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-concrete">
        {title}
      </h4>
      <ul className="mt-4 flex flex-col gap-3">
        {items.map((item) => (
          <li key={item} className="flex gap-2.5 text-[0.8125rem] leading-relaxed text-bone/70">
            <span aria-hidden="true" className="mt-[0.55rem] h-px w-3 shrink-0 bg-copper/70" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
