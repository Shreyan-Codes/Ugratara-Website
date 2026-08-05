import type { Metadata } from "next";

import { LegalDocument, type LegalSection } from "@/components/legal/LegalDocument";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Ugratara Infrastructure intends to collect, use, protect and retain personal information submitted through this website.",
  path: "/legal/privacy",
});

const sections: LegalSection[] = [
  {
    id: "scope",
    title: "Who this policy covers",
    blocks: [
      {
        type: "paragraph",
        content:
          "This policy applies to people who visit this website, make a project or general enquiry, register as a supplier, apply for work, or otherwise provide personal information through the website.",
      },
      {
        type: "paragraph",
        content: `${site.legalName} is intended to act as the organisation responsible for that information. The registered office, company registration number and named privacy contact must be verified before this policy is published.`,
      },
      {
        type: "notice",
        title: "Placeholder — controller details",
        content:
          "Insert the verified registered address, company number and person or role authorised to receive privacy requests.",
      },
    ],
  },
  {
    id: "information-we-collect",
    title: "Information we collect",
    blocks: [
      {
        type: "paragraph",
        content:
          "We collect information you choose to provide, together with limited technical information needed to operate and protect the website.",
      },
      {
        type: "list",
        items: [
          "Contact details, including your name, organisation, job title, email address and phone number.",
          "Project information, including location, service requirements, anticipated programme, budget range and documents you attach.",
          "Supplier information, including registration details, supply categories and capability statements.",
          "Career application information, including qualifications, experience, covering notes and an uploaded CV.",
          "Technical records such as submission time, network address, browser information, consent choice and security logs.",
          "Analytics information only where an analytics service is configured and you have accepted analytics in the consent banner.",
        ],
      },
    ],
  },
  {
    id: "how-we-use-information",
    title: "How we use information",
    blocks: [
      {
        type: "list",
        items: [
          "Assess and respond to project, commercial and general enquiries.",
          "Evaluate supplier registrations and manage prequalification activity.",
          "Review applications, communicate about roles and administer recruitment.",
          "Maintain a record of correspondence, instructions and consent.",
          "Protect the website against spam, misuse, fraud and security incidents.",
          "Understand website performance and improve content where optional analytics consent has been given.",
          "Meet contractual, regulatory, audit and legal obligations that apply to the company.",
        ],
      },
      {
        type: "paragraph",
        content:
          "The basis for each use may be your consent, steps requested before entering a contract, performance of a contract, the company's legitimate administrative and security needs, or a legal obligation. Counsel must confirm the final basis used for each processing activity.",
      },
    ],
  },
  {
    id: "sharing",
    title: "When information is shared",
    blocks: [
      {
        type: "paragraph",
        content:
          "Access should be limited to authorised staff and advisers who need the information for the purpose described above. We may also use vetted providers for website hosting, email delivery, database storage, security, file storage and consented analytics.",
      },
      {
        type: "list",
        items: [
          "Project and commercial teams handling an enquiry or tender.",
          "Procurement teams handling supplier registration or due diligence.",
          "Human-resources and hiring managers handling an application.",
          "Professional advisers, auditors, insurers or public authorities where disclosure is required or properly authorised.",
          "Technology providers operating under documented instructions and appropriate confidentiality controls.",
        ],
      },
      {
        type: "notice",
        title: "Placeholder — processor register",
        content:
          "List the production hosting, email, database, file-storage, anti-spam and analytics providers, including the country in which each provider processes data.",
      },
    ],
  },
  {
    id: "international-transfers",
    title: "Processing outside Nepal",
    blocks: [
      {
        type: "paragraph",
        content:
          "Some technology providers may process information outside Nepal. Before production launch, the company must identify those locations, assess the safeguards available and describe any transfer mechanism or contractual protection required by applicable law.",
      },
    ],
  },
  {
    id: "retention",
    title: "How long information is kept",
    blocks: [
      {
        type: "paragraph",
        content:
          "Information should be retained only for as long as it is reasonably needed for the purpose for which it was collected, to establish or defend legal rights, and to meet record-keeping obligations. It should then be securely deleted or anonymised.",
      },
      {
        type: "notice",
        title: "Placeholder — retention schedule",
        content:
          "Management and legal counsel must approve specific periods for enquiries, unsuccessful and successful job applications, supplier records, tender documents, consent records, security logs and analytics data.",
      },
    ],
  },
  {
    id: "security",
    title: "How information is protected",
    blocks: [
      {
        type: "paragraph",
        content:
          "The website is designed to use encrypted transport, server-side validation, access controls, spam protection and rate limiting. Production systems should also use least-privilege access, service-provider review, secure backups, monitoring and an incident-response process.",
      },
      {
        type: "paragraph",
        content:
          "No internet service can guarantee absolute security. Do not submit sensitive personal records, payment-card details or confidential project documents unless the company has confirmed an approved transfer method.",
      },
    ],
  },
  {
    id: "your-choices",
    title: "Your choices and requests",
    blocks: [
      {
        type: "paragraph",
        content:
          "Subject to applicable law, you may ask what information the company holds about you, request correction, withdraw consent, object to a use, or ask for deletion or restriction. The company may need to verify your identity before acting and may retain records where the law requires it.",
      },
      {
        type: "paragraph",
        content: `Send a privacy request to ${site.contact.generalEmail}. This address and the response procedure are placeholders until the company appoints and verifies its privacy contact.`,
      },
    ],
  },
  {
    id: "updates",
    title: "Policy updates and complaints",
    blocks: [
      {
        type: "paragraph",
        content:
          "We may update this policy when the website, service providers or legal requirements change. The current version and revision date will be published on this page.",
      },
      {
        type: "paragraph",
        content:
          "Concerns should first be sent to the verified privacy contact. The final policy must also identify any regulator, authority or formal complaint route that applies to the company and the people whose information it handles.",
      },
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalDocument
      eyebrow="Legal"
      title="Privacy policy"
      lead="A plain-language account of the personal information this website handles and the controls intended to protect it."
      path="/legal/privacy"
      lastUpdated="4 August 2026"
      sections={sections}
    />
  );
}
