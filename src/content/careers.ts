import type { JobPosting } from "./types";

export const employerProposition = {
  headline: "Build work you can point at.",
  body: "Engineers at Ugratara carry real responsibility early: setting out, temporary works, inspection sign-off and client-facing reporting. Development is structured, supervision is named, and site experience is the route to advancement — not a stage to be passed through.",
  pillars: [
    {
      title: "Responsibility early",
      body: "Graduates are on site from the first month with a nominated supervising engineer and a documented development plan.",
    },
    {
      title: "Technical development",
      body: "Support toward professional registration, funded certification in safety, temporary works and quality disciplines.",
    },
    {
      title: "A safety culture that holds",
      body: "Every employee has the authority to stop unsafe work. Stop-work events are recorded as a positive indicator, never held against the person raising them.",
    },
    {
      title: "Fair, transparent employment",
      body: "Written terms, defined pay bands, paid overtime for site staff and structured annual review.",
    },
  ],
};

export const careerBenefits = [
  "Structured two-year graduate development programme",
  "Funded professional certification and registration support",
  "Site accommodation and travel allowances for remote postings",
  "Medical insurance for employees and dependants",
  "Annual performance and pay review against published bands",
  "Internal transfer between project types and disciplines",
];

/**
 * OPEN POSITIONS — SAMPLE POSTINGS.
 * Replace with live vacancies. Job posting structured data is generated from
 * these records, so dates and locations must be accurate before publication.
 */
