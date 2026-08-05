import { defineField, defineType } from "sanity";

/**
 * Shared objects.
 *
 * Names follow the model documented in docs/CMS-MODELS.md. Field names match
 * `src/content/types.ts` exactly so a GROQ projection can return the existing
 * presentation shapes without renaming anything in the components.
 */

export const seo = defineType({
  name: "seo",
  title: "SEO",
  type: "object",
  options: { collapsible: true, collapsed: true },
  fields: [
    defineField({
      name: "title",
      title: "Meta title",
      type: "string",
      description: "50–60 characters. The company name is appended automatically.",
      validation: (rule) => rule.required().max(70),
    }),
    defineField({
      name: "description",
      title: "Meta description",
      type: "text",
      rows: 3,
      description: "140–160 characters. Write it as a search result, not a slogan.",
      validation: (rule) => rule.required().min(70).max(180),
    }),
    defineField({
      name: "keywords",
      type: "array",
      of: [{ type: "string" }],
      description:
        "Three to six genuine search terms. Do not repeat words already in the title — keyword stuffing is penalised.",
      validation: (rule) => rule.max(8),
    }),
    defineField({ name: "ogImageAlt", title: "Social preview alt text", type: "string" }),
  ],
});

export const imageWithAlt = defineType({
  name: "imageWithAlt",
  title: "Image",
  type: "image",
  options: { hotspot: true },
  fields: [
    defineField({
      name: "alt",
      title: "Alt text",
      type: "string",
      description:
        "Describe what is happening in the photograph for someone who cannot see it. Required whenever an asset exists — never leave blank and never paste the commissioning brief here.",
      validation: (rule) => rule.required().min(10),
    }),
    defineField({
      name: "direction",
      title: "Art direction brief",
      type: "text",
      rows: 2,
      description:
        "Internal commissioning note for the photographer. Drives the on-site placeholder until a real image is uploaded. Never rendered as public alt text.",
    }),
    defineField({
      name: "variant",
      title: "Placeholder style",
      type: "string",
      description: "Geometry used for placeholder artwork while this slot is empty.",
      options: {
        list: ["bridge", "highway", "tower", "hydro", "industrial", "survey", "urban", "earthwork"],
      },
      initialValue: "earthwork",
    }),
    defineField({
      name: "credit",
      title: "Photographer credit",
      type: "string",
      description: "Required where the licence conditions demand attribution.",
    }),
    defineField({
      name: "licence",
      title: "Licence reference",
      type: "string",
      description: "Where the usage licence for this image is recorded. Verify before publishing.",
    }),
  ],
});

export const deliveryStep = defineType({
  name: "deliveryStep",
  title: "Delivery stage",
  type: "object",
  fields: [
    defineField({
      name: "step",
      title: "Number",
      type: "string",
      description: 'Two digits, e.g. "01".',
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "body",
      type: "text",
      rows: 3,
      description: "What this stage produces, and who signs it off.",
      validation: (rule) => rule.required(),
    }),
  ],
  preview: { select: { title: "title", subtitle: "step" } },
});

export const projectOutcome = defineType({
  name: "projectOutcome",
  title: "Outcome",
  type: "object",
  fields: [
    defineField({ name: "label", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "value",
      type: "string",
      description: "The headline figure or result. Must be evidenced before publication.",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "note", type: "string", description: "Optional qualifier." }),
  ],
  preview: { select: { title: "value", subtitle: "label" } },
});

export const focusArea = defineType({
  name: "focusArea",
  title: "Focus area",
  type: "object",
  fields: [
    defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "body", type: "text", rows: 3, validation: (rule) => rule.required() }),
  ],
  preview: { select: { title: "title" } },
});

export const articleSection = defineType({
  name: "articleSection",
  title: "Section",
  type: "object",
  fields: [
    defineField({ name: "heading", type: "string" }),
    defineField({
      name: "paragraphs",
      type: "array",
      of: [{ type: "text" }],
      validation: (rule) => rule.min(1),
    }),
    defineField({ name: "list", title: "Bullet list", type: "array", of: [{ type: "string" }] }),
  ],
  preview: {
    select: { title: "heading", paragraphs: "paragraphs" },
    prepare: ({ title, paragraphs }) => ({
      title: title || "Untitled section",
      subtitle: `${paragraphs?.length ?? 0} paragraph(s)`,
    }),
  },
});

export const beforeAfter = defineType({
  name: "beforeAfter",
  title: "Before & after",
  type: "object",
  fields: [
    defineField({ name: "before", type: "imageWithAlt", validation: (rule) => rule.required() }),
    defineField({ name: "after", type: "imageWithAlt", validation: (rule) => rule.required() }),
    defineField({ name: "caption", type: "string", validation: (rule) => rule.required() }),
  ],
});

export const contactChannel = defineType({
  name: "contactChannel",
  title: "Contact channel",
  type: "object",
  fields: [
    defineField({
      name: "kind",
      type: "string",
      options: { list: ["phone", "email", "emergency"] },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "label", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "value", type: "string", validation: (rule) => rule.required() }),
  ],
  preview: { select: { title: "label", subtitle: "value" } },
});

export const externalLink = defineType({
  name: "externalLink",
  title: "Link",
  type: "object",
  fields: [
    defineField({ name: "label", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "href", type: "url", validation: (rule) => rule.required() }),
  ],
  preview: { select: { title: "label", subtitle: "href" } },
});

/**
 * Editorial workflow.
 *
 * `editorialStatus` is the state machine recommended in docs/CMS-MODELS.md.
 * `isPlaceholder` is the boolean the current front end reads: while it is true
 * the record is tagged as a sample on the page, withheld from structured data
 * and excluded from the XML sitemap. Keep both until the migration completes,
 * then derive `isPlaceholder` from the status in the GROQ projection.
 */
export const editorialStatusField = defineField({
  name: "editorialStatus",
  title: "Editorial status",
  type: "string",
  options: {
    list: [
      { title: "Draft", value: "draft" },
      { title: "In review", value: "inReview" },
      { title: "Approved", value: "approved" },
      { title: "Published", value: "published" },
    ],
    layout: "radio",
  },
  initialValue: "draft",
  validation: (rule) => rule.required(),
});

export const isPlaceholderField = defineField({
  name: "isPlaceholder",
  title: "Sample content (not yet verified)",
  type: "boolean",
  description:
    "Leave ON until this record has been checked against source documents and approved. While ON it is tagged as a sample on the site, kept out of the sitemap, and excluded from structured data.",
  initialValue: true,
  validation: (rule) => rule.required(),
});

export const objectTypes = [
  seo,
  imageWithAlt,
  deliveryStep,
  projectOutcome,
  focusArea,
  articleSection,
  beforeAfter,
  contactChannel,
  externalLink,
];
