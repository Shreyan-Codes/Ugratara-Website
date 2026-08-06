import Link from "next/link";
import { serviceAreas } from "@/content/seo";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/Primitives";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";

/**
 * Delivery coverage by province.
 *
 * Doubles as the page's geographic relevance signal: a national query is served
 * by the heading, a provincial or city query by the named places. It mirrors
 * `geographicPresence` in `src/content/site.ts` — describing operational
 * capability, not a claim of completed work in every settlement listed.
 */
export function ServiceAreas() {
  return (
    <section
      id="coverage"
      className="surface-limestone section border-b border-iron bg-limestone"
    >
      <div className="shell-wide">
        <Reveal>
          <SectionHeading
            eyebrow="Where we work"
            title="Construction and infrastructure delivery across Nepal."
            lead="A Kathmandu head office, regional offices in Pokhara and Biratnagar, and a central plant and procurement yard in Bharatpur — with project offices mobilised per contract and self-sufficient camp logistics for remote terrain."
          />
        </Reveal>

        <RevealGroup as="ul" className="mt-16 grid gap-x-12 gap-y-10 md:grid-cols-2 xl:grid-cols-4">
          {serviceAreas.map((area) => (
            <RevealItem
              as="li"
              key={area.province}
              className="flex flex-col gap-3.5 border-t border-iron pt-6"
            >
              <h3 className="font-[family-name:var(--font-display)] text-[1.1875rem] font-semibold leading-snug tracking-tight text-ink">
                {area.province}
              </h3>
              <p className="text-[0.9375rem] leading-relaxed text-ink/70">{area.detail}</p>
              <p className="text-[0.8125rem] leading-relaxed text-ink/55">
                {area.cities.join(" · ")}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.1} className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3">
          <Link href="/projects" className="link-line text-[0.9375rem] text-ink/75">
            Projects by location
            <Icon name="arrow-right" size={15} />
          </Link>
          <Link href="/contact" className="link-line text-[0.9375rem] text-ink/75">
            Office locations and contacts
            <Icon name="arrow-right" size={15} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
