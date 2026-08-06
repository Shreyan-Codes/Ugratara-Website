import type { Metadata } from "next";

import { GeneralInquiryForm, SupplierForm } from "@/components/forms/ContactForms";
import { ProjectInquiryForm } from "@/components/forms/ProjectInquiryForm";
import { PageHero } from "@/components/sections/PageHero";
import { Icon } from "@/components/ui/Icon";
import { JsonLd, PlaceholderTag, SectionHeading } from "@/components/ui/Primitives";
import { EmailLink, PhoneLink } from "@/components/ui/TrackedLink";
import { offices, site } from "@/content/site";
import { brandKeywords, keywordClusters } from "@/content/seo";
import { breadcrumbSchema, officeSchemas, pageMetadata, webPageSchema } from "@/lib/seo";

const breadcrumbs = [
  { name: "Home", href: "/" },
  { name: "Contact", href: "/contact" },
];

export const metadata: Metadata = pageMetadata({
  title: "Contact & Project Enquiries in Nepal",
  description:
    "Contact Ugratara Infrastructure to discuss a construction or infrastructure project in Nepal, request a quotation for tender, or register as a supplier.",
  path: "/contact",
  keywords: [...keywordClusters.contact, ...brandKeywords],
});

const channels = [
  {
    icon: "engineering" as const,
    title: "Project or tender",
    body: "Share the scope, location, programme and documents needed for a technical or commercial review.",
    href: "#project-inquiry",
    label: "Open project enquiry",
  },
  {
    icon: "mail" as const,
    title: "General contact",
    body: "Use this route for company information, partnerships, media, community matters or an existing conversation.",
    href: "#general-inquiry",
    label: "Send a message",
  },
  {
    icon: "procurement" as const,
    title: "Supplier registration",
    body: "Introduce a material, plant, logistics or subcontract capability to the procurement team.",
    href: "#supplier",
    label: "Register capability",
  },
];

