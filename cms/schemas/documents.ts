import { defineArrayMember, defineField, defineType } from "sanity";
import { editorialStatusField, isPlaceholderField } from "./objects";

/**
 * Document types — the model documented in docs/CMS-MODELS.md.
 *
 * Slugs are the routing key. Changing a published slug breaks inbound links and
 * search rankings; add a redirect in `next.config.ts` at the same time.
 */

const ICONS = [
  "building",
  "road",
  "bridge",
  "energy",
  "industrial",
  "engineering",
  "water",
  "procurement",
  "management",
  "maintenance",
  "shield",
  "leaf",
  "gauge",
  "compass",
  "layers",
  "handshake",
];

const editorial = [editorialStatusField, isPlaceholderField];

const bulletList = (name: string, title: string, description?: string) =>
  defineField({
    name,
    title,
    description,
    type: "array",
    of: [defineArrayMember({ type: "string" })],
    validation: (rule) => rule.min(1),
  });

const slugField = (source: string) =>
  defineField({
    name: "slug",
    type: "slug",
    options: { source, maxLength: 96, isUnique: (value, context) => context.defaultIsUnique(value, context) },
    validation: (rule) => rule.required(),
  });

// ---------------------------------------------------------------------------
// Project
// ---------------------------------------------------------------------------

