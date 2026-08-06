/**
 * Search intelligence layer.
 *
 * One place for the terms, entity aliases, service areas and question/answer
 * content that search engines and answer engines read. Nothing here is
 * decorative: every export is consumed by `src/lib/seo.ts`, page metadata or a
 * rendered section, so the terms the site targets and the terms it actually
 * says on the page cannot drift apart.
 *
 * Rules for editing:
 * - Never add a term the site does not genuinely serve. Irrelevant keywords
 *   dilute topical relevance and can trigger a spam classifier.
 * - Keep answers in `faqs` factual and consistent with the rest of the content.
 *   Unverified figures, certifications and registration numbers must not appear.
 */

// ---------------------------------------------------------------------------
// Brand entity
// ---------------------------------------------------------------------------

/**
 * Every form the company name is searched, written or mis-spelled in.
 *
 * These feed `alternateName` on the Organization node, which is how Google
 * reconciles a query against a known entity. "Ugrathara" (with the extra h) is
 * a common phonetic mis-spelling of उग्रतारा and must be covered explicitly —
 * without it, the mis-spelled query resolves to a different entity or to
 * nothing at all.
 */
export const brandAliases = [
  "Ugratara",
  "Ugratara Infrastructure",
  "Ugratara Infrastructure Pvt. Ltd.",
  "Ugratara Infrastructure Private Limited",
  "Ugrathara Infrastructure",
  "Ugrathara Infrastructure Pvt. Ltd.",
  "Ugra Tara Infrastructure",
  "Ugratara Construction",
  "Ugratara Nirman",
  "उग्रतारा इन्फ्रास्ट्रक्चर",
  "उग्रतारा इन्फ्रास्ट्रक्चर प्रा. लि.",
] as const;

/**
 * Topics the organisation is an authority on. Consumed as `knowsAbout`, which
 * is a direct relevance signal for the entity behind the brand — this is what
 * connects "Ugratara Infrastructure" to "construction company in Nepal" in the
 * knowledge graph rather than only in the page text.
 */
export const knowsAbout = [
  "Construction",
  "Civil engineering",
  "Infrastructure development",
  "Building construction",
  "Road and highway construction",
  "Bridge construction",
  "Hydropower civil works",
  "Industrial construction",
  "Water supply and sewerage infrastructure",
  "Engineering, procurement and construction (EPC)",
  "Construction project management",
  "Structural repair and rehabilitation",
  "Geotechnical engineering",
  "Temporary works design",
  "Construction health and safety management",
  "Quality assurance and inspection and test plans",
  "Construction procurement and logistics",
] as const;

// ---------------------------------------------------------------------------
// Keyword sets
// ---------------------------------------------------------------------------

/**
 * Head terms. Used on the homepage and in the root metadata only — repeating
 * them on every page creates internal competition for the same query and the
 * wrong page wins.
 */
export const primaryKeywords = [
  "construction company in Nepal",
  "infrastructure company in Nepal",
  "construction companies in Nepal",
  "infrastructure development company Nepal",
  "civil engineering company in Nepal",
  "civil engineering contractor Nepal",
  "EPC contractor Nepal",
  "general contractor Nepal",
  "building construction company Nepal",
  "road construction company in Nepal",
  "bridge construction company Nepal",
  "hydropower construction company Nepal",
  "Ugratara Infrastructure",
  "Ugrathara Infrastructure",
] as const;

/** Brand-defence terms. Kept on the homepage, about page and contact page. */
export const brandKeywords = [
  "Ugratara Infrastructure",
  "Ugrathara Infrastructure",
  "Ugratara Infrastructure Pvt Ltd",
  "Ugratara construction company",
  "Ugratara Infrastructure Nepal",
  "Ugratara Infrastructure Kathmandu",
] as const;

/**
 * Long-tail commercial-intent terms. Assigned page by page so each route owns a
 * distinct cluster.
 */
