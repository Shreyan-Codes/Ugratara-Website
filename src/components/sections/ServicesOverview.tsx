import Link from "next/link";
import { homepageServices } from "@/content/services";
import { Figure } from "@/components/media/Figure";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/Primitives";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";

export function ServicesOverview() {
  return (
    <section className="surface-daylight section border-b border-iron bg-daylight">
      <div className="shell-wide">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <Reveal>
            <SectionHeading
              eyebrow="What we do"
              title="Six core capabilities, one delivery structure."
              lead="Each capability is staffed by engineers who work on site. Where a project needs more than one, they are coordinated internally rather than contracted apart."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Button href="/services" variant="outline-dark" icon="arrow-right">
              All ten services
            </Button>
          </Reveal>
        </div>

        <RevealGroup
          as="ul"
          className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          {homepageServices.map((service) => (
            <RevealItem as="li" key={service.slug} className="bg-limestone">
              <Link
                href={`/services/${service.slug}`}
                className="group flex h-full flex-col focus-visible:outline-offset-[-3px]"
              >
                <Figure
                  image={service.image}
                  ratio="aspect-[16/10]"
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  seedKey={`service-${service.slug}`}
                  imageClassName="transition-transform duration-[900ms] ease-[var(--ease-architect)] group-hover:scale-[1.04]"
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-ink/25 transition-colors duration-500 group-hover:bg-ink/10"
                  />
                </Figure>

                <div className="flex flex-1 flex-col p-7 lg:p-8">
                  <div className="flex items-center justify-end gap-4">
                    <Icon
                      name={service.icon}
                      size={26}
                      className="text-copper/70 transition-colors duration-500 group-hover:text-copper"
                    />
                  </div>

                  <h3 className="display-md mt-5 text-[1.375rem]">
                    {service.homepageTitle ?? service.title}
                  </h3>
                  <p className="prose-body mt-3.5 flex-1 text-[0.9375rem]">{service.short}</p>

                  <span className="mt-7 inline-flex items-center gap-2.5 text-[0.8125rem] font-medium text-ink/70 transition-colors group-hover:text-kiln">
                    Explore capability
                    <Icon
                      name="arrow-right"
                      size={15}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