export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  groups: [
    { name: "summary", title: "Summary", default: true },
    { name: "narrative", title: "Case study" },
    { name: "media", title: "Media" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({ name: "title", type: "string", group: "summary", validation: (r) => r.required() }),
    defineField({
      name: "shortTitle",
      type: "string",
      group: "summary",
      description: "Used in dense listings and related-project rails.",
    }),
    { ...slugField("title"), group: "summary" },
    defineField({
      name: "client",
      type: "string",
      group: "summary",
      description: "Name a client only where written permission to reference them is on file.",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "location", type: "string", group: "summary", validation: (r) => r.required() }),
    defineField({ name: "province", type: "string", group: "summary" }),
    defineField({
      name: "sector",
      type: "reference",
      to: [{ type: "sector" }],
      group: "summary",
      description: "A reference, not a copied name — the sector page links back through this.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "status",
      type: "string",
      group: "summary",
      options: {
        list: [
          { title: "Completed", value: "completed" },
          { title: "Ongoing", value: "ongoing" },
          { title: "Upcoming", value: "upcoming" },
        ],
        layout: "radio",
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "year",
      type: "number",
      group: "summary",
      description: "Completion year, or expected completion year for ongoing work.",
      validation: (rule) => rule.required().min(1990).max(2100),
    }),
    defineField({ name: "contractType", type: "string", group: "summary", validation: (r) => r.required() }),
    defineField({ name: "duration", type: "string", group: "summary", validation: (r) => r.required() }),
    defineField({
      name: "contractValue",
      type: "string",
      group: "summary",
      description: "Publish only with client agreement. Leave blank if commercially sensitive.",
    }),
    defineField({
      name: "scale",
      type: "string",
      group: "summary",
      options: {
        list: [
          { title: "Major (NPR 1bn+)", value: "major" },
          { title: "Large (NPR 500m – 1bn)", value: "large" },
          { title: "Mid (under NPR 500m)", value: "mid" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "services",
      type: "array",
      group: "summary",
      of: [defineArrayMember({ type: "reference", to: [{ type: "service" }] })],
      validation: (rule) => rule.min(1),
    }),
    defineField({
      name: "featured",
      type: "boolean",
      group: "summary",
      description: "Show on the homepage. Keep to six or fewer across the whole portfolio.",
      initialValue: false,
    }),
    defineField({
      name: "summary",
      type: "text",
      rows: 3,
      group: "summary",
      description: "Two sentences: what the asset is, and the constraint that made it difficult.",
      validation: (rule) => rule.required().max(400),
    }),

    { ...bulletList("scope", "Scope of work"), group: "narrative" },
    {
      ...bulletList("challenges", "Challenges", "State the real constraint, not a generic difficulty."),
      group: "narrative",
    },
    {
      ...bulletList("solution", "Engineering solution", "What was actually done, and why."),
      group: "narrative",
    },
    {
      ...bulletList("safetyPerformance", "Safety performance", "Verifiable statements only."),
      group: "narrative",
    },
    { ...bulletList("sustainability", "Sustainability measures"), group: "narrative" },
    defineField({
      name: "outcomes",
      type: "array",
      group: "narrative",
      of: [defineArrayMember({ type: "projectOutcome" })],
      validation: (rule) => rule.min(2).max(4),
    }),

    defineField({ name: "hero", type: "imageWithAlt", group: "media", validation: (r) => r.required() }),
    defineField({
      name: "gallery",
      type: "array",
      group: "media",
      of: [defineArrayMember({ type: "imageWithAlt" })],
      validation: (rule) => rule.max(8),
    }),
    defineField({ name: "beforeAfter", type: "beforeAfter", group: "media" }),

    defineField({ name: "seo", type: "seo", group: "seo", validation: (rule) => rule.required() }),
    ...editorial.map((field) => ({ ...field, group: "summary" })),
  ],
  orderings: [
    { title: "Year, newest", name: "yearDesc", by: [{ field: "year", direction: "desc" }] },
    { title: "Status", name: "status", by: [{ field: "status", direction: "asc" }] },
  ],
  preview: {
    select: { title: "title", subtitle: "location", media: "hero", placeholder: "isPlaceholder" },
    prepare: ({ title, subtitle, media, placeholder }) => ({
      title: placeholder ? `◇ ${title}` : title,
      subtitle,
      media,
    }),
  },
});

// ---------------------------------------------------------------------------
// Service & sector
// ---------------------------------------------------------------------------

export const service = defineType({
  name: "service",
  title: "Service",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
    slugField("title"),
    defineField({
      name: "short",
      type: "text",
      rows: 2,
      description: "One line for the services grid. No superlatives.",
      validation: (rule) => rule.required().max(220),
    }),
    defineField({ name: "icon", type: "string", options: { list: ICONS }, validation: (r) => r.required() }),
    defineField({
      name: "homepageOrder",
      type: "number",
      description: "1–6 to appear in the homepage grid. Leave blank to exclude.",
      validation: (rule) => rule.min(1).max(6),
    }),
    defineField({
      name: "homepageTitle",
      type: "string",
      description: "Optional shorter label used only in the homepage grid.",
    }),
    defineField({
      name: "overview",
      type: "array",
      of: [defineArrayMember({ type: "text" })],
      validation: (rule) => rule.min(1).max(3),
    }),
    bulletList("capabilities", "Capabilities", "Only list what can currently be evidenced."),
    bulletList("projectTypes", "Typical project types"),
    defineField({
      name: "delivery",
      title: "Delivery process",
      type: "array",
      of: [defineArrayMember({ type: "deliveryStep" })],
      validation: (rule) => rule.min(3).max(6),
    }),
    bulletList("expertise", "Equipment & expertise"),
    bulletList("qualityAndSafety", "Quality & safety controls"),
    defineField({ name: "image", type: "imageWithAlt", validation: (rule) => rule.required() }),
    defineField({
      name: "relatedSectors",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "sector" }] })],
    }),
    defineField({ name: "seo", type: "seo", validation: (rule) => rule.required() }),
    editorialStatusField,
  ],
  preview: { select: { title: "title", subtitle: "short", media: "image" } },
});