export const keywordClusters = {
  about: [
    "about Ugratara Infrastructure",
    "construction company profile Nepal",
    "leading construction company in Nepal",
    "trusted infrastructure company Nepal",
    "Nepali construction firm history",
  ],
  services: [
    "construction services in Nepal",
    "civil engineering services Nepal",
    "infrastructure services company Nepal",
    "EPC services Nepal",
    "design and build contractor Nepal",
    "turnkey construction contractor Nepal",
  ],
  sectors: [
    "construction sectors Nepal",
    "commercial construction Nepal",
    "residential construction company Nepal",
    "public infrastructure contractor Nepal",
    "energy infrastructure company Nepal",
  ],
  projects: [
    "construction projects in Nepal",
    "infrastructure projects Nepal",
    "construction case studies Nepal",
    "completed construction projects Nepal",
    "ongoing infrastructure projects Nepal",
  ],
  safety: [
    "construction safety company Nepal",
    "HSE contractor Nepal",
    "ISO 9001 construction company Nepal",
    "quality assurance construction Nepal",
    "occupational health and safety construction Nepal",
  ],
  sustainability: [
    "sustainable construction company Nepal",
    "green construction Nepal",
    "environmental management construction Nepal",
    "ESG construction contractor Nepal",
  ],
  equipment: [
    "construction equipment company Nepal",
    "construction plant and machinery Nepal",
    "excavator and crane fleet Nepal",
    "concrete batching plant Nepal",
  ],
  leadership: [
    "construction company leadership Nepal",
    "civil engineers in Nepal",
    "construction management team Nepal",
  ],
  careers: [
    "civil engineering jobs in Nepal",
    "construction jobs Nepal",
    "site engineer vacancy Nepal",
    "engineering internship Nepal",
    "construction company careers Nepal",
  ],
  insights: [
    "construction industry news Nepal",
    "infrastructure news Nepal",
    "construction technical insights",
    "Nepal construction updates",
  ],
  contact: [
    "contact construction company Nepal",
    "construction company Kathmandu contact",
    "request construction quotation Nepal",
    "tender enquiry construction Nepal",
    "supplier registration construction Nepal",
  ],
} as const;

// ---------------------------------------------------------------------------
// Geography
// ---------------------------------------------------------------------------

/**
 * Operating geography, structured for `areaServed`. Provinces carry the
 * national query ("construction company in Nepal"); the city list carries the
 * local ones ("construction company in Kathmandu"). Cities are only listed
 * where the company states an office or delivery capability elsewhere on the
 * site — inventing coverage is both dishonest and a local-ranking liability.
 */
export const serviceAreas = [
  {
    province: "Bagmati Province",
    cities: ["Kathmandu", "Lalitpur", "Bhaktapur", "Hetauda", "Chitwan"],
    detail: "Head office, central engineering team, building and urban works.",
  },
  {
    province: "Gandaki Province",
    cities: ["Pokhara", "Baglung", "Gorkha"],
    detail: "Regional office supporting road corridor and hydropower packages.",
  },
  {
    province: "Koshi Province",
    cities: ["Biratnagar", "Dharan", "Itahari", "Birtamod"],
    detail: "Regional office covering eastern highway and bridge contracts.",
  },
  {
    province: "Lumbini Province",
    cities: ["Butwal", "Bhairahawa", "Nepalgunj", "Dang"],
    detail: "Project offices mobilised per contract for industrial and water works.",
  },
  {
    province: "Madhesh Province",
    cities: ["Birgunj", "Janakpur", "Kalaiya"],
    detail: "Industrial, water and municipal packages delivered from project offices.",
  },
  {
    province: "Karnali Province",
    cities: ["Surkhet", "Jumla"],
    detail: "Remote-site delivery with self-sufficient camp logistics.",
  },
  {
    province: "Sudurpashchim Province",
    cities: ["Dhangadhi", "Mahendranagar"],
    detail: "Remote-site delivery with self-sufficient camp logistics.",
  },
] as const;

/** Flat city list for `areaServed` and the coverage section. */
export const servedCities = serviceAreas.flatMap((area) => area.cities);

/** Approximate national centroid — used for the geo meta tags. */
export const geoTarget = {
  region: "NP",
  placename: "Nepal",
  position: "28.3949;84.1240",
  icbm: "28.3949, 84.1240",
} as const;

// ---------------------------------------------------------------------------
// Question and answer content
// ---------------------------------------------------------------------------

export interface FaqEntry {
  question: string;
  answer: string;
}

