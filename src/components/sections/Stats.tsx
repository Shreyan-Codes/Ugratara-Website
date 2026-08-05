import { statistics } from "@/content/company-data";
import { Counter } from "@/components/motion/Counter";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { PlaceholderTag } from "@/components/ui/Primitives";

/**
 * Key statistics band.
 *
 * Values come from the `statistics` CMS collection. Every figure currently
 * carries `isPlaceholder: true` and the band states that the figures are
 * unverified — these must not be presented as fact in production.
 */
export function Stats() {
  const unverified = statistics.some((s) => s.isPlaceholder);

  return (
    <section className="surface-saffron relative border-b border-ink/20 bg-saffron py-16 lg:py-20">
      <div className="shell relative">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2 className="display-md max-w-[24ch]">
            Capability measured in delivery, not description.
          </h2>
          {unverified && (
            <PlaceholderTag
              label="Figures pending verification"
              className="border-ink/25 bg-ink/10 text-ink"
            />
          )}
        </div>

        <RevealGroup
          as="ul"
          className="grid border-y border-ink/20 sm:grid-cols-2 lg:grid-cols-3"
        >
          {statistics.map((stat) => (
            <RevealItem
              as="li"
              key={stat.label}
              className="border-b border-ink/20 px-0 py-8 sm:px-6 lg:border-b-0 lg:border-r lg:px-8 lg:py-10 lg:last:border-r-0"
            >
              <p className="display-lg text-ink">
                <Counter
                  value={stat.value}
                  decimals={stat.decimals}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                />
              </p>
              <p className="mt-4 text-[0.9375rem] font-semibold leading-snug text-ink">
                {stat.label}
              </p>
              <p className="mt-2 text-[0.8125rem] leading-relaxed text-ink/65">{stat.detail}</p>
            </RevealItem>
          ))}
        </RevealGroup>

        {unverified && (
          <p className="mt-6 max-w-[68ch] text-xs leading-relaxed text-ink/65">
            These figures are editable CMS content and are shown here as placeholders. They must be
            replaced with verified values, each with a recorded source and verification date, before
            the site is published.
          </p>
        )}
      </div>
    </section>
  );
}
