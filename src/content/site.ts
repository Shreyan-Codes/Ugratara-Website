import type { Certification, ClientLogo, Download, Office, TimelineEntry } from "./types";

/**
 * Organisation-level settings.
 *
 * PLACEHOLDER NOTICE — every value marked `isPlaceholder: true`, and the contact
 * block below, must be replaced with verified company data before launch.
 * See docs/PLACEHOLDERS.md for the full replacement checklist.
 */

export const site = {
  name: "Ugratara Infrastructure",
  legalName: "Ugratara Infrastructure Pvt. Ltd.",
  shortName: "Ugratara",
  tagline: "Engineering Progress. Building the Future.",
  description:
    "Ugratara Infrastructure delivers durable, efficient and responsible construction solutions through engineering excellence, disciplined project management and uncompromising safety standards.",
  // The registered domain is ugratarainfrastructure.com.np (a ".com.np" country
  // TLD) — NOT ".com", which is unregistered and does not resolve. Every
  // canonical tag, sitemap URL and JSON-LD @id is built from this value, so a
  // wrong fallback here silently generates URLs Google cannot verify against
  // the crawled host, even when the site itself deploys and renders correctly.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.ugratarainfrastructure.com.np",
  locale: "en_NP",
  // [PLACEHOLDER] Replace with the registered company details.
  registration: "Company Registration No. — to be confirmed",
  vat: "PAN/VAT No. — to be confirmed",
  founded: "2011",
  contact: {
    // [PLACEHOLDER] Verified numbers required before launch.
    phone: "+977 1 000 0000",
    phoneDisplay: "+977 1 000 0000",
    projectsEmail: "projects@ugratarainfrastructure.com",
    generalEmail: "info@ugratarainfrastructure.com",
    careersEmail: "careers@ugratarainfrastructure.com",
    supplierEmail: "procurement@ugratarainfrastructure.com",
    /** Monitored 24/7 during active site works. */
    emergencyPhone: "+977 98 0000 0000",
    hours: "Sunday – Friday, 09:00 – 18:00 NPT",
  },
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/ugratara-infrastructure" },
    { label: "YouTube", href: "https://www.youtube.com/@ugratarainfrastructure" },
    { label: "Facebook", href: "https://www.facebook.com/ugratarainfrastructure" },
  ],
  /** Toggle the visible "sample content" tags once real records are entered. */
  showPlaceholderTags: true,
  /**
   * Gates every structured-data field that asserts a physical location or a
   * contact route — address, telephone, geo, opening hours, social profiles.
   *
   * Keep this `false` until the head-office address, phone numbers and social
   * profile URLs above are the verified real ones. Publishing placeholder NAP
   * (name/address/phone) data creates a conflicting business record that
   * suppresses local ranking, and search engines and directories cache it long
   * after the site is corrected. Flip to `true` in the same commit that lands
   * the verified details, and see docs/SEO.md.
   */
  verifiedContactDetails: false,
  /**
   * Search Console / Bing verification tokens. Leave empty when verification is
   * done by DNS record, which is the more durable method.
   */
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "",
    bing: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ?? "",
  },
} as const;

export const messaging = {
  primary: "Engineering Progress. Building the Future.",
  supporting:
    "Ugratara Infrastructure delivers durable, efficient and responsible construction solutions through engineering excellence, disciplined project management and uncompromising safety standards.",
  mission:
    "To deliver infrastructure that creates lasting economic and social value through engineering excellence, responsible construction and dependable execution.",
  vision:
    "To become one of the region's most trusted infrastructure partners, recognised for quality, safety, innovation and long-term impact.",
} as const;

export const coreValues = [
  {
    title: "Integrity",
    body: "Commercial transparency, honest reporting and decisions that hold up to scrutiny — from tender to defect liability.",
  },
  {
    title: "Safety",
    body: "Project-specific safety planning, daily briefings and the authority for any worker to stop unsafe work without consequence.",
  },
  {
    title: "Quality",
    body: "Inspection and test plans agreed before work begins, with hold points signed off against approved drawings and specifications.",
  },
  {
    title: "Accountability",
    body: "One named team owns the programme, the budget and the outcome. Issues are raised early, in writing, with a remedy attached.",
  },
  {
    title: "Collaboration",
    body: "Early contractor involvement with designers, consultants and clients to resolve constructability before mobilisation.",
  },
  {
    title: "Innovation",
    body: "Proven methods applied intelligently — improved formwork cycles, better temporary works, digital progress tracking.",
  },
  {
    title: "Sustainability",
    body: "Material efficiency, controlled waste streams and slope, water and dust management designed into the method statement.",
  },
] as const;

