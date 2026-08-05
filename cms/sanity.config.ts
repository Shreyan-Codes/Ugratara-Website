import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes, singletonNames } from "./schemas";

/**
 * Sanity Studio configuration.
 *
 * This file is not part of the Next.js build. Install it as a sibling Studio
 * (`npm create sanity@latest`) or mount it at /studio — both paths are described
 * in docs/CMS.md, along with the role definitions this config assumes.
 */
export default defineConfig({
  name: "ugratara",
  title: "Ugratara Infrastructure",

  projectId: process.env.SANITY_STUDIO_PROJECT_ID ?? "",
  dataset: process.env.SANITY_STUDIO_DATASET ?? "production",

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Content")
          .items([
            // --- Singletons: pinned, cannot be duplicated or deleted ---------
            S.listItem()
              .title("Site settings")
              .id("siteSettings")
              .child(S.document().schemaType("siteSettings").documentId("siteSettings")),
            S.listItem()
              .title("Navigation")
              .id("navigation")
              .child(S.document().schemaType("navigation").documentId("navigation")),
            S.listItem()
              .title("Safety, quality & sustainability")
              .id("commitmentPage")
              .child(S.document().schemaType("commitmentPage").documentId("commitmentPage")),
            S.divider(),

            // --- Commercial content ------------------------------------------
            S.documentTypeListItem("project").title("Projects"),
            S.documentTypeListItem("service").title("Services"),
            S.documentTypeListItem("sector").title("Sectors"),
            S.divider(),

            // --- Company ------------------------------------------------------
            S.documentTypeListItem("person").title("Leadership & team"),
            S.documentTypeListItem("insight").title("Insights & news"),
            S.documentTypeListItem("jobPosting").title("Job postings"),
            S.documentTypeListItem("testimonial").title("Testimonials"),
            S.documentTypeListItem("timelineEntry").title("Company timeline"),
            S.divider(),

            // --- Reference data ------------------------------------------------
            S.documentTypeListItem("statistic").title("Statistics"),
            S.documentTypeListItem("certification").title("Certifications"),
            S.documentTypeListItem("office").title("Offices"),
            S.documentTypeListItem("equipment").title("Equipment register"),
            S.documentTypeListItem("download").title("Downloads"),
            S.documentTypeListItem("clientLogo").title("Client & partner logos"),
          ]),
    }),
    // Vision (GROQ playground) is useful for editors' support staff but exposes
    // the whole dataset — restrict it to administrators in production.
    ...(process.env.NODE_ENV === "development" ? [visionTool()] : []),
  ],

  schema: {
    types: schemaTypes,
    // Remove "create" actions for singletons from global new-document menus.
    templates: (templates) => templates.filter(({ schemaType }) => !singletonNames.has(schemaType)),
  },

  document: {
    actions: (input, context) =>
      singletonNames.has(context.schemaType)
        ? input.filter(({ action }) => action && !["unpublish", "delete", "duplicate"].includes(action))
        : input,

    /**
     * Draft previews. The secret is verified by the Next.js preview route so
     * that unpublished content cannot be read by guessing the URL.
     */
    productionUrl: async (prev, { document }) => {
      const base = process.env.SANITY_STUDIO_PREVIEW_URL ?? "http://localhost:3000";
      const secret = process.env.SANITY_STUDIO_PREVIEW_SECRET;
      const doc = document as { _type: string; slug?: { current?: string } };

      const path: Record<string, string | undefined> = {
        project: doc.slug?.current ? `/projects/${doc.slug.current}` : "/projects",
        service: doc.slug?.current ? `/services/${doc.slug.current}` : "/services",
        sector: doc.slug?.current ? `/sectors/${doc.slug.current}` : "/sectors",
        insight: doc.slug?.current ? `/insights/${doc.slug.current}` : "/insights",
        // Vacancies and profiles are sections of a single page, not routes.
        jobPosting: doc.slug?.current ? `/careers#${doc.slug.current}` : "/careers",
        person: "/leadership",
        commitmentPage: "/safety-quality",
      };

      const target = path[doc._type];
      if (!target || !secret) return prev;

      return `${base}/api/preview?secret=${secret}&path=${encodeURIComponent(target)}`;
    },
  },
});
