import { defineArrayMember, defineField, defineType } from "sanity";

/**
 * Singletons — one document each, edited in place. The Studio structure in
 * `cms/sanity.config.ts` pins them so editors cannot create duplicates.
 */

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  groups: [
    { name: "identity", title: "Identity", default: true },
    { name: "contact", title: "Contact" },
    { name: "messaging", title: "Messaging" },
    { name: "flags", title: "Publishing flags" },
  ],
  fields: [
    defineField({ name: "name", type: "string", group: "identity", validation: (r) => r.required() }),
    defineField({ name: "legalName", type: "string", group: "identity", validation: (r) => r.required() }),
    defineField({ name: "tagline", type: "string", group: "identity" }),
    defineField({
      name: "description",
      type: "text",
      rows: 3,
      group: "identity",
      description: "Default meta description and Open Graph description.",
      validation: (rule) => rule.required().max(200),
    }),
    defineField({ name: "founded", type: "string", group: "identity" }),
    defineField({ name: "registration", type: "string", group: "identity" }),
    defineField({ name: "vat", type: "string", title: "PAN / VAT number", group: "identity" }),

    defineField({ name: "phone", type: "string", group: "contact", validation: (r) => r.required() }),
    defineField({ name: "generalEmail", type: "string", group: "contact", validation: (r) => r.required().email() }),
    defineField({ name: "projectsEmail", type: "string", group: "contact", validation: (r) => r.email() }),
    defineField({ name: "careersEmail", type: "string", group: "contact", validation: (r) => r.email() }),
    defineField({ name: "supplierEmail", type: "string", group: "contact", validation: (r) => r.email() }),
    defineField({
      name: "emergencyPhone",
      type: "string",
      group: "contact",
      description: "Monitored 24/7 during active site works.",
    }),
    defineField({ name: "hours", type: "string", group: "contact" }),
    defineField({
      name: "social",
      type: "array",
      group: "contact",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "label", type: "string" }),
            defineField({ name: "href", type: "url" }),
          ],
        }),
      ],
    }),

    defineField({ name: "mission", type: "text", rows: 3, group: "messaging" }),
    defineField({ name: "vision", type: "text", rows: 3, group: "messaging" }),

    defineField({
      name: "showPlaceholderTags",
      title: "Show sample-content tags",
      type: "boolean",
      group: "flags",
      description:
        "Master switch for the visible sample-content tags across the site. Turn off only once every record has been verified — see docs/PLACEHOLDERS.md.",
      initialValue: true,
    }),
  ],
  preview: { prepare: () => ({ title: "Site settings" }) },
});

