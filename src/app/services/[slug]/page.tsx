import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Figure } from "@/components/media/Figure";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { CheckList, JsonLd, SectionHeading } from "@/components/ui/Primitives";
import { MaskReveal, Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { services, getService } from "@/content/services";
import { sectorsBySlug } from "@/content/sectors";
import { getProjectsByService } from "@/content/projects";
import { breadcrumbSchema, pageMetadata, serviceSchema, webPageSchema } from "@/lib/seo";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  return pageMetadata({
    title: service.seo.title,
    description: service.seo.description,
    path: `/services/${service.slug}`,
    keywords: service.seo.keywords,
    imageAlt: service.image.alt,
  });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: service.title, href: `/services/${service.slug}` },
  ];

  const relatedProjects = getProjectsByService(service.slug);
  const relatedSectors = service.relatedSectors
    .map((s) => sectorsBySlug.get(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(breadcrumbs),
          webPageSchema({
            path: `/services/${service.slug}`,
            name: service.seo.title,
            description: service.seo.description,
          }),
          serviceSchema({
            name: service.title,
            description: service.seo.description,
            path: `/services/${service.slug}`,
            // The capability list is the specific work a buyer searches for
            // ("cofferdam", "post-tensioned slab") — marking it up makes the
            // page answerable at that level, not just at service level.
            offers: service.capabilities,
          }),
        ]}
      />

      <PageHero
        eyebrow="Service"
        title={service.title}
        lead={service.short}
        breadcrumbs={breadcrumbs}
        image={service.image}
      />

      {/* Overview + capabilities */}
      <section className="section border-b border-iron bg-ink">
        <div className="shell grid gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
          <div>
            <Reveal>
              <span className="eyebrow">Overview</span>
            </Reveal>
            <Reveal delay={0.08} className="mt-7 flex flex-col gap-5">
              {service.overview.map((paragraph, index) => (
                <p key={paragraph} className={index === 0 ? "lead" : "prose-body"}>
                  {paragraph}
                </p>
              ))}
            </Reveal>

            <Reveal delay={0.14} className="mt-12">
              <h2 className="display-md">Capabilities</h2>
              <CheckList items={service.capabilities} className="mt-6" />
            </Reveal>
          </div>

          <div className="flex flex-col gap-8">
            <MaskReveal>
              <Figure
                image={service.image}
                ratio="aspect-[4/3]"
                sizes="(max-width: 1024px) 100vw, 45vw"
                seedKey={`service-detail-${service.slug}`}
              />
            </MaskReveal>

            <Reveal delay={0.1}>
              <h2 className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-concrete">
                Typical project types
              </h2>
              <ul className="mt-5 flex flex-col">
                {service.projectTypes.map((type) => (
                  <li
                    key={type}
                    className="flex items-center gap-3 border-t border-iron py-3.5 text-[0.9375rem] text-bone/80 last:border-b"
                  >
                    <Icon name="chevron-right" size={14} className="text-copper" />
                    {type}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Delivery process */}
      <section className="surface-paper section border-b border-ink/10">
        <div className="shell-wide">
          <Reveal>
            <SectionHeading
              eyebrow="Delivery process"
              title="How the work is sequenced."
              lead="Every stage has a defined output and a named owner. Nothing moves to the next stage on assumption."
            />
          </Reveal>

          <RevealGroup as="ol" className="mt-16 grid gap-x-10 gap-y-12 md:grid-cols-2 xl:grid-cols-5">
            {service.delivery.map((step) => (
              <RevealItem as="li" key={step.step} className="flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  <span className="font-[family-name:var(--font-display)] text-[2.5rem] font-semibold leading-none tracking-tight text-copper">
                    {step.step}
                  </span>
                  <span className="h-px flex-1 bg-ink/15" />
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-[1.0625rem] font-semibold leading-snug tracking-tight text-ink">
                  {step.title}
                </h3>
                <p className="text-[0.875rem] leading-relaxed text-ink/70">{step.body}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Expertise + quality/safety */}
      <section className="section border-b border-iron bg-graphite">
        <div className="shell grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="Equipment & expertise"
              title="What we bring to site."
            />
            <ul className="mt-8 flex flex-col">
              {service.expertise.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3.5 border-t border-iron py-4 text-[0.9375rem] text-bone/80 last:border-b"
                >
                  <Icon name="gauge" size={17} className="mt-0.5 shrink-0 text-copper" />
                  {item}
                </li>
              ))}
            </ul>
            <Button href="/equipment" variant="outline" icon="arrow-right" className="mt-8">
              Full equipment register
            </Button>
          </Reveal>

          <Reveal delay={0.1}>
            <SectionHeading
              eyebrow="Quality & safety"
              title="The controls that apply to this work."
            />
            <CheckList items={service.qualityAndSafety} className="mt-8" />
            <Button href="/safety-quality" variant="outline" icon="arrow-right" className="mt-8">
              Safety, quality &amp; environment
            </Button>
          </Reveal>
        </div>
      </section>

      {/* Related sectors */}
      {relatedSectors.length > 0 && (
        <section className="section-tight border-b border-iron bg-ink">
          <div className="shell-wide">
            <Reveal>
              <h2 className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-concrete">
                Sectors this service supports
              </h2>
            </Reveal>
            <RevealGroup as="ul" className="mt-6 flex flex-wrap gap-3">
              {relatedSectors.map((sector) => (
                <RevealItem as="li" key={sector.slug}>
                  <Link
                    href={`/sectors/${sector.slug}`}
                    className="inline-flex items-center gap-2.5 border border-iron px-4 py-2.5 text-[0.875rem] text-bone/80 transition-colors hover:border-copper/50 hover:text-bone"
                  >
                    <Icon name={sector.icon} size={16} className="text-copper" />
                    {sector.title}
                  </Link>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </section>
      )}

      {/* Related projects */}
      {relatedProjects.length > 0 && (
        <section className="section border-b border-iron bg-graphite">
          <div className="shell-wide">
            <Reveal className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading eyebrow="Related projects" title="This capability, applied." />
              <Button href="/projects" variant="outline" icon="arrow-right">
                All projects
              </Button>
            </Reveal>

            <RevealGroup as="ul" className="mt-14 grid gap-10 md:grid-cols-2 xl:grid-cols-3">
              {relatedProjects.map((project) => (
                <RevealItem as="li" key={project.slug}>
                  <ProjectCard project={project} />
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </section>
      )}

      <CtaBand
        heading={`Discuss a ${service.title.toLowerCase()} project.`}
        body="Send the scope, the drawings or the tender documents. You will get a technical response from an engineer, not a sales reply."
        secondary={{ label: "All services", href: "/services" }}
      />
    </>
  );
}
