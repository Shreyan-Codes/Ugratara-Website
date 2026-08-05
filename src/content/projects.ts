import type { Project, ProjectStatus } from "./types";

/**
 * PROJECT PORTFOLIO — SAMPLE RECORDS.
 *
 * Every entry below is `isPlaceholder: true` and is rendered with a visible
 * "Sample record" tag. These exist to demonstrate the case-study template and
 * filtering behaviour with realistic data volume. Replace with verified project
 * records — including client permission for named references — before launch.
 * See docs/PLACEHOLDERS.md.
 */

export const projects: Project[] = [
  {
    slug: "trishuli-corridor-river-bridge",
    title: "Trishuli Corridor River Bridge",
    shortTitle: "Trishuli Corridor Bridge",
    location: "Nuwakot, Bagmati Province",
    province: "Bagmati",
    sector: "transportation",
    client: "[Sample] Provincial Road Directorate",
    status: "completed",
    year: 2024,
    contractType: "Item-rate construction contract",
    duration: "26 months",
    contractValue: "[Sample] NPR 1.2 billion",
    services: ["bridges-and-civil-structures", "engineering-and-design-coordination"],
    scale: "major",
    featured: true,
    summary:
      "A 180-metre, four-span river crossing replacing a seasonal causeway that closed the corridor for up to eleven weeks each monsoon. Substructure was built inside a single low-flow window using staged cofferdams.",
    scope: [
      "Well foundations to 22 m depth in mixed river-bed material",
      "Four RCC piers and two abutments with wing walls",
      "Four-span prestressed girder superstructure, 180 m total length",
      "Bearings, expansion joints and deck waterproofing",
      "1.4 km of approach road, drainage and river-training works",
    ],
    challenges: [
      "The river-bed working window was limited to a 5-month low-flow period; missing it would have added a full year to the programme.",
      "Sub-soil investigation showed a boulder layer at variable depth, making sinking rates unpredictable across the four foundations.",
      "The existing causeway had to remain open to local traffic throughout construction.",
    ],
    solution: [
      "Foundation sequence was re-planned to sink two wells concurrently with independent cofferdams, doubling the effective use of the low-flow window.",
      "A chiselling and grabbing method with pre-positioned standby plant kept sinking progress through the boulder layer without stopping the sequence.",
      "Girder casting moved to an off-site bed on the true left bank, decoupling superstructure production from river conditions.",
      "The causeway was retained as a controlled single-lane crossing with scheduled closure windows published to the community two weeks in advance.",
    ],
    safetyPerformance: [
      "Zero lost-time injuries recorded over 26 months of construction",
      "Water rescue team and standby boat maintained during all in-river work",
      "Independent design check on every cofferdam and staging arrangement",
      "Daily pre-task briefing for all lifting and in-water activities",
    ],
    sustainability: [
      "Excavated river material screened and reused as fill in the approach embankments",
      "Sediment control barriers maintained downstream of all in-river excavation",
      "Fuel and oil storage bunded and located outside the flood-risk zone",
      "Local labour engaged for approach works and river-training gabion construction",
    ],
    outcomes: [
      { label: "Span length", value: "180 m", note: "Four prestressed girder spans" },
      { label: "Completed", value: "Ahead of programme", note: "Handover 6 weeks early" },
      { label: "Corridor closure", value: "Eliminated", note: "Previously up to 11 weeks a year" },
      { label: "Lost-time injuries", value: "0", note: "Over 26 months" },
    ],
    hero: {
      alt: "Completed multi-span river bridge carrying a highway corridor over a wide river",
      direction:
        "Completed bridge in use, photographed from the bank at low angle. Late light, vehicles crossing.",
      variant: "bridge",
    },
    gallery: [
      {
        alt: "Well foundation sinking operation inside a cofferdam during the low-flow season",
        variant: "bridge",
      },
      { alt: "Prestressed girder being lifted into position by crawler crane", variant: "bridge" },
      { alt: "Deck reinforcement and formwork prior to the pour", variant: "tower" },
      { alt: "Approach road embankment and drainage under construction", variant: "highway" },
    ],
    beforeAfter: {
      before: {
        alt: "The original seasonal causeway crossing, partially submerged",
        variant: "earthwork",
      },
      after: { alt: "The completed four-span bridge carrying two-way traffic", variant: "bridge" },
      caption:
        "The seasonal causeway before construction, and the completed crossing providing year-round access.",
    },
    isPlaceholder: true,
    seo: {
      title: "Trishuli Corridor River Bridge — Case Study",
      description:
        "A 180 m four-span river bridge delivered within a single low-flow window, replacing a seasonal causeway on a provincial road corridor.",
    },
  },

  {
    slug: "kathmandu-commercial-tower",
    title: "Kathmandu Commercial Tower",
    location: "Kathmandu, Bagmati Province",
    province: "Bagmati",
    sector: "commercial",
    client: "[Sample] Private Property Developer",
    status: "completed",
    year: 2023,
    contractType: "Design-build (single-point responsibility)",
    duration: "31 months",
    contractValue: "[Sample] NPR 2.4 billion",
    services: [
      "building-construction",
      "engineering-and-design-coordination",
      "project-management",
    ],
    scale: "major",
    featured: true,
    summary:
      "A 14-storey commercial building with three basement levels on a constrained inner-city plot, delivered on a design-build basis with a fixed seven-day floor cycle.",
    scope: [
      "Three-level basement with secant pile retaining wall and dewatering",
      "14-storey RCC frame with shear-wall core",
      "Unitised curtain wall and rainscreen facade",
      "MEP coordination, riser installation and system commissioning",
      "Core-and-shell delivery with two phased tenant fit-outs",
    ],
    challenges: [
      "The plot had zero setback on two boundaries, with occupied buildings immediately adjacent to the excavation.",
      "Deliveries were restricted to a night window by municipal traffic rules, limiting concrete supply hours.",
      "Groundwater was encountered 4 m above the lowest basement slab level.",
    ],
    solution: [
      "A secant pile wall with pre-installed anchors replaced open-cut excavation, removing the need for adjacent-property access.",
      "Adjacent structures were instrumented with settlement and tilt monitoring, reviewed daily against defined trigger levels.",
      "Concrete supply was reorganised around a night-pour regime with a dedicated batching allocation and on-site standby generator.",
      "A perimeter cut-off and staged dewatering with recharge wells controlled groundwater without drawing down neighbouring wells.",
    ],
    safetyPerformance: [
      "Full perimeter hard barricading and covered walkway maintained for public footpath",
      "Daily monitoring readings on all adjacent structures with defined stop-work triggers",
      "Independently certified lifting plans for all tower crane operations",
      "Night-work lighting assessment and dedicated banksman coverage",
    ],
    sustainability: [
      "Excavated material screened and re-used, reducing off-site disposal trips",
      "Formwork system selected for 40+ reuse cycles, cutting timber consumption",
      "Site water recycled for wheel washing and dust suppression",
      "Facade specification improved to reduce operational cooling demand",
    ],
    outcomes: [
      { label: "Floor cycle", value: "7 days", note: "Maintained from level 3 upward" },
      { label: "Gross floor area", value: "[Sample] 32,000 m²" },
      { label: "Adjacent settlement", value: "Within limits", note: "Below defined trigger throughout" },
      { label: "Handover", value: "On contract date" },
    ],
    hero: {
      alt: "Completed commercial tower with curtain wall facade in an urban setting",
      direction: "Completed commercial building, shot from street level looking up. Overcast, no drama.",
      variant: "tower",
    },
    gallery: [
      { alt: "Secant pile retaining wall exposed during basement excavation", variant: "earthwork" },
      { alt: "Reinforced concrete core and slab formwork during the floor cycle", variant: "tower" },
      { alt: "Curtain wall unit being installed from a mast climber", variant: "tower" },
      { alt: "Completed lobby during final finishing works", variant: "urban" },
    ],
    isPlaceholder: true,
    seo: {
      title: "Kathmandu Commercial Tower — Case Study",
      description:
        "A 14-storey design-build commercial tower with three basements on a zero-setback inner-city plot, delivered on a seven-day floor cycle.",
    },
  },

  {
    slug: "upper-marsyangdi-hydropower-civils",
    title: "Run-of-River Hydropower Civil Works",
    shortTitle: "Hydropower Civil Works Package",
    location: "Lamjung, Gandaki Province",
    province: "Gandaki",
    sector: "energy",
    client: "[Sample] Independent Power Producer",
    status: "ongoing",
    year: 2026,
    contractType: "Civil works package under an EPC structure",
    duration: "34 months (in progress)",
    contractValue: "[Sample] NPR 3.1 billion",
    services: ["hydropower-and-energy", "procurement", "project-management"],
    scale: "major",
    featured: true,
    summary:
      "Headworks, waterway and powerhouse civil works for a run-of-river scheme, executed 47 km beyond the nearest sealed road with a fully self-sufficient site establishment.",
    scope: [
      "18 km of access track construction and slope protection",
      "Diversion weir, intake structure and gate civil works",
      "Desanding basin and 2.6 km headrace alignment structures",
      "Forebay, penstock anchor and saddle blocks on steep terrain",
      "Powerhouse substructure, superstructure and tailrace",
    ],
    challenges: [
      "The site is inaccessible for roughly ten weeks each monsoon, compressing the productive season.",
      "Penstock alignment crosses a slope with historic instability, requiring foundation redesign after ground investigation.",
      "Cement and reinforcement delivery is limited by road load restrictions on the access route.",
    ],
    solution: [
      "A seasonal programme front-loads concrete-intensive activities into the dry window, with monsoon reserved for tunnel-portal support, workshop and fabrication work.",
      "Anchor block foundations were relocated and deepened following supplementary investigation, with slope drainage and instrumentation installed before construction.",
      "On-site batching with an accredited field laboratory removed dependence on external concrete supply.",
      "Material call-off is planned against the road restriction, with a staging yard at the last accessible point and a rolling four-week stock buffer.",
    ],
    safetyPerformance: [
      "Site medical post with trained responder and documented evacuation route to the nearest hospital",
      "Flash-flood warning protocol with upstream observation and site-wide alert system",
      "Working-at-height permits and rescue provision on all penstock alignment work",
      "Slope monitoring with defined evacuation triggers during and after heavy rainfall",
    ],
    sustainability: [
      "Spoil placed in designed, drained and revegetated disposal areas rather than side-cast",
      "Sediment traps and settlement ponds on all discharge points to the river",
      "Camp waste segregation with recyclables backhauled on returning supply vehicles",
      "Local employment for access, gabion and revegetation works, with skills training provided",
    ],
    outcomes: [
      { label: "Access constructed", value: "18 km", note: "Including slope protection" },
      { label: "Status", value: "Ongoing", note: "Headworks and waterway in progress" },
      { label: "Site self-sufficiency", value: "Full", note: "Camp, batching, workshop, laboratory" },
      { label: "Local workforce", value: "[Sample] 60%", note: "Of total site labour" },
    ],
    hero: {
      alt: "Hydropower headworks and diversion structure under construction in a river valley",
      direction:
        "Hydropower civil works in a steep valley — formwork, batching plant, access track visible on the slope.",
      variant: "hydro",
    },
    gallery: [
      { alt: "Access track construction with slope protection on a steep hillside", variant: "earthwork" },
      { alt: "Desanding basin reinforcement and formwork", variant: "hydro" },
      { alt: "Penstock anchor block construction on the alignment", variant: "hydro" },
      { alt: "Powerhouse substructure excavation and blinding", variant: "industrial" },
    ],
    isPlaceholder: true,
    seo: {
      title: "Run-of-River Hydropower Civil Works — Case Study",
      description:
        "Headworks, waterway and powerhouse civil works for a run-of-river hydropower scheme delivered from a fully self-sufficient remote site establishment.",
    },
  },

  {
    slug: "east-west-highway-upgrading",
    title: "East–West Corridor Upgrading, Section 4",
    shortTitle: "Highway Corridor Upgrading",
    location: "Morang, Koshi Province",
    province: "Koshi",
    sector: "transportation",
    client: "[Sample] Department of Roads",
    status: "ongoing",
    year: 2026,
    contractType: "Item-rate contract with performance-based maintenance period",
    duration: "28 months (in progress)",
    contractValue: "[Sample] NPR 1.8 billion",
    services: ["roads-and-highways", "bridges-and-civil-structures"],
    scale: "large",
    featured: true,
    summary:
      "Widening and reconstruction of a 21 km highway section carrying continuous freight traffic, including cross-drainage replacement and a reconstructed urban section through two market towns.",
    scope: [
      "21 km of carriageway widening from 7 m to 11 m",
      "Full-depth pavement reconstruction on 9 km of failed sections",
      "34 cross-drainage structures replaced or extended",
      "Two urban sections with kerbs, footpaths and covered drains",
      "Road furniture, marking and safety barrier installation",
    ],
    challenges: [
      "The corridor carries continuous freight; full closure was not permitted at any point.",
      "Two market towns along the alignment have shopfronts directly abutting the carriageway.",
      "The original drainage was undersized, causing recurring pavement failure at 34 locations.",
    ],
    solution: [
      "Construction is staged in 800 m sections with half-width working and signed diversions, maintaining one lane in each direction at all times.",
      "Urban sections are built in short lengths with steel plate bridging to preserve shopfront access during working hours.",
      "Cross-drainage capacity was recalculated against updated rainfall data, and structures upsized before pavement reconstruction.",
      "Night working was introduced for asphalt laying in the urban sections, agreed with the municipality and notified to residents.",
    ],
    safetyPerformance: [
      "Certified traffic management plan reviewed at every stage change",
      "Trained flaggers and speed control on all live-traffic interfaces",
      "Pedestrian routes maintained continuously through both urban sections",
      "Plant proximity exclusion zones enforced with banksman coverage",
    ],
    sustainability: [
      "Milled asphalt reclaimed and reused in shoulder and access construction",
      "Dust suppression on all haul routes through settled areas",
      "Drainage upgraded to reduce recurring failure and future reconstruction demand",
      "Roadside tree replanting programme agreed with the local authority",
    ],
    outcomes: [
      { label: "Corridor length", value: "21 km" },
      { label: "Drainage structures", value: "34", note: "Replaced or upsized" },
      { label: "Traffic", value: "Maintained", note: "No full closure at any stage" },
      { label: "Status", value: "Ongoing" },
    ],
    hero: {
      alt: "Highway widening works in progress with live traffic passing a signed work zone",
      direction:
        "Live highway works — paver working behind cones, traffic flowing in the opposite lane, flagger visible.",
      variant: "highway",
    },
    gallery: [
      { alt: "Pavement layer compaction with vibratory roller during reconstruction", variant: "highway" },
      { alt: "Box culvert replacement under a live carriageway", variant: "bridge" },
      { alt: "Urban section with new kerbs, covered drain and footpath", variant: "urban" },
      { alt: "Field density testing on a completed base course layer", variant: "survey" },
    ],
    isPlaceholder: true,
    seo: {
      title: "East–West Corridor Upgrading Section 4 — Case Study",
      description:
        "21 km of highway widening and reconstruction delivered under continuous freight traffic, with cross-drainage replacement and urban section reconstruction.",
    },
  },

  {
    slug: "provincial-water-supply-scheme",
    title: "Municipal Water Supply Scheme",
    location: "Chitwan, Bagmati Province",
    province: "Bagmati",
    sector: "water-environmental-infrastructure",
    client: "[Sample] Municipal Water Supply Board",
    status: "completed",
    year: 2023,
    contractType: "Design-build with 12-month operation support",
    duration: "22 months",
    contractValue: "[Sample] NPR 780 million",
    services: ["water-and-urban-infrastructure", "engineering-and-design-coordination"],
    scale: "large",
    summary:
      "A municipal supply scheme covering intake, treatment, storage and 46 km of distribution network, delivered through occupied streets with continuity of existing supply maintained.",
    scope: [
      "Surface intake and raw water transmission main",
      "Treatment works with clarification, filtration and disinfection civils",
      "Two reinforced concrete service reservoirs",
      "46 km of distribution network with district metering",
      "House connections, commissioning and operator training",
    ],
    challenges: [
      "Existing supply had to remain in service throughout the network replacement.",
      "Utility records were incomplete, with unmapped services beneath most of the alignment.",
      "Street works passed through commercial areas where access loss directly affects trading.",
    ],
    solution: [
      "The network was replaced zone by zone with temporary over-ground bypasses, so no household lost supply for more than a scheduled window.",
      "Service detection and trial pitting preceded every excavation, and the resulting records were handed back to the municipality as an updated utility map.",
      "Commercial-area works were sequenced into short lengths with same-day reinstatement, and traders were notified a week in advance.",
      "Watertightness and pressure testing were completed before backfill on every section, with results held in a single traceable register.",
    ],
    safetyPerformance: [
      "Confined-space permit system with gas testing on all chamber entries",
      "Trench support inspected daily by a competent person before entry",
      "Continuous pedestrian route protection through commercial areas",
      "Zero reportable public incidents across 46 km of street works",
    ],
    sustainability: [
      "Trench arisings screened and reused as backfill where testing permitted",
      "District metering installed to enable ongoing leakage detection",
      "Chlorination residual monitoring established before handover",
      "Local crews trained and employed for house connection works",
    ],
    outcomes: [
      { label: "Network laid", value: "46 km" },
      { label: "Service continuity", value: "Maintained", note: "Zone-by-zone changeover" },
      { label: "Utility records", value: "Updated", note: "Returned to the municipality" },
      { label: "Operator training", value: "Delivered", note: "12-month support period" },
    ],
    hero: {
      alt: "Water treatment structures and service reservoir at a completed municipal supply scheme",
      direction:
        "Completed water treatment works — RCC tanks, pipework, operator on site. Functional, documentary.",
      variant: "urban",
    },
    gallery: [
      { alt: "Distribution pipeline being laid in a supported urban trench", variant: "urban" },
      { alt: "Service reservoir under construction with wall formwork", variant: "industrial" },
      { alt: "Pressure testing of a completed pipeline section before backfill", variant: "survey" },
      { alt: "Completed street reinstatement after network installation", variant: "urban" },
    ],
    isPlaceholder: true,
    seo: {
      title: "Municipal Water Supply Scheme — Case Study",
      description:
        "Intake, treatment, storage and 46 km distribution network delivered through occupied streets with continuity of existing supply maintained.",
    },
  },

  {
    slug: "industrial-processing-facility",
    title: "Agro-Processing Facility",
    location: "Bara, Madhesh Province",
    province: "Madhesh",
    sector: "industrial",
    client: "[Sample] Private Manufacturing Group",
    status: "completed",
    year: 2022,
    contractType: "Construct-only with vendor interface responsibility",
    duration: "17 months",
    contractValue: "[Sample] NPR 1.1 billion",
    services: ["industrial-construction", "procurement"],
    scale: "large",
    summary:
      "A processing and cold-storage facility with heavy machine foundations and 14,000 m² of industrial flooring, phased so that equipment installation began five months before construction completion.",
    scope: [
      "Ground improvement and machine foundations to vendor tolerance",
      "Pre-engineered steel building, 14,000 m² footprint",
      "Industrial floor slabs to specified flatness class",
      "Overhead crane gantry and rail alignment",
      "Site utilities, effluent treatment and internal roads",
    ],
    challenges: [
      "Founding strata were variable, with settlement limits set by the process equipment vendor.",
      "Equipment delivery dates were fixed by import schedule and could not move.",
      "Floor flatness requirements exceeded normal industrial slab practice.",
    ],
    solution: [
      "Ground improvement was designed after supplementary investigation, with settlement monitoring on every machine base through construction.",
      "The building was divided into four handover zones, released in sequence so vendor installation started while the final zone was still under roof construction.",
      "Laser screed placement with a defined pour sequence and joint layout achieved the required flatness, verified by survey before acceptance.",
      "Holding-down bolt templates were surveyed and signed off individually before each concrete pour.",
    ],
    safetyPerformance: [
      "Steel erection method statements with independent temporary stability checks",
      "Exclusion zones and banksman control for all crane operations",
      "Hot-works permits with fire watch during cladding and fabrication",
      "Vendor personnel inducted to the same site safety standard as the workforce",
    ],
    sustainability: [
      "Roof designed and structurally provisioned for later rooftop solar installation",
      "Effluent treatment sized to allow process water recirculation",
      "Steel offcuts segregated and returned to the supply chain for recycling",
      "Site drainage designed to retain and settle runoff before discharge",
    ],
    outcomes: [
      { label: "Floor area", value: "14,000 m²" },
      { label: "Equipment access", value: "5 months early", note: "Through phased zone handover" },
      { label: "Foundation tolerance", value: "Met", note: "Verified by survey record" },
      { label: "Handover", value: "On programme" },
    ],
    hero: {
      alt: "Completed industrial processing facility with steel structure and loading bays",
      direction:
        "Industrial facility exterior, functional and clean. Trucks at loading bays, no lens flare.",
      variant: "industrial",
    },
    gallery: [
      { alt: "Machine foundation plinths with holding-down bolt templates set out", variant: "industrial" },
      { alt: "Structural steel erection of the pre-engineered building frame", variant: "industrial" },
      { alt: "Industrial floor slab placement with laser screed", variant: "earthwork" },
      { alt: "Overhead crane gantry rail alignment survey", variant: "survey" },
    ],
    isPlaceholder: true,
    seo: {
      title: "Agro-Processing Facility — Case Study",
      description:
        "A 14,000 m² processing and cold-storage facility with vendor-tolerance machine foundations and phased zone handover for early equipment installation.",
    },
  },

  {
    slug: "district-hospital-building",
    title: "District Hospital Building",
    location: "Kaski, Gandaki Province",
    province: "Gandaki",
    sector: "government-public-infrastructure",
    client: "[Sample] Provincial Health Infrastructure Division",
    status: "completed",
    year: 2024,
    contractType: "Public works item-rate contract",
    duration: "24 months",
    contractValue: "[Sample] NPR 940 million",
    services: ["building-construction", "project-management"],
    scale: "large",
    summary:
      "A five-storey hospital building constructed on a live hospital campus, with base-isolated critical wings and full medical gas and services coordination.",
    scope: [
      "Five-storey RCC frame with seismic detailing",
      "Operating theatre and diagnostic imaging shielded rooms",
      "Medical gas, HVAC and electrical services coordination",
      "Standby power, water treatment and waste management infrastructure",
      "Campus roads, parking and ambulance access",
    ],
    challenges: [
      "Construction took place inside an operating hospital campus with continuous patient and ambulance movement.",
      "Noise and vibration limits applied during clinical hours in adjacent wards.",
      "Imaging room construction required tolerances and shielding details outside standard building practice.",
    ],
    solution: [
      "A segregated construction access and hoarded compound separated all site traffic from ambulance and patient routes.",
      "Percussive and high-noise activities were confined to agreed windows, with monitoring at the ward boundary.",
      "Shielding installation was carried out by a specialist subcontractor under an inspection plan agreed with the equipment vendor.",
      "Handover was staged by floor so that outpatient services could be commissioned before the building was fully complete.",
    ],
    safetyPerformance: [
      "Segregated public and construction traffic routes maintained throughout",
      "Dust screening and negative-pressure separation adjacent to clinical areas",
      "Daily coordination briefing with hospital administration",
      "Infection-control protocols agreed and audited with the hospital's team",
    ],
    sustainability: [
      "Rainwater harvesting and storage integrated into the building services",
      "Medical waste handling infrastructure built to the operator's specified standard",
      "High-efficiency lighting and controls to reduce operating energy demand",
      "Construction waste segregated with recyclables diverted from landfill",
    ],
    outcomes: [
      { label: "Floors", value: "5", note: "Including diagnostic and theatre levels" },
      { label: "Campus operation", value: "Uninterrupted" },
      { label: "Handover", value: "Staged", note: "Outpatient services commissioned early" },
      { label: "Defect close-out", value: "Complete", note: "Within liability period" },
    ],
    hero: {
      alt: "Completed district hospital building on a health campus",
      direction:
        "Public hospital building, completed and in use. Daylight, people entering, functional not glossy.",
      variant: "urban",
    },
    gallery: [
      { alt: "Reinforced concrete frame under construction beside the operating hospital", variant: "tower" },
      { alt: "Medical gas and HVAC services installation in a ceiling void", variant: "industrial" },
      { alt: "Operating theatre room during specialist finishing works", variant: "urban" },
      { alt: "Ambulance access and campus road construction", variant: "highway" },
    ],
    isPlaceholder: true,
    seo: {
      title: "District Hospital Building — Case Study",
      description:
        "A five-storey hospital building delivered on a live campus with segregated access, clinical noise control and staged floor-by-floor commissioning.",
    },
  },

  {
    slug: "hill-road-slope-rehabilitation",
    title: "Hill Road Slope Rehabilitation",
    location: "Sindhupalchok, Bagmati Province",
    province: "Bagmati",
    sector: "transportation",
    client: "[Sample] Road Maintenance Authority",
    status: "completed",
    year: 2022,
    contractType: "Emergency response and rehabilitation contract",
    duration: "9 months",
    contractValue: "[Sample] NPR 420 million",
    services: ["maintenance-and-rehabilitation", "roads-and-highways"],
    scale: "mid",
    summary:
      "Reinstatement of 3.2 km of hill road after monsoon slope failure, combining emergency access restoration with permanent stabilisation and drainage.",
    scope: [
      "Emergency debris clearance and single-lane access restoration",
      "Slope stabilisation across seven failure zones",
      "Gabion, breast and reinforced soil retaining structures",
      "Catch drains, cascades and cross-drainage reinstatement",
      "Pavement reconstruction and bio-engineering works",
    ],
    challenges: [
      "The road was the only access route for 14 settlements, and remained partially blocked at three points.",
      "Further failure risk was active during the works, with continuing rainfall through the first two months.",
      "Permanent solutions had to be designed while emergency clearance was already under way.",
    ],
    solution: [
      "Emergency clearance restored controlled single-lane access within 11 days, ahead of permanent works design completion.",
      "Failure mechanisms were assessed zone by zone; four zones required drainage correction rather than structural retention, reducing cost and construction time.",
      "Slope monitoring with rain-triggered stop-work thresholds protected the workforce during the residual monsoon period.",
      "Bio-engineering — vegetative planting on completed slopes — was used to sustain surface stability after handover.",
    ],
    safetyPerformance: [
      "Rainfall-triggered evacuation protocol with defined thresholds and assembly points",
      "Spotters posted above all active excavation faces",
      "Controlled public access with escorted convoys during clearance",
      "No slope-failure injuries recorded during the works",
    ],
    sustainability: [
      "Bio-engineering planting on all completed slope faces",
      "Local stone used for gabion and breast wall construction",
      "Debris material screened and reused as fill where geotechnically suitable",
      "Local labour and community groups engaged for planting and maintenance",
    ],
    outcomes: [
      { label: "Access restored", value: "11 days", note: "Controlled single lane" },
      { label: "Length rehabilitated", value: "3.2 km" },
      { label: "Failure zones", value: "7", note: "All stabilised and drained" },
      { label: "Settlements reconnected", value: "14" },
    ],
    hero: {
      alt: "Rehabilitated hill road with new retaining structures and drainage on a steep slope",
      direction:
        "Hill road with gabion retaining walls and drainage, vegetation establishing. Mountain context.",
      variant: "earthwork",
    },
    gallery: [
      { alt: "Debris clearance operation restoring access after slope failure", variant: "earthwork" },
      { alt: "Gabion retaining wall construction on a rehabilitated slope", variant: "earthwork" },
      { alt: "Catch drain and cascade construction above the carriageway", variant: "highway" },
      { alt: "Bio-engineering planting establishing on a completed slope face", variant: "earthwork" },
    ],
    beforeAfter: {
      before: { alt: "Road blocked by debris following monsoon slope failure", variant: "earthwork" },
      after: { alt: "Rehabilitated road section with retaining structures and drainage", variant: "highway" },
      caption: "The corridor immediately after the failure, and after permanent stabilisation.",
    },
    isPlaceholder: true,
    seo: {
      title: "Hill Road Slope Rehabilitation — Case Study",
      description:
        "Emergency access restoration and permanent slope stabilisation across 3.2 km of hill road after monsoon failure, reconnecting 14 settlements.",
    },
  },

  {
    slug: "residential-township-phase-one",
    title: "Residential Township, Phase One",
    location: "Lalitpur, Bagmati Province",
    province: "Bagmati",
    sector: "residential",
    client: "[Sample] Residential Development Company",
    status: "ongoing",
    year: 2027,
    contractType: "Construct-only, phased release",
    duration: "30 months (in progress)",
    contractValue: "[Sample] NPR 1.6 billion",
    services: ["building-construction", "water-and-urban-infrastructure"],
    scale: "large",
    summary:
      "Six residential blocks totalling 240 units with associated site infrastructure, built to a benchmark-unit standard with phased handover by block.",
    scope: [
      "Six six-storey residential blocks, 240 units total",
      "Site infrastructure: internal roads, drainage, water and sewerage",
      "Community building and landscaped open space",
      "Benchmark unit programme and unit-by-unit quality records",
      "Phased handover with individual unit documentation packs",
    ],
    challenges: [
      "Quality drift across 240 repeated units is the principal risk to handover.",
      "Site infrastructure has to be complete before the first block is occupied, while later blocks are still under construction.",
      "The site slopes 9 m across its length, requiring terraced platforms and retaining structures.",
    ],
    solution: [
      "An approved benchmark unit fixes the accepted standard, and every unit is inspected against the same checklist derived from it.",
      "Site infrastructure is being built in a permanent-first sequence so that occupied blocks are served by final, not temporary, services.",
      "Terracing and retaining structures were designed to balance cut and fill on site, eliminating imported fill and disposal.",
      "Wet areas are flood-tested and signed off before any covering work — a fixed hold point in the inspection plan.",
    ],
    safetyPerformance: [
      "Scaffold handover tagging system across all six blocks",
      "Separation of occupied-phase access from active construction zones",
      "Edge protection and stair-core lighting maintained from first slab",
      "Weekly coordinated safety walk with the client's representative",
    ],
    sustainability: [
      "Cut-and-fill balanced on site, removing import and disposal haulage",
      "Rainwater harvesting and recharge integrated into the site drainage",
      "Construction waste segregation with reporting by stream",
      "Landscaping specified with locally sourced, low-water species",
    ],
    outcomes: [
      { label: "Units", value: "240", note: "Across six blocks" },
      { label: "Earthworks", value: "Balanced", note: "No imported fill or off-site disposal" },
      { label: "Handover", value: "Phased", note: "By block, with unit documentation packs" },
      { label: "Status", value: "Ongoing" },
    ],
    hero: {
      alt: "Residential township under construction with multiple blocks and site infrastructure",
      direction:
        "Multi-block residential site — terraced platforms, tower crane, blocks at different stages.",
      variant: "urban",
    },
    gallery: [
      { alt: "Terraced site platforms and retaining structures during earthworks", variant: "earthwork" },
      { alt: "Residential block frame with formwork on the repeating floor cycle", variant: "tower" },
      { alt: "Internal road and drainage installation between blocks", variant: "urban" },
      { alt: "Benchmark unit finishing works for quality approval", variant: "urban" },
    ],
    isPlaceholder: true,
    seo: {
      title: "Residential Township Phase One — Case Study",
      description:
        "240 residential units across six blocks with balanced earthworks, permanent-first site infrastructure and benchmark-unit quality control.",
    },
  },

  {
    slug: "urban-street-and-drainage-upgrade",
    title: "Urban Street & Drainage Upgrade",
    location: "Bharatpur, Bagmati Province",
    province: "Bagmati",
    sector: "urban-development",
    client: "[Sample] Metropolitan City Office",
    status: "completed",
    year: 2021,
    contractType: "Municipal works contract",
    duration: "14 months",
    contractValue: "[Sample] NPR 510 million",
    services: ["water-and-urban-infrastructure", "roads-and-highways"],
    scale: "mid",
    summary:
      "Reconstruction of 6.5 km of city streets with covered drainage, footpaths and utility coordination, sequenced so each street was opened only once.",
    scope: [
      "6.5 km of street reconstruction with concrete and bituminous surfacing",
      "Covered storm drainage with connection to the city outfall",
      "Footpaths, kerbs, crossings and street furniture",
      "Utility duct provision and coordinated service diversion",
      "Junction improvement and road marking",
    ],
    challenges: [
      "Water, power and telecom utilities all required work in the same alignment.",
      "Recurring monsoon flooding at four junctions had defeated previous drainage attempts.",
      "Streets pass through dense commercial frontage with daily trading.",
    ],
    solution: [
      "A single coordinated programme was agreed with all three utility owners so each street was excavated once, with ducts laid for future service expansion.",
      "Drainage was resized from updated catchment analysis; the four flood points needed capacity upstream, not larger outfalls.",
      "Work proceeded in 150 m lengths with same-day temporary reinstatement, keeping commercial access open every evening.",
      "Final surfacing followed only after all buried work was tested and signed off.",
    ],
    safetyPerformance: [
      "Pedestrian routes and shopfront access maintained continuously",
      "Open excavations barricaded and lit overnight without exception",
      "Confined-space controls on all drainage chamber work",
      "Public liaison point staffed during working hours",
    ],
    sustainability: [
      "Reclaimed pavement material reused in sub-base layers",
      "Drainage designed to reduce recurrent flood damage and repair cycles",
      "Street tree pits and planting integrated into the footpath design",
      "Dust and noise controls agreed with the commercial associations",
    ],
    outcomes: [
      { label: "Streets rebuilt", value: "6.5 km" },
      { label: "Flood points", value: "4", note: "Resolved through upstream capacity" },
      { label: "Excavations", value: "Single pass", note: "All utilities coordinated" },
      { label: "Access", value: "Maintained daily" },
    ],
    hero: {
      alt: "Completed urban street with new footpaths, covered drainage and road marking",
      direction:
        "Finished city street in use — footpath, kerb, drainage grating, pedestrians. Ordinary daylight.",
      variant: "urban",
    },
    gallery: [
      { alt: "Covered drainage construction along an urban street", variant: "urban" },
      { alt: "Utility ducts laid in a coordinated single excavation", variant: "urban" },
      { alt: "Footpath and kerb construction with shopfront access maintained", variant: "urban" },
      { alt: "Junction improvement works with new marking and signage", variant: "highway" },
    ],
    isPlaceholder: true,
    seo: {
      title: "Urban Street & Drainage Upgrade — Case Study",
      description:
        "6.5 km of city street reconstruction with covered drainage, coordinated utility works and single-pass excavation through dense commercial frontage.",
    },
  },

  {
    slug: "substation-civil-works-package",
    title: "132 kV Substation Civil Works",
    location: "Rupandehi, Lumbini Province",
    province: "Lumbini",
    sector: "energy",
    client: "[Sample] National Transmission Utility",
    status: "completed",
    year: 2021,
    contractType: "Civil works package",
    duration: "13 months",
    contractValue: "[Sample] NPR 360 million",
    services: ["hydropower-and-energy", "industrial-construction"],
    scale: "mid",
    summary:
      "Civil and structural works for a 132 kV substation, including equipment foundations, control building, cable trenching and site drainage, coordinated with the electrical installation contractor.",
    scope: [
      "Switchyard equipment foundations and structure bases",
      "Control and relay building with cable basement",
      "Cable trenches, ducts and earthing pit civil works",
      "Site levelling, gravel surfacing, drainage and boundary wall",
      "Fire wall and transformer bund construction",
    ],
    challenges: [
      "Equipment foundation setting-out tolerances were tighter than standard civil practice.",
      "The electrical contractor's programme required foundations released in a non-sequential order.",
      "The site had a high water table affecting cable basement construction.",
    ],
    solution: [
      "Foundation setting-out was carried out with total station control and independently verified before every pour, with records issued to the electrical contractor at handover.",
      "The construction sequence was re-planned around the electrical contractor's installation order rather than civil convenience.",
      "The cable basement was constructed with a waterproof concrete design and external tanking, tested before backfill.",
      "A joint weekly interface meeting kept foundation release dates and installation dates on a single tracked list.",
    ],
    safetyPerformance: [
      "Interface permits agreed with the electrical contractor for all shared work areas",
      "Excavation support and edge protection on all trench and basement work",
      "Lifting operations planned and supervised by an appointed person",
      "Site induction shared across both contractors' workforces",
    ],
    sustainability: [
      "Transformer bunds sized for full containment with oil–water separation",
      "Site drainage designed to settle runoff before discharge",
      "Excavated material reused in site levelling",
      "Local labour engaged for boundary and civil finishing works",
    ],
    outcomes: [
      { label: "Foundations", value: "Released to sequence", note: "Matched electrical programme" },
      { label: "Setting-out", value: "Verified", note: "Independent check before each pour" },
      { label: "Basement", value: "Watertight", note: "Tested before backfill" },
      { label: "Handover", value: "On programme" },
    ],
    hero: {
      alt: "Completed substation civil works with equipment foundations and control building",
      direction:
        "Substation site — equipment plinths, gravel surfacing, control building. Technical and clean.",
      variant: "industrial",
    },
    gallery: [
      { alt: "Equipment foundation setting-out with survey instrument", variant: "survey" },
      { alt: "Cable trench and duct installation across the switchyard", variant: "industrial" },
      { alt: "Control building under construction", variant: "urban" },
      { alt: "Transformer bund and fire wall construction", variant: "industrial" },
    ],
    isPlaceholder: true,
    seo: {
      title: "132 kV Substation Civil Works — Case Study",
      description:
        "Substation civil and structural works — equipment foundations to electrical tolerance, control building, cable trenching and containment structures.",
    },
  },

  {
    slug: "logistics-park-development",
    title: "Logistics Park Development",
    location: "Birgunj, Madhesh Province",
    province: "Madhesh",
    sector: "commercial",
    client: "[Sample] Private Logistics Operator",
    status: "upcoming",
    year: 2027,
    contractType: "Design-build (award expected)",
    duration: "24 months (planned)",
    contractValue: "[Sample] NPR 2.0 billion",
    services: ["industrial-construction", "engineering-and-design-coordination", "procurement"],
    scale: "large",
    summary:
      "A planned logistics park with warehousing, container handling yard and administrative facilities, currently at design coordination stage ahead of mobilisation.",
    scope: [
      "Three warehouse structures with clear-span steel roofs",
      "Heavy-duty container handling yard and pavement",
      "Administrative and customs facilities",
      "Weighbridge, gatehouse and security infrastructure",
      "Site drainage, utilities and internal circulation",
    ],
    challenges: [
      "Yard pavement must carry container handler loads well beyond standard road design cases.",
      "The site is low-lying with a monsoon flood risk requiring platform level review.",
      "Customs and border-agency requirements affect layout and phasing.",
    ],
    solution: [
      "Pavement design is being reviewed against actual handling equipment axle loads and turning patterns rather than generic traffic categories.",
      "Platform levels are being set from flood record analysis, with drainage attenuation designed into the yard layout.",
      "Agency requirements are being confirmed in writing before design freeze to avoid post-award layout change.",
      "Long-lead structural steel is being scheduled at design stage so fabrication can start immediately on award.",
    ],
    safetyPerformance: [
      "Safety-in-design review scheduled before design freeze",
      "Construction phasing planned to separate heavy plant from any future operational traffic",
      "Site-specific emergency plan to be issued at mobilisation",
      "Contractor and vendor induction standard defined in the pre-construction plan",
    ],
    sustainability: [
      "Warehouse roofs structurally provisioned for rooftop solar",
      "Yard drainage with attenuation and oil interception before discharge",
      "Platform levels set to avoid displacing flood water onto neighbouring land",
      "Local employment and supplier targets to be agreed at contract award",
    ],
    outcomes: [
      { label: "Status", value: "Upcoming", note: "Design coordination stage" },
      { label: "Warehouses", value: "3", note: "Clear-span steel structures" },
      { label: "Planned start", value: "[Sample] 2027" },
      { label: "Programme", value: "24 months", note: "Planned duration" },
    ],
    hero: {
      alt: "Planned logistics park site with warehousing and container handling yard",
      direction:
        "Site of a planned logistics development — flat land, survey markers, engineers walking the site.",
      variant: "industrial",
    },
    gallery: [
      { alt: "Topographic survey work across the development site", variant: "survey" },
      { alt: "Ground investigation drilling for pavement and foundation design", variant: "earthwork" },
      { alt: "Design coordination review of the site layout", variant: "survey" },
    ],
    isPlaceholder: true,
    seo: {
      title: "Logistics Park Development — Case Study",
      description:
        "A planned logistics park with warehousing, heavy-duty container yard and customs facilities, currently in design coordination ahead of construction.",
    },
  },
];

