import type { Service } from "./types";

/**
 * Service catalogue. Copy is written to be specific and verifiable — no
 * superlatives, no unsupported claims. Capability lists should be trimmed to
 * what the company can currently evidence before launch.
 */

export const services: Service[] = [
  {
    slug: "building-construction",
    title: "Building Construction",
    short:
      "Commercial, institutional and residential structures delivered from substructure to fit-out handover.",
    icon: "building",
    homepageOrder: 1,
    overview: [
      "We build framed and load-bearing structures where the programme is tight, the site is constrained and the finish tolerance is inspected. Work is planned around a fixed floor cycle, with formwork, reinforcement and services coordination sequenced before the first pour.",
      "Structural, architectural and MEP drawings are reconciled during pre-construction so that clashes are resolved on paper. Where the client's design team is appointed separately, we run the coordination register and carry the constructability comments.",
    ],
    capabilities: [
      "Piled and raft foundations, basements and retaining substructure",
      "RCC frames, shear walls, post-tensioned and composite slabs",
      "Structural steel erection and connection inspection",
      "Envelope: masonry, cladding, glazing and waterproofing systems",
      "MEP builder's work coordination and service penetration control",
      "Internal fit-out, finishes and defect close-out to handover",
    ],
    projectTypes: [
      "Commercial office and mixed-use buildings",
      "Hospitality and retail developments",
      "Hospitals, schools and institutional facilities",
      "Apartment and housing developments",
      "Government and administrative buildings",
    ],
    delivery: [
      {
        step: "01",
        title: "Pre-construction review",
        body: "Drawing register, constructability comments, temporary works scope and a resourced baseline programme agreed before mobilisation.",
      },
      {
        step: "02",
        title: "Enabling works and substructure",
        body: "Site establishment, excavation support, dewatering where required, foundations and waterproofing with hold-point inspections.",
      },
      {
        step: "03",
        title: "Superstructure cycle",
        body: "Fixed floor cycle with formwork rotation, rebar fixing checks, concrete pour cards and cube testing against the approved mix design.",
      },
      {
        step: "04",
        title: "Envelope and services",
        body: "Weathertight sequence coordinated with MEP first fix, followed by system testing and commissioning support.",
      },
      {
        step: "05",
        title: "Finishes and handover",
        body: "Benchmark units approved, snag and de-snag rounds, O&M documentation, as-built drawings and defect liability management.",
      },
    ],
    expertise: [
      "Tower and mobile cranage planning",
      "System formwork and slipform for repetitive elements",
      "Concrete mix design review with an accredited laboratory",
      "Survey control with total station and digital level",
      "4D programme sequencing for congested urban sites",
    ],
    qualityAndSafety: [
      "Inspection and test plans agreed with the consultant before each work package",
      "Concrete pour approval cards signed at rebar, formwork and pre-pour stages",
      "Edge protection, hard barricading and scaffold handover tags at every level",
      "Lifting plans reviewed by an appointed person for all crane operations",
    ],
    image: {
      alt: "Reinforced concrete frame under construction with formwork and edge protection in place",
      direction:
        "Documentary photograph of an active building frame — formwork, rebar, workers in full PPE. Shot in overcast light, no staging.",
      variant: "tower",
    },
    relatedSectors: ["commercial", "residential", "government-public-infrastructure"],
    seo: {
      title: "Building Construction Contractor | Commercial & Residential | Ugratara Infrastructure",
      description:
        "Commercial, institutional and residential building construction in Nepal — substructure, RCC and steel frames, envelope, MEP coordination and fit-out handover.",
      keywords: [
        "commercial building contractor Nepal",
        "building construction company Nepal",
        "RCC frame contractor",
      ],
    },
  },

  {
    slug: "roads-and-highways",
    title: "Roads & Highways",
    short:
      "Corridor earthworks, pavement construction and drainage delivered under live-traffic conditions.",
    icon: "road",
    homepageOrder: 2,
    homepageTitle: "Roads & Transportation",
    overview: [
      "Road packages are won or lost on earthworks productivity and drainage. We plan haul routes, borrow and disposal areas and rainy-season shutdowns before mobilisation, then hold the pavement layers to specified density and level tolerance.",
      "On live corridors, traffic management is designed as part of the works — signed diversions, flagging, night working windows and community notification — so that construction does not transfer risk to road users.",
    ],
    capabilities: [
      "Corridor clearing, cut-to-fill earthworks and slope stabilisation",
      "Subgrade preparation, granular sub-base and base course",
      "Bituminous surfacing: DBM, AC and surface dressing",
      "Rigid pavement and concrete carriageway sections",
      "Roadside drainage, culverts, causeways and cross-drainage works",
      "Gabion, breast and retaining walls in hill terrain",
      "Road furniture, marking, signage and safety barriers",
    ],
    projectTypes: [
      "Strategic road network upgrading and widening",
      "Urban roads, junctions and municipal streets",
      "Hill and mountain road construction",
      "Rural and feeder road packages",
      "Access roads for energy and industrial projects",
    ],
    delivery: [
      {
        step: "01",
        title: "Survey and setting out",
        body: "Topographic re-survey, alignment verification, cross-sections and quantity reconciliation against the tender drawings.",
      },
      {
        step: "02",
        title: "Method and traffic planning",
        body: "Haul route selection, plant deployment, traffic management drawings and community notification before any lane closure.",
      },
      {
        step: "03",
        title: "Earthworks and drainage",
        body: "Cut and fill in controlled layers with compaction testing, slope protection and drainage installed ahead of the wet season.",
      },
      {
        step: "04",
        title: "Pavement layers",
        body: "Sub-base, base and bituminous layers laid to specified thickness and density, verified by field density and core testing.",
      },
      {
        step: "05",
        title: "Finishing and handover",
        body: "Shoulders, furniture, marking and as-built survey, followed by the defect liability and maintenance period.",
      },
    ],
    expertise: [
      "Motor grader and vibratory roller fleet with GPS-guided levelling capability",
      "Asphalt supply through owned or contracted batching capacity",
      "Field density (sand replacement / nuclear gauge) and CBR testing",
      "Slope stability assessment in hill sections",
      "Night-working and staged lane-closure delivery",
    ],
    qualityAndSafety: [
      "Layer-by-layer compaction records signed before the next layer is placed",
      "Certified traffic management plans with trained flaggers on every live section",
      "High-visibility PPE and plant proximity exclusion zones",
      "Dust suppression and haul-route watering as a standing site control",
    ],
    image: {
      alt: "Highway pavement layer being compacted by a vibratory roller during a corridor upgrade",
      direction:
        "Wide documentary shot of an active road corridor — paver, roller, survey team. Late-afternoon light, dust visible, authentic.",
      variant: "highway",
    },
    relatedSectors: ["transportation", "government-public-infrastructure", "urban-development"],
    seo: {
      title: "Road Construction Company | Highways & Corridor Works | Ugratara Infrastructure",
      description:
        "Road and highway construction in Nepal — earthworks, pavement layers, drainage, slope protection and traffic-managed delivery on live corridors.",
      keywords: [
        "road construction company Nepal",
        "highway contractor Nepal",
        "pavement construction contractor",
      ],
    },
  },

  {
    slug: "bridges-and-civil-structures",
    title: "Bridges & Civil Structures",
    short:
      "River crossings, retaining structures and heavy civil works engineered for the site's real conditions.",
    icon: "bridge",
    homepageOrder: 3,
    overview: [
      "Bridge work is governed by the river. Foundation method, cofferdam design and the working window are set by hydrology and bed conditions, not by the calendar. We plan substructure work around low-flow periods and design temporary works for the flood case, not the average case.",
      "Superstructure delivery covers RCC girder and slab decks, steel composite spans and segmental construction, with bearing, expansion joint and deck waterproofing details treated as inspected hold points.",
    ],
    capabilities: [
      "Well foundations, pile foundations and open footings",
      "Cofferdams, dewatering and river diversion works",
      "Pier, abutment and pier-cap construction",
      "RCC girder, slab and box-girder superstructures",
      "Steel and composite deck erection",
      "Bearings, expansion joints and deck waterproofing",
      "Retaining walls, river training and bank protection",
    ],
    projectTypes: [
      "Highway river crossings and flyovers",
      "Rural and trail bridges improving local access",
      "Pedestrian and urban footbridges",
      "Culverts, causeways and box structures",
      "Retaining and river-training structures",
    ],
    delivery: [
      {
        step: "01",
        title: "Site and hydrological review",
        body: "Bed level survey, sub-soil investigation review, flood record assessment and confirmation of the working window.",
      },
      {
        step: "02",
        title: "Temporary works design",
        body: "Cofferdam, staging, falsework and access design checked independently before any river-bed activity begins.",
      },
      {
        step: "03",
        title: "Substructure",
        body: "Foundation construction with load and integrity testing, followed by pier and abutment work to survey control.",
      },
      {
        step: "04",
        title: "Superstructure",
        body: "Girder casting or fabrication, erection under an approved lifting plan, deck completion and joint installation.",
      },
      {
        step: "05",
        title: "Load test and handover",
        body: "Load testing where specified, approach works, as-built records and inspection-regime handover to the asset owner.",
      },
    ],
    expertise: [
      "Piling rigs and integrity testing coordination",
      "Heavy lifting with certified crawler and mobile cranes",
      "Falsework and staging design review by a chartered engineer",
      "Concrete durability specification for aggressive river environments",
      "Instrumentation and settlement monitoring during construction",
    ],
    qualityAndSafety: [
      "Independent design check on every temporary works item before use",
      "Water rescue provision, life jackets and edge protection on all river works",
      "Permit-to-work for lifting, confined space and hot works",
      "Concrete and reinforcement testing at the specified frequency, records held on site",
    ],
    image: {
      alt: "Bridge pier and deck under construction over a river with staging and access in place",
      direction:
        "Bridge substructure with cofferdam and staging visible, engineers inspecting. Documentary, not heroic.",
      variant: "bridge",
    },
    relatedSectors: ["transportation", "government-public-infrastructure"],
    seo: {
      title: "Bridge Construction Contractor | Civil Structures | Ugratara Infrastructure",
      description:
        "Bridge construction in Nepal — well and pile foundations, cofferdams, RCC and steel composite superstructures, retaining and river-training structures.",
      keywords: [
        "bridge construction contractor Nepal",
        "civil structures contractor",
        "river crossing construction",
      ],
    },
  },

  {
    slug: "hydropower-and-energy",
    title: "Hydropower & Energy",
    short:
      "Civil works for run-of-river schemes, substations and transmission infrastructure in remote terrain.",
    icon: "energy",
    homepageOrder: 4,
    overview: [
      "Energy projects are logistics problems before they are construction problems. Access roads, camp establishment, fuel and cement supply and the monsoon calendar determine what is achievable in a season — so they are planned first.",
      "Our scope covers headworks, waterway and powerhouse civil structures, plus the balance-of-plant works around substations and transmission infrastructure, coordinated with the electro-mechanical contractor's programme.",
    ],
    capabilities: [
      "Access roads, camps and construction power for remote sites",
      "Diversion weirs, intakes, desanding basins and gates civils",
      "Headrace canals, tunnels support works and forebays",
      "Penstock foundations, anchor and saddle blocks",
      "Powerhouse substructure, superstructure and tailrace",
      "Substation civil works, foundations and cable trenching",
      "Transmission tower foundations and access tracks",
    ],
    projectTypes: [
      "Run-of-river hydropower civil packages",
      "Small and micro-hydro schemes",
      "Substation and switchyard civil works",
      "Transmission line foundations and access",
      "Solar plant civil and structural works",
    ],
    delivery: [
      {
        step: "01",
        title: "Access and logistics plan",
        body: "Route survey, material staging strategy, camp layout and a seasonal programme that accounts for monsoon shutdown.",
      },
      {
        step: "02",
        title: "Enabling works",
        body: "Access track construction, slope protection, construction power and water, stores and workshop establishment.",
      },
      {
        step: "03",
        title: "Headworks and waterway",
        body: "River diversion, weir and intake construction, desanding structures and waterway works to hydraulic tolerance.",
      },
      {
        step: "04",
        title: "Powerhouse and balance of plant",
        body: "Powerhouse civils, penstock supports and tailrace, sequenced against the electro-mechanical installation programme.",
      },
      {
        step: "05",
        title: "Testing and commissioning support",
        body: "Wet testing support, punch-list closure, site restoration and as-built documentation for the asset owner.",
      },
    ],
    expertise: [
      "Remote-site self-sufficiency: camp, workshop, fuel and stores",
      "Concrete batching on site with laboratory control",
      "Rock slope protection, shotcrete and rock bolting coordination",
      "Interface management with electro-mechanical and hydro-mechanical contractors",
      "Geotechnical monitoring in unstable terrain",
    ],
    qualityAndSafety: [
      "Flash-flood and slope-failure emergency response plans specific to each site",
      "Working-at-height and confined-space permit systems",
      "Site medical provision and documented evacuation routes for remote camps",
      "Environmental controls on spoil disposal, sediment and river water quality",
    ],
    image: {
      alt: "Hydropower headworks under construction with diversion structure and access road in mountainous terrain",
      direction:
        "Remote hydropower construction site — diversion works, batching plant, engineers with survey equipment. Authentic mountain context.",
      variant: "hydro",
    },
    relatedSectors: ["energy", "government-public-infrastructure"],
    seo: {
      title: "Hydropower Construction Company | Energy Infrastructure | Ugratara Infrastructure",
      description:
        "Hydropower and energy civil works in Nepal — headworks, waterways, powerhouse structures, substation civils and transmission foundations.",
      keywords: [
        "hydropower construction company Nepal",
        "energy infrastructure contractor",
        "powerhouse civil works",
      ],
    },
  },

  {
    slug: "industrial-construction",
    title: "Industrial Construction",
    short:
      "Production facilities, warehousing and process infrastructure built to operational tolerances.",
    icon: "industrial",
    homepageOrder: 5,
    homepageTitle: "Industrial Infrastructure",
    overview: [
      "Industrial buildings are machines with roofs. Floor flatness, foundation settlement limits, crane rail alignment and service routing are dictated by the equipment, so we work from the process layout backwards.",
      "We coordinate directly with equipment vendors on holding-down bolt setting, plinth levels and utility tie-in points, and phase construction so that commissioning can start in completed zones while work continues elsewhere.",
    ],
    capabilities: [
      "Heavy machine foundations and vibration-isolated plinths",
      "Pre-engineered building erection and structural steel",
      "Industrial flooring to specified flatness and abrasion class",
      "Overhead crane gantries and rail alignment",
      "Process pipe racks, trenches and containment structures",
      "Warehouse, silo and bulk storage structures",
      "Site utilities, drainage and effluent infrastructure",
    ],
    projectTypes: [
      "Manufacturing and processing plants",
      "Warehousing and logistics facilities",
      "Cement, steel and materials industry structures",
      "Agro-processing and cold storage facilities",
      "Workshops, plant yards and industrial estates",
    ],
    delivery: [
      {
        step: "01",
        title: "Process interface review",
        body: "Equipment layout, loading data and tolerance requirements confirmed with the client and vendors before design freeze.",
      },
      {
        step: "02",
        title: "Foundations and civils",
        body: "Ground improvement where required, machine bases and plinths set to vendor tolerance with survey verification.",
      },
      {
        step: "03",
        title: "Structure and envelope",
        body: "Steel erection, roofing and cladding sequenced to give early weather protection for equipment installation.",
      },
      {
        step: "04",
        title: "Flooring and services",
        body: "Industrial slabs to flatness specification, trenches, pipe racks, utilities and containment works.",
      },
      {
        step: "05",
        title: "Zone handover",
        body: "Phased handover of completed zones so equipment installation and commissioning can begin while works continue.",
      },
    ],
    expertise: [
      "Setting-out precision for holding-down bolts and crane rails",
      "Floor flatness measurement and remediation",
      "Ground improvement and settlement monitoring",
      "Working alongside live operations with permit control",
      "Vendor interface and equipment installation support",
    ],
    qualityAndSafety: [
      "Steel erection method statements with independent temporary stability checks",
      "Permit-to-work interface with client operations on brownfield sites",
      "Hot-works control, fire watch and gas testing procedures",
      "Dimensional survey records issued with each foundation handover",
    ],
    image: {
      alt: "Industrial facility under construction with structural steel frame and crane gantry",
      direction:
        "Steel-framed industrial shed mid-erection — crawler crane, steel erectors harnessed, concrete floor slab being poured.",
      variant: "industrial",
    },
    relatedSectors: ["industrial", "commercial"],
    seo: {
      title: "Industrial Construction Contractor | Plants & Warehousing | Ugratara Infrastructure",
      description:
        "Industrial construction in Nepal — machine foundations, pre-engineered buildings, industrial flooring, crane gantries and process civil works.",
      keywords: [
        "industrial construction contractor Nepal",
        "factory construction company",
        "warehouse construction Nepal",
      ],
    },
  },

  {
    slug: "engineering-and-design-coordination",
    title: "Engineering & Design Coordination",
    short:
      "Design review, temporary works, constructability and integrated programme, cost and interface control.",
    icon: "engineering",
    homepageOrder: 6,
    homepageTitle: "Engineering & Project Management",
    overview: [
      "Most construction risk is created at the drawing board and paid for on site. Our engineering team reviews design intent against build sequence, plant access, tolerance and safety before work is priced — and issues written constructability comments the client can act on.",
      "Where we hold the EPC or management contract, the same team carries the design coordination register, temporary works approvals and the technical submission programme through to as-built handover.",
    ],
    capabilities: [
      "Design review and constructability assessment",
      "Temporary works design and independent checking",
      "Structural and geotechnical coordination",
      "BIM coordination and clash detection",
      "Technical submissions and approval tracking",
      "Value engineering with lifecycle cost comparison",
      "As-built documentation and O&M compilation",
    ],
    projectTypes: [
      "EPC and design-build contracts",
      "Client-side technical review assignments",
      "Constructability studies at tender stage",
      "Temporary works design for complex structures",
      "Interface management on multi-contractor sites",
    ],
    delivery: [
      {
        step: "01",
        title: "Brief and basis of design",
        body: "Scope, standards, tolerances and acceptance criteria written down and agreed before design development.",
      },
      {
        step: "02",
        title: "Design coordination",
        body: "Discipline drawings reconciled, clashes closed and a live comment register maintained with dated responses.",
      },
      {
        step: "03",
        title: "Constructability and method",
        body: "Build sequence, plant access, temporary works and safety-in-design reviewed against the proposed method.",
      },
      {
        step: "04",
        title: "Delivery control",
        body: "Baseline programme, earned-value reporting, change control and a live risk register reviewed on a fixed cycle.",
      },
      {
        step: "05",
        title: "Close-out",
        body: "Testing records, as-built drawings, O&M manuals, warranties and a structured defect liability process.",
      },
    ],
    expertise: [
      "Chartered structural and geotechnical engineering input",
      "Programme development and earned-value analysis",
      "Quantity surveying and cost reporting",
      "BIM model coordination and 4D sequencing",
      "Contract administration under standard and bespoke forms",
    ],
    qualityAndSafety: [
      "Safety-in-design reviews recorded with a named engineer accountable for each item",
      "Independent check certificates on all temporary works",
      "Document control with revision status visible to every site team",
      "Monthly quality and safety performance reporting to client and board",
    ],
    image: {
      alt: "Engineers reviewing structural drawings and survey data at a project site office",
      direction:
        "Engineers at a site office table with printed drawings, laptop and survey instrument. Real working environment.",
      variant: "survey",
    },
    relatedSectors: ["commercial", "transportation", "energy", "industrial"],
    seo: {
      title: "Engineering & Project Management | EPC Contractor | Ugratara Infrastructure",
      description:
        "Engineering coordination and project management — design review, temporary works, constructability, programme and cost control for infrastructure projects in Nepal.",
      keywords: [
        "EPC contractor Nepal",
        "project management consultancy construction",
        "civil engineering contractor Nepal",
      ],
    },
  },

  {
    slug: "water-and-urban-infrastructure",
    title: "Water & Urban Infrastructure",
    short:
      "Water supply, sewerage, drainage and public realm works delivered inside live urban areas.",
    icon: "water",
    overview: [
      "Urban infrastructure is built through other people's daily lives. Trench durations, reinstatement quality, dust, noise and access to shopfronts and homes determine whether a project is accepted by the community it serves.",
      "We plan utility works around existing services, sequence excavations to keep access open and reinstate to a standard that does not need revisiting a season later.",
    ],
    capabilities: [
      "Water transmission and distribution pipelines",
      "Reservoirs, sumps and pumping station civils",
      "Sewerage networks, manholes and pumping mains",
      "Storm drainage, box culverts and outfalls",
      "Treatment plant civil and structural works",
      "Footpaths, public realm and street furniture",
      "Utility diversion and trench reinstatement",
    ],
    projectTypes: [
      "Municipal water supply schemes",
      "Sewerage and drainage improvement projects",
      "Water and wastewater treatment plant civils",
      "Urban street and public realm upgrades",
      "Flood protection and river-bank works",
    ],
    delivery: [
      {
        step: "01",
        title: "Utility survey",
        body: "Existing service detection, trial pits and a documented diversion strategy agreed with each utility owner.",
      },
      {
        step: "02",
        title: "Community and access plan",
        body: "Notification of affected residents and businesses, pedestrian routes, and agreed working hours.",
      },
      {
        step: "03",
        title: "Excavation and installation",
        body: "Supported trenches, bedding and pipe laying with jointing inspection and pressure testing before backfill.",
      },
      {
        step: "04",
        title: "Structures and plant",
        body: "Chambers, treatment structures and pumping stations with watertightness testing and mechanical interface control.",
      },
      {
        step: "05",
        title: "Reinstatement and commissioning",
        body: "Compacted backfill, permanent surface reinstatement, disinfection and commissioning with the asset operator.",
      },
    ],
    expertise: [
      "Trench support systems and confined-space entry control",
      "Pipeline pressure and watertightness testing",
      "Service detection and utility record management",
      "Traffic and pedestrian management in dense urban areas",
      "Night and out-of-hours working to reduce disruption",
    ],
    qualityAndSafety: [
      "Confined-space permits with gas testing and rescue provision",
      "Trench support inspected daily by a competent person",
      "Pedestrian route protection maintained at all times",
      "Disinfection and water quality clearance before commissioning",
    ],
    image: {
      alt: "Water pipeline installation in an urban street with supported trench and traffic management",
      direction:
        "Urban trench works with pipe bedding, shoring, barriers and pedestrian route maintained. Real street context.",
      variant: "urban",
    },
    relatedSectors: [
      "water-environmental-infrastructure",
      "urban-development",
      "government-public-infrastructure",
    ],
    seo: {
      title: "Water & Urban Infrastructure Contractor | Ugratara Infrastructure",
      description:
        "Water supply, sewerage, drainage, treatment plant civils and public realm construction in Nepal, delivered inside live urban environments.",
      keywords: [
        "water supply contractor Nepal",
        "sewerage construction company",
        "urban infrastructure contractor Nepal",
      ],
    },
  },

  {
    slug: "procurement",
    title: "Procurement",
    short:
      "Vendor prequalification, material control and logistics planning that protect the programme.",
    icon: "procurement",
    overview: [
      "Procurement decides whether the programme is achievable. Long-lead items, import clearance and seasonal road access are identified at tender stage and tracked against the construction sequence, not ordered when the activity starts.",
      "Suppliers and subcontractors are prequalified on capacity, quality record and safety performance before they are invited to price. Material approvals, test certificates and traceability are held against each delivery.",
    ],
    capabilities: [
      "Supplier and subcontractor prequalification",
      "Long-lead item identification and expediting",
      "Material approval and test certificate control",
      "Import, customs and inland logistics coordination",
      "Stores management, stock control and issue records",
      "Framework agreements for recurring materials",
      "Subcontract package scoping and administration",
    ],
    projectTypes: [
      "EPC procurement packages",
      "Bulk material supply for corridor projects",
      "Imported plant and equipment sourcing",
      "Specialist subcontract packages",
      "Client-directed procurement assignments",
    ],
    delivery: [
      {
        step: "01",
        title: "Procurement schedule",
        body: "Every material and package mapped to the programme activity it feeds, with lead times and approval durations.",
      },
      {
        step: "02",
        title: "Prequalification",
        body: "Vendor capacity, financial standing, quality systems and safety performance assessed before enquiry.",
      },
      {
        step: "03",
        title: "Enquiry and award",
        body: "Like-for-like comparison, technical compliance check and award within documented authority limits.",
      },
      {
        step: "04",
        title: "Expediting and inspection",
        body: "Progress tracked against promised dates, with source inspection or test certificates where specified.",
      },
      {
        step: "05",
        title: "Delivery and control",
        body: "Receipt inspection, storage conditions, traceability records and issue control from site stores.",
      },
    ],
    expertise: [
      "Central plant and procurement yard with covered storage",
      "Material traceability from mill certificate to structure",
      "Customs and import documentation handling",
      "Seasonal logistics planning for remote sites",
      "Framework pricing for cement, steel and bitumen",
    ],
    qualityAndSafety: [
      "Only approved materials with valid test certificates are released to site",
      "Supplier HSE performance assessed at prequalification and reviewed annually",
      "Storage conditions specified for cement, reinforcement and chemicals",
      "Rejected material quarantined and recorded, never re-presented",
    ],
    image: {
      alt: "Construction materials stored and labelled in an organised site laydown area",
      direction:
        "Organised laydown yard — banded reinforcement, cement storage, forklift, stores clerk with tablet.",
      variant: "earthwork",
    },
    relatedSectors: ["industrial", "energy", "commercial"],
    seo: {
      title: "Construction Procurement Services | Ugratara Infrastructure",
      description:
        "Construction procurement — supplier prequalification, long-lead expediting, material approval and traceability, import and site logistics control.",
      keywords: ["construction procurement Nepal", "EPC procurement", "material logistics construction"],
    },
  },

  {
    slug: "project-management",
    title: "Project Management",
    short:
      "Programme, cost, quality and interface control with reporting clients can act on.",
    icon: "management",
    overview: [
      "A project management appointment is an accountability structure. We put a named project director on the contract, publish a resourced baseline programme, and report progress, cost and risk against it on a fixed cycle.",
      "Where multiple contractors share a site, interface management becomes the main task: access windows, shared temporary works, permit systems and a single coordinated programme that all parties work to.",
    ],
    capabilities: [
      "Baseline programme development and critical path analysis",
      "Cost control, cash flow forecasting and earned-value reporting",
      "Change and variation control",
      "Risk register management with owners and mitigation dates",
      "Multi-contractor interface and access coordination",
      "Contract administration and claims avoidance",
      "Commissioning and handover management",
    ],
    projectTypes: [
      "Client-side project management assignments",
      "Multi-package infrastructure programmes",
      "Construction management on complex sites",
      "Programme recovery and delay analysis",
      "Owner's engineer support",
    ],
    delivery: [
      {
        step: "01",
        title: "Mobilisation",
        body: "Project execution plan, organisation chart, communication protocol and document control established in week one.",
      },
      {
        step: "02",
        title: "Baseline",
        body: "Resourced programme, cost plan, procurement schedule and risk register agreed and issued as the control baseline.",
      },
      {
        step: "03",
        title: "Control cycle",
        body: "Weekly site progress, monthly cost and programme reporting, with variances explained and recovery actions named.",
      },
      {
        step: "04",
        title: "Interface management",
        body: "Coordinated access, shared temporary works and permit control across all contractors and utility owners.",
      },
      {
        step: "05",
        title: "Handover",
        body: "Testing, commissioning, documentation, training and a defect close-out process with tracked completion dates.",
      },
    ],
    expertise: [
      "Primavera and MS Project programme control",
      "Earned-value and delay analysis methodology",
      "Quantity surveying and valuation",
      "Standard-form contract administration",
      "Digital progress capture and site reporting",
    ],
    qualityAndSafety: [
      "Single integrated programme covering all contractors on site",
      "Client, consultant and contractor working to one document register",
      "Monthly independent quality and safety audit reporting",
      "Escalation thresholds agreed at mobilisation, not negotiated during disputes",
    ],
    image: {
      alt: "Project team reviewing programme and progress data during a site coordination meeting",
      direction:
        "Site coordination meeting in a project office — programme printout on the wall, engineers in PPE, real discussion.",
      variant: "survey",
    },
    relatedSectors: ["commercial", "government-public-infrastructure", "urban-development"],
    seo: {
      title: "Construction Project Management | Ugratara Infrastructure",
      description:
        "Construction project management — baseline programme, cost control, earned-value reporting, interface coordination and structured handover.",
      keywords: [
        "construction project management Nepal",
        "owner's engineer Nepal",
        "programme and cost control",
      ],
    },
  },

  {
    slug: "maintenance-and-rehabilitation",
    title: "Maintenance & Rehabilitation",
    short:
      "Condition assessment, structural repair and asset renewal that extend service life.",
    icon: "maintenance",
    overview: [
      "Rehabilitation begins with an honest condition assessment. We survey the asset, test the material, identify the deterioration mechanism and only then specify a repair — because treating the symptom returns the same defect in two seasons.",
      "Works are usually carried out on assets that must stay in service, so staging, temporary support and user safety are planned as carefully as the repair itself.",
    ],
    capabilities: [
      "Structural condition surveys and material testing",
      "Concrete repair, crack injection and section restoration",
      "Corrosion protection and reinforcement replacement",
      "Bridge bearing and expansion joint replacement",
      "Pavement rehabilitation, overlay and patching",
      "Slope and drainage remediation",
      "Seismic strengthening and retrofit works",
    ],
    projectTypes: [
      "Bridge rehabilitation and strengthening",
      "Road and pavement renewal contracts",
      "Building structural repair and retrofit",
      "Water and drainage asset renewal",
      "Post-event damage assessment and reinstatement",
    ],
    delivery: [
      {
        step: "01",
        title: "Condition assessment",
        body: "Visual survey, non-destructive testing, core sampling and a documented deterioration diagnosis.",
      },
      {
        step: "02",
        title: "Repair specification",
        body: "Repair method selected against the actual mechanism, with lifecycle cost compared to replacement.",
      },
      {
        step: "03",
        title: "Staging and protection",
        body: "Temporary support, partial closure planning and user protection agreed with the asset owner.",
      },
      {
        step: "04",
        title: "Repair execution",
        body: "Surface preparation, reinforcement treatment and repair materials applied under specified conditions and testing.",
      },
      {
        step: "05",
        title: "Monitoring plan",
        body: "Handover with a documented inspection interval and the baseline data to measure future deterioration.",
      },
    ],
    expertise: [
      "Non-destructive testing: rebound hammer, UPV, half-cell, cover meter",
      "Materials laboratory access for core and chemical testing",
      "Proprietary repair mortar and injection system application",
      "Temporary support and jacking of live structures",
      "Working under traffic and in occupied buildings",
    ],
    qualityAndSafety: [
      "Repair trials and adhesion testing before full-scale application",
      "Structural review before any load path is temporarily removed",
      "Public and user protection maintained through every stage of the work",
      "Photographic and test records for every repair location",
    ],
    image: {
      alt: "Engineer carrying out a structural condition survey on a concrete bridge element",
      direction:
        "Close documentary shot of concrete repair or inspection — testing equipment in use, exposed reinforcement, engineer in PPE.",
      variant: "bridge",
    },
    relatedSectors: [
      "transportation",
      "government-public-infrastructure",
      "water-environmental-infrastructure",
    ],
    seo: {
      title: "Maintenance & Rehabilitation Contractor | Ugratara Infrastructure",
      description:
        "Structural repair and asset rehabilitation — condition assessment, concrete repair, bearing replacement, pavement renewal and seismic retrofit.",
      keywords: [
        "structural repair contractor Nepal",
        "bridge rehabilitation Nepal",
        "seismic retrofit contractor",
      ],
    },
  },
];

export const servicesBySlug = new Map(services.map((s) => [s.slug, s]));

export const homepageServices = services
  .filter((s) => typeof s.homepageOrder === "number")
  .sort((a, b) => (a.homepageOrder ?? 99) - (b.homepageOrder ?? 99));

export function getService(slug: string): Service | undefined {
  return servicesBySlug.get(slug as Service["slug"]);
}
