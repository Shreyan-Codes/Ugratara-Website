/**
 * Content model types.
 *
 * These interfaces are the contract between the presentation layer and the CMS.
 * Every field here has a 1:1 counterpart in `cms/schemas/*.ts` (Sanity). While
 * the CMS is being provisioned the same shapes are served from `src/content/*`,
 * so swapping the data source is a change of import, not a change of component.
 */

// ---------------------------------------------------------------------------
// Media
// ---------------------------------------------------------------------------

export type PlaceholderVariant =
  | "bridge"
  | "highway"
  | "tower"
  | "hydro"
  | "industrial"
  | "survey"
  | "urban"
  | "earthwork";

export interface ImageRef {
  /** Absolute or CMS URL. When absent, an art-directed placeholder is rendered. */
  src?: string;
  /** Required. Descriptive alt text — never decorative filler. */
  alt: string;
  /** Art-direction brief for the photographer. Surfaced as CMS field help. */
  direction?: string;
  /** Placeholder geometry family used until real photography lands. */
  variant?: PlaceholderVariant;
  credit?: string;
  width?: number;
  height?: number;
}

// ---------------------------------------------------------------------------
// Taxonomy
// ---------------------------------------------------------------------------

export type SectorSlug =
  | "commercial"
  | "residential"
  | "transportation"
  | "energy"
  | "industrial"
  | "government-public-infrastructure"
  | "water-environmental-infrastructure"
  | "urban-development";

export type ServiceSlug =
  | "building-construction"
  | "roads-and-highways"
  | "bridges-and-civil-structures"
  | "hydropower-and-energy"
  | "industrial-construction"
  | "water-and-urban-infrastructure"
  | "engineering-and-design-coordination"
  | "procurement"
  | "project-management"
  | "maintenance-and-rehabilitation";

export type ProjectStatus = "completed" | "ongoing" | "upcoming";
export type ProjectScale = "major" | "large" | "mid";

export type IconName =
  | "building"
  | "road"
  | "bridge"
  | "energy"
  | "industrial"
  | "engineering"
  | "water"
  | "procurement"
  | "management"
  | "maintenance"
  | "shield"
  | "leaf"
  | "gauge"
  | "compass"
  | "layers"
  | "handshake";

// ---------------------------------------------------------------------------
// Documents
// ---------------------------------------------------------------------------

export interface Service {
  slug: ServiceSlug;
  title: string;
  /** Shown on the homepage grid and service index. One line, no marketing fluff. */
  short: string;
  icon: IconName;
  /** Ordered position on the homepage overview (1–6). Omit to exclude. */
  homepageOrder?: number;
  /** Optional shorter label used only in the homepage grid. */
  homepageTitle?: string;
  overview: string[];
  capabilities: string[];
  projectTypes: string[];
  delivery: { step: string; title: string; body: string }[];
  expertise: string[];
  qualityAndSafety: string[];
  image: ImageRef;
  relatedSectors: SectorSlug[];
  seo: SeoFields;
}

export interface Sector {
  slug: SectorSlug;
  title: string;
  short: string;
  icon: IconName;
  overview: string[];
  focusAreas: { title: string; body: string }[];
  clientTypes: string[];
  relatedServices: ServiceSlug[];
  image: ImageRef;
  seo: SeoFields;
}

export interface ProjectOutcome {
  label: string;
  value: string;
  note?: string;
}

export interface Project {
  slug: string;
  title: string;
  /** Short label used in dense listings and related-project rails. */
  shortTitle?: string;
  location: string;
  province?: string;
  sector: SectorSlug;
  client: string;
  status: ProjectStatus;
  year: number;
  /** Displayed on the case study fact table. */
  contractType: string;
  duration: string;
  contractValue?: string;
  services: ServiceSlug[];
  scale: ProjectScale;
  summary: string;
  scope: string[];
  challenges: string[];
  solution: string[];
  safetyPerformance: string[];
  sustainability: string[];
  outcomes: ProjectOutcome[];
  hero: ImageRef;
  gallery: ImageRef[];
  beforeAfter?: { before: ImageRef; after: ImageRef; caption: string };
  featured?: boolean;
  /** Sample record flag — drives the visible "sample content" tag. */
  isPlaceholder: boolean;
  seo: SeoFields;
}

export interface TeamMember {
  slug: string;
  name: string;
  role: string;
  discipline: string;
  bio: string[];
  qualifications: string[];
  expertise: string[];
  memberships: string[];
  experienceYears: number;
  portrait: ImageRef;
  isPlaceholder: boolean;
}

export type InsightCategory =
  | "project-updates"
  | "company-news"
  | "technical-insights"
  | "safety"
  | "sustainability"
  | "community"
  | "awards";

export interface Insight {
  slug: string;
  title: string;
  category: InsightCategory;
  date: string; // ISO 8601
  readingMinutes: number;
  excerpt: string;
  author: string;
  authorRole?: string;
  body: { heading?: string; paragraphs: string[]; list?: string[] }[];
  image: ImageRef;
  featured?: boolean;
  isPlaceholder: boolean;
  seo: SeoFields;
}

export interface JobPosting {
  slug: string;
  title: string;
  department: string;
  location: string;
  employmentType: "Full-time" | "Contract" | "Internship" | "Graduate";
  experience: string;
  postedAt: string; // ISO 8601
  closesAt: string; // ISO 8601
  summary: string;
  responsibilities: string[];
  requirements: string[];
  preferred: string[];
  isPlaceholder: boolean;
}

export interface Testimonial {
  quote: string;
  name: string;
  position: string;
  organisation: string;
  relatedProject?: string;
  relatedProjectSlug?: string;
  isPlaceholder: boolean;
}

export interface Statistic {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  detail: string;
  /** Decimal places to animate to (e.g. 1.5 million safe hours). */
  decimals?: number;
  isPlaceholder: boolean;
}

export interface Certification {
  name: string;
  issuer: string;
  scope: string;
  status: "held" | "in-progress" | "planned";
  reference?: string;
  isPlaceholder: boolean;
}

export interface Office {
  name: string;
  type: "headquarters" | "regional" | "site";
  addressLines: string[];
  city: string;
  country: string;
  phone: string;
  email: string;
  hours: string;
  mapQuery: string;
  geo?: { lat: number; lng: number };
  isPlaceholder: boolean;
}

export interface EquipmentItem {
  id: string;
  name: string;
  category:
    | "earthmoving"
    | "concrete"
    | "lifting"
    | "paving"
    | "transport"
    | "survey-testing"
    | "support";
  make: string;
  capacity: string;
  quantity: number;
  deployment: string;
  isPlaceholder: boolean;
}

export interface Download {
  title: string;
  description: string;
  href: string;
  fileType: string;
  fileSize: string;
  isPlaceholder: boolean;
}

export interface ClientLogo {
  name: string;
  relationship: "client" | "consultant" | "partner" | "certification";
  isPlaceholder: boolean;
}

export interface TimelineEntry {
  year: string;
  title: string;
  body: string;
  isPlaceholder: boolean;
}

export interface SeoFields {
  title: string;
  description: string;
  keywords?: string[];
  ogImageAlt?: string;
}
