import type { TeamMember } from "./types";

/**
 * LEADERSHIP — SAMPLE PROFILES.
 * Replace names, photographs, qualifications and memberships with verified
 * personnel data. Do not publish a profile without that person's consent.
 */

export const team: TeamMember[] = [
  {
    slug: "managing-director",
    name: "[Sample] Managing Director",
    role: "Managing Director",
    discipline: "Civil Engineering",
    experienceYears: 24,
    bio: [
      "Responsible for company strategy, major bid approval and overall delivery performance. Career built in heavy civil construction, with direct site accountability on highway, bridge and hydropower packages before moving into executive management.",
      "Chairs the monthly board review of programme, cost, safety and risk across the active portfolio.",
    ],
    qualifications: [
      "[Sample] M.Sc. Structural Engineering",
      "[Sample] B.E. Civil Engineering",
      "[Sample] Registered Professional Engineer",
    ],
    expertise: [
      "Heavy civil delivery",
      "Contract strategy and risk allocation",
      "Joint-venture structuring",
      "Public procurement",
    ],
    memberships: ["[Sample] Nepal Engineers' Association", "[Sample] Society of Consulting Engineers"],
    portrait: {
      alt: "Portrait of the Managing Director",
      direction: "Environmental portrait on site or in the project office. Natural light, PPE if on site.",
      variant: "survey",
    },
    isPlaceholder: true,
  },
  {
    slug: "director-engineering",
    name: "[Sample] Director, Engineering",
    role: "Director — Engineering & Design Coordination",
    discipline: "Structural Engineering",
    experienceYears: 19,
    bio: [
      "Leads design review, temporary works approval and constructability assessment across all projects. Holds final technical authority on structural submissions and temporary works certificates.",
      "Introduced the company's independent temporary works checking process and its safety-in-design review procedure.",
    ],
    qualifications: [
      "[Sample] M.Sc. Structural Engineering",
      "[Sample] Chartered Engineer",
      "[Sample] Temporary Works Coordinator training",
    ],
    expertise: [
      "Bridge and heavy structures",
      "Temporary works and falsework",
      "Seismic design and retrofit",
      "BIM coordination",
    ],
    memberships: ["[Sample] Nepal Engineers' Association"],
    portrait: {
      alt: "Portrait of the Director of Engineering",
      direction: "Portrait at a drawing table or on site reviewing structural work.",
      variant: "survey",
    },
    isPlaceholder: true,
  },
  {
    slug: "director-operations",
    name: "[Sample] Director, Operations",
    role: "Director — Project Delivery",
    discipline: "Construction Management",
    experienceYears: 21,
    bio: [
      "Accountable for site execution across the active portfolio, including project manager appointments, resource allocation and programme recovery where required.",
      "Career includes delivery of highway corridor, urban infrastructure and remote-site energy packages.",
    ],
    qualifications: ["[Sample] B.E. Civil Engineering", "[Sample] PMP Certification"],
    expertise: [
      "Programme and resource planning",
      "Remote-site logistics",
      "Subcontract management",
      "Programme recovery",
    ],
    memberships: ["[Sample] Project Management Institute"],
    portrait: {
      alt: "Portrait of the Director of Operations",
      direction: "Portrait on an active site, hard hat and hi-vis, mid-conversation.",
      variant: "highway",
    },
    isPlaceholder: true,
  },
  {
    slug: "head-hseq",
    name: "[Sample] Head of HSEQ",
    role: "Head of Health, Safety, Environment & Quality",
    discipline: "HSEQ Management",
    experienceYears: 16,
    bio: [
      "Independent reporting line to the executive for all safety, quality and environmental performance. Owns the integrated management system, the audit programme and incident investigation.",
      "Has authority to stop work on any site without prior approval.",
    ],
    qualifications: [
      "[Sample] NEBOSH International General Certificate",
      "[Sample] Lead Auditor — ISO 45001",
      "[Sample] B.E. Civil Engineering",
    ],
    expertise: [
      "Safety management systems",
      "Incident investigation and root-cause analysis",
      "Environmental compliance",
      "Quality assurance auditing",
    ],
    memberships: ["[Sample] Institution of Occupational Safety and Health"],
    portrait: {
      alt: "Portrait of the Head of HSEQ",
      direction: "Portrait during a site safety inspection, clipboard or tablet in hand.",
      variant: "industrial",
    },
    isPlaceholder: true,
  },
  {
    slug: "head-procurement",
    name: "[Sample] Head of Procurement & Plant",
    role: "Head of Procurement, Plant & Logistics",
    discipline: "Supply Chain",
    experienceYears: 17,
    bio: [
      "Manages vendor prequalification, framework agreements, plant fleet utilisation and maintenance, and site logistics planning for remote projects.",
      "Owns the material traceability process from mill certificate through to the completed structure.",
    ],
    qualifications: ["[Sample] MBA Supply Chain Management", "[Sample] B.E. Mechanical Engineering"],
    expertise: [
      "Vendor prequalification",
      "Fleet management and maintenance planning",
      "Import and customs coordination",
      "Framework contracting",
    ],
    memberships: ["[Sample] Chartered Institute of Procurement & Supply"],
    portrait: {
      alt: "Portrait of the Head of Procurement and Plant",
      direction: "Portrait in the plant yard or stores, equipment in the background.",
      variant: "earthwork",
    },
    isPlaceholder: true,
  },
  {
    slug: "commercial-director",
    name: "[Sample] Commercial Director",
    role: "Commercial Director",
    discipline: "Quantity Surveying",
    experienceYears: 18,
    bio: [
      "Responsible for cost planning, valuation, change control and contract administration across all projects, and for the monthly cost and cash-flow report issued to the board.",
      "Leads tender pricing and the commercial review of contract terms before bid submission.",
    ],
    qualifications: ["[Sample] B.Sc. Quantity Surveying", "[Sample] Chartered Quantity Surveyor"],
    expertise: [
      "Cost planning and control",
      "Contract administration",
      "Claims avoidance and resolution",
      "Tender pricing",
    ],
    memberships: ["[Sample] Royal Institution of Chartered Surveyors"],
    portrait: {
      alt: "Portrait of the Commercial Director",
      direction: "Office portrait, working environment visible, no studio backdrop.",
      variant: "urban",
    },
    isPlaceholder: true,
  },
];

export const teamBySlug = new Map(team.map((t) => [t.slug, t]));
