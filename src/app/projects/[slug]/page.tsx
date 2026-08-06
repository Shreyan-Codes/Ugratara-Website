import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/sections/CtaBand";
import { Figure } from "@/components/media/Figure";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import {
  Breadcrumbs,
  FactRow,
  JsonLd,
  PlaceholderTag,
  SectionHeading,
  StatusPill,
} from "@/components/ui/Primitives";
import { MaskReveal, Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { PrintButton } from "@/components/projects/PrintButton";
import { getProject, getRelatedProjects, projects, statusLabels } from "@/content/projects";
import { sectorLabel } from "@/content/sectors";
import { servicesBySlug } from "@/content/services";
import { breadcrumbSchema, pageMetadata, projectSchema, webPageSchema } from "@/lib/seo";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return pageMetadata({
    title: project.seo.title,
    description: project.seo.description,
    path: `/projects/${project.slug}`,
    imageAlt: project.hero.alt,
    noIndex: project.isPlaceholder,
  });
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Projects", href: "/projects" },
    { name: project.shortTitle ?? project.title, href: `/projects/${project.slug}` },
  ];

  const related = getRelatedProjects(project);
  const projectServices = project.services
    .map((s) => servicesBySlug.get(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const schemas: object[] = [breadcrumbSchema(breadcrumbs)];
  // Sample records are noindex, so there is nothing for the extra nodes to
  // describe — they are emitted only once a case study is real.
  if (!project.isPlaceholder) {
    schemas.push(
      webPageSchema({
        path: `/projects/${project.slug}`,
        name: project.seo.title,
        description: project.seo.description,
      }),
      projectSchema({
        name: project.title,
        description: project.seo.description,
        path: `/projects/${project.slug}`,
        year: project.year,
        location: project.location,
        sector: project.sector,
        keywords: [
          project.title,
          `${project.sector} construction Nepal`,
          `construction project ${project.location}`,
          ...projectServices.map((service) => service.title),
        ],
      }),
    );
  }

  return (
    <>
      <ScrollProgress />
      <JsonLd data={schemas} />

      {/* ---------------- Hero ---------------- */}
      <section className="surface-dark relative isolate flex min-h-[80svh] flex-col justify-end overflow-hidden border-b border-steel bg-ink">
        <div className="absolute inset-0 -z-10">
          <Figure
            image={project.hero}
            className="h-full w-full"
            sizes="100vw"
            priority
            tone="dark"
            seedKey={`case-hero-${project.slug}`}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-ink/30"
          />
        </div>

        <div className="shell-wide pb-14 pt-36 lg:pb-20 lg:pt-44">
          <Breadcrumbs items={breadcrumbs} className="mb-10" />

          <Reveal>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <StatusPill status={project.status} label={statusLabels[project.status]} />
              <span aria-hidden="true" className="h-3 w-px bg-bone/25" />
              <span className="text-[0.6875rem] uppercase tracking-[0.16em] text-mist">
                {sectorLabel(project.sector)}
              </span>
              <span aria-hidden="true" className="h-3 w-px bg-bone/25" />
              <span className="text-[0.6875rem] uppercase tracking-[0.16em] text-mist">
                {project.year}
              </span>
              {project.isPlaceholder && <PlaceholderTag />}
            </div>

            <h1 className="display-xl mt-6 max-w-[20ch]">{project.title}</h1>
            <p className="lead mt-7 max-w-[62ch]">{project.summary}</p>
          </Reveal>

          <Reveal delay={0.12} className="mt-10 flex flex-wrap gap-4">
            <Button href="/contact#project-inquiry" variant="accent" icon="arrow-right">
              Discuss a similar project
            </Button>
            <PrintButton project={project.slug} />
          </Reveal>
        </div>
      </section>

      {/* ---------------- Facts + scope ---------------- */}
      <section className="section border-b border-iron bg-ink">
        <div className="shell grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <Reveal>
            <h2 className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-concrete">
              Project data
            </h2>
            <dl className="mt-7">
              <FactRow label="Client" value={project.client} />
              <FactRow label="Location" value={project.location} />
              <FactRow label="Sector" value={sectorLabel(project.sector)} />
              <FactRow label="Contract type" value={project.contractType} />
              <FactRow label="Duration" value={project.duration} />
              <FactRow label="Completion" value={`${statusLabels[project.status]} · ${project.year}`} />
              {project.contractValue && (
                <FactRow label="Contract value" value={project.contractValue} />
              )}
              <FactRow
                label="Services"
                value={
                  <ul className="flex flex-wrap gap-x-3 gap-y-1.5">
                    {projectServices.map((service) => (
                      <li key={service.slug}>
                        <Link
                          href={`/services/${service.slug}`}
                          className="text-copper-soft underline underline-offset-4 hover:text-copper"
                        >
                          {service.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                }
              />
            </dl>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="display-md">Scope of work</h2>
            <ul className="mt-7 flex flex-col">
              {project.scope.map((item) => (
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
        </div>
      </section>

      {/* ---------------- Challenge & solution ---------------- */}
      <section className="surface-paper section border-b border-ink/10">
        <div className="shell grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <span className="eyebrow">The challenge</span>
            <h2 className="display-lg mt-6">What made this difficult.</h2>
            <ul className="mt-8 flex flex-col gap-5">
              {project.challenges.map((challenge, index) => (
                <li key={challenge} className="flex gap-5">
                  <span className="index-num pt-1.5">{String(index + 1).padStart(2, "0")}</span>
                  <p className="text-[0.9375rem] leading-relaxed text-ink/75">{challenge}</p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <span className="eyebrow">The engineering solution</span>
            <h2 className="display-lg mt-6">What we did about it.</h2>
            <ul className="mt-8 flex flex-col gap-5">
              {project.solution.map((item, index) => (
                <li key={item} className="flex gap-5">
                  <span className="index-num pt-1.5">{String(index + 1).padStart(2, "0")}</span>
                  <p className="text-[0.9375rem] leading-relaxed text-ink/75">{item}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ---------------- Outcomes ---------------- */}
      <section className="border-b border-iron bg-graphite py-16 lg:py-20">
        <div className="shell-wide">
          <Reveal>
            <h2 className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-concrete">
              Key outcomes
            </h2>
          </Reveal>
          <RevealGroup as="ul" className="mt-8 grid gap-px border border-iron bg-iron sm:grid-cols-2 lg:grid-cols-4">
            {project.outcomes.map((outcome) => (
              <RevealItem as="li" key={outcome.label} className="bg-graphite px-6 py-8">
                <p className="text-[0.6875rem] uppercase tracking-[0.16em] text-concrete">
                  {outcome.label}
                </p>
                <p className="mt-3 font-[family-name:var(--font-display)] text-[1.625rem] font-semibold leading-tight tracking-tight text-copper">
                  {outcome.value}
                </p>
                {outcome.note && (
                  <p className="mt-2 text-[0.8125rem] leading-snug text-concrete">{outcome.note}</p>
                )}
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* ---------------- Safety & sustainability ---------------- */}
      <section className="section border-b border-iron bg-ink">
        <div className="shell grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="flex items-center gap-3">
              <Icon name="shield" size={22} className="text-copper" />
              <h2 className="display-md">Safety performance</h2>
            </div>
            <ul className="mt-7 flex flex-col">
              {project.safetyPerformance.map((item) => (
                <li
                  key={item}
                  className="border-t border-iron py-4 text-[0.9375rem] leading-relaxed text-bone/80 last:border-b"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex items-center gap-3">
              <Icon name="leaf" size={22} className="text-copper" />
              <h2 className="display-md">Sustainability measures</h2>
            </div>
            <ul className="mt-7 flex flex-col">
              {project.sustainability.map((item) => (
                <li
                  key={item}
                  className="border-t border-iron py-4 text-[0.9375rem] leading-relaxed text-bone/80 last:border-b"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ---------------- Before & after ---------------- */}
      {project.beforeAfter && (
        <section className="section border-b border-iron bg-graphite">
          <div className="shell-wide">
            <Reveal>
              <SectionHeading eyebrow="Before & after" title="The change on the ground." />
            </Reveal>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {(
                [
                  { label: "Before", image: project.beforeAfter.before },
                  { label: "After", image: project.beforeAfter.after },
                ] as const
              ).map((item, index) => (
                <Reveal key={item.label} delay={index * 0.1}>
                  <figure>
                    <Figure
                      image={item.image}
                      ratio="aspect-[4/3]"
                      sizes="(max-width: 768px) 100vw, 48vw"
                      seedKey={`ba-${project.slug}-${item.label}`}
                    >
                      <span className="absolute left-4 top-4 bg-ink/85 px-3 py-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-bone">
                        {item.label}
                      </span>
                    </Figure>
                  </figure>
                </Reveal>
              ))}
            </div>

            <p className="mt-6 text-[0.875rem] text-concrete">{project.beforeAfter.caption}</p>
          </div>
        </section>
      )}

      {/* ---------------- Gallery ---------------- */}
      {project.gallery.length > 0 && (
        <section className="section border-b border-iron bg-ink">
          <div className="shell-wide">
            <Reveal>
              <SectionHeading eyebrow="Project gallery" title="During construction." />
            </Reveal>

            <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {project.gallery.map((image, index) => (
                <MaskReveal key={image.alt} delay={index * 0.06}>
                  <Figure
                    image={image}
                    ratio="aspect-[4/5]"
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                    seedKey={`gallery-${project.slug}-${index}`}
                    caption={image.alt}
                  />
                </MaskReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------------- Related ---------------- */}
      {related.length > 0 && (
        <section className="section border-b border-iron bg-graphite">
          <div className="shell-wide">
            <Reveal className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading eyebrow="Related projects" title="Comparable work." />
              <Button href="/projects" variant="outline" icon="arrow-right">
                All projects
              </Button>
            </Reveal>

            <RevealGroup as="ul" className="mt-14 grid gap-10 md:grid-cols-2 xl:grid-cols-3">
              {related.map((item) => (
                <RevealItem as="li" key={item.slug}>
                  <ProjectCard project={item} />
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </section>
      )}

      <CtaBand
        heading="Have a project with similar constraints?"
        body="Send the brief. We will tell you what the delivery risks are before you commit to a programme."
        secondary={{ label: "Back to portfolio", href: "/projects" }}
      />
    </>
  );
}
