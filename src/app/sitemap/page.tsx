import type { Metadata } from "next";
import Link from "next/link";

import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { Icon } from "@/components/ui/Icon";
import { JsonLd, PlaceholderTag, SectionHeading } from "@/components/ui/Primitives";
import { legalNav } from "@/content/navigation";
import { projects } from "@/content/projects";
import { sectors } from "@/content/sectors";
import { services } from "@/content/services";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

const breadcrumbs = [
  { name: "Home", href: "/" },
  { name: "Sitemap", href: "/sitemap" },
];

export const metadata: Metadata = pageMetadata({
  title: "Sitemap",
  description: "Browse every main section, capability, sector, project and policy on the Ugratara Infrastructure website.",
  path: "/sitemap",
});

const companyLinks = [
  { label: "About us", href: "/about", detail: "Company structure, values and governance" },
  { label: "Leadership & team", href: "/leadership", detail: "Professional experience and responsibilities" },
  { label: "Safety, quality & environment", href: "/safety-quality", detail: "Management systems and site controls" },
  { label: "Sustainability", href: "/sustainability", detail: "Environmental and social commitments" },
  { label: "Equipment & capabilities", href: "/equipment", detail: "Plant, software, survey and testing" },
];

const engagementLinks = [
  { label: "Contact", href: "/contact", detail: "Offices and enquiry routes" },
  { label: "Project enquiry", href: "/contact#project-inquiry", detail: "Submit a project brief" },
  { label: "Supplier registration", href: "/contact#supplier", detail: "Register supply or subcontract capability" },
  { label: "Careers", href: "/careers", detail: "Open positions and applications" },
  { label: "News & insights", href: "/insights", detail: "Project and technical updates" },
];

function LinkDirectory({
  links,
}: {
  links: { label: string; href: string; detail?: string }[];
}) {
  return (
    <ul className="grid gap-px border border-iron bg-iron sm:grid-cols-2">
      {links.map((link) => (
        <li key={link.href} className="bg-ink">
          <Link
            href={link.href}
            className="group flex h-full items-start justify-between gap-5 p-5 transition-colors hover:bg-graphite"
          >
            <span>
              <span className="block text-[0.9375rem] font-medium text-bone">{link.label}</span>
              {link.detail && (
                <span className="mt-1.5 block text-[0.8125rem] leading-relaxed text-concrete">
                  {link.detail}
                </span>
              )}
            </span>
            <Icon
              name="arrow-up-right"
              size={15}
              className="mt-0.5 text-concrete transition-colors group-hover:text-copper"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function SitemapPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />

      <PageHero
        eyebrow="Directory"
        title="Everything, in one structure."
        lead="Move directly to a company page, technical capability, sector, project record or policy."
        breadcrumbs={breadcrumbs}
      />

      <section className="section border-b border-iron bg-ink">
        <div className="shell-wide grid gap-16 xl:grid-cols-2 xl:gap-x-12">
          <div>
            <SectionHeading eyebrow="Company" title="How the organisation works." />
            <div className="mt-9">
              <LinkDirectory links={companyLinks} />
            </div>
          </div>

          <div>
            <SectionHeading eyebrow="Engage" title="Start or continue a conversation." />
            <div className="mt-9">
              <LinkDirectory links={engagementLinks} />
            </div>
          </div>
        </div>
      </section>

      <section className="section border-b border-iron bg-graphite">
        <div className="shell-wide">
          <SectionHeading
            eyebrow="Services"
            title="Ten delivery capabilities."
            lead="Each service page sets out the scope, process, site resources, controls and related experience."
          />
          <div className="mt-12">
            <LinkDirectory
              links={services.map((service) => ({
                label: service.title,
                href: `/services/${service.slug}`,
                detail: service.short,
              }))}
            />
          </div>
          <Link href="/services" className="link-line mt-8 text-sm text-copper-soft">
            Services overview
            <Icon name="arrow-right" size={15} />
          </Link>
        </div>
      </section>

      <section className="section border-b border-iron bg-ink">
        <div className="shell-wide">
          <SectionHeading
            eyebrow="Sectors"
            title="Eight operating contexts."
            lead="Sector pages focus on the approval, logistics, interface and performance constraints specific to each asset type."
          />
          <div className="mt-12">
            <LinkDirectory
              links={sectors.map((sector) => ({
                label: sector.title,
                href: `/sectors/${sector.slug}`,
                detail: sector.short,
              }))}
            />
          </div>
          <Link href="/sectors" className="link-line mt-8 text-sm text-copper-soft">
            Sectors overview
            <Icon name="arrow-right" size={15} />
          </Link>
        </div>
      </section>

      <section className="section border-b border-iron bg-graphite">
        <div className="shell-wide">
          <div className="flex flex-wrap items-end justify-between gap-7">
            <SectionHeading
              eyebrow="Projects"
              title="Published case studies."
              lead="Open a case study or use the portfolio filters to narrow the record by sector, status, service, year, location and scale."
            />
            <PlaceholderTag label="Project records are sample content" className="w-fit" />
          </div>

          <ul className="mt-12 grid gap-px border border-iron bg-iron md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
              <li key={project.slug} className="bg-graphite">
                <Link
                  href={`/projects/${project.slug}`}
                  className="group flex h-full flex-col p-6 transition-colors hover:bg-ink"
                >
                  <span className="text-[0.6875rem] uppercase tracking-[0.15em] text-concrete">
                    {project.location} · {project.year}
                  </span>
                  <span className="display-md mt-3 text-[1.15rem]">{project.title}</span>
                  <span className="mt-5 inline-flex items-center gap-2 text-xs text-copper-soft">
                    Open case study
                    <Icon
                      name="arrow-right"
                      size={14}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <Link href="/projects" className="link-line mt-8 text-sm text-copper-soft">
            Filter the full portfolio
            <Icon name="arrow-right" size={15} />
          </Link>
        </div>
      </section>

      <section className="section-tight bg-ink">
        <div className="shell-wide">
          <SectionHeading eyebrow="Policies" title="Website terms and controls." />
          <div className="mt-9 max-w-4xl">
            <LinkDirectory links={legalNav.map((link) => ({ label: link.label, href: link.href }))} />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
