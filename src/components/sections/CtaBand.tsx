import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { PhoneLink } from "@/components/ui/TrackedLink";
import { site } from "@/content/site";
import { Icon } from "@/components/ui/Icon";

interface CtaBandProps {
  heading?: string;
  body?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}

/**
 * Conversion band placed immediately above the footer on every page.
 */
export function CtaBand({
  heading = "Let's build something that lasts.",
  body = "Speak with our team about your upcoming construction, engineering or infrastructure project.",
  primary = { label: "Start a Conversation", href: "/contact#project-inquiry" },
  secondary = { label: "View Company Profile", href: "/about#profile" },
}: CtaBandProps) {
  return (
    <section className="surface-saffron relative isolate overflow-hidden border-t border-ink/20 bg-saffron">
      <div
        aria-hidden="true"
        className="absolute right-[8%] top-0 hidden h-full w-px bg-ink/25 lg:block"
      />

      <div className="shell relative section">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:items-end">
          <Reveal>
            <span className="eyebrow">Start a project</span>
            <h2 className="display-xl mt-6 max-w-[14ch]">{heading}</h2>
            <p className="lead mt-7 max-w-[52ch]">{body}</p>
          </Reveal>

          <Reveal delay={0.12} className="flex flex-col gap-6 lg:items-end">
            <div className="flex flex-wrap gap-4">
              <Button href={primary.href} variant="accent" size="lg" icon="arrow-right">
                {primary.label}
              </Button>
              <Button href={secondary.href} variant="outline-dark" size="lg">
                {secondary.label}
              </Button>
            </div>

            <p className="flex items-center gap-3 text-sm text-ink/70">
              <Icon name="phone" size={16} className="text-ink" />
              Or call{" "}
              <PhoneLink
                phone={site.contact.phoneDisplay}
                className="text-ink transition-colors hover:text-kiln"
              />
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
