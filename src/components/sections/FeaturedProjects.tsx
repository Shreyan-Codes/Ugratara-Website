import Link from "next/link";
import { featuredProjects, statusLabels } from "@/content/projects";
import { sectorLabel } from "@/content/sectors";
import { Figure } from "@/components/media/Figure";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { PlaceholderTag, SectionHeading, StatusPill } from "@/components/ui/Primitives";
import { MaskReveal, Reveal } from "@/components/motion/Reveal";
import { ProjectCard } from "@/components/projects/ProjectCard";

/**
 * Featured work. Deliberately not a uniform card grid: the lead project runs
 * full width with an overlaid fact table, and the following two sit on an
 * offset asymmetric grid.
 */
export function FeaturedProjects() {
  const [lead, ...rest] = featuredProjects;
  if (!lead) return null;

  return (
    <section className="surface-limestone section border-b border-iron bg-limestone">
      <div className="shell-wide">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <Reveal>
            <SectionHeading
              eyebrow="Selected projects"
              title="Delivered under real constraints."
              lead="Rivers with a five-month working window. Corridors that cannot close. Sites forty-seven kilometres past the last sealed road."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Button href="/projects" variant="outline-dark" icon="arrow-right">
              Full portfolio
            </Button>
          </Reveal>
        </div>

        {/* Lead project */}
        <Reveal className="mt-16">
          <Link href={`/projects/${lead.slug}`} className="group block">
            <MaskReveal>
              <Figure
                image={lead.hero}
                ratio="aspect-[16/10] lg:aspect-[21/9]"
                sizes="100vw"
                tone="dark"
                seedKey={`featured-${lead.slug}`}
                imageClassName="transition-transform duration-[1100ms] ease-[var(--ease-architect)] group-hover:scale-[1.03]"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent"
                />

                <div className="on-dark absolute inset-x-0 bottom-0 p-6 lg:p-10">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                    <StatusPill status={lead.status} label={statusLabels[lead.status]} />
                    <span aria-hidden="true" className="h-3 w-px bg-bone/25" />
                    <span className="text-[0.6875rem] uppercase tracking-[0.16em] text-mist">
                      {sectorLabel(lead.sector)}
                    </span>
                    <span aria-hidden="true" className="h-3 w-px bg-bone/25" />
                    <span className="text-[0.6875rem] uppercase tracking-[0.16em] text-mist">
                      {lead.location}
                    </span>
                  </div>

                  <h3 className="display-lg mt-5 max-w-[18ch]">{lead.title}</h3>

                  <p className="lead mt-5 max-w-[60ch] text-[1rem] lg:text-[1.0625rem]">
                    {lead.summary}
                  </p>

                  <span className="mt-7 inline-flex items-center gap-2.5 text-sm font-medium text-bone transition-colors group-hover:text-copper-soft">
                    Read case study
                    <Icon
                      name="arrow-right"
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-1.5"
                    />
                  </span>
                </div>
              </Figure>
            </MaskReveal>
          </Link>

          <div className="mt-6 grid gap-px border border-iron bg-iron sm:grid-cols-2 lg:grid-cols-4">
            {lead.outcomes.map((outcome) => (
              <div key={outcome.label} className="bg-daylight px-5 py-6">
                <p className="text-[0.6875rem] uppercase tracking-[0.16em] text-concrete">
                  {outcome.label}
                </p>
                <p className="mt-2.5 font-[family-name:var(--font-display)] text-[1.375rem] font-semibold tracking-tight text-copper">
                  {outcome.value}
                </p>
                {outcome.note && (
                  <p className="mt-1.5 text-[0.8125rem] leading-snug text-concrete">{outcome.note}</p>
                )}
              </div>
            ))}
          </div>

          {lead.isPlaceholder && <PlaceholderTag className="mt-5" />}
        </Reveal>

        {/* Offset pair */}
        {rest.length > 0 && (
          <div className="mt-20 grid gap-12 lg:grid-cols-12 lg:gap-10">
            {rest.slice(0, 2).map((project, index) => (
              <Reveal
                key={project.slug}
                delay={index * 0.1}
                className={
                  index === 0
                    ? "lg:col-span-7"
                    : "lg:col-span-5 lg:mt-24"
                }
              >
                <ProjectCard
                  project={project}
                  variant={index === 0 ? "feature" : "default"}
                  ratio={index === 0 ? "aspect-[16/10]" : "aspect-[4/5]"}
                  sizes={
                    index === 0
                      ? "(max-width: 1024px) 100vw, 58vw"
                      : "(max-width: 1024px) 100vw, 40vw"
                  }
                />
              </Reveal>
            ))}
          </div>
        )}

        {rest.length > 2 && (
          <div className="mt-20 grid gap-10 md:grid-cols-2 xl:grid-cols-3">
            {rest.slice(2).map((project, index) => (
              <Reveal key={project.slug} delay={index * 0.08}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
