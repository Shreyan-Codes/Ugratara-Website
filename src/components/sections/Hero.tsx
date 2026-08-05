import Link from "next/link";
import { Figure } from "@/components/media/Figure";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal, TextReveal } from "@/components/motion/Reveal";
import { homepageServices } from "@/content/services";

/**
 * Homepage hero.
 *
 * Full-viewport composition with a single background image. No autoplaying
 * video by default: a 5–8 MB video is the fastest way to lose a mobile visitor
 * on a slow connection. `docs/MAINTENANCE.md` documents how to swap in a
 * poster-backed, muted background video if the client supplies one.
 */
export function Hero() {
  return (
    <section className="surface-dark relative isolate flex min-h-[94svh] flex-col justify-end overflow-hidden bg-ink">
      <div className="absolute inset-0 -z-10">
        <Figure
          image={{
            alt: "Large infrastructure project under construction — bridge structure over a river valley at dusk",
            direction:
              "Hero image: a major structure under construction at scale. Wide, cinematic but documentary. Cranes, formwork or completed span. Late light. No stock-photo staging.",
            variant: "bridge",
          }}
          className="h-full w-full"
          sizes="100vw"
          priority
          tone="dark"
          seedKey="homepage-hero"
        />
        {/* Single readability gradient — heavy at the text, clear at the top so
            the image still reads as an image. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-ink/25"
        />
        <div aria-hidden="true" className="grid-lines-dark absolute inset-0 opacity-35" />
        <div
          aria-hidden="true"
          className="absolute inset-y-0 right-0 w-[clamp(0.45rem,0.8vw,0.9rem)] bg-saffron"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-[42%] h-px bg-saffron/45"
        />
      </div>

      <div className="absolute right-[clamp(2rem,6vw,7rem)] top-[20%] hidden border-l border-saffron/70 pl-5 lg:block">
        <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-saffron">
          Project datum / integrated delivery
        </p>
        <ol className="mt-4 flex gap-5 text-[0.6875rem] uppercase tracking-[0.12em] text-bone/65">
          <li>Plan</li>
          <li>Coordinate</li>
          <li>Deliver</li>
        </ol>
      </div>

      <div className="shell-wide pb-10 pt-32 lg:pb-14 lg:pt-36">
        <Reveal eager distance={16}>
          <span className="eyebrow">Integrated Construction &amp; Infrastructure</span>
        </Reveal>

        <h1 className="display-2xl mt-7 max-w-[20ch]">
          <TextReveal
            lines={["Engineering Progress.", "Building the Future."]}
            lineClassName="pb-[0.08em]"
          />
        </h1>

        <Reveal eager delay={0.35} className="mt-7 max-w-[58ch]">
          <p className="lead">
            Ugratara Infrastructure delivers resilient, high-performance projects through
            engineering expertise, disciplined execution, and a commitment to safety, quality and
            long-term value.
          </p>
        </Reveal>

        <Reveal eager delay={0.45} className="mt-8 flex flex-wrap items-center gap-4">
          <Button href="/projects" size="lg" icon="arrow-right">
            Explore Our Projects
          </Button>
          <Button href="/contact#project-inquiry" variant="outline" size="lg">
            Discuss a Project
          </Button>
        </Reveal>
      </div>

      {/* Capability strip + scroll cue */}
      <div className="relative border-t border-bone/10 bg-ink/40 backdrop-blur-sm">
        <div className="shell-wide flex items-center gap-6 py-5">
          <span
            aria-hidden="true"
            className="relative hidden h-10 w-px shrink-0 overflow-hidden bg-bone/20 sm:block"
          >
            <span className="absolute inset-x-0 top-0 h-4 animate-[ug-scroll-cue_2.4s_var(--ease-precise)_infinite] bg-copper" />
          </span>

          <ul className="flex flex-1 flex-wrap items-center gap-x-8 gap-y-3">
            {homepageServices.slice(0, 4).map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex items-center gap-2.5 text-[0.8125rem] text-bone/65 transition-colors hover:text-bone"
                >
                  <Icon name={service.icon} size={17} className="text-copper/80" />
                  {service.homepageTitle ?? service.title}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href="/services"
            className="link-line hidden shrink-0 text-[0.8125rem] text-bone/65 hover:text-bone lg:inline-flex"
          >
            All capabilities
            <Icon name="arrow-right" size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