export const projectsBySlug = new Map(projects.map((p) => [p.slug, p]));

export function getProject(slug: string): Project | undefined {
  return projectsBySlug.get(slug);
}

export const featuredProjects = projects.filter((p) => p.featured);

export const projectYears = Array.from(new Set(projects.map((p) => p.year))).sort((a, b) => b - a);

export const projectLocations = Array.from(
  new Set(projects.map((p) => p.province ?? p.location)),
).sort();

export const statusLabels: Record<ProjectStatus, string> = {
  completed: "Completed",
  ongoing: "Ongoing",
  upcoming: "Upcoming",
};

export const scaleLabels: Record<Project["scale"], string> = {
  major: "Major (NPR 1bn+)",
  large: "Large (NPR 500m – 1bn)",
  mid: "Mid (under NPR 500m)",
};

/** Related projects: same sector first, then shared services, excluding self. */
export function getRelatedProjects(project: Project, limit = 3): Project[] {
  const scored = projects
    .filter((p) => p.slug !== project.slug)
    .map((p) => {
      let score = 0;
      if (p.sector === project.sector) score += 3;
      score += p.services.filter((s) => project.services.includes(s)).length;
      if (p.province === project.province) score += 1;
      return { project: p, score };
    })
    .sort((a, b) => b.score - a.score || b.project.year - a.project.year);

  return scored.slice(0, limit).map((s) => s.project);
}

export function getProjectsByService(slug: string, limit = 3): Project[] {
  return projects
    .filter((p) => p.services.includes(slug as Project["services"][number]))
    .sort((a, b) => b.year - a.year)
    .slice(0, limit);
}

export function getProjectsBySector(slug: string, limit = 6): Project[] {
  return projects
    .filter((p) => p.sector === slug)
    .sort((a, b) => b.year - a.year)
    .slice(0, limit);
}
