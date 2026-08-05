import { Figure } from "@/components/media/Figure";
import { Button } from "@/components/ui/Button";
import { MaskReveal, Reveal } from "@/components/motion/Reveal";

export function Intro() {
  return (
    <section className="surface-daylight section border-b border-iron bg-daylight">
      <div className="shell">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          <div className="flex flex-col">
            <Reveal>
              <span className="eyebrow">Who we are</span>
              <h2 className="display-xl mt-6 max-w-[13ch]">Infrastructure built for generations.</h2>
            </Reveal>

            <Reveal delay={0.1} className="mt-9 flex flex-col gap-6">
              <p className="lead">
                From early-stage planning to final delivery, Ugratara Infrastructure brings together
                engineering, procurement, construction and project management under one accountable
                team.
              </p>
              <p className="prose-body">
                We solve complex challenges with practical thinking, technical discipline and a clear
                focus on long-term performance. Our engineers work on site, not at a distance —
                method statements, temporary works and constructability decisions are owned by the
                people accountable for the outcome.
              </p>
              <p className="prose-body">
                That structure is what allows us to commit to a programme and hold it: one team
                carrying the schedule, the cost position and the quality record from award through to
                defect close-out.
              </p>
            </Reveal>

            <Reveal delay={0.2} className="mt-10 flex flex-wrap gap-4">
              <Button href="/about" variant="outline-dark" icon="arrow-right">
                About the company
              </Button>
              <Button href="/leadership" variant="outline-dark" icon="arrow-up-right">
                Leadership &amp; team
              </Button>
            </Reveal>
          </div>

          <div className="flex flex-col gap-5">
            <MaskReveal>
              <Figure
                image={{
                  alt: "Site engineers reviewing drawings against completed structural works on an active project",
                  direction:
                    "Two or three engineers on site with drawings, referencing built work. Hard hats, hi-vis. Real, unposed.",
                  variant: "survey",
                }}
                ratio="aspect-[4/5]"
                sizes="(max-width: 1024px) 100vw, 45vw"
                seedKey="intro-primary"
              />
            </MaskReveal>

            <Reveal delay={0.15} className="grid grid-cols-2 gap-5">
              <Figure
                image={{
                  alt: "Reinforcement detail inspected before a concrete pour",
                  direction: "Close detail: rebar cage, spacers, tags. Texture and precision.",
                  variant: "tower",
                }}
                ratio="aspect-square"
                sizes="(max-width: 1024px) 50vw, 22vw"
                seedKey="intro-detail-a"
              />
              <div className="flex flex-col justify-end border-t border-iron pt-5">
                <p className="index-num">Approach</p>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-bone/75">
                  Engineering, procurement and construction coordinated under one contract structure
                  — so interfaces are managed, not argued.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