export default function ContactPage() {
  const schemas: object[] = [
    breadcrumbSchema(breadcrumbs),
    webPageSchema({
      path: "/contact",
      type: "ContactPage",
      name: "Contact & Project Enquiries in Nepal",
      description:
        "Contact Ugratara Infrastructure to discuss a construction or infrastructure project in Nepal, request a quotation for tender, or register as a supplier.",
    }),
  ];

  // Per-office location nodes are the signal that resolves a regional query to
  // the office serving it — withheld until the addresses are verified.
  if (site.verifiedContactDetails) schemas.push(...officeSchemas());

  return (
    <>
      <JsonLd data={schemas} />

      <PageHero
        eyebrow="Contact"
        title="Start with the right conversation."
        lead="Route your enquiry to the team that can act on it. Project briefs go to delivery and commercial review; supplier registrations go directly to procurement."
        breadcrumbs={breadcrumbs}
        meta={[
          { label: "General enquiries", value: site.contact.generalEmail },
          { label: "Project enquiries", value: site.contact.projectsEmail },
          { label: "Telephone", value: site.contact.phoneDisplay },
          { label: "Office hours", value: site.contact.hours },
        ]}
      >
        <PlaceholderTag label="Contact details pending verification" className="mt-8 w-fit" />
      </PageHero>

      <section className="border-b border-iron bg-ink">
        <div className="shell-wide py-10 lg:py-12">
          <ul className="grid gap-px border border-iron bg-iron lg:grid-cols-3">
            {channels.map((channel) => (
              <li key={channel.href} className="bg-ink">
                <a
                  href={channel.href}
                  className="group flex h-full flex-col p-7 transition-colors hover:bg-graphite lg:p-8"
                >
                  <Icon name={channel.icon} size={27} className="text-copper" strokeWidth={1.35} />
                  <h2 className="display-md mt-6 text-[1.35rem]">{channel.title}</h2>
                  <p className="prose-body mt-3 flex-1 text-[0.9375rem]">{channel.body}</p>
                  <span className="mt-7 inline-flex items-center gap-2.5 text-sm text-copper-soft">
                    {channel.label}
                    <Icon
                      name="arrow-down"
                      size={15}
                      className="transition-transform group-hover:translate-y-1"
                    />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section border-b border-iron bg-ink">
        <div className="shell-wide">
          <div className="flex flex-wrap items-end justify-between gap-7">
            <SectionHeading
              eyebrow="Locations"
              title="An operating network, not a single inbox."
              lead="Head office coordinates commercial and engineering support. Regional offices and the plant yard support active delivery closer to site."
            />
            <PlaceholderTag label="All office records require verification" className="w-fit" />
          </div>

          <div className="mt-14 grid gap-px border border-iron bg-iron md:grid-cols-2 xl:grid-cols-4">
            {offices.map((office) => {
              const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.mapQuery)}`;
              return (
                <article key={office.name} className="flex flex-col bg-ink p-6 lg:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <Icon name="pin" size={22} className="text-copper" />
                    {office.isPlaceholder && <PlaceholderTag label="Verify" />}
                  </div>
                  <h3 className="display-md mt-6 text-[1.2rem]">{office.name}</h3>
                  <address className="mt-5 flex flex-1 flex-col gap-3 not-italic text-sm leading-relaxed text-bone/72">
                    <p>
                      {office.addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                      <span className="block">{office.city}, {office.country}</span>
                    </p>
                    <PhoneLink phone={office.phone} className="w-fit transition-colors hover:text-copper-soft" />
                    <EmailLink email={office.email} className="w-fit break-all transition-colors hover:text-copper-soft" />
                    <span className="text-concrete">{office.hours}</span>
                  </address>
                  <a
                    href={mapHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-line mt-6 w-fit text-xs text-copper-soft"
                  >
                    Open map
                    <Icon name="external" size={13} />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </article>
              );
            })}
          </div>

          <div className="mt-8 grid gap-px border border-iron bg-iron md:grid-cols-2">
            <div className="bg-graphite p-6 lg:p-8">
              <div className="flex items-center gap-3 text-copper-soft">
                <Icon name="clock" size={19} />
                <h3 className="text-sm font-medium text-bone">Working-hour enquiries</h3>
              </div>
              <p className="prose-body mt-4 text-[0.9375rem]">
                Call <PhoneLink phone={site.contact.phoneDisplay} className="text-bone underline underline-offset-4" /> or
                email <EmailLink email={site.contact.generalEmail} className="text-bone underline underline-offset-4" />.
              </p>
            </div>
            <div className="bg-graphite p-6 lg:p-8">
              <div className="flex items-center gap-3 text-copper-soft">
                <Icon name="alert" size={19} />
                <h3 className="text-sm font-medium text-bone">Active-site emergencies only</h3>
              </div>
              <p className="prose-body mt-4 text-[0.9375rem]">
                The emergency line is for urgent incidents on an active Ugratara site, not new project enquiries:{" "}
                <PhoneLink phone={site.contact.emergencyPhone} className="text-bone underline underline-offset-4" />.
              </p>
              <PlaceholderTag label="Emergency number pending verification" className="mt-4" />
            </div>
          </div>
        </div>
      </section>

      <section
        id="project-inquiry"
        className="section scroll-mt-24 border-b border-iron bg-graphite"
      >
        <div className="shell-wide grid gap-14 lg:grid-cols-[minmax(16rem,0.72fr)_minmax(0,1.28fr)] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="Project enquiry"
              title="Give the review team enough to act."
              lead="A concise brief is more useful than a sales introduction. Share the constraints, expected programme and the service you need."
            />
            <div className="mt-8 border-t border-iron pt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-concrete">Useful attachments</p>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-bone/70">
                {[
                  "Tender notice or employer's requirements",
                  "Concept or issued-for-tender drawings",
                  "Bill of quantities or scope schedule",
                  "Site constraints and target dates",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <Icon name="check" size={15} className="mt-1 text-copper" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <ProjectInquiryForm />
        </div>
      </section>

      <section
        id="general-inquiry"
        className="section scroll-mt-24 border-b border-iron bg-ink"
      >
        <div className="shell-wide grid gap-14 lg:grid-cols-[minmax(16rem,0.72fr)_minmax(0,1.28fr)] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="General enquiry"
              title="For everything outside a live brief."
              lead="Company information, partnerships, media, community matters and existing correspondence are handled here."
            />
            <p className="prose-body mt-8 text-[0.9375rem]">
              Recruitment enquiries should use the careers page so applications reach the right review process.
            </p>
          </div>

          <GeneralInquiryForm />
        </div>
      </section>

      <section
        id="supplier"
        className="section scroll-mt-24 bg-graphite"
      >
        <div className="shell-wide grid gap-14 lg:grid-cols-[minmax(16rem,0.72fr)_minmax(0,1.28fr)] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="Supplier registration"
              title="Register capability, not a mailing list."
              lead="Procurement reviews relevant material, plant, logistics and subcontract capability against upcoming packages. Registration does not guarantee an invitation or award."
            />
            <div className="mt-8 border-l-2 border-copper bg-ink/40 px-5 py-4 text-sm leading-relaxed text-mist">
              Do not upload financial statements, identity records or confidential pricing through this form. The procurement team will request controlled documents separately if required.
            </div>
          </div>

          <SupplierForm />
        </div>
      </section>
    </>
  );
}
