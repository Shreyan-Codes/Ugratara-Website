import Link from "next/link";
import { footerNav, legalNav } from "@/content/navigation";
import { downloads, offices, site } from "@/content/site";
import { featuredProjects } from "@/content/projects";
import { AnalyticsEvent } from "@/lib/analytics";
import { Icon } from "@/components/ui/Icon";
import { EmailLink, PhoneLink, TrackedLink } from "@/components/ui/TrackedLink";
import { PlaceholderTag } from "@/components/ui/Primitives";
import { Wordmark } from "./Wordmark";

const profileDownload = downloads[0];

export function Footer() {
  const hq = offices.find((o) => o.type === "headquarters") ?? offices[0];
  const year = new Date().getFullYear();

  return (
    <footer data-site-footer className="surface-dark border-t border-steel bg-graphite">
      <div className="shell-wide py-16 lg:py-20">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-20">
          {/* Company summary */}
          <div className="flex flex-col gap-6">
            <Wordmark className="h-10" />
            <p className="prose-body max-w-[38ch] text-[0.9375rem]">
              {site.legalName} delivers construction, engineering and infrastructure projects
              across Nepal — from planning and procurement through to commissioning and handover.
            </p>

            {profileDownload.isPlaceholder ? (
              <span
                aria-disabled="true"
                className="inline-flex w-fit cursor-not-allowed items-center gap-3 border border-iron px-4 py-3 text-[0.8125rem] text-bone/45"
              >
                <Icon name="download" size={16} className="text-concrete" />
                Company Profile ({profileDownload.fileType}) — pending
              </span>
            ) : (
              <TrackedLink
                href={profileDownload.href}
                event={AnalyticsEvent.FileDownloaded}
                props={{ file: "company-profile", location: "footer" }}
                download
                className="group inline-flex w-fit items-center gap-3 border border-iron px-4 py-3 text-[0.8125rem] text-bone/80 transition-colors hover:border-copper/50 hover:text-bone"
              >
                <Icon name="download" size={16} className="text-copper" />
                Company Profile ({profileDownload.fileType})
              </TrackedLink>
            )}
            {profileDownload.isPlaceholder && <PlaceholderTag label="File pending" className="w-fit" />}

            <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
              {site.social.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-line text-[0.8125rem] text-concrete transition-colors hover:text-bone"
                  >
                    {social.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation columns */}
          <div className="grid gap-10 sm:grid-cols-2 xl:grid-cols-4">
            {footerNav.map((column) => (
              <nav key={column.heading} aria-label={column.heading}>
                <h2 className="mb-5 text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-concrete">
                  {column.heading}
                </h2>
                <ul className="flex flex-col gap-3">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-[0.875rem] text-bone/70 transition-colors hover:text-bone"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        {/* Featured projects + contact */}
        <div className="mt-16 grid gap-10 border-t border-iron pt-12 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-20">
          <div>
            <h2 className="mb-5 text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-concrete">
              Contact
            </h2>
            <address className="flex flex-col gap-3 not-italic text-[0.875rem] text-bone/70">
              <span>
                {hq.addressLines.join(", ")}
                <br />
                {hq.city}, {hq.country}
              </span>
              <PhoneLink phone={site.contact.phoneDisplay} className="transition-colors hover:text-bone" />
              <EmailLink email={site.contact.generalEmail} className="transition-colors hover:text-bone" />
              <span className="text-concrete">{site.contact.hours}</span>
            </address>
            <PlaceholderTag label="Verify contact details" className="mt-4" />
          </div>

          <div className="grid gap-10 sm:grid-cols-2 xl:grid-cols-4">
            <nav aria-label="Featured projects" className="sm:col-span-2">
              <h2 className="mb-5 text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-concrete">
                Featured projects
              </h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {featuredProjects.slice(0, 4).map((project) => (
                  <li key={project.slug}>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="group flex items-start gap-2 text-[0.875rem] text-bone/70 transition-colors hover:text-bone"
                    >
                      <Icon
                        name="arrow-up-right"
                        size={14}
                        className="mt-1 shrink-0 text-concrete transition-colors group-hover:text-copper"
                      />
                      <span>{project.shortTitle ?? project.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Offices" className="sm:col-span-2">
              <h2 className="mb-5 text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-concrete">
                Offices
              </h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {offices.map((office) => (
                  <li key={office.name} className="text-[0.875rem] text-bone/70">
                    <span className="block">{office.city}</span>
                    <span className="block text-xs text-concrete">
                      {office.type === "headquarters"
                        ? "Headquarters"
                        : office.type === "regional"
                          ? "Regional office"
                          : "Plant & procurement"}
                    </span>
                  </li>
                ))}
              </ul>
              <Link href="/contact" className="link-line mt-5 inline-flex text-[0.8125rem] text-copper-soft">
                All locations
                <Icon name="arrow-right" size={14} />
              </Link>
            </nav>
          </div>
        </div>
      </div>

      {/* Legal bar */}
      <div className="border-t border-iron">
        <div className="shell-wide flex flex-col gap-4 py-6 text-xs text-concrete md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.legalName}. All rights reserved.
            <span className="ml-2 text-concrete/60">
              {site.registration}
            </span>
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legalNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-bone">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
