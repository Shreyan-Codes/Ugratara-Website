"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { defaultLocale, localeConfig, locales, localisedPath, stripLocale } from "@/lib/i18n";
import { AnalyticsEvent, track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/**
 * Language switcher.
 *
 * Nepali is architecturally ready but not yet published (`localeConfig.ne.enabled`
 * is false), so the control renders the target language as disabled with an
 * explicit reason rather than linking to empty pages. Flipping the flag in
 * `lib/i18n.ts` activates it — see docs/I18N.md.
 */
export function LanguageSwitcher({
  className,
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  const pathname = usePathname();
  const { locale: current, path } = stripLocale(pathname);

  return (
    <div className={cn("flex items-center gap-1 text-[0.6875rem] tracking-[0.14em]", className)}>
      {locales.map((locale, index) => {
        const config = localeConfig[locale];
        const isCurrent = locale === current;
        const label = locale.toUpperCase();

        return (
          <span key={locale} className="flex items-center gap-1">
            {index > 0 && (
              <span className={tone === "dark" ? "text-ink/35" : "text-concrete/50"}>/</span>
            )}
            {config.enabled ? (
              <Link
                href={localisedPath(path, locale)}
                hrefLang={config.htmlLang}
                lang={locale}
                aria-current={isCurrent ? "true" : undefined}
                onClick={() => track(AnalyticsEvent.LanguageSwitched, { to: locale })}
                className={cn(
                  "px-1 py-1 font-medium uppercase transition-colors",
                  tone === "dark"
                    ? isCurrent
                      ? "text-ink"
                      : "text-ink/50 hover:text-ink"
                    : isCurrent
                      ? "text-bone"
                      : "text-concrete hover:text-bone",
                )}
              >
                {label}
              </Link>
            ) : (
              <span
                className={cn(
                  "cursor-not-allowed px-1 py-1 font-medium uppercase",
                  tone === "dark" ? "text-ink/35" : "text-concrete/45",
                )}
                title={`${config.label} (${config.nativeLabel}) — coming soon`}
              >
                {label}
                <span className="sr-only"> — {config.label} is not yet available</span>
              </span>
            )}
          </span>
        );
      })}
      <span className="sr-only">
        Current language: {localeConfig[current ?? defaultLocale].label}
      </span>
    </div>
  );
}