/**
 * Rendered on the homepage and emitted as `FAQPage` structured data.
 *
 * These answer the questions people actually type, which is what both Google's
 * AI Overviews and assistant-style search read from. Every answer must be
 * supported by content elsewhere on the site. No statistics, no certification
 * claims, no registration numbers until those are verified.
 */
export const faqs: FaqEntry[] = [
  {
    question: "What does Ugratara Infrastructure do?",
    answer:
      "Ugratara Infrastructure is a construction and infrastructure company in Nepal. We deliver building construction, roads and highways, bridges and civil structures, hydropower and energy civil works, industrial facilities, and water and urban infrastructure — together with engineering coordination, procurement, project management and rehabilitation services.",
  },
  {
    question: "Is Ugratara Infrastructure the same company as Ugrathara Infrastructure?",
    answer:
      "Yes. The name is written Ugratara Infrastructure and is sometimes spelled Ugrathara Infrastructure, Ugra Tara Infrastructure or उग्रतारा इन्फ्रास्ट्रक्चर. The registered entity is Ugratara Infrastructure Pvt. Ltd., and this website is its official site.",
  },
  {
    question: "Where in Nepal does Ugratara Infrastructure operate?",
    answer:
      "We work nationwide from a Kathmandu head office, with regional offices in Pokhara and Biratnagar and a central plant and procurement yard in Bharatpur. Project offices are mobilised per contract, and our delivery model includes self-sufficient camp logistics for remote sites in Karnali and Sudurpashchim.",
  },
  {
    question: "What types of construction projects does the company take on?",
    answer:
      "Commercial and institutional buildings, housing developments, strategic and rural roads, highway and river bridges, hydropower headworks and powerhouse civils, substation and transmission foundations, manufacturing and warehousing facilities, water supply and sewerage networks, and public realm and urban upgrading works.",
  },
  {
    question: "Does Ugratara Infrastructure work as an EPC contractor?",
    answer:
      "Yes. We take engineering, procurement and construction under a single contract structure, with design review, temporary works, constructability and the technical submission programme carried by the same team that builds the work. We also accept construction-only, design-build and client-side project management appointments.",
  },
  {
    question: "How do I request a quotation or invite the company to tender?",
    answer:
      "Use the project enquiry form on the contact page. Include the scope, location, indicative value, programme and any tender documents or drawings. The project and commercial team reviews the brief before responding, and enquiries are routed to the discipline lead for the sector involved.",
  },
  {
    question: "What safety standards are applied on site?",
    answer:
      "Every project runs a project-specific safety plan with daily briefings, permit-to-work control for lifting, confined space and hot works, and the authority for any worker to stop unsafe work without consequence. HSEQ reports independently to the executive rather than through the project it audits.",
  },
  {
    question: "How is construction quality controlled?",
    answer:
      "Inspection and test plans are agreed with the consultant before each work package begins, with hold points signed off against approved drawings. Concrete pours are released by signed approval cards at rebar, formwork and pre-pour stages, and material is only issued to site against valid test certificates.",
  },
  {
    question: "Does the company own its construction plant and equipment?",
    answer:
      "We operate an owned and contracted fleet covering earthmoving, paving, concrete production and placement, lifting and piling, transport, survey and materials testing, supported by a central plant yard, workshop and stores. The plant and equipment page lists the register by category.",
  },
  {
    question: "Can suppliers and subcontractors register with Ugratara Infrastructure?",
    answer:
      "Yes. Suppliers and subcontractors can register through the supplier registration form on the contact page. Prequalification assesses capacity, financial standing, quality systems and safety performance before a vendor is invited to price work.",
  },
  {
    question: "Does Ugratara Infrastructure hire civil engineers and site staff?",
    answer:
      "Yes. Current vacancies across engineering, project delivery, HSEQ, commercial and plant disciplines are listed on the careers page, along with graduate and internship routes. Applications are submitted directly through the site.",
  },
  {
    question: "What makes Ugratara Infrastructure different from other construction companies in Nepal?",
    answer:
      "One named project director carries the programme, cost and quality position from award to handover. Engineers hold site authority so method statements and temporary works are decided at the work face, and clients receive the same progress, cost and risk data the board reviews, on a fixed reporting cycle.",
  },
];
