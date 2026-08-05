import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { sectors } from "@/content/sectors";
import { projects } from "@/content/projects";
import { insights } from "@/content/insights";
import { jobPostings } from "@/content/careers";

const url = (path: string) => `${site.url}${path}`;

/**
 * XML sitemap. Priorities reflect commercial importance: services and projects
 * are the pages that win work, so they rank above policy and legal pages.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = (
    [
      { path: "/", changeFrequency: "weekly", priority: 1 },
      { path: "/about", changeFrequency: "monthly", priority: 0.8 },
      { path: "/services", changeFrequency: "monthly", priority: 0.9 },
      { path: "/sectors", changeFrequency: "monthly", priority: 0.8 },
      { path: "/projects", changeFrequency: "weekly", priority: 0.9 },
      { path: "/safety-quality", changeFrequency: "monthly", priority: 0.7 },
      { path: "/sustainability", changeFrequency: "monthly", priority: 0.7 },
      { path: "/equipment", changeFrequency: "monthly", priority: 0.6 },
      { path: "/leadership", changeFrequency: "monthly", priority: 0.6 },
      { path: "/careers", changeFrequency: "weekly", priority: 0.7 },
      { path: "/insights", changeFrequency: "weekly", priority: 0.7 },
      { path: "/contact", changeFrequency: "monthly", priority: 0.9 },
      { path: "/sitemap", changeFrequency: "monthly", priority: 0.3 },
      { path: "/legal/privacy", changeFrequency: "yearly", priority: 0.2 },
      { path: "/legal/terms", changeFrequency: "yearly", priority: 0.2 },
      { path: "/legal/cookies", changeFrequency: "yearly", priority: 0.2 },
    ] as const
  ).map((entry) => ({
    url: url(entry.path),
    lastModified: now,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }));

  const serviceRoutes: MetadataRoute.Sitemap = services.map((service) => ({
    url: url(`/services/${service.slug}`),
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const sectorRoutes: MetadataRoute.Sitemap = sectors.map((sector) => ({
    url: url(`/sectors/${sector.slug}`),
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const projectRoutes: MetadataRoute.Sitemap = projects.filter((project) => !project.isPlaceholder).map((project) => ({
    url: url(`/projects/${project.slug}`),
    lastModified: now,
    changeFrequency: "monthly",
    priority: project.featured ? 0.8 : 0.6,
  }));

  const insightRoutes: MetadataRoute.Sitemap = insights.filter((insight) => !insight.isPlaceholder).map((insight) => ({
    url: url(`/insights/${insight.slug}`),
    lastModified: new Date(insight.date),
    changeFrequency: "yearly",
    priority: 0.5,
  }));

  // Vacancies are sections of /careers (deep-linked by anchor), not standalone
  // routes — so they must not be emitted as separate sitemap URLs. If dedicated
  // job pages are introduced later, add them here and move the JobPosting
  // structured data off the listing page at the same time.
  const latestVacancy = jobPostings
    .filter((job) => !job.isPlaceholder)
    .sort((a, b) => new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime())[0];

  const careersRoute: MetadataRoute.Sitemap = latestVacancy
    ? [
        {
          url: url("/careers"),
          lastModified: new Date(latestVacancy.postedAt),
          changeFrequency: "weekly",
          priority: 0.7,
        },
      ]
    : [];

  // `/careers` is already in staticRoutes; when a live vacancy exists the entry
  // above supersedes it with an accurate lastModified date.
  const deduped = careersRoute.length
    ? staticRoutes.filter((route) => route.url !== url("/careers"))
    : staticRoutes;

  return [
    ...deduped,
    ...careersRoute,
    ...serviceRoutes,
    ...sectorRoutes,
    ...projectRoutes,
    ...insightRoutes,
  ];
}
