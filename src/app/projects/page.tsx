import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/ui/Primitives";
import { ProjectExplorer, type ExplorerProject } from "@/components/projects/ProjectExplorer";
import {
  projectLocations,
  projectYears,
  projects,
  scaleLabels,
  statusLabels,
} from "@/content/projects";
import { sectors } from "@/content/sectors";
import { services } from "@/content/services";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

const breadcrumbs = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "/projects" },
];

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  description:
    "Project portfolio — buildings, roads, bridges, hydropower, industrial and water infrastructure delivered by Ugratara Infrastructure across Nepal. Filter by sector, status, service, year, location and scale.",
  path: "/projects",
  keywords: ["construction projects Nepal", "infrastructure projects Nepal", "case studies"],
});

/** Slim payload — the explorer never needs full case-study text. */
const explorerProjects: ExplorerProject[] = projects.map((project) => ({
  slug: project.slug,
  title: project.title,
  shortTitle: project.shortTitle,
  location: project.location,
  province: project.province,
  sector: project.sector,
  client: project.client,
  status: project.status,
  year: project.year,
  summary: project.summary,
  hero: project.hero,
  isPlaceholder: project.isPlaceholder,
  services: project.services,
  scale: project.scale,
}));

const filters = {
  sectors: sectors.map((s) => ({ value: s.slug, label: s.title })),
  statuses: (Object.keys(statusLabels) as (keyof typeof statusLabels)[]).map((key) => ({
    value: key,
    label: statusLabels[key],
  })),
  services: services.map((s) => ({ value: s.slug, label: s.title })),
  years: projectYears.map((year) => ({ value: String(year), label: String(year) })),
  locations: projectLocations.map((location) => ({ value: location, label: location })),
  scales: (Object.keys(scaleLabels) as (keyof typeof scaleLabels)[]).map((key) => ({
    value: key,
    label: scaleLabels[key],
  })),
};

export default function ProjectsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />

      <PageHero
        eyebrow="Portfolio"
        title="The delivery record."
        lead="Completed, ongoing and upcoming projects across every sector we work in. Filter by what matters to your enquiry."
        breadcrumbs={breadcrumbs}
        image={{
          alt: "Completed infrastructure project in operational use",
          direction: "A finished asset performing its job — traffic, occupancy, production.",
          variant: "bridge",
        }}
      />

      <section className="section bg-ink">
        <Suspense
          fallback={
            <div className="shell-wide py-16 text-sm text-concrete" role="status">
              Loading the portfolio…
            </div>
          }
        >
          <ProjectExplorer projects={explorerProjects} filters={filters} />
        </Suspense>
      </section>

      <CtaBand
        heading="Looking for experience we have not published?"
        body="Not every contract appears here. Tell us what you need evidenced and we will send the relevant references."
        secondary={{ label: "Our capabilities", href: "/services" }}
      />
    </>
  );
}
