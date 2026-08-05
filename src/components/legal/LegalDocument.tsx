import Link from "next/link";

import { PageHero } from "@/components/sections/PageHero";
import { JsonLd, PlaceholderTag } from "@/components/ui/Primitives";
import { breadcrumbSchema } from "@/lib/seo";

export type LegalBlock =
  | { type: "paragraph"; content: React.ReactNode }
  | { type: "list"; items: React.ReactNode[] }
  | { type: "notice"; title: string; content: React.ReactNode };

export interface LegalSection {
  id: string;
  title: string;
  blocks: LegalBlock[];
}

interface LegalDocumentProps {
  eyebrow: string;
  title: string;
  lead: string;
  path: string;
  lastUpdated: string;
  sections: LegalSection[];
}

/**
 * Shared legal-document layout. The sticky contents rail keeps long policy
 * pages navigable without turning them into a generic wall of prose.
 */
export function LegalDocument({
  eyebrow,
  title,
  lead,
  path,
  lastUpdated,
  sections,
}: LegalDocumentProps) {
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: title, href: path },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />

      <PageHero
        eyebrow={eyebrow}
        title={title}
        lead={lead}
        breadcrumbs={breadcrumbs}
      />

      <section className="section bg-ink">
        <div className="shell-wide grid gap-14 lg:grid-cols-[minmax(14rem,19rem)_minmax(0,1fr)] lg:gap-20">
          <aside className="lg:sticky lg:top-28 lg:self-start" aria-label={`${title} contents`}>
            <PlaceholderTag label="Template — legal review required" className="w-fit" />

            <dl className="mt-7 border-y border-iron py-5 text-sm">
              <div className="flex items-baseline justify-between gap-5">
                <dt className="text-concrete">Last updated</dt>
                <dd className="text-right text-bone/80">{lastUpdated}</dd>
              </div>
              <div className="mt-3 flex items-baseline justify-between gap-5">
                <dt className="text-concrete">Version</dt>
                <dd className="font-[family-name:var(--font-mono)] text-xs text-bone/80">DRAFT 01</dd>
              </div>
            </dl>

            <nav className="mt-7" aria-label="On this page">
              <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-concrete">
                On this page
              </p>
              <ol className="mt-4 flex flex-col border-t border-iron">
                {sections.map((section) => (
                  <li key={section.id} className="border-b border-iron">
                    <a
                      href={`#${section.id}`}
                      className="group flex items-center justify-between gap-4 py-3.5 text-sm text-bone/70 transition-colors hover:text-bone"
                    >
                      <span>{section.title}</span>
                      <span aria-hidden="true" className="text-copper transition-transform group-hover:translate-x-1">
                        →
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <p className="mt-7 text-xs leading-relaxed text-concrete">
              Questions about this document?{" "}
              <Link href="/contact#general-inquiry" className="text-copper-soft underline underline-offset-4">
                Contact the company
              </Link>
              .
            </p>
          </aside>

          <article className="min-w-0">
            <div className="border border-copper/30 bg-copper/[0.07] p-6 sm:p-7">
              <p className="text-sm font-medium text-bone">Publication notice</p>
              <p className="mt-2 text-sm leading-relaxed text-mist">
                This draft establishes the intended policy structure. Company registration details,
                retention periods, service providers and governing-law language must be confirmed by
                authorised management and qualified legal counsel before launch.
              </p>
            </div>

            <div className="mt-12">
              {sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-28 border-t border-iron py-10 first:pt-0 first:border-t-0"
                  aria-labelledby={`${section.id}-title`}
                >
                  <h2 id={`${section.id}-title`} className="display-md max-w-[28ch]">
                    {section.title}
                  </h2>

                  <div className="mt-6 max-w-[76ch] space-y-5">
                    {section.blocks.map((block, index) => {
                      if (block.type === "list") {
                        return (
                          <ul key={index} className="space-y-3">
                            {block.items.map((item, itemIndex) => (
                              <li
                                key={itemIndex}
                                className="flex gap-3.5 text-[0.9375rem] leading-7 text-bone/72"
                              >
                                <span aria-hidden="true" className="mt-[0.7rem] h-1 w-1 shrink-0 bg-copper" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        );
                      }

                      if (block.type === "notice") {
                        return (
                          <div key={index} className="border-l-2 border-copper bg-graphite px-5 py-4">
                            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-copper-soft">
                              {block.title}
                            </p>
                            <div className="mt-2 text-sm leading-7 text-mist">{block.content}</div>
                          </div>
                        );
                      }

                      return (
                        <p key={index} className="text-[0.9375rem] leading-7 text-bone/72">
                          {block.content}
                        </p>
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
