import type { Insight, InsightCategory } from "./types";

export const insightCategories: { slug: InsightCategory; label: string }[] = [
  { slug: "project-updates", label: "Project Updates" },
  { slug: "company-news", label: "Company News" },
  { slug: "technical-insights", label: "Technical Insights" },
  { slug: "safety", label: "Safety" },
  { slug: "sustainability", label: "Sustainability" },
  { slug: "community", label: "Community" },
  { slug: "awards", label: "Awards & Recognition" },
];

export const categoryLabel = (slug: InsightCategory): string =>
  insightCategories.find((c) => c.slug === slug)?.label ?? slug;

/**
 * INSIGHTS — SAMPLE ARTICLES.
 * Editorial content demonstrating the article template. Replace with published
 * company material before launch.
 */
export const insights: Insight[] = [
  {
    slug: "planning-river-works-around-the-low-flow-window",
    title: "Planning river works around the low-flow window",
    category: "technical-insights",
    date: "2026-06-18",
    readingMinutes: 6,
    excerpt:
      "On river crossings, the hydrological calendar sets the programme — not the other way round. How we plan substructure sequences that fit the season available.",
    author: "[Sample] Director, Engineering",
    authorRole: "Director — Engineering & Design Coordination",
    featured: true,
    body: [
      {
        paragraphs: [
          "Every bridge programme in a monsoon-affected catchment contains one hard constraint: the number of weeks the river bed can be worked safely. That number is not negotiable, and no amount of resource loading extends it.",
          "The consequence is that foundation sequencing, not superstructure production, usually determines the completion date. A programme that treats the two as equal priorities tends to lose a full season.",
        ],
      },
      {
        heading: "Start from the hydrology, not the drawing",
        paragraphs: [
          "Before sequencing anything we assemble the available flow record for the site and identify the reliable low-flow band — not the average, but the period we can commit resources to with acceptable confidence.",
          "That band becomes a fixed window in the programme. Every in-river activity is then fitted inside it, and anything that can be moved out of it is moved out.",
        ],
      },
      {
        heading: "Decouple what can be decoupled",
        paragraphs: [
          "Girder casting is the clearest example. Casting on a bank-side bed, rather than in position, removes superstructure production from the river calendar entirely. The cost of the casting bed is normally recovered in a single avoided season.",
        ],
        list: [
          "Cast off-site or bank-side wherever access and lifting allow",
          "Prefabricate reinforcement cages before the window opens",
          "Position standby plant before the season, not when it is needed",
          "Complete approach earthworks during the period river work is impossible",
        ],
      },
      {
        heading: "Design temporary works for the flood case",
        paragraphs: [
          "Cofferdams and staging fail in the event they were not designed for. We design temporary works for a defined flood return period, check them independently, and write the overtopping response into the site emergency plan.",
          "The alternative — designing for the working condition and hoping the season behaves — puts people in the water.",
        ],
      },
    ],
    image: {
      alt: "Bridge substructure work inside a cofferdam during the low-flow season",
      direction: "In-river bridge foundation work, cofferdam visible, low water level.",
      variant: "bridge",
    },
    isPlaceholder: true,
    seo: {
      title: "Planning river works around the low-flow window",
      description:
        "How hydrological working windows should drive bridge foundation sequencing, temporary works design and off-river production planning.",
    },
  },
  {
    slug: "why-drainage-decides-hill-road-lifespan",
    title: "Why drainage, not pavement, decides hill road lifespan",
    category: "technical-insights",
    date: "2026-05-02",
    readingMinutes: 5,
    excerpt:
      "Most hill road failures we are asked to rehabilitate are water problems presenting as pavement problems. The fix is usually upstream of the damage.",
    author: "[Sample] Director, Operations",
    body: [
      {
        paragraphs: [
          "When a hill road section fails, the visible damage is in the pavement or the slope face. The cause is almost always water that was never given a controlled route.",
          "Rebuilding the pavement without correcting the drainage returns the same failure within two or three seasons — at full cost each time.",
        ],
      },
      {
        heading: "Diagnose before specifying",
        paragraphs: [
          "On a recent rehabilitation contract, seven failure zones were assessed individually. Four turned out to need drainage correction rather than structural retention. Building retaining structures at all seven would have cost significantly more and addressed the mechanism at only three.",
        ],
      },
      {
        heading: "Build drainage first",
        paragraphs: [
          "Catch drains, cascades and cross-drainage should be complete before the wet season the road has to survive — which means they are built early in the programme, not as finishing works.",
          "Bio-engineering on completed slope faces then sustains surface stability once construction leaves site.",
        ],
        list: [
          "Assess the failure mechanism before selecting a remedy",
          "Complete drainage ahead of the season it must handle",
          "Size cross-drainage against updated rainfall data, not original design assumptions",
          "Plan for maintenance access to every drainage structure",
        ],
      },
    ],
    image: {
      alt: "Catch drain and cascade construction above a hill road carriageway",
      variant: "earthwork",
    },
    isPlaceholder: true,
    seo: {
      title: "Why drainage decides hill road lifespan",
      description:
        "Hill road failures are usually water problems. Diagnosing the mechanism before specifying a remedy reduces both cost and recurrence.",
    },
  },
  {
    slug: "stop-work-authority-in-practice",
    title: "Stop-work authority only counts if it has been used",
    category: "safety",
    date: "2026-04-11",
    readingMinutes: 4,
    excerpt:
      "Every contractor's safety policy grants workers the right to stop unsafe work. The measure that matters is whether anyone has actually exercised it.",
    author: "[Sample] Head of HSEQ",
    featured: true,
    body: [
      {
        paragraphs: [
          "Stop-work authority appears in every safety policy. In practice it works only where a worker who uses it faces no cost — no lost pay, no reassignment, no informal consequence.",
          "We track the number of stop-work events raised as a positive indicator. A site reporting zero is not a safe site; it is a site where people do not believe the policy.",
        ],
      },
      {
        heading: "What we measure",
        paragraphs: [
          "Alongside lost-time injury frequency we report leading indicators that show whether the system is being used before something goes wrong.",
        ],
        list: [
          "Stop-work events raised, and the resolution of each",
          "Near-miss reports per 100,000 hours worked",
          "Safety observations closed within the target period",
          "Toolbox talk attendance against site headcount",
          "Permit audit findings and repeat findings",
        ],
      },
      {
        heading: "Closing the loop",
        paragraphs: [
          "Every stop-work event gets a written outcome and is fed back to the crew that raised it. Where the underlying cause was a planning failure rather than a site decision, that goes into the method statement for the next project.",
        ],
      },
    ],
    image: {
      alt: "Site safety briefing with a construction crew before the start of a shift",
      variant: "industrial",
    },
    isPlaceholder: true,
    seo: {
      title: "Stop-work authority in practice",
      description:
        "Why stop-work events are tracked as a positive safety indicator, and the leading indicators reported alongside lost-time injury frequency.",
    },
  },
  {
    slug: "hydropower-package-reaches-headworks-milestone",
    title: "Hydropower civil works package reaches headworks milestone",
    category: "project-updates",
    date: "2026-03-20",
    readingMinutes: 3,
    excerpt:
      "Diversion weir and intake structures are complete on the Gandaki run-of-river package, with the waterway alignment now the programme focus.",
    author: "[Sample] Communications",
    body: [
      {
        paragraphs: [
          "[SAMPLE CONTENT] The diversion weir and intake structure are complete on the run-of-river civil works package in Lamjung, closing out the most weather-constrained element of the programme.",
          "Work now moves to the desanding basin and the headrace alignment, both of which can continue through a wider portion of the year than in-river activity.",
        ],
      },
      {
        heading: "Season planning held",
        paragraphs: [
          "The package was planned around a compressed dry-season window with a self-sufficient site establishment including on-site batching, workshop and field laboratory. Concrete-intensive activities were front-loaded into that window as planned.",
        ],
      },
    ],
    image: {
      alt: "Completed diversion weir and intake structure at a hydropower site",
      variant: "hydro",
    },
    isPlaceholder: true,
    seo: {
      title: "Hydropower civil works package reaches headworks milestone",
      description:
        "Diversion weir and intake structures complete on a run-of-river hydropower civil works package in Gandaki Province.",
    },
  },
  {
    slug: "reducing-imported-fill-through-earthworks-balance",
    title: "Reducing imported fill through earthworks balance",
    category: "sustainability",
    date: "2026-02-14",
    readingMinutes: 5,
    excerpt:
      "Balancing cut and fill on site removes haulage, cost and emissions at once. It has to be designed in at platform level, not attempted on site.",
    author: "[Sample] Director, Engineering",
    body: [
      {
        paragraphs: [
          "Imported fill and off-site disposal are usually the largest avoidable haulage on a development site. Both are decided at the point platform levels are set.",
          "On a current residential township, terracing and retaining structures were arranged to balance cut and fill across the site, eliminating both import and disposal.",
        ],
      },
      {
        heading: "What it requires",
        paragraphs: [
          "Balance is a design outcome, not a site improvisation. It needs the earthworks model available before levels are frozen, and a willingness to adjust platform levels for constructability rather than convenience.",
        ],
        list: [
          "Earthworks model produced before platform levels are fixed",
          "Material suitability testing early enough to count reusable volumes",
          "Retaining structure cost compared against haulage cost honestly",
          "Temporary stockpile locations planned into the site layout",
        ],
      },
      {
        heading: "Measure it",
        paragraphs: [
          "We report imported fill and off-site disposal volumes per project. Where the figure is not zero, the reason is recorded — that is how the next design review gets better.",
        ],
      },
    ],
    image: {
      alt: "Site earthworks with terraced platforms and material stockpiles",
      variant: "earthwork",
    },
    isPlaceholder: true,
    seo: {
      title: "Reducing imported fill through earthworks balance",
      description:
        "Balancing cut and fill removes haulage cost and emissions — but it is a design decision made before platform levels are frozen.",
    },
  },
  {
    slug: "graduate-engineer-intake-opens",
    title: "Graduate engineer intake opens for the coming year",
    category: "company-news",
    date: "2026-01-28",
    readingMinutes: 3,
    excerpt:
      "Applications are open for the graduate engineer programme, with structured site rotation across building, highway and structures packages.",
    author: "[Sample] Corporate Services",
    body: [
      {
        paragraphs: [
          "[SAMPLE CONTENT] Applications are open for the graduate engineer intake. The programme places graduates on site from the first month, with a structured rotation across at least two project types in the first two years.",
        ],
      },
      {
        heading: "Structure",
        paragraphs: [
          "Each graduate is assigned a nominated supervising engineer and a documented development plan reviewed twice a year, with support toward professional registration.",
        ],
        list: [
          "Site placement from month one, not a rotation through head office",
          "Minimum two project types in the first 24 months",
          "Nominated supervising engineer for professional development",
          "Support toward professional registration",
        ],
      },
    ],
    image: {
      alt: "Graduate engineers on site with survey equipment during a project rotation",
      variant: "survey",
    },
    isPlaceholder: true,
    seo: {
      title: "Graduate engineer intake opens",
      description:
        "Applications open for the Ugratara Infrastructure graduate engineer programme, with structured site rotation and professional development support.",
    },
  },
];

export const insightsBySlug = new Map(insights.map((i) => [i.slug, i]));

export const sortedInsights = [...insights].sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
);

export function getInsight(slug: string): Insight | undefined {
  return insightsBySlug.get(slug);
}

export function getRelatedInsights(current: Insight, limit = 3): Insight[] {
  return sortedInsights
    .filter((i) => i.slug !== current.slug)
    .sort((a, b) => {
      const aScore = a.category === current.category ? 1 : 0;
      const bScore = b.category === current.category ? 1 : 0;
      return bScore - aScore;
    })
    .slice(0, limit);
}