export const leadershipPhilosophy = [
  {
    title: "Engineers decide, on site",
    body: "Design coordination, temporary works and method statements are owned by chartered engineers with site authority — not resolved by correspondence weeks later.",
  },
  {
    title: "One accountable team",
    body: "A single project director carries the programme, cost and quality position from award to handover, supported by a fixed core team.",
  },
  {
    title: "Report before you're asked",
    body: "Clients receive the same progress, cost and risk data our own board reviews, on a fixed reporting cycle.",
  },
] as const;

export const timeline: TimelineEntry[] = [
  {
    year: "2011",
    title: "Company established",
    body: "[PLACEHOLDER] Founded in Kathmandu as a civil works contractor delivering building and municipal road packages.",
    isPlaceholder: true,
  },
  {
    year: "2014",
    title: "First bridge package",
    body: "[PLACEHOLDER] Completed an initial RCC bridge contract, establishing the structures and temporary works capability.",
    isPlaceholder: true,
  },
  {
    year: "2017",
    title: "Highway and earthworks division",
    body: "[PLACEHOLDER] Added a dedicated plant fleet and earthworks team for road corridor packages.",
    isPlaceholder: true,
  },
  {
    year: "2019",
    title: "Energy infrastructure entry",
    body: "[PLACEHOLDER] Delivered first hydropower civil works package, including headrace and powerhouse structures.",
    isPlaceholder: true,
  },
  {
    year: "2021",
    title: "Integrated management system",
    body: "[PLACEHOLDER] Formalised quality, safety and environmental procedures under a single documented management system.",
    isPlaceholder: true,
  },
  {
    year: "2023",
    title: "EPC and project management services",
    body: "[PLACEHOLDER] Expanded into engineering, procurement and construction delivery with in-house design coordination.",
    isPlaceholder: true,
  },
  {
    year: "2025",
    title: "Nationwide operations",
    body: "[PLACEHOLDER] Active project offices across multiple provinces with a central plant and procurement base.",
    isPlaceholder: true,
  },
];

export const certifications: Certification[] = [
  {
    name: "ISO 9001 — Quality Management",
    issuer: "Accredited certification body",
    scope: "Construction, engineering coordination and project management services.",
    status: "in-progress",
    isPlaceholder: true,
  },
  {
    name: "ISO 45001 — Occupational Health & Safety",
    issuer: "Accredited certification body",
    scope: "Site operations, plant and workforce management.",
    status: "in-progress",
    isPlaceholder: true,
  },
  {
    name: "ISO 14001 — Environmental Management",
    issuer: "Accredited certification body",
    scope: "Environmental controls across construction operations.",
    status: "planned",
    isPlaceholder: true,
  },
  {
    name: "Contractor Registration — Class A",
    issuer: "Department of Urban Development and Building Construction",
    scope: "Public-sector civil works eligibility.",
    status: "held",
    reference: "[PLACEHOLDER] Registration number to be supplied",
    isPlaceholder: true,
  },
];

export const offices: Office[] = [
  {
    name: "Corporate Headquarters",
    type: "headquarters",
    addressLines: ["[PLACEHOLDER] Ugratara House", "Ward No. 00, Street Address"],
    city: "Kathmandu",
    country: "Nepal",
    phone: "+977 1 000 0000",
    email: "info@ugratarainfrastructure.com",
    hours: "Sunday – Friday, 09:00 – 18:00 NPT",
    mapQuery: "Kathmandu, Nepal",
    geo: { lat: 27.7172, lng: 85.324 },
    isPlaceholder: true,
  },
  {
    name: "Western Regional Office",
    type: "regional",
    addressLines: ["[PLACEHOLDER] Regional Project Office", "Street Address"],
    city: "Pokhara",
    country: "Nepal",
    phone: "+977 61 000 000",
    email: "west@ugratarainfrastructure.com",
    hours: "Sunday – Friday, 09:00 – 18:00 NPT",
    mapQuery: "Pokhara, Nepal",
    geo: { lat: 28.2096, lng: 83.9856 },
    isPlaceholder: true,
  },
  {
    name: "Eastern Regional Office",
    type: "regional",
    addressLines: ["[PLACEHOLDER] Regional Project Office", "Street Address"],
    city: "Biratnagar",
    country: "Nepal",
    phone: "+977 21 000 000",
    email: "east@ugratarainfrastructure.com",
    hours: "Sunday – Friday, 09:00 – 18:00 NPT",
    mapQuery: "Biratnagar, Nepal",
    geo: { lat: 26.4525, lng: 87.2718 },
    isPlaceholder: true,
  },
  {
    name: "Central Plant & Procurement Yard",
    type: "site",
    addressLines: ["[PLACEHOLDER] Plant Yard and Stores", "Industrial Corridor"],
    city: "Bharatpur",
    country: "Nepal",
    phone: "+977 56 000 000",
    email: "procurement@ugratarainfrastructure.com",
    hours: "Sunday – Friday, 08:00 – 17:00 NPT",
    mapQuery: "Bharatpur, Nepal",
    geo: { lat: 27.6768, lng: 84.4359 },
    isPlaceholder: true,
  },
];

