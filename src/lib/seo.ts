import type { Metadata } from "next";
import { site } from "@/content/site";
import { offices } from "@/content/site";
import {
  brandAliases,
  geoTarget,
  knowsAbout,
  primaryKeywords,
  serviceAreas,
  servedCities,
  type FaqEntry,
} from "@/content/seo";
import { services } from "@/content/services";

const baseUrl = site.url.replace(/\/$/, "");

export function absoluteUrl(path = "/"): string {
  return `${baseUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Stable node identifiers so every page can reference the same entities. */
export const nodeId = {
  organization: absoluteUrl("/#organization"),
  website: absoluteUrl("/#website"),
  localBusiness: absoluteUrl("/#localbusiness"),
  logo: absoluteUrl("/#logo"),
  page: (path: string) => `${absoluteUrl(path)}#webpage`,
  breadcrumb: (path: string) => `${absoluteUrl(path)}#breadcrumb`,
} as const;

interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  keywords?: readonly string[];
  /** Set for article pages so Open Graph type is correct. */
  type?: "website" | "article";
  publishedTime?: string;
  imageAlt?: string;
  noIndex?: boolean;
  /**
   * Bypass the `%s | Ugratara Infrastructure` template. Use only where the
   * title already contains the brand and appending it again would push the
   * keyword past the point Google truncates the SERP line.
   */
  absoluteTitle?: boolean;
}

/**
 * Single source of page metadata. Every route calls this so that canonical URLs,
 * Open Graph and Twitter cards can never drift apart.
 */
