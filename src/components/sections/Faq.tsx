import Link from "next/link";
import { faqs } from "@/content/seo";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/Primitives";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";

/**
 * Frequently asked questions.
 *
 * Native `<details>` — no JavaScript, no hydration cost, keyboard accessible by
 * default. Content inside a closed disclosure is present in the DOM and is
 * indexed normally; the first entry is open so the answer text is visible
 * without interaction.
 *
 * The same entries are emitted as `FAQPage` structured data from the page that
 * renders this section, so the marked-up answers and the visible answers are
 * always the same text.
 */
export function Faq() {
  return (
    <section id="faq" className="surface-limestone section border-b border-iron bg-limestone">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="Questions"
            title="What clients and partners ask us."
            lead="Scope, coverage, commercial process and how work is controlled on site. If your question is not here, the project team will answer it directly."
          />
        </Reveal>

        <RevealGroup as="ul" className="mt-14 border-t border-iron">
          {faqs.map((faq, index) => (
            <RevealItem as="li" key={faq.question} className="border-b border-iron">
              <details className="group" open={index === 0}>
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
                  <h3 className="font-[family-name:var(--font-display)] text-[1.0625rem] font-semibold leading-snug tracking-tight text-ink sm:text-[1.1875rem]">
                    {faq.question}
                  </h3>
                  <Icon
                    name="chevron-right"
                    size={18}
                    className="mt-1 shrink-0 text-ink/45 transition-transform duration-200 group-open:rotate-90"
                  />
                </summary>
                <p className="max-w-[70ch] pb-7 text-[0.9375rem] leading-relaxed text-ink/70">
                  {faq.answer}
                </p>
              </details>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.1} className="mt-12">
          <Link href="/contact" className="link-line text-[0.9375rem] text-ink/75">
            Ask the project team
            <Icon name="arrow-right" size={15} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
