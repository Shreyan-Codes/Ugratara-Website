import type { Metadata } from "next";
import Link from "next/link";

import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The requested page could not be found.",
  robots: { index: false, follow: true },
};

const usefulLinks = [
  { label: "Browse projects", href: "/projects", icon: "bridge" as const },
  { label: "Explore services", href: "/services", icon: "engineering" as const },
  { label: "Contact the team", href: "/contact", icon: "mail" as const },
];

export default function NotFound() {
  return (
    <section className="grid-lines relative isolate min-h-[82svh] overflow-hidden border-b border-iron bg-ink pt-24">
      <div className="shell-wide grid min-h-[calc(82svh-6rem)] gap-14 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,0.72fr)] lg:items-center lg:gap-24 lg:py-24">
        <div>
          <span className="eyebrow">Page unavailable</span>
          <h1 className="display-xl mt-7 max-w-[13ch]">This route does not lead to a published page.</h1>
          <p className="lead mt-7 max-w-[58ch]">
            The address may have changed, the page may still be in preparation, or the link may be incomplete.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/" size="lg" icon="arrow-right">
              Return home
            </Button>
            <Button href="/sitemap" variant="outline" size="lg">
              Open sitemap
            </Button>
          </div>
        </div>

        <div className="relative border border-iron bg-graphite p-7 sm:p-10">
          <div aria-hidden="true" className="font-[family-name:var(--font-mono)] text-[clamp(5rem,14vw,10rem)] leading-none tracking-[-0.08em] text-copper/25">
            404
          </div>
          <div className="mt-8 border-t border-iron pt-7">
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-concrete">
              Useful routes
            </p>
            <ul className="mt-4">
              {usefulLinks.map((link) => (
                <li key={link.href} className="border-t border-iron first:border-t-0">
                  <Link
                    href={link.href}
                    className="group flex items-center justify-between gap-5 py-4 text-sm text-bone/75 transition-colors hover:text-bone"
                  >
                    <span className="flex items-center gap-3">
                      <Icon name={link.icon} size={17} className="text-copper" />
                      {link.label}
                    </span>
                    <Icon
                      name="arrow-right"
                      size={14}
                      className="text-concrete transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
