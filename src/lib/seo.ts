import type { Metadata } from "next";
import { site } from "@/content/site";
import { offices } from "@/content/site";

const baseUrl = site.url.replace(/\/$/, "");

export function absoluteUrl(path = "/"): string {
  return `${baseUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  /** Set for article pages so Open Graph type is correct. */
  type?: "website" | "article";
  publishedTime?: string;
  imageAlt?: string;
  noIndex?: boolean;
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
}: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: url,
      languages: {
        // Nepali routes are prepared but not yet published — see docs/I18N.md.
        "en-NP": url,
        "x-default": url,
      },
    },
    robots: noIndex ? { index: false, follow: false } : undefined,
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

export function organizationSchema() {
  const verifiedOrganisationDetails = !site.showPlaceholderTags;

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": absoluteUrl("/#organization"),
    name: site.name,
    legalName: site.legalName,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/icon.svg"),
    description: site.description,
    foundingDate: verifiedOrganisationDetails ? site.founded : undefined,
    slogan: site.tagline,
    address: verifiedOrganisationDetails
      ? {
          "@type": "PostalAddress",
          streetAddress: hq.addressLines.join(", "),
          addressLocality: hq.city,
          addressCountry: hq.country,
        }
      : undefined,
    contactPoint: verifiedOrganisationDetails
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
          },
        ]
      : undefined,
    sameAs: verifiedOrganisationDetails ? site.social.map((s) => s.href) : undefined,
  };
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    "@id": absoluteUrl("/#localbusiness"),
    name: site.name,
    image: absoluteUrl("/opengraph-image"),
    url: absoluteUrl("/"),
    telephone: site.contact.phone,
    email: site.contact.generalEmail,
    priceRange: "$$$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: hq.addressLines.join(", "),
      addressLocality: hq.city,
      addressCountry: hq.country,
    },
    geo: hq.geo
      ? { "@type": "GeoCoordinates", latitude: hq.geo.lat, longitude: hq.geo.lng }
      : undefined,
    areaServed: { "@type": "Country", name: "Nepal" },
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

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absoluteUrl("/#website"),
    url: absoluteUrl("/"),
    name: site.name,
    publisher: { "@id": absoluteUrl("/#organization") },
    inLanguage: "en-NP",
  };
}

export function breadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.href),
    })),
  };
}

export function serviceSchema(input: {
  name: string;
  description: string;
  path: string;
  areaServed?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: input.name,
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    provider: { "@id": absoluteUrl("/#organization") },
    areaServed: { "@type": "Country", name: input.areaServed ?? "Nepal" },
  };
}

export function articleSchema(input: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  author: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.headline,
    description: input.description,
    datePublished: input.datePublished,
    dateModified: input.datePublished,
    author: { "@type": "Person", name: input.author },
    publisher: { "@id": absoluteUrl("/#organization") },
    mainEntityOfPage: { "@type": "WebPage", "@id": absoluteUrl(input.path) },
    image: absoluteUrl("/opengraph-image"),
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
    hiringOrganization: {
      "@type": "Organization",
      name: site.name,
      sameAs: absoluteUrl("/"),
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: input.location,
        addressCountry: "NP",
      },
    },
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
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    dateCreated: String(input.year),
    creator: { "@id": absoluteUrl("/#organization") },
    contentLocation: { "@type": "Place", name: input.location },
  };
}
