import type { Metadata } from "next";
import { Figure } from "@/components/media/Figure";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { Icon } from "@/components/ui/Icon";
import {
  JsonLd,
  PlaceholderTag,
  SectionHeading,
} from "@/components/ui/Primitives";
import { team } from "@/content/team";
import { keywordClusters } from "@/content/seo";
import { breadcrumbSchema, pageMetadata, personSchema, webPageSchema } from "@/lib/seo";

const breadcrumbs = [
  { name: "Home", href: "/" },
  { name: "Leadership & Team", href: "/leadership" },
];

export const metadata: Metadata = pageMetadata({
  title: "Leadership & Engineering Team",
  description:
    "The engineering, project delivery, HSEQ, commercial and supply-chain leaders accountable for Ugratara Infrastructure's construction work in Nepal.",
  path: "/leadership",
  keywords: keywordClusters.leadership,
});

const leadershipPrinciples = [
  {
    title: "Named accountability",
    body: "Every project has a named leader for programme, commercial control, technical decisions and HSEQ performance.",
    icon: "management" as const,
  },
  {
    title: "Decisions close to the work",
    body: "Site teams can resolve routine delivery issues quickly, with clear escalation paths for design, safety and contract risk.",
    icon: "engineering" as const,
  },
  {
    title: "Independent challenge",
    body: "Safety, quality and technical assurance retain the authority to stop, question and independently check the work.",
    icon: "shield" as const,
  },
];

export default function LeadershipPage() {
  const schemas: object[] = [
    breadcrumbSchema(breadcrumbs),
    webPageSchema({
      path: "/leadership",
      type: "CollectionPage",
      name: "Leadership & Engineering Team",
      description:
        "The engineering, project delivery, HSEQ, commercial and supply-chain leaders accountable for Ugratara Infrastructure's construction work in Nepal.",
    }),
    // Person nodes are named-individual claims. Sample profiles must never be
    // published as real people — they stay out until the records are verified.
    ...team
      .filter((member) => !member.isPlaceholder)
      .map((member) =>
        personSchema({
          name: member.name,
          role: member.role,
          path: "/leadership",
          description: member.bio[0],
          qualifications: member.qualifications,
          expertise: member.expertise,
        }),
      ),
  ];

  return (
    <>
      <JsonLd data={schemas} />

      <PageHero
        eyebrow="Leadership & team"
        title="Accountability has a name."
        lead="Major projects are not managed by an abstract organisation chart. They are led by people with defined authority, relevant site experience and direct responsibility for the outcome."
        breadcrumbs={breadcrumbs}
        image={{
          alt: "Construction leaders reviewing drawings together at an active project site",
          direction:
            "Candid project review with senior engineers around a drawing table, active works visible beyond.",
          variant: "survey",
        }}
      />

      <section className="surface-paper section border-b border-ink/10">
        <div className="shell-wide">
          <Reveal className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end lg:gap-20">
            <SectionHeading
              eyebrow="Leadership philosophy"
              title="Authority matched to responsibility."
            />
            <p className="max-w-[62ch] text-[1.0625rem] leading-relaxed text-ink/70">
              Leadership at Ugratara is organised around the decisions that determine delivery:
              safe systems of work, technically sound solutions, an honest programme and controlled
              commercial exposure. The people below own those decisions across the portfolio.
            </p>
          </Reveal>

          <RevealGroup
            as="ul"
            className="mt-14 grid gap-px border border-ink/15 bg-ink/15 md:grid-cols-3"
          >
            {leadershipPrinciples.map((principle) => (
              <RevealItem as="li" key={principle.title} className="bg-bone p-7 lg:p-9">
                <Icon name={principle.icon} size={24} className="text-copper" />
                <h2 className="mt-6 font-[family-name:var(--font-display)] text-[1.25rem] font-semibold leading-snug tracking-tight text-ink">
                  {principle.title}
                </h2>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink/65">
                  {principle.body}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="section border-b border-iron bg-ink">
        <div className="shell-wide">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Leadership profiles"
              title="The people responsible for delivery."
              lead="Profiles, credentials and memberships remain sample content until verified and approved by each person."
            />
            <PlaceholderTag label="Sample leadership profiles" />
          </Reveal>

          <div className="mt-16 flex flex-col">
            {team.map((member, index) => (
              <Reveal
                as="article"
                key={member.slug}
                className="grid gap-9 border-t border-iron py-12 first:pt-0 lg:grid-cols-[minmax(17rem,0.72fr)_minmax(0,1.28fr)] lg:gap-16 lg:py-16"
              >
                <div className={index % 2 === 1 ? "lg:order-2" : undefined}>
                  <Figure
                    image={member.portrait}
                    ratio="aspect-[4/5]"
                    sizes="(max-width: 1024px) 100vw, 34vw"
                    seedKey={"leadership-" + member.slug}
                  >
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/65 to-transparent"
                    />
                    <span className="absolute bottom-4 left-4 text-[0.6875rem] uppercase tracking-[0.16em] text-bone/80">
                      {member.discipline}
                    </span>
                  </Figure>
                </div>

                <div className={index % 2 === 1 ? "lg:order-1" : undefined}>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="index-num">{String(index + 1).padStart(2, "0")}</span>
                    {member.isPlaceholder && <PlaceholderTag />}
                  </div>
                  <h3 className="display-lg mt-5 max-w-[18ch]">{member.name}</h3>
                  <p className="mt-3 text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-copper-soft">
                    {member.role}
                  </p>

                  <dl className="mt-7 grid gap-px border border-iron bg-iron sm:grid-cols-2">
                    <div className="bg-ink px-5 py-4">
                      <dt className="text-[0.625rem] uppercase tracking-[0.16em] text-concrete">
                        Discipline
                      </dt>
                      <dd className="mt-1.5 text-[0.875rem] text-bone">{member.discipline}</dd>
                    </div>
                    <div className="bg-ink px-5 py-4">
                      <dt className="text-[0.625rem] uppercase tracking-[0.16em] text-concrete">
                        Experience
                      </dt>
                      <dd className="mt-1.5 text-[0.875rem] text-bone">
                        {member.experienceYears} years
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-7 space-y-4">
                    {member.bio.map((paragraph) => (
                      <p key={paragraph} className="prose-body text-[0.9375rem]">
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  <div className="mt-9 grid gap-8 md:grid-cols-3">
                    <ProfileList title="Expertise" items={member.expertise} />
                    <ProfileList title="Qualifications" items={member.qualifications} />
                    <ProfileList title="Memberships" items={member.memberships} />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        heading="Need the accountable lead for your project?"
        body="Tell us the sector, procurement route and current stage. We will connect you with the person qualified to discuss the delivery risk."
        secondary={{ label: "How we work", href: "/about" }}
      />
    </>
  );
}

function ProfileList({ title, items }: { title: string; items: string[] }) {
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
