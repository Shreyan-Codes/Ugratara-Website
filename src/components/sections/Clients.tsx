import { clientLogos } from "@/content/site";
import { PlaceholderTag } from "@/components/ui/Primitives";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";

const groupLabels: Record<string, string> = {
  client: "Client",
  consultant: "Consultant",
  partner: "Partner",
  certification: "Certification",
};

/**
 * Client, consultant, partner and certification wall.
 *
 * No logos are invented. Each cell is a labelled placeholder carrying the
 * relationship type until the real, permission-cleared assets are supplied.
 * When they are, replace the cell contents with a monochrome SVG logo and keep
 * the same grid.
 */
export function Clients() {
  return (
    <section className="surface-daylight border-b border-iron bg-daylight py-16 lg:py-20">
      <div className="shell-wide">
        <Reveal className="flex flex-wrap items-center justify-between gap-6">
          <h2 className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-concrete">
            Clients, consultants, partners &amp; certifications
          </h2>
          <PlaceholderTag label="Logos pending supply" />
        </Reveal>

        <RevealGroup
          as="ul"
          className="mt-10 grid grid-cols-2 gap-px border border-iron bg-iron sm:grid-cols-3 lg:grid-cols-5"
        >
          {clientLogos.map((logo) => (
            <RevealItem
              as="li"
              key={logo.name}
              className="flex min-h-[7.5rem] flex-col items-center justify-center gap-2.5 bg-limestone px-4 py-6 text-center"
            >
              <svg
                viewBox="0 0 40 40"
                aria-hidden="true"
                className="h-7 w-7 text-kiln/50"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.25"
              >
                <path d="M4 36V12L20 4l16 8v24" />
                <path d="M4 24h32" />
              </svg>
              <span className="text-[0.8125rem] font-medium leading-tight text-mist/70">
                {logo.name}
              </span>
              <span className="text-[0.625rem] uppercase tracking-[0.16em] text-concrete/60">
                {groupLabels[logo.relationship]}
              </span>
            </RevealItem>
          ))}
        </RevealGroup>

        <p className="mt-6 max-w-[70ch] text-xs leading-relaxed text-concrete">
          Placeholder cells. Client and partner logos will only be published with written permission
          from each organisation, and certification marks only once the corresponding certificate is
          held and current.
        </p>
      </div>
    </section>
  );
}
