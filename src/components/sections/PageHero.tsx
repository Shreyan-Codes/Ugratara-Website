import type { ImageRef } from "@/content/types";
import { Figure } from "@/components/media/Figure";
import { Breadcrumbs } from "@/components/ui/Primitives";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  lead?: string;
  breadcrumbs: { name: string; href: string }[];
  image?: ImageRef;
  /** Short factual pairs shown under the lead — contract data, sector, year. */
  meta?: { label: string; value: string }[];
  children?: React.ReactNode;
  size?: "default" | "large";
}

/**
 * Standard interior page header. Uses a background image where one is available
 * and falls back to the hairline structural grid, so every page has a
 * deliberate opening rather than an empty band.
 */
export function PageHero({
  eyebrow,
  title,
  lead,
  breadcrumbs,
  image,
  meta,
  children,
  size = "default",
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "surface-daylight relative isolate overflow-hidden border-b border-iron bg-daylight",
        !image && "grid-lines",
      )}
    >
      {image && (
        <div className="absolute inset-0 -z-10">
          <Figure
            image={image}
            className="h-full w-full"
            sizes="100vw"
            priority
            tone="light"
            seedKey={`hero-${title}`}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-daylight via-daylight/90 to-daylight/35"
          />
        </div>
      )}

      <div
        className={cn(
          "shell-wide",
          size === "large" ? "pb-20 pt-36 lg:pb-28 lg:pt-52" : "pb-16 pt-32 lg:pb-24 lg:pt-44",
        )}
      >
        <Breadcrumbs items={breadcrumbs} className="mb-10" />

        <Reveal>
          <span className="eyebrow">{eyebrow}</span>
          <h1
            className={cn(
              "mt-6 max-w-[20ch]",
              size === "large" ? "display-2xl" : "display-xl",
            )}
          >
            {title}
          </h1>
        </Reveal>

        {lead && (
          <Reveal delay={0.1}>
            <p className="lead mt-8 max-w-[64ch]">{lead}</p>
          </Reveal>
        )}

        {meta && meta.length > 0 && (
          <Reveal delay={0.15}>
            <dl className="mt-12 grid gap-px border border-iron bg-iron sm:grid-cols-2 lg:grid-cols-4">
              {meta.map((item) => (
                <div key={item.label} className="bg-daylight/90 px-5 py-5 backdrop-blur-sm">
                  <dt className="text-[0.6875rem] uppercase tracking-[0.16em] text-concrete">
                    {item.label}
                  </dt>
                  <dd className="mt-2 text-[0.9375rem] text-ink">{item.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        )}

        {children}
      </div>
    </section>
  );
}