export function pageMetadata({
  title,
  description,
  path,
  keywords,
  type = "website",
  publishedTime,
  imageAlt,
  noIndex,
  absoluteTitle,
}: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: keywords ? [...keywords] : undefined,
    alternates: {
      canonical: url,
      languages: {
        // Nepali routes are prepared but not yet published — see docs/I18N.md.
        // `en` is listed alongside `en-NP` so the page is also the designated
        // result for English queries made outside Nepal.
        en: url,
        "en-NP": url,
        "x-default": url,
      },
    },
    robots: noIndex
      ? { index: false, follow: false, googleBot: { index: false, follow: false } }
      : {
          index: true,
          follow: true,
          // Without these, Google may truncate the snippet or refuse a large
          // thumbnail, both of which cost click-through at the same position.
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: site.name,
      locale: site.locale,
      publishedTime,
      images: [
        {
          url: absoluteUrl("/opengraph-image"),
          width: 1200,
          height: 630,
          alt: imageAlt ?? `${site.name} — ${title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteUrl("/opengraph-image")],
    },
  };
}

// ---------------------------------------------------------------------------
// Structured data
// ---------------------------------------------------------------------------

const hq = offices.find((o) => o.type === "headquarters") ?? offices[0];

/** See `site.verifiedContactDetails` — gates every location and contact claim. */
const contactVerified = site.verifiedContactDetails;

/**
 * `areaServed` as an explicit place list rather than a single "Nepal" string.
 * A national query resolves against the Country node; a city query
 * ("construction company in Pokhara") resolves against the City nodes. One
 * generic string serves the first and misses the second entirely.
 */
function areaServedNodes() {
  return [
    { "@type": "Country", name: "Nepal" },
    ...serviceAreas.map((area) => ({
      "@type": "AdministrativeArea",
      name: area.province,
      containedInPlace: { "@type": "Country", name: "Nepal" },
    })),
    ...servedCities.map((city) => ({
      "@type": "City",
      name: city,
      containedInPlace: { "@type": "Country", name: "Nepal" },
    })),
  ];
}

/**
 * The full service catalogue as offers. This is what lets a search engine
 * answer "does this company build bridges" without parsing prose, and it links
 * every service page back to the organisation entity.
 */
function offerCatalog() {
  return {
    "@type": "OfferCatalog",
    name: `${site.name} — construction and infrastructure services in Nepal`,
    itemListElement: services.map((service, index) => ({
      "@type": "Offer",
      position: index + 1,
      itemOffered: {
        "@type": "Service",
        name: service.title,
        description: service.short,
        url: absoluteUrl(`/services/${service.slug}`),
        serviceType: service.title,
        provider: { "@id": nodeId.organization },
        areaServed: { "@type": "Country", name: "Nepal" },
      },
    })),
  };
}

function postalAddress() {
  return {
    "@type": "PostalAddress",
    streetAddress: hq.addressLines.join(", "),
    addressLocality: hq.city,
    addressRegion: "Bagmati Province",
    addressCountry: "NP",
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": nodeId.organization,
    name: site.name,
    legalName: site.legalName,
    // Resolves mis-spelled and transliterated brand queries — notably
    // "Ugrathara Infrastructure" — to this entity instead of to nothing.
    alternateName: [...brandAliases],
    url: absoluteUrl("/"),
    logo: {
      "@type": "ImageObject",
      "@id": nodeId.logo,
      url: absoluteUrl("/icon.svg"),
      contentUrl: absoluteUrl("/icon.svg"),
      caption: site.name,
    },
    image: { "@id": nodeId.logo },
    description: site.description,
    slogan: site.tagline,
    keywords: primaryKeywords.join(", "),
    knowsAbout: [...knowsAbout],
    knowsLanguage: ["en", "ne"],
    areaServed: areaServedNodes(),
    hasOfferCatalog: offerCatalog(),
    // ISIC Rev.4 4100 — construction of buildings and civil engineering works.
    isicV4: "4100",
    foundingDate: contactVerified ? site.founded : undefined,
    foundingLocation: contactVerified
      ? { "@type": "Place", name: `${hq.city}, ${hq.country}` }
      : undefined,
    address: contactVerified ? postalAddress() : undefined,
    telephone: contactVerified ? site.contact.phone : undefined,
    email: contactVerified ? site.contact.generalEmail : undefined,
    contactPoint: contactVerified
      ? [
          {
            "@type": "ContactPoint",
            telephone: site.contact.phone,
            contactType: "sales",
            email: site.contact.projectsEmail,
            areaServed: "NP",
            availableLanguage: ["en", "ne"],
          },
          {
            "@type": "ContactPoint",
            telephone: site.contact.phone,
            contactType: "human resources",
            email: site.contact.careersEmail,
            areaServed: "NP",
            availableLanguage: ["en", "ne"],
          },
          {
            "@type": "ContactPoint",
            telephone: site.contact.phone,
            contactType: "customer support",
            email: site.contact.supplierEmail,
            areaServed: "NP",
            availableLanguage: ["en", "ne"],
          },
        ]
      : undefined,
    sameAs: contactVerified ? site.social.map((s) => s.href) : undefined,
  };
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    "@id": nodeId.localBusiness,
    name: site.name,
    legalName: site.legalName,
    alternateName: [...brandAliases],
    description: site.description,
    image: absoluteUrl("/opengraph-image"),
    logo: absoluteUrl("/icon.svg"),
    url: absoluteUrl("/"),
    telephone: site.contact.phone,
    email: site.contact.generalEmail,
    priceRange: "$$$$",
    currenciesAccepted: "NPR",
    address: postalAddress(),
    geo: hq.geo
      ? { "@type": "GeoCoordinates", latitude: hq.geo.lat, longitude: hq.geo.lng }
      : undefined,
    areaServed: areaServedNodes(),
    hasOfferCatalog: offerCatalog(),
    knowsAbout: [...knowsAbout],
    parentOrganization: { "@id": nodeId.organization },
    sameAs: site.social.map((s) => s.href),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00",
      },
    ],
  };
}

/**
 * A `GeneralContractor` node for each office. Multi-location markup is what
 * lets a regional query ("construction company in Pokhara") resolve to the
 * office that serves it rather than to the head office.
 */
export function officeSchemas() {
  return offices.map((office) => ({
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    "@id": absoluteUrl(`/contact#${office.city.toLowerCase()}`),
    name: `${site.name} — ${office.name}`,
    parentOrganization: { "@id": nodeId.organization },
    url: absoluteUrl("/contact"),
    telephone: office.phone,
    email: office.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: office.addressLines.join(", "),
      addressLocality: office.city,
      addressCountry: "NP",
    },
    geo: office.geo
      ? { "@type": "GeoCoordinates", latitude: office.geo.lat, longitude: office.geo.lng }
      : undefined,
    areaServed: { "@type": "Country", name: "Nepal" },
  }));
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": nodeId.website,
    url: absoluteUrl("/"),
    name: site.name,
    alternateName: [...brandAliases],
    description: site.description,
    publisher: { "@id": nodeId.organization },
    inLanguage: "en-NP",
  };
}

/**
 * The per-page node that ties the URL to the site, the organisation and its
 * breadcrumb trail. Without it each page is an orphan document; with it, page
 * authority is attributed to the brand entity.
 */
export function webPageSchema(input: {
  path: string;
  name: string;
  description: string;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage" | "ProfilePage";
  datePublished?: string;
  dateModified?: string;
}) {
  const url = absoluteUrl(input.path);
  return {
    "@context": "https://schema.org",
    "@type": input.type ?? "WebPage",
    "@id": nodeId.page(input.path),
    url,
    name: input.name,
    description: input.description,
    isPartOf: { "@id": nodeId.website },
    about: { "@id": nodeId.organization },
    primaryImageOfPage: { "@type": "ImageObject", url: absoluteUrl("/opengraph-image") },
    breadcrumb: { "@id": nodeId.breadcrumb(input.path) },
    datePublished: input.datePublished,
    dateModified: input.dateModified,
    inLanguage: "en-NP",
  };
}

export function breadcrumbSchema(items: { name: string; href: string }[]) {
  const last = items[items.length - 1];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": last ? nodeId.breadcrumb(last.href) : undefined,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.href),
    })),
  };
}