export const sector = defineType({
  name: "sector",
  title: "Sector",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
    slugField("title"),
    defineField({ name: "short", type: "text", rows: 2, validation: (rule) => rule.required() }),
    defineField({ name: "icon", type: "string", options: { list: ICONS } }),
    defineField({
      name: "overview",
      type: "array",
      of: [defineArrayMember({ type: "text" })],
      validation: (rule) => rule.min(1).max(3),
    }),
    defineField({
      name: "focusAreas",
      type: "array",
      of: [defineArrayMember({ type: "focusArea" })],
      validation: (rule) => rule.length(3),
    }),
    bulletList("clientTypes", "Client types"),
    defineField({
      name: "relatedServices",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "service" }] })],
    }),
    defineField({ name: "image", type: "imageWithAlt", validation: (rule) => rule.required() }),
    defineField({ name: "seo", type: "seo", validation: (rule) => rule.required() }),
    editorialStatusField,
  ],
  preview: { select: { title: "title", subtitle: "short", media: "image" } },
});

// ---------------------------------------------------------------------------
// People & editorial
// ---------------------------------------------------------------------------

export const person = defineType({
  name: "person",
  title: "Person",
  type: "document",
  description: "Publish a profile only with that individual's written consent.",
  fields: [
    defineField({ name: "name", type: "string", validation: (rule) => rule.required() }),
    slugField("name"),
    defineField({ name: "role", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "discipline", type: "string" }),
    defineField({ name: "experienceYears", type: "number", validation: (r) => r.min(0).max(60) }),
    defineField({ name: "bio", type: "array", of: [defineArrayMember({ type: "text" })] }),
    bulletList("qualifications", "Qualifications"),
    bulletList("expertise", "Areas of expertise"),
    defineField({
      name: "memberships",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      description: "Professional bodies. Confirm each membership is current before publishing.",
    }),
    defineField({ name: "portrait", type: "imageWithAlt" }),
    ...editorial,
  ],
  preview: { select: { title: "name", subtitle: "role", media: "portrait" } },
});