export const downloads: Download[] = [
  {
    title: "Company Profile",
    description:
      "Capability statement covering organisation structure, delivery record, plant and management systems.",
    href: "/downloads/ugratara-company-profile.pdf",
    fileType: "PDF",
    fileSize: "— MB",
    isPlaceholder: true,
  },
  {
    title: "Health, Safety & Environment Policy",
    description: "Signed policy statement and the responsibilities it assigns across the organisation.",
    href: "/downloads/ugratara-hse-policy.pdf",
    fileType: "PDF",
    fileSize: "— MB",
    isPlaceholder: true,
  },
  {
    title: "Quality Policy & ITP Framework",
    description: "Quality management statement and the inspection and test plan structure used on site.",
    href: "/downloads/ugratara-quality-policy.pdf",
    fileType: "PDF",
    fileSize: "— MB",
    isPlaceholder: true,
  },
  {
    title: "Plant & Equipment Schedule",
    description: "Owned and contracted plant register with capacities and current deployment.",
    href: "/downloads/ugratara-plant-schedule.pdf",
    fileType: "PDF",
    fileSize: "— MB",
    isPlaceholder: true,
  },
  {
    title: "Supplier Prequalification Pack",
    description: "Registration requirements, commercial terms and HSE expectations for subcontractors.",
    href: "/downloads/ugratara-supplier-pack.pdf",
    fileType: "PDF",
    fileSize: "— MB",
    isPlaceholder: true,
  },
];

export const clientLogos: ClientLogo[] = [
  { name: "Public Sector Client", relationship: "client", isPlaceholder: true },
  { name: "Municipal Authority", relationship: "client", isPlaceholder: true },
  { name: "Energy Developer", relationship: "client", isPlaceholder: true },
  { name: "Property Developer", relationship: "client", isPlaceholder: true },
  { name: "Engineering Consultant", relationship: "consultant", isPlaceholder: true },
  { name: "Design Consultant", relationship: "consultant", isPlaceholder: true },
  { name: "Joint Venture Partner", relationship: "partner", isPlaceholder: true },
  { name: "Development Partner", relationship: "partner", isPlaceholder: true },
  { name: "ISO 9001", relationship: "certification", isPlaceholder: true },
  { name: "ISO 45001", relationship: "certification", isPlaceholder: true },
];

export const governance = [
  {
    title: "Board oversight",
    body: "[PLACEHOLDER] Board reviews programme, cost, safety and risk performance on a fixed quarterly cycle, with escalation triggers defined for schedule and incident thresholds.",
  },
  {
    title: "Delegation of authority",
    body: "[PLACEHOLDER] Documented approval limits for procurement, variations and subcontract awards, with dual authorisation above defined thresholds.",
  },
  {
    title: "Anti-bribery and ethics",
    body: "[PLACEHOLDER] Written code of conduct covering conflicts of interest, gifts and hospitality, and supplier due diligence, with a confidential reporting channel.",
  },
  {
    title: "Audit and assurance",
    body: "[PLACEHOLDER] Internal audits against the integrated management system, plus statutory external audit of financial statements.",
  },
] as const;

export const organisationStructure = [
  {
    unit: "Board & Executive",
    body: "Strategy, governance, capital allocation and major bid approval.",
    reports: ["Managing Director", "Finance & Commercial", "Corporate Services"],
  },
  {
    unit: "Engineering & Design Coordination",
    body: "Design review, temporary works, constructability, BIM and technical submissions.",
    reports: ["Structural", "Geotechnical", "Highway & Drainage", "MEP coordination"],
  },
  {
    unit: "Project Delivery",
    body: "Site execution organised by project, each led by a project manager with a fixed core team.",
    reports: ["Project Managers", "Site Engineers", "Surveying", "Sub-contract control"],
  },
  {
    unit: "HSEQ",
    body: "Independent reporting line to the executive — safety, quality assurance and environmental compliance.",
    reports: ["HSE Managers", "QA/QC Engineers", "Materials Laboratory"],
  },
  {
    unit: "Plant, Procurement & Logistics",
    body: "Fleet management, maintenance, vendor prequalification and material call-off.",
    reports: ["Plant Workshop", "Procurement", "Stores & Logistics"],
  },
] as const;

export const geographicPresence = [
  { region: "Bagmati Province", detail: "Head office, central engineering team, building and urban works." },
  { region: "Gandaki Province", detail: "Regional office supporting road corridor and hydropower packages." },
  { region: "Koshi Province", detail: "Regional office covering eastern highway and bridge contracts." },
  { region: "Lumbini & Madhesh", detail: "Project offices mobilised per contract for industrial and water works." },
  { region: "Karnali & Sudurpashchim", detail: "Remote-site delivery capability with self-sufficient camp logistics." },
] as const;
