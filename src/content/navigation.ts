/**
 * Navigation model. Mirrors the `navigation` singleton in the CMS so editors can
 * reorder items, add mega-menu columns and change the header CTA without a deploy.
 */

export interface NavLink {
  label: string;
  href: string;
  description?: string;
}

export interface NavColumn {
  heading: string;
  links: NavLink[];
}

export interface NavItem {
  label: string;
  href: string;
  /** Presence of `mega` switches the desktop item to a mega-menu trigger. */
  mega?: {
    intro: { title: string; body: string; ctaLabel: string; ctaHref: string };
    columns: NavColumn[];
  };
}

export const primaryNav: NavItem[] = [
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    mega: {
      intro: {
        title: "Integrated delivery, one accountable team",
        body: "Engineering, procurement, construction and project management coordinated under a single contract structure.",
        ctaLabel: "All services",
        ctaHref: "/services",
      },
      columns: [
        {
          heading: "Construction",
          links: [
            {
              label: "Building Construction",
              href: "/services/building-construction",
              description: "Commercial, institutional and residential structures",
            },
            {
              label: "Industrial Construction",
              href: "/services/industrial-construction",
              description: "Plants, warehousing and process facilities",
            },
            {
              label: "Water & Urban Infrastructure",
              href: "/services/water-and-urban-infrastructure",
              description: "Supply, drainage and public realm works",
            },
          ],
        },
        {
          heading: "Infrastructure",
          links: [
            {
              label: "Roads & Highways",
              href: "/services/roads-and-highways",
              description: "Corridor earthworks, pavement and drainage",
            },
            {
              label: "Bridges & Civil Structures",
              href: "/services/bridges-and-civil-structures",
              description: "RCC, steel composite and retaining structures",
            },
            {
              label: "Hydropower & Energy",
              href: "/services/hydropower-and-energy",
              description: "Headworks, waterways and powerhouse civils",
            },
          ],
        },
        {
          heading: "Engineering & Management",
          links: [
            {
              label: "Engineering & Design Coordination",
              href: "/services/engineering-and-design-coordination",
              description: "Design review, temporary works, constructability",
            },
            {
              label: "Procurement",
              href: "/services/procurement",
              description: "Vendor prequalification and material control",
            },
            {
              label: "Project Management",
              href: "/services/project-management",
              description: "Programme, cost and interface control",
            },
            {
              label: "Maintenance & Rehabilitation",
              href: "/services/maintenance-and-rehabilitation",
              description: "Structural repair and asset renewal",
            },
          ],
        },
      ],
    },
  },
  {
    label: "Sectors",
    href: "/sectors",
    mega: {
      intro: {
        title: "Sector knowledge, applied on site",
        body: "Each sector carries its own approvals, tolerances and site constraints. Our teams are organised around them.",
        ctaLabel: "All sectors",
        ctaHref: "/sectors",
      },
      columns: [
        {
          heading: "Built environment",
          links: [
            { label: "Commercial", href: "/sectors/commercial" },
            { label: "Residential", href: "/sectors/residential" },
            { label: "Urban Development", href: "/sectors/urban-development" },
          ],
        },
        {
          heading: "Networks & energy",
          links: [
            { label: "Transportation", href: "/sectors/transportation" },
            { label: "Energy", href: "/sectors/energy" },
            { label: "Industrial", href: "/sectors/industrial" },
          ],
        },
        {
          heading: "Public infrastructure",
          links: [
            {
              label: "Government & Public Infrastructure",
              href: "/sectors/government-public-infrastructure",
            },
            {
              label: "Water & Environmental Infrastructure",
              href: "/sectors/water-environmental-infrastructure",
            },
          ],
        },
      ],
    },
  },
  {
    label: "Projects",
    href: "/projects",
    mega: {
      intro: {
        title: "Delivery record",
        body: "Filter the portfolio by sector, status, service, location and project scale.",
        ctaLabel: "Open the portfolio",
        ctaHref: "/projects",
      },
      columns: [
        {
          heading: "By status",
          links: [
            { label: "Completed", href: "/projects?status=completed" },
            { label: "Ongoing", href: "/projects?status=ongoing" },
            { label: "Upcoming", href: "/projects?status=upcoming" },
          ],
        },
        {
          heading: "By sector",
          links: [
            { label: "Transportation", href: "/projects?sector=transportation" },
            { label: "Energy", href: "/projects?sector=energy" },
            { label: "Commercial", href: "/projects?sector=commercial" },
            {
              label: "Public infrastructure",
              href: "/projects?sector=government-public-infrastructure",
            },
          ],
        },
        {
          heading: "Capability",
          links: [
            { label: "Equipment & Capabilities", href: "/equipment" },
            { label: "Leadership & Team", href: "/leadership" },
            { label: "Safety & Quality", href: "/safety-quality" },
          ],
        },
      ],
    },
  },
  { label: "Safety & Quality", href: "/safety-quality" },
  { label: "Sustainability", href: "/sustainability" },
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export const headerCta = { label: "Discuss a Project", href: "/contact#project-inquiry" };

export const footerNav: NavColumn[] = [
  {
    heading: "Services",
    links: [
      { label: "Building Construction", href: "/services/building-construction" },
      { label: "Roads & Highways", href: "/services/roads-and-highways" },
      { label: "Bridges & Civil Structures", href: "/services/bridges-and-civil-structures" },
      { label: "Hydropower & Energy", href: "/services/hydropower-and-energy" },
      { label: "Industrial Construction", href: "/services/industrial-construction" },
      { label: "Project Management", href: "/services/project-management" },
    ],
  },
  {
    heading: "Sectors",
    links: [
      { label: "Commercial", href: "/sectors/commercial" },
      { label: "Transportation", href: "/sectors/transportation" },
      { label: "Energy", href: "/sectors/energy" },
      {
        label: "Government & Public",
        href: "/sectors/government-public-infrastructure",
      },
      {
        label: "Water & Environmental",
        href: "/sectors/water-environmental-infrastructure",
      },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Leadership & Team", href: "/leadership" },
      { label: "Equipment & Capabilities", href: "/equipment" },
      { label: "Safety, Quality & Environment", href: "/safety-quality" },
      { label: "Sustainability", href: "/sustainability" },
      { label: "News & Insights", href: "/insights" },
    ],
  },
  {
    heading: "Work with us",
    links: [
      { label: "Careers", href: "/careers" },
      { label: "Open Positions", href: "/careers#positions" },
      { label: "Supplier Registration", href: "/contact#supplier" },
      { label: "Project Inquiry", href: "/contact#project-inquiry" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export const legalNav: NavLink[] = [
  { label: "Privacy Policy", href: "/legal/privacy" },
  { label: "Terms of Use", href: "/legal/terms" },
  { label: "Cookie Policy", href: "/legal/cookies" },
  { label: "Sitemap", href: "/sitemap" },
];
