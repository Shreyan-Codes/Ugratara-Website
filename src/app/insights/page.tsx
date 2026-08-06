import type { Metadata } from "next";
import Link from "next/link";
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
import {
  categoryLabel,
  insightCategories,
  insights,
  sortedInsights,
} from "@/content/insights";
import { keywordClusters } from "@/content/seo";
import { breadcrumbSchema, itemListSchema, pageMetadata, webPageSchema } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

const breadcrumbs = [
  { name: "Home", href: "/" },
  { name: "News & Insights", href: "/insights" },
];

export const metadata: Metadata = pageMetadata({
  title: "Construction & Infrastructure News",
  description:
    "Project updates, technical notes, safety practice and sustainability thinking from Ugratara Infrastructure's construction teams in Nepal.",
  path: "/insights",
  keywords: keywordClusters.insights,
});

export default function InsightsPage() {
  const featuredInsight = sortedInsights.find((insight) => insight.featured) ?? sortedInsights[0];
  const remainingInsights = featuredInsight
    ? sortedInsights.filter((insight) => insight.slug !== featuredInsight.slug)
    : sortedInsights;

  // Sample articles stay out of the ItemList, matching the sitemap rule.
  const verifiedInsights = sortedInsights.filter((insight) => !insight.isPlaceholder);

  const schemas: object[] = [
    breadcrumbSchema(breadcrumbs),
    webPageSchema({
      path: "/insights",
      type: "CollectionPage",
      name: "Construction & Infrastructure News",
      description:
        "Project updates, technical notes, safety practice and sustainability thinking from Ugratara Infrastructure's construction teams in Nepal.",
    }),
  ];

  if (verifiedInsights.length > 0) {
    schemas.push(
      itemListSchema({
        name: "Construction and infrastructure articles",
        items: verifiedInsights.map((insight) => ({
          name: insight.title,
          href: `/insights/${insight.slug}`,
          description: insight.excerpt,
        })),
      }),
    );
  }

  return (
    <>
      <JsonLd data={schemas} />

      <PageHero
        eyebrow="News & insights"
        title="Notes from the work."
        lead="Technical thinking, project updates and safety practice written from the point where design, programme and site conditions meet."
        breadcrumbs={breadcrumbs}
        image={{
          alt: "Engineer recording site observations beside active civil works",
          direction:
            "Documentary image of an engineer taking field notes during an inspection, infrastructure work visible behind.",
          variant: "survey",
        }}
      />

      <section className="surface-paper border-b border-ink/10 py-8 lg:py-10" aria-label="Insight categories">
        <div className="shell-wide">
          <RevealGroup as="ul" className="grid gap-px border border-ink/15 bg-ink/15 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
            {insightCategories.map((category) => {
              const count = insights.filter((insight) => insight.category === category.slug).length;
              return (
                <RevealItem as="li" key={category.slug} className="flex items-end justify-between gap-3 bg-bone px-4 py-4">
                  <span className="text-[0.6875rem] font-semibold uppercase leading-snug tracking-[0.14em] text-ink/70">
                    {category.label}
                  </span>
                  <span
                    className="font-[family-name:var(--font-mono)] text-[0.6875rem] text-copper-dim"
                    aria-label={count + (count === 1 ? " article" : " articles")}
                  >
                    {String(count).padStart(2, "0")}
                  </span>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>
      </section>

      {featuredInsight && (
        <section className="surface-paper section border-b border-ink/10">
          <div className="shell-wide">
            <Reveal className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading
                eyebrow="Featured field note"
                title="One issue, examined properly."
              />
              {featuredInsight.isPlaceholder && <PlaceholderTag label="Sample article" />}
            </Reveal>

            <Reveal as="article" delay={0.08} className="mt-12">
              <Link
                href={"/insights/" + featuredInsight.slug}
                className="group grid border border-ink/15 focus-visible:outline-offset-4 lg:grid-cols-[1.2fr_0.8fr]"
              >
                <Figure
                  image={featuredInsight.image}
                  className="min-h-[20rem] lg:min-h-[34rem]"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  seedKey={"insights-featured-" + featuredInsight.slug}
                  imageClassName="transition-transform duration-[900ms] ease-[var(--ease-architect)] group-hover:scale-[1.035]"
                />

                <div className="flex flex-col justify-between bg-bone p-7 sm:p-9 lg:p-12">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 text-[0.6875rem] uppercase tracking-[0.16em] text-ink/50">
                      <span className="text-copper-dim">
                        {categoryLabel(featuredInsight.category)}
                      </span>
                      <span aria-hidden="true" className="h-3 w-px bg-ink/20" />
                      <time dateTime={featuredInsight.date}>{formatDate(featuredInsight.date)}</time>
                    </div>
                    <h2 className="mt-6 font-[family-name:var(--font-display)] text-[clamp(2rem,4vw,3.75rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-ink">
                      {featuredInsight.title}
                    </h2>
                    <p className="mt-6 text-[1rem] leading-relaxed text-ink/68">
                      {featuredInsight.excerpt}
                    </p>
                  </div>

                  <div className="mt-12 border-t border-ink/15 pt-6">
                    <p className="text-[0.75rem] text-ink/50">
                      {featuredInsight.author} · {featuredInsight.readingMinutes} min read
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2.5 text-[0.8125rem] font-medium text-ink transition-colors group-hover:text-copper-dim">
                      Read field note
                      <Icon
                        name="arrow-right"
                        size={15}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          </div>
        </section>
      )}

      <section className="section border-b border-iron bg-ink" aria-labelledby="archive-heading">
        <div className="shell-wide">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="eyebrow">Archive</span>
              <h2 id="archive-heading" className="display-xl mt-6">
                Latest from the field.
              </h2>
            </div>
            <PlaceholderTag label="Sample editorial content" />
          </Reveal>

          <RevealGroup as="ul" className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-2 xl:grid-cols-3">
            {remainingInsights.map((insight) => (
              <RevealItem as="li" key={insight.slug}>
                <article className="group h-full border-t border-iron pt-5">
                  <Link
                    href={"/insights/" + insight.slug}
                    className="flex h-full flex-col focus-visible:outline-offset-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="text-[0.6875rem] uppercase tracking-[0.16em] text-copper-soft">
                        {categoryLabel(insight.category)}
                      </span>
                      {insight.isPlaceholder && <PlaceholderTag />}
                    </div>

                    <Figure
                      image={insight.image}
                      ratio="aspect-[16/10]"
                      className="mt-5"
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 32vw"
                      seedKey={"insights-index-" + insight.slug}
                      imageClassName="transition-transform duration-[900ms] ease-[var(--ease-architect)] group-hover:scale-[1.04]"
                    />

                    <div className="flex flex-1 flex-col pt-6">
                      <div className="flex items-center gap-3 text-[0.6875rem] uppercase tracking-[0.14em] text-concrete">
                        <time dateTime={insight.date}>{formatDate(insight.date)}</time>
                        <span aria-hidden="true" className="h-3 w-px bg-iron" />
                        <span>{insight.readingMinutes} min read</span>
                      </div>
                      <h3 className="mt-4 font-[family-name:var(--font-display)] text-[1.375rem] font-semibold leading-snug tracking-tight text-bone">
                        {insight.title}
                      </h3>
                      <p className="prose-body mt-3 flex-1 text-[0.9375rem]">
                        {insight.excerpt}
                      </p>
                      <span className="mt-6 inline-flex items-center gap-2 text-[0.8125rem] text-bone/65 transition-colors group-hover:text-copper-soft">
                        Read article
                        <Icon
                          name="arrow-right"
                          size={14}
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </span>
                    </div>
                  </Link>
                </article>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <CtaBand
        heading="Have a technical question for the team?"
        body="Send the project context and the constraint you are working through. We will route it to the relevant engineering or delivery lead."
        secondary={{ label: "Meet the leadership team", href: "/leadership" }}
      />
    </>
  );
}
