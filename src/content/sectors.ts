import type { Sector } from "./types";

export const sectors: Sector[] = [
  {
    slug: "commercial",
    title: "Commercial",
    short:
      "Offices, retail and hospitality buildings where programme certainty and finish quality carry the value.",
    icon: "building",
    overview: [
      "Commercial developments are financed against a completion date. Every week of delay carries a holding cost, so the programme is treated as a commercial instrument — resourced, baselined and reported against weekly.",
      "We work to the tolerances the fit-out and facade packages require, and coordinate MEP routing early enough that ceiling voids and risers do not need to be rebuilt.",
    ],
    focusAreas: [
      {
        title: "Programme certainty",
        body: "A fixed floor cycle with formwork rotation planned around crane capacity and pour sizes, tracked against the baseline every week.",
      },
      {
        title: "Facade and envelope",
        body: "Setting-out tolerance controlled by survey so cladding brackets fit as designed, with weathertightness testing before fit-out.",
      },
      {
        title: "Fit-out readiness",
        body: "Benchmark units approved early, service penetrations coordinated, and phased handover where tenants take possession in stages.",
      },
    ],
    clientTypes: [
      "Property developers",
      "Corporate owner-occupiers",
      "Hospitality groups",
      "Retail operators",
      "Institutional investors",
    ],
    relatedServices: [
      "building-construction",
      "engineering-and-design-coordination",
      "project-management",
    ],
    image: {
      alt: "Commercial office building under construction with facade installation in progress",
      direction:
        "Mid-rise commercial frame with facade panels going up, mast climber or scaffold visible. Urban context.",
      variant: "tower",
    },
    seo: {
      title: "Commercial Construction Sector | Ugratara Infrastructure",
      description:
        "Commercial construction — offices, retail and hospitality buildings delivered with programme certainty, facade tolerance control and phased fit-out handover.",
    },
  },
  {
    slug: "residential",
    title: "Residential",
    short:
      "Apartment and housing developments built to repeatable quality across every unit.",
    icon: "building",
    overview: [
      "Residential work is a repetition problem. The first floor sets the standard and the method; the remaining floors have to reproduce it without drift in quality, level or finish.",
      "We establish benchmark units, fix the inspection checklist against them, and use the same crews and sequence through the block so that unit 4 and unit 84 hand over to the same standard.",
    ],
    focusAreas: [
      {
        title: "Benchmark and repeat",
        body: "An approved sample unit defines the accepted standard for finishes, tolerances and services before mass production begins.",
      },
      {
        title: "Waterproofing discipline",
        body: "Wet areas, terraces and podiums treated as inspected hold points with flood testing before covering.",
      },
      {
        title: "Handover at volume",
        body: "Unit-by-unit snagging records, keying and documentation packs prepared for phased possession.",
      },
    ],
    clientTypes: [
      "Residential developers",
      "Housing cooperatives",
      "Public housing agencies",
      "Private landowners and joint ventures",
    ],
    relatedServices: ["building-construction", "project-management", "procurement"],
    image: {
      alt: "Residential apartment building under construction with completed structural frame",
      direction:
        "Apartment block under construction — scaffolding, block work, finishing crews. Documentary, occupied neighbourhood context.",
      variant: "urban",
    },
    seo: {
      title: "Residential Construction Sector | Ugratara Infrastructure",
      description:
        "Residential construction — apartment and housing developments with benchmark-unit quality control, waterproofing discipline and phased handover.",
    },
  },
  {
    slug: "transportation",
    title: "Transportation",
    short:
      "Roads, bridges and access infrastructure built under live traffic and seasonal constraints.",
    icon: "road",
    overview: [
      "Transport assets are built while people are using them. Traffic management, diversion quality and community notification are part of the engineering, not an afterthought bolted on at mobilisation.",
      "In hill terrain the controlling risks are slope stability, drainage and monsoon access. We plan the season's work around those, and build drainage before it is needed rather than after it fails.",
    ],
    focusAreas: [
      {
        title: "Live-traffic delivery",
        body: "Staged closures, signed diversions, trained flaggers and night-working windows agreed with the road authority.",
      },
      {
        title: "Slope and drainage",
        body: "Cross-drainage, catch drains and slope protection installed ahead of the wet season, not retrofitted after damage.",
      },
      {
        title: "Structures interface",
        body: "Bridges, culverts and retaining structures sequenced with the road corridor so the pavement is not opened twice.",
      },
    ],
    clientTypes: [
      "Road authorities and departments",
      "Provincial and municipal governments",
      "Development partners and lenders",
      "Private access-road clients",
    ],
    relatedServices: [
      "roads-and-highways",
      "bridges-and-civil-structures",
      "maintenance-and-rehabilitation",
    ],
    image: {
      alt: "Highway corridor under construction with retaining structures and traffic management",
      direction:
        "Hill road corridor with retaining wall, excavator on the cut face, traffic control in place.",
      variant: "highway",
    },
    seo: {
      title: "Transportation Infrastructure Sector | Ugratara Infrastructure",
      description:
        "Transportation infrastructure — highways, hill roads, bridges and access works delivered under live traffic with slope and drainage control.",
    },
  },
  {
    slug: "energy",
    title: "Energy",
    short:
      "Hydropower, substation and transmission civil works in remote, logistically demanding terrain.",
    icon: "energy",
    overview: [
      "Energy sites are usually where the roads end. Access, camp, fuel and material staging determine the achievable programme, so logistics planning precedes construction planning.",
      "Civil works interface tightly with electro-mechanical and hydro-mechanical contractors. Embedment tolerances, hand-over dates and shared access are agreed in writing before the first concrete is placed.",
    ],
    focusAreas: [
      {
        title: "Remote-site logistics",
        body: "Self-sufficient camps, workshops, fuel storage and stores, with seasonal supply planned against monsoon road closure.",
      },
      {
        title: "Hydraulic tolerance",
        body: "Intakes, desanding basins and waterways built to the levels and finishes the hydraulic design assumes.",
      },
      {
        title: "Contractor interface",
        body: "Embedded parts, plinth levels and access windows coordinated with the E&M contractor's installation programme.",
      },
    ],
    clientTypes: [
      "Independent power producers",
      "Utility and transmission companies",
      "Development finance institutions",
      "Industrial captive-power owners",
    ],
    relatedServices: ["hydropower-and-energy", "procurement", "project-management"],
    image: {
      alt: "Hydropower civil works under construction in a mountain river valley",
      direction:
        "Hydropower site — headworks or powerhouse under construction, batching plant, steep valley context.",
      variant: "hydro",
    },
    seo: {
      title: "Energy Infrastructure Sector | Ugratara Infrastructure",
      description:
        "Energy sector construction — hydropower civil works, substation civils and transmission foundations delivered in remote terrain.",
    },
  },
  {
    slug: "industrial",
    title: "Industrial",
    short:
      "Production and logistics facilities built to the tolerances the installed equipment demands.",
    icon: "industrial",
    overview: [
      "Industrial clients measure success by the date production starts. Construction is therefore sequenced to release areas for equipment installation as early as possible, rather than handing over a finished building at the end.",
      "Foundation settlement limits, floor flatness and holding-down bolt positions come from vendor data, and are verified by survey before sign-off.",
    ],
    focusAreas: [
      {
        title: "Equipment-led sequencing",
        body: "Zone-by-zone completion so vendor installation and commissioning start while construction continues elsewhere.",
      },
      {
        title: "Dimensional accuracy",
        body: "Machine bases, crane rails and bolt templates surveyed and recorded against vendor tolerance before handover.",
      },
      {
        title: "Brownfield control",
        body: "Permit-to-work interface with live operations, isolation procedures and protection of running plant.",
      },
    ],
    clientTypes: [
      "Manufacturers and processors",
      "Logistics and warehousing operators",
      "Cement, steel and materials producers",
      "Agro-industrial and cold-chain businesses",
    ],
    relatedServices: ["industrial-construction", "procurement", "engineering-and-design-coordination"],
    image: {
      alt: "Industrial plant under construction with steel structure and equipment foundations",
      direction:
        "Industrial site with steel frame, concrete machine plinths, crane. Working plant environment.",
      variant: "industrial",
    },
    seo: {
      title: "Industrial Construction Sector | Ugratara Infrastructure",
      description:
        "Industrial sector construction — plants, warehousing and process facilities built to equipment tolerance with phased zone handover.",
    },
  },
  {
    slug: "government-public-infrastructure",
    title: "Government & Public Infrastructure",
    short:
      "Public works delivered under formal procurement, audit and compliance requirements.",
    icon: "handshake",
    overview: [
      "Public contracts carry documentation obligations equal to their construction obligations. Measurement records, test certificates, variation approvals and payment certificates must survive audit years after handover.",
      "We staff public projects with the administrative capacity that requirement implies, and issue records in the format the client's systems expect.",
    ],
    focusAreas: [
      {
        title: "Auditable records",
        body: "Measurement books, test results, drawings and correspondence maintained in a controlled, retrievable structure.",
      },
      {
        title: "Compliance and procurement",
        body: "Delivery under public procurement rules, with documented variation and claim procedures.",
      },
      {
        title: "Community interface",
        body: "Local notification, grievance handling and local employment where the contract and community expect it.",
      },
    ],
    clientTypes: [
      "Central government departments",
      "Provincial and municipal authorities",
      "Public utilities and boards",
      "International development organisations",
    ],
    relatedServices: [
      "roads-and-highways",
      "water-and-urban-infrastructure",
      "building-construction",
      "project-management",
    ],
    image: {
      alt: "Public infrastructure project under construction with site signage and inspection team",
      direction:
        "Public works site with client and consultant inspection walk, project signboard, workers in PPE.",
      variant: "survey",
    },
    seo: {
      title: "Government & Public Infrastructure Sector | Ugratara Infrastructure",
      description:
        "Public-sector infrastructure delivery — auditable records, procurement compliance, community interface and structured handover to asset owners.",
    },
  },
  {
    slug: "water-environmental-infrastructure",
    title: "Water & Environmental Infrastructure",
    short:
      "Supply, sewerage, drainage and flood protection assets that must perform for decades.",
    icon: "water",
    overview: [
      "Buried infrastructure is expensive to revisit. Bedding, jointing, testing and backfill compaction determine whether an asset performs for thirty years or is dug up in three.",
      "Treatment and pumping structures are built to watertightness criteria and handed over with the commissioning data the operator needs to run them.",
    ],
    focusAreas: [
      {
        title: "Buried asset quality",
        body: "Pressure and watertightness testing before backfill, with compaction records for every reinstated trench.",
      },
      {
        title: "Operator handover",
        body: "Commissioning data, O&M manuals and operator training so the asset is run correctly from day one.",
      },
      {
        title: "Environmental control",
        body: "Sediment, dewatering discharge and spoil management planned into the method statement.",
      },
    ],
    clientTypes: [
      "Water supply and sewerage utilities",
      "Municipalities and rural water committees",
      "Irrigation and river-control authorities",
      "Development partners",
    ],
    relatedServices: [
      "water-and-urban-infrastructure",
      "maintenance-and-rehabilitation",
      "engineering-and-design-coordination",
    ],
    image: {
      alt: "Water treatment structure under construction with reinforced concrete tanks",
      direction:
        "Water infrastructure — RCC tank or pipeline works, watertightness test in progress, engineers present.",
      variant: "urban",
    },
    seo: {
      title: "Water & Environmental Infrastructure Sector | Ugratara Infrastructure",
      description:
        "Water and environmental infrastructure — supply networks, sewerage, drainage, treatment plant civils and flood protection works.",
    },
  },
  {
    slug: "urban-development",
    title: "Urban Development",
    short:
      "Land development, public realm and integrated urban packages delivered around live communities.",
    icon: "layers",
    overview: [
      "Urban development projects touch roads, utilities, drainage, buildings and public space at once. The coordination problem is bigger than any single work package.",
      "We sequence packages so that streets are opened once, utilities are laid before surfacing, and residents and businesses keep functional access throughout.",
    ],
    focusAreas: [
      {
        title: "Integrated sequencing",
        body: "Utilities, drainage and surfacing coordinated in one programme so streets are not reopened after completion.",
      },
      {
        title: "Land development",
        body: "Site grading, plot infrastructure, access roads and services for new development areas.",
      },
      {
        title: "Public realm quality",
        body: "Footpaths, crossings, lighting and street furniture built to a standard that survives daily public use.",
      },
    ],
    clientTypes: [
      "Municipalities and urban development authorities",
      "Land developers",
      "Township and estate developers",
      "Community and cooperative bodies",
    ],
    relatedServices: [
      "water-and-urban-infrastructure",
      "roads-and-highways",
      "project-management",
      "building-construction",
    ],
    image: {
      alt: "Urban development works with new street infrastructure and services being installed",
      direction:
        "Urban street reconstruction — utilities in open trench, kerb laying, active neighbourhood around the works.",
      variant: "urban",
    },
    seo: {
      title: "Urban Development Sector | Ugratara Infrastructure",
      description:
        "Urban development — land development, integrated street and utility packages, and public realm construction delivered around live communities.",
    },
  },
];

export const sectorsBySlug = new Map(sectors.map((s) => [s.slug, s]));

export function getSector(slug: string): Sector | undefined {
  return sectorsBySlug.get(slug as Sector["slug"]);
}

export const sectorLabel = (slug: string): string =>
  sectorsBySlug.get(slug as Sector["slug"])?.title ?? slug;
