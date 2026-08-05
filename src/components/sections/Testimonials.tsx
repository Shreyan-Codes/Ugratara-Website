import Link from "next/link";
import { testimonials } from "@/content/company-data";
import { Icon } from "@/components/ui/Icon";
import { PlaceholderTag, SectionHeading } from "@/components/ui/Primitives";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";

/**
 * Client feedback.
 *
 * SAMPLE CONTENT. Testimonials must not be published without a named person,
 * their organisation and written approval of the exact wording.
 */
export function Testimonials() {
  const anySample = testimonials.some((t) => t.isPlaceholder);

  return (
    <section className="surface-limestone section border-b border-iron bg-limestone">
      <div className="shell-wide">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <SectionHeading eyebrow="Client feedback" title="What working with us is like." />
          </Reveal>
          {anySample && <PlaceholderTag label="Sample content — not real quotes" />}
        </div>

        <RevealGroup as="ul" className="mt-14 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          {testimonials.map((testimonial, index) => (
            <RevealItem
              as="li"
              key={testimonial.name + testimonial.organisation}
              className={
                index === 0
                  ? "flex flex-col bg-daylight p-8 lg:row-span-2 lg:p-12"
                  : "flex flex-col bg-daylight p-8 lg:p-10"
              }
            >
              <Icon name="quote" size={26} className="text-copper/60" />

              <blockquote className="mt-6 flex-1">
                <p
                  className={
                    index === 0
                      ? "font-[family-name:var(--font-display)] text-[clamp(1.5rem,2.5vw,2.35rem)] font-medium leading-[1.22] tracking-tight text-ink"
                      : "font-[family-name:var(--font-display)] text-[1.1875rem] font-medium leading-[1.5] tracking-tight text-ink/90"
                  }
                >
                  {testimonial.quote}
                </p>
              </blockquote>

              <footer className="mt-8 border-t border-iron pt-6">
                <p className="text-[0.9375rem] font-medium text-ink">{testimonial.name}</p>
                <p className="mt-1 text-[0.8125rem] text-concrete">
                  {testimonial.position}, {testimonial.organisation}
                </p>
                {testimonial.relatedProjectSlug && (
                  <Link
                    href={`/projects/${testimonial.relatedProjectSlug}`}
                    className="link-line mt-4 inline-flex text-[0.8125rem] text-kiln"
                  >
                    {testimonial.relatedProject}
                    <Icon name="arrow-up-right" size={14} />
                  </Link>
                )}
              </footer>
            </RevealItem>
          ))}
        </RevealGroup>

        {anySample && (
          <p className="mt-6 max-w-[70ch] text-xs leading-relaxed text-concrete">
            The quotations above are illustrative placeholders showing the intended tone and
            structure. They are not real client statements and must be replaced with attributed,
            approved feedback before launch.
          </p>
        )}
      </div>
    </section>
  );
}
