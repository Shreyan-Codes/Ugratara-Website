import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Figure } from "@/components/media/Figure";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { JsonLd, SectionHeading } from "@/components/ui/Primitives";
import { MaskReveal, Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { getSector, sectors } from "@/content/sectors";
import { servicesBySlug } from "@/content/services";
import { getProjectsBySector } from "@/content/projects";
import { breadcrumbSchema, pageMetadata, serviceSchema, webPageSchema } from "@/lib/seo";

export function generateStaticParams() {
  return sectors.map((sector) => ({ slug: sector.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const sector = getSector(slug);
  if (!sector) return {};

  return pageMetadata({
    title: sector.seo.title,
    description: sector.seo.description,
    path: `/sectors/${sector.slug}`,
    imageAlt: sector.image.alt,
  });
}

export default async function SectorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const sector = getSector(slug);
  if (!sector) notFound();

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Sectors", href: "/sectors" },
    { name: sector.title, href: `/sectors/${sector.slug}` },
  ];

  const relatedServices = sector.relatedServices
    .map((s) => servicesBySlug.get(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const projects = getProjectsBySector(sector.slug);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(breadcrumbs),
          webPageSchema({
            path: `/sectors/${sector.slug}`,
            name: sector.seo.title,
            description: sector.seo.description,
          }),
          serviceSchema({
            name: `${sector.title} construction`,
            description: sector.seo.description,
            path: `/sectors/${sector.slug}`,
          }),
        ]}
      />

      <PageHero
        eyebrow="Sector"
        title={sector.title}
        lead={sector.short}
        breadcrumbs={breadcrumbs}
        image={sector.image}
      />

      <section className="section border-b border-iron bg-ink">
        <div className="shell grid gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
          <div>
            <Reveal>
              <span className="eyebrow">Overview</span>
            </Reveal>
            <Reveal delay={0.08} className="mt-7 flex flex-col gap-5">
              {sector.overview.map((paragraph, index) => (
                <p key={paragraph} className={index === 0 ? "lead" : "prose-body"}>
                  {paragraph}
                </p>
              ))}
            </Reveal>

            <Reveal delay={0.14} className="mt-12">
              <h2 className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-concrete">
                Who we work with
              </h2>
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {sector.clientTypes.map((client) => (
                  <li
                    key={client}
                    className="border border-iron px-3.5 py-2 text-[0.8125rem] text-bone/75"
                  >
                    {client}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <MaskReveal>
            <Figure
              image={sector.image}
              ratio="aspect-[4/3]"
              sizes="(max-width: 1024px) 100vw, 45vw"
              seedKey={`sector-detail-${sector.slug}`}
            />
          </MaskReveal>
        </div>
      </section>

      {/* Focus areas */}
      <section className="surface-paper section border-b border-ink/10">
        <div className="shell-wide">
          <Reveal>
            <SectionHeading
              eyebrow="What matters here"
              title="The three things that decide the outcome."
            />
          </Reveal>

          <RevealGroup as="ul" className="mt-14 grid gap-x-12 gap-y-10 md:grid-cols-3">
            {sector.focusAreas.map((area, index) => (
              <RevealItem
                as="li"
                key={area.title}
                className="flex flex-col gap-4 border-t-2 border-copper/70 pt-7"
              >
                <span className="index-num">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="font-[family-name:var(--font-display)] text-[1.25rem] font-semibold leading-snug tracking-tight text-ink">
                  {area.title}
                </h3>
                <p className="text-[0.9375rem] leading-relaxed text-ink/70">{area.body}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Related services */}
      <section className="section-tight border-b border-iron bg-graphite">
        <div className="shell-wide">
          <Reveal>
            <h2 className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-concrete">
              Services applied in this sector
            </h2>
          </Reveal>

          <RevealGroup as="ul" className="mt-8 grid gap-px border border-iron bg-iron sm:grid-cols-2 xl:grid-cols-4">
            {relatedServices.map((service) => (
              <RevealItem as="li" key={service.slug} className="bg-graphite">
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex h-full flex-col p-6 transition-colors hover:bg-ink/40"
                >
                  <Icon name={service.icon} size={24} className="text-copper/80" />
                  <h3 className="mt-5 text-[1rem] font-semibold leading-snug text-bone">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-[0.875rem] leading-relaxed text-concrete">
                    {service.short}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-[0.8125rem] text-bone/70 transition-colors group-hover:text-copper-soft">
                    View
                    <Icon name="arrow-right" size={14} />
                  </span>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Projects */}
      {projects.length > 0 && (
        <section className="section border-b border-iron bg-ink">
          <div className="shell-wide">
            <Reveal className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading eyebrow="Projects" title={`${sector.title} work.`} />
              <Button
                href={`/projects?sector=${sector.slug}`}
                variant="outline"
                icon="arrow-right"
              >
                Filter the portfolio
              </Button>
            </Reveal>

            <RevealGroup as="ul" className="mt-14 grid gap-10 md:grid-cols-2 xl:grid-cols-3">
              {projects.map((project) => (
                <RevealItem as="li" key={project.slug}>
                  <ProjectCard project={project} />
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </section>
      )}

      <CtaBand
        heading={`Planning a ${sector.title.toLowerCase()} project?`}
        secondary={{ label: "All sectors", href: "/sectors" }}
      />
    </>
  );
}
