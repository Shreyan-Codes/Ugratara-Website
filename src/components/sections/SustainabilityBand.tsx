import { sustainabilityNote, sustainabilityPillars } from "@/content/commitments";
import { Figure } from "@/components/media/Figure";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/Primitives";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";

export function SustainabilityBand() {
  return (
    <section className="surface-limestone section border-b border-iron bg-limestone">
      <div className="shell-wide">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div>
            <Reveal>
              <SectionHeading
                eyebrow="Responsible construction"
                title="Impact reduced by method, not by statement."
                lead="Material planning, waste control, slope and water management are written into the method statement — because that is the only place they change anything."
              />
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-8 border-l-2 border-copper/60 pl-5 text-[0.9375rem] leading-relaxed text-bone/70">
                {sustainabilityNote}
              </p>
            </Reveal>

            <Reveal delay={0.18} className="mt-10">
              <Button href="/sustainability" variant="outline-dark" icon="arrow-right">
                Sustainability approach
              </Button>
            </Reveal>

            <Reveal delay={0.22} className="mt-12">
              <Figure
                image={{
                  alt: "Bio-engineering planting establishing on a completed slope face beside a road",
                  direction:
                    "Slope with vegetative planting establishing over gabion or reinforced soil. Shows restoration, not marketing greenery.",
                  variant: "earthwork",
                }}
                ratio="aspect-[16/10]"
                sizes="(max-width: 1024px) 100vw, 38vw"
                seedKey="sustainability-slope"
              />
            </Reveal>
          </div>

          <RevealGroup as="ul" className="grid gap-px self-start border border-iron bg-iron sm:grid-cols-2">
            {sustainabilityPillars.map((pillar) => (
              <RevealItem as="li" key={pillar.title} className="bg-daylight px-6 py-7 lg:px-7 lg:py-8">
                <h3 className="font-[family-name:var(--font-display)] text-[1.125rem] font-semibold leading-snug tracking-tight text-ink">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-[0.875rem] leading-relaxed text-ink/70">{pillar.body}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
