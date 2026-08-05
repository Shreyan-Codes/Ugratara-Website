import type { Metadata } from "next";

import { LegalDocument, type LegalSection } from "@/components/legal/LegalDocument";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Use",
  description: "Draft terms governing access to and use of the Ugratara Infrastructure website.",
  path: "/legal/terms",
});

const sections: LegalSection[] = [
  {
    id: "acceptance",
    title: "Using this website",
    blocks: [
      {
        type: "paragraph",
        content:
          "These terms are intended to apply when you browse or use this website. If you do not agree with the published terms, stop using the website. Separate contracts, tender conditions and confidentiality agreements take priority for the matters they cover.",
      },
      {
        type: "notice",
        title: "Template status",
        content:
          "These terms require approval by authorised management and qualified legal counsel before publication. They do not themselves create a signed construction, consultancy, employment or supply contract.",
      },
    ],
  },
  {
    id: "information-status",
    title: "Information, not a contractual offer",
    blocks: [
      {
        type: "paragraph",
        content:
          "Website content is provided for general information about the company's intended services and capabilities. It is not engineering advice, a tender, a quotation, a warranty, an offer of employment or a promise that the company will accept an enquiry.",
      },
      {
        type: "paragraph",
        content:
          "Project scope, availability, programme, price, technical responsibility and deliverables are agreed only in a written document signed by authorised representatives.",
      },
    ],
  },
  {
    id: "placeholder-content",
    title: "Sample and unverified content",
    blocks: [
      {
        type: "paragraph",
        content:
          "Draft project records, statistics, testimonials, certifications, office details, team profiles, job advertisements, photographs and downloads may be visibly marked as sample or placeholder content. They must not be treated as verified company claims.",
      },
      {
        type: "notice",
        title: "Pre-launch condition",
        content:
          "All placeholder records must be replaced, removed or formally verified before the production site is opened to the public.",
      },
    ],
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    blocks: [
      {
        type: "paragraph",
        content: "You must not use the website to:",
      },
      {
        type: "list",
        items: [
          "Break the law, infringe another person's rights or misrepresent your identity or authority.",
          "Introduce malicious code, probe security, bypass rate limits or interfere with the website or its hosting.",
          "Submit unlawful, harmful, deceptive or irrelevant material through a form or file upload.",
          "Harvest contact details, scrape the website at a disruptive rate or use content to build an unauthorised competing dataset.",
          "Send confidential third-party information unless you have authority and an approved method to do so.",
        ],
      },
    ],
  },
  {
    id: "intellectual-property",
    title: "Intellectual property",
    blocks: [
      {
        type: "paragraph",
        content:
          "Unless a page states otherwise, the website design, text, graphics, project materials, trade names and logos are intended to belong to or be licensed to the company. You may view and print reasonable extracts for your own internal, non-commercial assessment of the company.",
      },
      {
        type: "paragraph",
        content:
          "You may not republish, sell, remove attribution from, modify or commercially exploit website material without prior written permission. Client, consultant and supplier marks remain the property of their respective owners.",
      },
    ],
  },
  {
    id: "submissions",
    title: "Enquiries and uploaded files",
    blocks: [
      {
        type: "paragraph",
        content:
          "You are responsible for ensuring that information you submit is accurate, lawful and safe to receive. A website acknowledgement confirms receipt only; it does not confirm acceptance of a project, bid, supplier registration or application.",
      },
      {
        type: "paragraph",
        content:
          "Do not upload executable files, malicious content, original identity documents, payment-card information or material you are not authorised to share. File-type and size controls do not replace your own confidentiality review.",
      },
    ],
  },
  {
    id: "links-downloads",
    title: "Third-party links and downloads",
    blocks: [
      {
        type: "paragraph",
        content:
          "Links to maps, social platforms, analytics providers or other websites are provided for convenience. The company does not control third-party content or privacy practices. Files offered for download may be withdrawn or replaced without notice.",
      },
    ],
  },
  {
    id: "availability-liability",
    title: "Availability and responsibility",
    blocks: [
      {
        type: "paragraph",
        content:
          "The company may change, suspend or withdraw parts of the website for maintenance, security or operational reasons. It will take reasonable care with published information but cannot promise that every page will always be current, complete or available.",
      },
      {
        type: "paragraph",
        content:
          "Any exclusion or limitation of liability must be interpreted only to the extent permitted by applicable law. Nothing in these terms is intended to exclude responsibility that the law does not allow a party to exclude.",
      },
    ],
  },
  {
    id: "governing-law",
    title: "Governing law and contact",
    blocks: [
      {
        type: "notice",
        title: "Placeholder — legal jurisdiction",
        content:
          "Counsel must confirm the governing law, courts or dispute process, the company's registered address and whether any mandatory consumer or public-procurement rules affect these terms.",
      },
      {
        type: "paragraph",
        content: `Questions about these terms can be sent to ${site.contact.generalEmail}. The contact address is placeholder company data and must be verified before launch.`,
      },
    ],
  },
  {
    id: "changes",
    title: "Changes to these terms",
    blocks: [
      {
        type: "paragraph",
        content:
          "The current terms and revision date will be published on this page. Continued use after a revised version is published means the revised terms apply from that point, subject to any notice or consent the law requires.",
      },
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalDocument
      eyebrow="Legal"
      title="Terms of use"
      lead="The intended ground rules for using this website, submitting information and relying on published material."
      path="/legal/terms"
      lastUpdated="4 August 2026"
      sections={sections}
    />
  );
}
