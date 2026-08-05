import { whyUgratara } from "@/content/commitments";
import { SectionHeading } from "@/components/ui/Primitives";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";

export function WhyUgratara() {
  return (
    <section className="surface-daylight section border-b border-ink/10">
      <div className="shell-wide">
        <Reveal>
          <SectionHeading
            eyebrow="Why Ugratara"
            title="What clients are actually buying."
            lead="Not capability statements — a delivery structure with named accountability, written records and reporting that arrives before it is requested."
          />
        </Reveal>

        <RevealGroup as="ul" className="mt-16 grid gap-x-12 gap-y-10 md:grid-cols-2 xl:grid-cols-4">
          {whyUgratara.map((item) => (
            <RevealItem
              as="li"
              key={item.title}
              className="flex flex-col gap-3.5 border-t-2 border-saffron pt-6"
            >
              <h3 className="font-[family-name:var(--font-display)] text-[1.1875rem] font-semibold leading-snug tracking-tight text-ink">
                {item.title}
              </h3>
              <p className="text-[0.9375rem] leading-relaxed text-ink/70">{item.body}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