export const insight = defineType({
  name: "insight",
  title: "Insight",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
    slugField("title"),
    defineField({
      name: "category",
      type: "string",
      options: {
        list: [
          { title: "Project updates", value: "project-updates" },
          { title: "Company news", value: "company-news" },
          { title: "Technical insights", value: "technical-insights" },
          { title: "Safety", value: "safety" },
          { title: "Sustainability", value: "sustainability" },
          { title: "Community", value: "community" },
          { title: "Awards & recognition", value: "awards" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "date", type: "date", validation: (rule) => rule.required() }),
    defineField({
      name: "readingMinutes",
      type: "number",
      validation: (rule) => rule.required().min(1).max(30),
    }),
    defineField({ name: "excerpt", type: "text", rows: 3, validation: (rule) => rule.required() }),
    defineField({
      name: "author",
      type: "reference",
      to: [{ type: "person" }],
      description: "Use a person reference where the author has a published profile.",
    }),
    defineField({
      name: "byline",
      type: "string",
      description: "Fallback byline where the author has no profile (e.g. a function or team).",
    }),
    defineField({
      name: "body",
      type: "array",
      of: [defineArrayMember({ type: "articleSection" })],
      validation: (rule) => rule.min(1),
    }),
    defineField({ name: "image", type: "imageWithAlt", validation: (rule) => rule.required() }),
    defineField({ name: "featured", type: "boolean", initialValue: false }),
    defineField({ name: "seo", type: "seo", validation: (rule) => rule.required() }),
    ...editorial,
  ],
  orderings: [{ title: "Newest", name: "dateDesc", by: [{ field: "date", direction: "desc" }] }],
  preview: { select: { title: "title", subtitle: "category", media: "image" } },
});

// ---------------------------------------------------------------------------
// Careers
// ---------------------------------------------------------------------------

export const jobPosting = defineType({
  name: "jobPosting",
  title: "Job posting",
  type: "document",
  description:
    "Publishing a vacancy that is not genuinely open breaches search-engine job policies. Clear the sample flag only for real, currently open roles, and unpublish as soon as a role closes.",
  fields: [
    defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
    {
      ...slugField("title"),
      description: "Used as the anchor link for this vacancy on the careers page.",
    },
    defineField({ name: "department", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "location", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "employmentType",
      type: "string",
      options: { list: ["Full-time", "Contract", "Internship", "Graduate"] },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "experience", type: "string" }),
    defineField({ name: "postedAt", type: "date", validation: (rule) => rule.required() }),
    defineField({
      name: "closesAt",
      type: "date",
      description: "Structured data requires an accurate closing date, after the posting date.",
      validation: (rule) =>
        rule.required().custom((closesAt, context) => {
          const postedAt = (context.document as { postedAt?: string } | undefined)?.postedAt;
          if (!closesAt || !postedAt) return true;
          return new Date(closesAt) > new Date(postedAt)
            ? true
            : "Closing date must be after the posting date.";
        }),
    }),
    defineField({ name: "summary", type: "text", rows: 3, validation: (rule) => rule.required() }),
    bulletList("responsibilities", "Responsibilities"),
    bulletList("requirements", "Requirements"),
    defineField({
      name: "preferred",
      title: "Preferred (not essential)",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
    }),
    ...editorial,
  ],
  preview: { select: { title: "title", subtitle: "location" } },
});

// ---------------------------------------------------------------------------
// Evidence-bearing records
// ---------------------------------------------------------------------------

export const testimonial = defineType({
  name: "testimonial",
  title: "Testimonial",
  type: "document",
  description: "Never publish a quotation without written approval of the exact wording.",
  fields: [
    defineField({ name: "quote", type: "text", rows: 4, validation: (rule) => rule.required() }),
    defineField({ name: "name", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "position", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "organisation", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "relatedProject", type: "reference", to: [{ type: "project" }] }),
    defineField({
      name: "approvalReference",
      type: "string",
      description: "Where the written approval is filed. Required before publication.",
    }),
    ...editorial,
  ],
  preview: { select: { title: "name", subtitle: "organisation" } },
});

export const statistic = defineType({
  name: "statistic",
  title: "Statistic",
  type: "document",
  description:
    "Homepage figures. Each needs an evidence owner and verification date before the sample flag is cleared.",
  fields: [
    defineField({ name: "value", type: "number", validation: (rule) => rule.required() }),
    defineField({ name: "prefix", type: "string" }),
    defineField({ name: "suffix", type: "string", description: 'e.g. "+" or "M+"' }),
    defineField({ name: "decimals", type: "number", initialValue: 0, validation: (r) => r.min(0).max(2) }),
    defineField({ name: "label", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "detail", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "evidenceSource",
      type: "string",
      description: "Where this figure comes from and who owns it.",
    }),
    defineField({ name: "verifiedAt", title: "Verified on", type: "date" }),
    defineField({ name: "order", type: "number", initialValue: 0 }),
    ...editorial,
  ],
  orderings: [{ title: "Display order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "label", subtitle: "detail" } },
});

export const certification = defineType({
  name: "certification",
  title: "Certification",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "issuer", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "scope", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "status",
      type: "string",
      options: {
        list: [
          { title: "Held", value: "held" },
          { title: "In progress", value: "in-progress" },
          { title: "Planned", value: "planned" },
        ],
        layout: "radio",
      },
      description: 'Set "Held" only when the certificate is current and on file.',
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "reference", title: "Certificate number", type: "string" }),
    defineField({ name: "evidence", title: "Certificate file", type: "file" }),
    defineField({ name: "expiresAt", title: "Expiry / review date", type: "date" }),
    ...editorial,
  ],
  preview: { select: { title: "name", subtitle: "status" } },
});

export const office = defineType({
  name: "office",
  title: "Office",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "type",
      type: "string",
      options: {
        list: [
          { title: "Headquarters", value: "headquarters" },
          { title: "Regional office", value: "regional" },
          { title: "Plant / site", value: "site" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "addressLines",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      validation: (rule) => rule.min(1),
    }),
    defineField({ name: "city", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "country", type: "string", initialValue: "Nepal" }),
    defineField({ name: "phone", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "email", type: "string", validation: (rule) => rule.required().email() }),
    defineField({ name: "hours", type: "string" }),
    defineField({ name: "mapQuery", type: "string", description: "Search string used by the map embed." }),
    defineField({ name: "geo", type: "geopoint", description: "Used for local business structured data." }),
    defineField({ name: "order", type: "number", initialValue: 0 }),
    ...editorial,
  ],
  preview: { select: { title: "city", subtitle: "name" } },
});

export const equipment = defineType({
  name: "equipment",
  title: "Equipment",
  type: "document",
  fields: [
    defineField({
      name: "id",
      title: "Fleet reference",
      type: "string",
      description: 'Stable identifier, e.g. "EQ-EM-01". Do not reuse after disposal.',
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "name", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "category",
      type: "string",
      options: {
        list: [
          { title: "Earthmoving", value: "earthmoving" },
          { title: "Roads & paving", value: "paving" },
          { title: "Concrete & formwork", value: "concrete" },
          { title: "Lifting & foundations", value: "lifting" },
          { title: "Transport", value: "transport" },
          { title: "Survey & testing", value: "survey-testing" },
          { title: "Site support", value: "support" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "make", type: "string" }),
    defineField({ name: "capacity", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "quantity",
      type: "number",
      description: "Owned units. Checked at prequalification — keep accurate.",
      validation: (rule) => rule.required().min(0),
    }),
    defineField({ name: "deployment", type: "string" }),
    defineField({ name: "verifiedAt", title: "Verified on", type: "date" }),
    ...editorial,
  ],
  preview: { select: { title: "name", subtitle: "capacity" } },
});

export const download = defineType({
  name: "download",
  title: "Download",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "description", type: "text", rows: 2, validation: (rule) => rule.required() }),
    defineField({
      name: "file",
      type: "file",
      description:
        "Until a file is uploaded the site renders the link as disabled rather than a broken download.",
    }),
    defineField({ name: "order", type: "number", initialValue: 0 }),
    ...editorial,
  ],
  preview: { select: { title: "title", subtitle: "description" } },
});

export const clientLogo = defineType({
  name: "clientLogo",
  title: "Client / partner logo",
  type: "document",
  description:
    "Never publish a third-party mark without documented permission. Certification marks require a current certificate.",
  fields: [
    defineField({ name: "name", title: "Organisation", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "relationship",
      type: "string",
      options: {
        list: [
          { title: "Client", value: "client" },
          { title: "Consultant", value: "consultant" },
          { title: "Partner", value: "partner" },
          { title: "Certification", value: "certification" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "logo",
      type: "image",
      description: "Monochrome SVG or transparent PNG.",
      fields: [defineField({ name: "alt", type: "string", validation: (r) => r.required() })],
    }),
    defineField({
      name: "permissionReference",
      type: "string",
      description: "Where written usage permission is filed. Required before publication.",
    }),
    ...editorial,
  ],
  preview: { select: { title: "name", subtitle: "relationship", media: "logo" } },
});

export const timelineEntry = defineType({
  name: "timelineEntry",
  title: "Timeline entry",
  type: "document",
  fields: [
    defineField({ name: "year", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "body", type: "text", rows: 3, validation: (rule) => rule.required() }),
    defineField({ name: "order", type: "number", initialValue: 0 }),
    ...editorial,
  ],
  orderings: [{ title: "Chronological", name: "year", by: [{ field: "year", direction: "asc" }] }],
  preview: { select: { title: "title", subtitle: "year" } },
});

export const documentTypes = [
  project,
  service,
  sector,
  person,
  insight,
  jobPosting,
  testimonial,
  statistic,
  certification,
  office,
  equipment,
  download,
  clientLogo,
  timelineEntry,
];
