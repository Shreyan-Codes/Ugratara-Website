import { hsePolicy, safetyPractices } from "@/content/commitments";
import { Figure } from "@/components/media/Figure";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { MaskReveal, Reveal } from "@/components/motion/Reveal";

/**
 * Safety and quality band. Deliberately typographic and photographic — the
 * brief explicitly rules out hazard-tape styling and safety clip-art.
 */
export function SafetyBand() {
  return (
    <section className="surface-dark relative isolate overflow-hidden border-b border-steel bg-ink">
      <div className="absolute inset-0 -z-10">
        <Figure
          image={{
            alt: "Site safety briefing before the start of a shift on a construction project",
            direction:
              "Real pre-shift briefing: supervisor addressing a crew, everyone in correct PPE. Documentary, no eye contact with camera.",
            variant: "industrial",
          }}
          className="h-full w-full"
          sizes="100vw"
          tone="dark"
          seedKey="safety-band"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-ink/80" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/60"
        />
      </div>

      <div className="shell section">
        <div className="grid gap-16 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
          <div>
            <Reveal>
              <span className="eyebrow">Safety &amp; quality</span>
              <h2 className="display-xl mt-6 max-w-[15ch]">
                No deadline is more important than safety.
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="lead mt-8 max-w-[52ch]">{hsePolicy.statement}</p>
            </Reveal>

            <Reveal delay={0.15}>
              <ul className="mt-10 flex flex-col gap-4">
                {hsePolicy.commitments.map((commitment) => (
                  <li key={commitment} className="flex gap-4 text-[0.9375rem] leading-relaxed text-bone/80">
                    <Icon name="check" size={17} className="mt-1 shrink-0 text-copper" strokeWidth={1.5} />
                    <span>{commitment}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.2} className="mt-11 flex flex-wrap gap-4">
              <Button href="/safety-quality" icon="arrow-right">
                Safety, Quality &amp; Environment
              </Button>
              <Button href="/sustainability" variant="outline">
                Sustainability
              </Button>
            </Reveal>
          </div>

          <div className="flex flex-col gap-8">
            <MaskReveal>
              <Figure
                image={{
                  alt: "Quality inspection of reinforcement and formwork before a scheduled concrete pour",
                  direction:
                    "QA/QC engineer checking rebar spacing with a tape or cover meter. Close, technical, real.",
                  variant: "survey",
                }}
                ratio="aspect-[5/4]"
                sizes="(max-width: 1024px) 100vw, 42vw"
                tone="dark"
                seedKey="safety-inspection"
              />
            </MaskReveal>

            <Reveal delay={0.12}>
              <ul className="grid gap-px border border-iron bg-iron sm:grid-cols-2">
                {safetyPractices.slice(0, 4).map((practice) => (
                  <li key={practice.title} className="bg-ink px-5 py-6">
                    <h3 className="text-[0.9375rem] font-semibold leading-snug text-bone">
                      {practice.title}
                    </h3>
                    <p className="mt-2.5 text-[0.8125rem] leading-relaxed text-concrete">
                      {practice.points[0]}
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
