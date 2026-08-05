import type { Metadata } from "next";

import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Enquiry Received",
  description: "Confirmation that a website enquiry has been received by Ugratara Infrastructure.",
  path: "/thank-you",
  noIndex: true,
});

const messages = {
  project: {
    eyebrow: "Project enquiry received",
    title: "The review starts with the brief.",
    body: "The project and commercial team will review the scope, location, timing and supporting documents before responding.",
  },
  supplier: {
    eyebrow: "Supplier registration received",
    title: "Capability recorded for review.",
    body: "Procurement will compare the registration with relevant work packages. Registration does not guarantee an invitation or award.",
  },
  career: {
    eyebrow: "Application received",
    title: "Your experience is now with the hiring team.",
    body: "The team will review the application against the role requirements and contact shortlisted candidates directly.",
  },
  general: {
    eyebrow: "Message received",
    title: "Your message is in the right queue.",
    body: "The company will route it to the person responsible and respond using the contact details you provided.",
  },
} as const;

type MessageType = keyof typeof messages;

function validReference(value: string | undefined): string | null {
  if (!value || !/^[A-Z0-9-]{6,40}$/i.test(value)) return null;
  return value.toUpperCase();
}

export default async function ThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; reference?: string }>;
}) {
  const params = await searchParams;
  const type = params.type && params.type in messages ? (params.type as MessageType) : "general";
  const message = messages[type];
  const reference = validReference(params.reference);

  return (
    <section className="grid-lines relative isolate min-h-[82svh] overflow-hidden border-b border-iron bg-ink pt-24">
      <div
        aria-hidden="true"
        className="absolute right-0 top-0 -z-10 h-full w-1/2 bg-gradient-to-l from-copper/[0.08] to-transparent"
      />

      <div className="shell flex min-h-[calc(82svh-6rem)] items-center py-16 lg:py-24">
        <div className="grid w-full gap-12 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-end lg:gap-20">
          <div role="status" className="max-w-3xl">
            <div className="flex h-14 w-14 items-center justify-center border border-copper/40 bg-copper/10 text-copper">
              <Icon name="check" size={28} strokeWidth={1.5} />
            </div>
            <p className="eyebrow mt-8">{message.eyebrow}</p>
            <h1 className="display-xl mt-6 max-w-[16ch]">{message.title}</h1>
            <p className="lead mt-7 max-w-[58ch]">{message.body}</p>

            {reference && (
              <div className="mt-9 inline-flex flex-col border-l-2 border-copper bg-graphite px-5 py-4">
                <span className="text-[0.6875rem] uppercase tracking-[0.16em] text-concrete">
                  Reference
                </span>
                <span className="mt-1.5 font-[family-name:var(--font-mono)] text-sm tracking-[0.08em] text-bone">
                  {reference}
                </span>
              </div>
            )}

            <p className="prose-body mt-8 max-w-[64ch] text-[0.9375rem]">
              Keep the reference with any follow-up. If the matter becomes time-sensitive, call{" "}
              <a
                href={`tel:${site.contact.phone.replace(/\s/g, "")}`}
                className="text-bone underline underline-offset-4 transition-colors hover:text-copper-soft"
              >
                {site.contact.phoneDisplay}
              </a>{" "}
              during office hours.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="/projects" size="lg" icon="arrow-right">
                Explore projects
              </Button>
              <Button href="/contact" variant="outline" size="lg">
                Contact options
              </Button>
            </div>
          </div>

          <aside className="border-t border-iron pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-concrete">
              What happens next
            </p>
            <ol className="mt-5 space-y-5 text-sm leading-relaxed text-bone/70">
              <li className="border-t border-iron pt-4">The submission is checked for the right internal owner.</li>
              <li className="border-t border-iron pt-4">The responsible team reviews the information and any stated deadline.</li>
              <li className="border-t border-iron pt-4">A response is sent using the contact method you provided.</li>
            </ol>
          </aside>
        </div>
      </div>
    </section>
  );
}
