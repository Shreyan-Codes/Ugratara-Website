import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Figure } from "@/components/media/Figure";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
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
  getInsight,
  getRelatedInsights,
  insights,
} from "@/content/insights";
import { articleSchema, breadcrumbSchema, pageMetadata, webPageSchema } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

type InsightPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return insights.map((insight) => ({ slug: insight.slug }));
}

export async function generateMetadata({ params }: InsightPageProps): Promise<Metadata> {
  const { slug } = await params;
  const insight = getInsight(slug);
  if (!insight) return {};

  return pageMetadata({
    title: insight.seo.title,
    description: insight.seo.description,
    path: "/insights/" + insight.slug,
    type: "article",
    publishedTime: insight.date,
    imageAlt: insight.image.alt,
    noIndex: insight.isPlaceholder,
  });
}

export default async function InsightPage({ params }: InsightPageProps) {
  const { slug } = await params;
  const insight = getInsight(slug);
  if (!insight) notFound();

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "News & Insights", href: "/insights" },
    { name: insight.title, href: "/insights/" + insight.slug },
  ];
  const related = getRelatedInsights(insight);
  const schemas: object[] = [breadcrumbSchema(breadcrumbs)];

  if (!insight.isPlaceholder) {
    schemas.push(
      webPageSchema({
        path: "/insights/" + insight.slug,
        name: insight.seo.title,
        description: insight.seo.description,
        datePublished: insight.date,
        dateModified: insight.date,
      }),
      articleSchema({
        headline: insight.title,
        description: insight.seo.description,
        path: "/insights/" + insight.slug,
        datePublished: insight.date,
        author: insight.author,
        section: insight.category,
        wordCount: insight.body.reduce(
          (total, block) =>
            total +
            block.paragraphs.join(" ").split(/\s+/).filter(Boolean).length +
            (block.list?.join(" ").split(/\s+/).filter(Boolean).length ?? 0),
          0,
        ),
      }),
    );
  }

  return (
    <>
      <ScrollProgress />
      <JsonLd data={schemas} />

      <PageHero
        eyebrow={categoryLabel(insight.category)}
        title={insight.title}
        lead={insight.excerpt}
        breadcrumbs={breadcrumbs}
        image={insight.image}
        size="large"
        meta={[
          { label: "Published", value: formatDate(insight.date) },
          { label: "Reading time", value: insight.readingMinutes + " minutes" },
          { label: "Author", value: insight.author },
          { label: "Category", value: categoryLabel(insight.category) },
        ]}
      >
        {insight.isPlaceholder && (
          <Reveal delay={0.18} className="mt-6 flex flex-wrap items-center gap-3">
            <PlaceholderTag label="Sample editorial content" />
            <p className="text-xs leading-relaxed text-concrete">
              Replace this demonstration article with reviewed company material before launch.
            </p>
          </Reveal>
        )}
      </PageHero>

      <section className="surface-paper section border-b border-ink/10">
        <div className="shell grid gap-12 lg:grid-cols-[minmax(12rem,0.55fr)_minmax(0,1.45fr)] lg:gap-20">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <p className="text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-ink/45">
                Filed under
              </p>
              <Link
                href="/insights"
                className="mt-3 inline-flex items-center gap-2 text-[0.875rem] font-medium text-copper-dim underline decoration-copper/35 underline-offset-4 transition-colors hover:text-ink"
              >
                {categoryLabel(insight.category)}
                <Icon name="arrow-up-right" size={14} />
              </Link>

              <dl className="mt-8 border-t border-ink/15">
                <ArticleFact label="Author" value={insight.author} />
                {insight.authorRole && <ArticleFact label="Role" value={insight.authorRole} />}
                <ArticleFact label="Date" value={formatDate(insight.date)} />
                <ArticleFact label="Length" value={insight.readingMinutes + " min read"} />
              </dl>

              <div className="mt-8 border-l border-copper/50 pl-4">
                <p className="text-[0.75rem] leading-relaxed text-ink/55">
                  Technical notes describe project-specific practice. They are not a substitute for
                  a design review, risk assessment or approved method statement.
                </p>
              </div>
            </Reveal>
          </aside>

          <Reveal as="article" delay={0.08} className="max-w-[48rem]">
            {insight.body.map((block, blockIndex) => (
              <div
                key={(block.heading ?? "opening") + String(blockIndex)}
                className={blockIndex === 0 ? undefined : "mt-12 border-t border-ink/12 pt-10"}
              >
                {block.heading && (
                  <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.65rem,3vw,2.35rem)] font-semibold leading-tight tracking-[-0.035em] text-ink">
                    {block.heading}
                  </h2>
                )}

                <div className={block.heading ? "mt-5 space-y-5" : "space-y-6"}>
                  {block.paragraphs.map((paragraph, paragraphIndex) => (
                    <p
                      key={paragraph}
                      className={
                        blockIndex === 0 && paragraphIndex === 0
                          ? "text-[1.2rem] leading-[1.7] text-ink/82"
                          : "text-[1rem] leading-[1.8] text-ink/70"
                      }
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {block.list && block.list.length > 0 && (
                  <ul className="mt-7 border-y border-ink/15 py-2">
                    {block.list.map((item) => (
                      <li
                        key={item}
                        className="flex gap-4 border-b border-ink/10 py-3.5 text-[0.9375rem] leading-relaxed text-ink/72 last:border-b-0"
                      >
                        <Icon
                          name="check"
                          size={16}
                          className="mt-1 shrink-0 text-copper-dim"
                          strokeWidth={1.5}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section border-b border-iron bg-graphite">
          <div className="shell-wide">
            <Reveal>
              <SectionHeading
                eyebrow="Continue reading"
                title="Related field notes."
              />
            </Reveal>

            <RevealGroup as="ul" className="mt-12 grid gap-8 md:grid-cols-3">
              {related.map((item) => (
                <RevealItem as="li" key={item.slug}>
                  <article className="group h-full">
                    <Link
                      href={"/insights/" + item.slug}
                      className="flex h-full flex-col border-t border-iron pt-5 focus-visible:outline-offset-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="text-[0.6875rem] uppercase tracking-[0.16em] text-copper-soft">
                          {categoryLabel(item.category)}
                        </span>
                        {item.isPlaceholder && <PlaceholderTag />}
                      </div>

                      <Figure
                        image={item.image}
                        ratio="aspect-[16/10]"
                        className="mt-5"
                        sizes="(max-width: 768px) 100vw, 33vw"
                        seedKey={"related-insight-" + item.slug}
                        imageClassName="transition-transform duration-[900ms] ease-[var(--ease-architect)] group-hover:scale-[1.04]"
                      />

                      <h3 className="mt-5 font-[family-name:var(--font-display)] text-[1.2rem] font-semibold leading-snug tracking-tight text-bone">
                        {item.title}
                      </h3>
                      <p className="prose-body mt-3 flex-1 text-[0.875rem] line-clamp-3">
                        {item.excerpt}
                      </p>
                      <span className="mt-5 inline-flex items-center gap-2 text-[0.8125rem] text-bone/65 transition-colors group-hover:text-copper-soft">
                        {item.readingMinutes} min read
                        <Icon
                          name="arrow-right"
                          size={14}
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </span>
                    </Link>
                  </article>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </section>
      )}

      <CtaBand
        heading="Working through a similar constraint?"
        body="Send the project context, drawings or tender information. Our team will identify the delivery issues worth resolving first."
        secondary={{ label: "Back to all insights", href: "/insights" }}
      />
    </>
  );
}

function ArticleFact({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-b border-ink/15 py-4">
      <dt className="text-[0.625rem] uppercase tracking-[0.16em] text-ink/45">{label}</dt>
      <dd className="mt-1.5 text-[0.8125rem] leading-relaxed text-ink/70">{value}</dd>
    </div>
  );
}
