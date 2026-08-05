import Link from "next/link";
import { categoryLabel, sortedInsights } from "@/content/insights";
import { Figure } from "@/components/media/Figure";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/Primitives";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { formatDate } from "@/lib/utils";

export function InsightsTeaser() {
  const latest = sortedInsights.slice(0, 3);

  return (
    <section className="surface-daylight section border-b border-iron bg-daylight">
      <div className="shell-wide">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <Reveal>
            <SectionHeading
              eyebrow="Insights"
              title="Notes from the work."
              lead="Technical thinking, project updates and safety practice — written by the people doing the work."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Button href="/insights" variant="outline-dark" icon="arrow-right">
              All insights
            </Button>
          </Reveal>
        </div>

        <RevealGroup as="ul" className="mt-14 grid gap-10 md:grid-cols-3">
          {latest.map((insight) => (
            <RevealItem as="li" key={insight.slug}>
              <article className="group h-full">
                <Link href={`/insights/${insight.slug}`} className="flex h-full flex-col">
                  <Figure
                    image={insight.image}
                    ratio="aspect-[16/10]"
                    sizes="(max-width: 768px) 100vw, 32vw"
                    seedKey={`insight-${insight.slug}`}
                    imageClassName="transition-transform duration-[900ms] ease-[var(--ease-architect)] group-hover:scale-[1.04]"
                  />

                  <div className="flex flex-1 flex-col pt-6">
                    <div className="flex items-center gap-3 text-[0.6875rem] uppercase tracking-[0.16em] text-concrete">
                      <span className="text-copper">{categoryLabel(insight.category)}</span>
                      <span aria-hidden="true" className="h-3 w-px bg-iron" />
                      <time dateTime={insight.date}>{formatDate(insight.date)}</time>
                    </div>

                    <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-[1.25rem] font-semibold leading-snug tracking-tight">
                      {insight.title}
                    </h3>

                    <p className="prose-body mt-3 line-clamp-3 flex-1 text-[0.9375rem]">
                      {insight.excerpt}
                    </p>

                    <span className="mt-6 inline-flex items-center gap-2 text-[0.8125rem] text-ink/70 transition-colors group-hover:text-kiln">
                      {insight.readingMinutes} min read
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
  );
}