export const jobPostings: JobPosting[] = [
  {
    slug: "senior-site-engineer-structures",
    title: "Senior Site Engineer — Structures",
    department: "Project Delivery",
    location: "Koshi Province (project site)",
    employmentType: "Full-time",
    experience: "6+ years, including bridge or heavy structures",
    postedAt: "2026-07-14",
    closesAt: "2026-09-15",
    summary:
      "Lead the structures work face on a live highway corridor package, covering setting out, temporary works supervision, quality records and daily coordination with the consultant.",
    responsibilities: [
      "Set out and verify structural works against approved drawings",
      "Supervise temporary works erection against the approved design and check certificate",
      "Maintain inspection records, pour cards and test result registers",
      "Coordinate daily with the consultant's site team on hold points and approvals",
      "Brief crews on method statements and task-specific risk assessments",
    ],
    requirements: [
      "B.E. Civil Engineering or equivalent",
      "Six years of site experience with at least two on bridge or structural works",
      "Competent with total station and digital level survey control",
      "Working knowledge of concrete and reinforcement testing requirements",
    ],
    preferred: [
      "Temporary works coordinator training",
      "Experience on public-sector contracts and measurement records",
      "Professional registration or active progress toward it",
    ],
    isPlaceholder: true,
  },
  {
    slug: "quantity-surveyor",
    title: "Quantity Surveyor",
    department: "Commercial",
    location: "Kathmandu (with site travel)",
    employmentType: "Full-time",
    experience: "4+ years in construction measurement and valuation",
    postedAt: "2026-07-02",
    closesAt: "2026-09-01",
    summary:
      "Take commercial ownership of one or more projects: measurement, valuation, subcontract accounts, change control and monthly cost reporting.",
    responsibilities: [
      "Prepare monthly valuations and support payment certification",
      "Measure completed work and maintain the measurement record",
      "Administer subcontract accounts and variation assessment",
      "Produce the monthly cost report and cash-flow forecast for the project",
      "Support tender pricing and cost planning as required",
    ],
    requirements: [
      "B.Sc. Quantity Surveying, B.E. Civil Engineering or equivalent",
      "Four years of measurement and valuation experience",
      "Confident with standard method of measurement and contract conditions",
      "Strong spreadsheet and cost-reporting discipline",
    ],
    preferred: [
      "Public procurement contract experience",
      "Professional membership or working toward chartered status",
    ],
    isPlaceholder: true,
  },
  {
    slug: "hse-officer",
    title: "HSE Officer",
    department: "HSEQ",
    location: "Gandaki Province (project site)",
    employmentType: "Full-time",
    experience: "3+ years in construction safety",
    postedAt: "2026-06-20",
    closesAt: "2026-08-30",
    summary:
      "Deliver site safety on a remote hydropower civil works package — inspections, permits, briefings, incident investigation and environmental controls.",
    responsibilities: [
      "Run daily briefings and toolbox talks with site crews",
      "Issue and audit permits for height, confined space, lifting and hot works",
      "Inspect scaffolds, excavations and plant against the site standard",
      "Investigate incidents and near-misses to root cause, with written outcomes",
      "Monitor environmental controls including sediment, spoil and fuel storage",
    ],
    requirements: [
      "NEBOSH IGC or equivalent recognised safety qualification",
      "Three years of construction site safety experience",
      "Willingness to be based at a remote project site",
      "First aid certification",
    ],
    preferred: [
      "Experience on hydropower or remote infrastructure sites",
      "ISO 45001 internal auditor training",
    ],
    isPlaceholder: true,
  },
  {
    slug: "plant-and-workshop-manager",
    title: "Plant & Workshop Manager",
    department: "Plant, Procurement & Logistics",
    location: "Bharatpur (central plant yard)",
    employmentType: "Full-time",
    experience: "8+ years in heavy plant maintenance",
    postedAt: "2026-06-05",
    closesAt: "2026-08-20",
    summary:
      "Own fleet availability across the portfolio: preventive maintenance planning, workshop operations, spares holding and operator competence records.",
    responsibilities: [
      "Plan and enforce preventive maintenance schedules across the owned fleet",
      "Manage workshop operations, technicians and repair prioritisation",
      "Control critical spares holding against fleet utilisation",
      "Maintain plant inspection, certification and operator competence records",
      "Support mobilisation and demobilisation of plant to project sites",
    ],
    requirements: [
      "Diploma or degree in Mechanical/Automobile Engineering",
      "Eight years with earthmoving and paving plant maintenance",
      "Familiar with plant inspection and lifting equipment certification",
      "Practical fleet utilisation and cost reporting",
    ],
    preferred: [
      "Manufacturer service training on major earthmoving brands",
      "Experience supporting remote-site operations",
    ],
    isPlaceholder: true,
  },
  {
    slug: "graduate-civil-engineer",
    title: "Graduate Civil Engineer",
    department: "Project Delivery",
    location: "Multiple project sites",
    employmentType: "Graduate",
    experience: "0–1 years",
    postedAt: "2026-05-30",
    closesAt: "2026-09-30",
    summary:
      "Two-year structured graduate programme with site placement from the first month and rotation across at least two project types.",
    responsibilities: [
      "Support setting out, survey control and daily site records",
      "Assist with quality inspections, test records and material tracking",
      "Prepare progress reports and as-built information under supervision",
      "Participate in safety briefings, inspections and method statement reviews",
    ],
    requirements: [
      "B.E. Civil Engineering completed or expected this year",
      "Willingness to be based on site, including remote locations",
      "Working knowledge of AutoCAD and survey principles",
      "Clear written English and Nepali communication",
    ],
    preferred: ["Site internship experience", "Familiarity with survey instruments"],
    isPlaceholder: true,
  },
  {
    slug: "engineering-internship",
    title: "Engineering Internship (3–6 months)",
    department: "Engineering & Design Coordination",
    location: "Kathmandu and project sites",
    employmentType: "Internship",
    experience: "Current student",
    postedAt: "2026-05-15",
    closesAt: "2026-10-31",
    summary:
      "Structured internship for engineering students, combining design coordination office work with supervised site exposure.",
    responsibilities: [
      "Support drawing register and document control tasks",
      "Assist with quantity take-off and technical submission preparation",
      "Attend site visits with the engineering team",
      "Produce a written project report at the end of the placement",
    ],
    requirements: [
      "Enrolled in a civil or structural engineering programme",
      "Available for a minimum three-month continuous placement",
      "Basic AutoCAD and spreadsheet capability",
    ],
    preferred: ["Interest in structures or geotechnics", "Previous site visit experience"],
    isPlaceholder: true,
  },
];

export const jobsBySlug = new Map(jobPostings.map((j) => [j.slug, j]));

export const equalOpportunityStatement =
  "Ugratara Infrastructure recruits on capability and conduct. We do not discriminate on the basis of gender, caste, ethnicity, religion, disability, marital status or age, and we actively encourage applications from women engineers and from candidates in the districts where our projects are located. Reasonable adjustments are available at every stage of the recruitment process — tell us what you need and we will arrange it.";
