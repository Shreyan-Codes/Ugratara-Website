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
import { keywordClusters } from "@/content/seo";
import { breadcrumbSchema, itemListSchema, pageMetadata, webPageSchema } from "@/lib/seo";

const breadcrumbs = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "/projects" },
];

export const metadata: Metadata = pageMetadata({
  title: "Construction & Infrastructure Projects in Nepal",
  description:
    "Completed and ongoing construction projects in Nepal — buildings, roads, bridges, hydropower, industrial and water infrastructure, filterable by sector.",
  path: "/projects",
  keywords: keywordClusters.projects,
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
  // Sample records are excluded for the same reason they are kept out of the
  // XML sitemap: an ItemList of invented projects is a claim, not a listing.
  const verifiedProjects = projects.filter((project) => !project.isPlaceholder);

  const schemas: object[] = [
    breadcrumbSchema(breadcrumbs),
    webPageSchema({
      path: "/projects",
      type: "CollectionPage",
      name: "Construction & Infrastructure Projects in Nepal",
      description:
        "Completed and ongoing construction projects delivered by Ugratara Infrastructure across Nepal.",
    }),
  ];

  if (verifiedProjects.length > 0) {
    schemas.push(
      itemListSchema({
        name: "Construction and infrastructure projects in Nepal",
        items: verifiedProjects.map((project) => ({
          name: project.title,
          href: `/projects/${project.slug}`,
          description: project.summary,
        })),
      }),
    );
  }

  return (
    <>
      <JsonLd data={schemas} />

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