export const navigation = defineType({
  name: "navigation",
  title: "Navigation",
  type: "document",
  fields: [
    defineField({
      name: "primary",
      title: "Primary navigation",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "navItem",
          fields: [
            defineField({ name: "label", type: "string", validation: (r) => r.required() }),
            defineField({ name: "href", type: "string", validation: (r) => r.required() }),
            defineField({
              name: "mega",
              title: "Mega menu",
              type: "object",
              description: "Adding a mega menu turns this item into a dropdown trigger.",
              fields: [
                defineField({
                  name: "intro",
                  type: "object",
                  fields: [
                    defineField({ name: "title", type: "string" }),
                    defineField({ name: "body", type: "text", rows: 2 }),
                    defineField({ name: "ctaLabel", type: "string" }),
                    defineField({ name: "ctaHref", type: "string" }),
                  ],
                }),
                defineField({
                  name: "columns",
                  type: "array",
                  validation: (rule) => rule.max(3),
                  of: [
                    defineArrayMember({
                      type: "object",
                      fields: [
                        defineField({ name: "heading", type: "string" }),
                        defineField({
                          name: "links",
                          type: "array",
                          of: [
                            defineArrayMember({
                              type: "object",
                              fields: [
                                defineField({ name: "label", type: "string" }),
                                defineField({ name: "href", type: "string" }),
                                defineField({ name: "description", type: "string" }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
          preview: { select: { title: "label", subtitle: "href" } },
        }),
      ],
    }),
    defineField({
      name: "headerCta",
      type: "object",
      fields: [
        defineField({ name: "label", type: "string" }),
        defineField({ name: "href", type: "string" }),
      ],
    }),
    defineField({
      name: "footer",
      title: "Footer columns",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "heading", type: "string" }),
            defineField({
              name: "links",
              type: "array",
              of: [
                defineArrayMember({
                  type: "object",
                  fields: [
                    defineField({ name: "label", type: "string" }),
                    defineField({ name: "href", type: "string" }),
                  ],
                }),
              ],
            }),
          ],
          preview: { select: { title: "heading" } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Navigation" }) },
});

/**
 * Commitments singleton — the HSEQ, quality, environmental and sustainability
 * content shared by /safety-quality, /sustainability and the homepage bands.
 * Kept as one document because the same statements must not diverge between
 * pages; the site reads slices of it per section.
 */
export const commitmentPage = defineType({
  name: "commitmentPage",
  title: "Safety, quality & sustainability",
  type: "document",
  groups: [
    { name: "hse", title: "HSE", default: true },
    { name: "quality", title: "Quality" },
    { name: "environment", title: "Environment" },
    { name: "sustainability", title: "Sustainability" },
    { name: "performance", title: "Performance data" },
  ],
  fields: [
    defineField({
      name: "hseStatement",
      title: "HSE policy statement",
      type: "text",
      rows: 3,
      group: "hse",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "hseCommitments",
      title: "Policy commitments",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      group: "hse",
      description: "Each commitment must have an observable consequence on site.",
    }),
    defineField({
      name: "safetyPractices",
      title: "Safety systems",
      type: "array",
      group: "hse",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "title", type: "string" }),
            defineField({ name: "body", type: "text", rows: 2 }),
            defineField({ name: "points", type: "array", of: [defineArrayMember({ type: "string" })] }),
          ],
          preview: { select: { title: "title" } },
        }),
      ],
    }),
    defineField({
      name: "qualitySystem",
      title: "Quality system",
      type: "array",
      group: "quality",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "title", type: "string" }),
            defineField({ name: "body", type: "text", rows: 2 }),
            defineField({ name: "points", type: "array", of: [defineArrayMember({ type: "string" })] }),
          ],
          preview: { select: { title: "title" } },
        }),
      ],
    }),
    defineField({
      name: "environmentalManagement",
      title: "Environmental controls",
      type: "array",
      group: "environment",
      of: [defineArrayMember({ type: "focusArea" })],
    }),
    defineField({
      name: "sustainabilityPillars",
      type: "array",
      group: "sustainability",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "title", type: "string" }),
            defineField({ name: "body", type: "text", rows: 2 }),
            defineField({ name: "measures", type: "array", of: [defineArrayMember({ type: "string" })] }),
          ],
          preview: { select: { title: "title" } },
        }),
      ],
    }),
    defineField({
      name: "sustainabilityGoals",
      type: "array",
      group: "sustainability",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "horizon",
              type: "string",
              options: { list: ["Now", "Next", "Later"] },
            }),
            defineField({ name: "title", type: "string" }),
            defineField({ name: "body", type: "text", rows: 2 }),
          ],
          preview: { select: { title: "title", subtitle: "horizon" } },
        }),
      ],
    }),
    defineField({
      name: "sustainabilityNote",
      type: "text",
      rows: 2,
      group: "sustainability",
      description: "The site's stated position on unverified figures. Do not soften it.",
    }),
    defineField({
      name: "performanceData",
      title: "Performance metrics",
      type: "array",
      group: "performance",
      description:
        "Leave values blank until audited. A blank metric is published as withheld — an unaudited safety statistic must never be published.",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "metric", type: "string", validation: (r) => r.required() }),
            defineField({ name: "value", type: "string" }),
            defineField({ name: "basis", type: "string", validation: (r) => r.required() }),
            defineField({ name: "verifiedAt", title: "Verified on", type: "date" }),
          ],
          preview: { select: { title: "metric", subtitle: "value" } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Safety, quality & sustainability" }) },
});

export const singletonTypes = [siteSettings, navigation, commitmentPage];
export const singletonNames = new Set(singletonTypes.map((type) => type.name));