/**
 * Index pages describe a set, not a single thing. `ItemList` is what makes the
 * set legible — it is the difference between "a page mentioning ten services"
 * and "the canonical list of this company's ten services".
 */
export function itemListSchema(input: {
  name: string;
  description?: string;
  items: { name: string; href: string; description?: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: input.name,
    description: input.description,
    numberOfItems: input.items.length,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    itemListElement: input.items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      description: item.description,
      url: absoluteUrl(item.href),
    })),
  };
}

/**
 * `FAQPage` markup. Google restricted the FAQ *rich result* to authoritative
 * health and government sites, so this is not here for star-style SERP
 * decoration — it is here because AI Overviews, Bing and assistant search read
 * question/answer pairs directly, and it is the cheapest way to be the quoted
 * source for "what does <company> do".
 */
export function faqSchema(entries: FaqEntry[], path = "/") {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${absoluteUrl(path)}#faq`,
    mainEntity: entries.map((entry) => ({
      "@type": "Question",
      name: entry.question,
      acceptedAnswer: { "@type": "Answer", text: entry.answer },
    })),
  };
}

export function serviceSchema(input: {
  name: string;
  description: string;
  path: string;
  areaServed?: string;
  offers?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(input.path)}#service`,
    serviceType: input.name,
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    provider: { "@id": nodeId.organization },
    areaServed: input.areaServed
      ? { "@type": "Country", name: input.areaServed }
      : areaServedNodes(),
    hasOfferCatalog: input.offers?.length
      ? {
          "@type": "OfferCatalog",
          name: `${input.name} — capabilities`,
          itemListElement: input.offers.map((offer, index) => ({
            "@type": "Offer",
            position: index + 1,
            itemOffered: { "@type": "Service", name: offer },
          })),
        }
      : undefined,
  };
}

export function articleSchema(input: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  author: string;
  keywords?: readonly string[];
  section?: string;
  wordCount?: number;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${absoluteUrl(input.path)}#article`,
    headline: input.headline,
    description: input.description,
    datePublished: input.datePublished,
    dateModified: input.datePublished,
    author: {
      "@type": "Person",
      name: input.author,
      worksFor: { "@id": nodeId.organization },
    },
    publisher: { "@id": nodeId.organization },
    mainEntityOfPage: { "@id": nodeId.page(input.path) },
    image: absoluteUrl("/opengraph-image"),
    articleSection: input.section,
    keywords: input.keywords?.length ? [...input.keywords].join(", ") : undefined,
    wordCount: input.wordCount,
    inLanguage: "en-NP",
    isAccessibleForFree: true,
  };
}

export function jobPostingSchema(input: {
  title: string;
  description: string;
  datePosted: string;
  validThrough: string;
  employmentType: string;
  location: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: input.title,
    description: input.description,
    datePosted: input.datePosted,
    validThrough: input.validThrough,
    employmentType: input.employmentType.toUpperCase().replace("-", "_"),
    industry: "Construction and Infrastructure",
    hiringOrganization: { "@id": nodeId.organization },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: input.location,
        addressCountry: "NP",
      },
    },
    applicantLocationRequirements: { "@type": "Country", name: "Nepal" },
    directApply: true,
  };
}

/**
 * Project case studies are creative works describing a completed asset. There is
 * no `Project` type in schema.org, so `CreativeWork` with `about` is the valid
 * representation — it does not risk a structured-data penalty for misuse.
 */
export function projectSchema(input: {
  name: string;
  description: string;
  path: string;
  year: number;
  location: string;
  sector?: string;
  keywords?: readonly string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${absoluteUrl(input.path)}#project`,
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    dateCreated: String(input.year),
    creator: { "@id": nodeId.organization },
    provider: { "@id": nodeId.organization },
    contentLocation: {
      "@type": "Place",
      name: input.location,
      address: { "@type": "PostalAddress", addressLocality: input.location, addressCountry: "NP" },
    },
    about: input.sector,
    keywords: input.keywords?.length ? [...input.keywords].join(", ") : undefined,
    inLanguage: "en-NP",
  };
}

export function personSchema(input: {
  name: string;
  role: string;
  path: string;
  description?: string;
  qualifications?: string[];
  expertise?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: input.name,
    jobTitle: input.role,
    description: input.description,
    worksFor: { "@id": nodeId.organization },
    url: absoluteUrl(input.path),
    hasCredential: input.qualifications?.length ? input.qualifications : undefined,
    knowsAbout: input.expertise?.length ? input.expertise : undefined,
  };
}

/**
 * Geo meta tags. Legacy, but still parsed by several regional directories and
 * aggregators that feed Nepali local-business listings.
 */
export const geoMeta = {
  "geo.region": geoTarget.region,
  "geo.placename": geoTarget.placename,
  "geo.position": geoTarget.position,
  ICBM: geoTarget.icbm,
} as const;
