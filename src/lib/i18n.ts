/**
 * Multilingual readiness (English now, Nepali next).
 *
 * The routing convention is a locale segment: `/` and `/en/...` resolve to
 * English, `/ne/...` to Nepali. English launches un-prefixed so existing URLs
 * and SEO equity are preserved; the switcher and metadata plumbing are already
 * in place. Full enablement steps are in docs/I18N.md.
 */

export const locales = ["en", "ne"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeConfig: Record<
  Locale,
  { label: string; nativeLabel: string; htmlLang: string; ogLocale: string; enabled: boolean }
> = {
  en: {
    label: "English",
    nativeLabel: "English",
    htmlLang: "en-NP",
    ogLocale: "en_NP",
    enabled: true,
  },
  ne: {
    label: "Nepali",
    nativeLabel: "नेपाली",
    htmlLang: "ne-NP",
    ogLocale: "ne_NP",
    // Flip to true once Nepali CMS content is populated for every published document.
    enabled: false,
  },
};

export const enabledLocales = locales.filter((l) => localeConfig[l].enabled);

/** English routes are un-prefixed; other locales carry a leading segment. */
export function localisedPath(path: string, locale: Locale): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (locale === defaultLocale) return clean;
  return `/${locale}${clean === "/" ? "" : clean}`;
}

export function stripLocale(path: string): { locale: Locale; path: string } {
  const match = /^\/(en|ne)(\/|$)/.exec(path);
  if (!match) return { locale: defaultLocale, path };
  const locale = match[1] as Locale;
  const rest = path.slice(match[1].length + 1) || "/";
  return { locale, path: rest };
}

/**
 * UI strings that appear outside CMS content. Nepali values are intentionally
 * left as English until a translator reviews them — publishing machine
 * translation on a construction site's safety language is not acceptable.
 */
export const uiStrings = {
  en: {
    skipToContent: "Skip to content",
    menu: "Menu",
    close: "Close",
    home: "Home",
    breadcrumb: "Breadcrumb",
    readCaseStudy: "Read case study",
    allProjects: "All projects",
    filters: "Filters",
    clearFilters: "Clear all",
    resultsCount: "projects",
    noResults: "No projects match these filters.",
    loading: "Loading",
    required: "Required",
    optional: "Optional",
    submit: "Submit",
    sending: "Sending…",
  },
  ne: {
    skipToContent: "Skip to content",
    menu: "Menu",
    close: "Close",
    home: "Home",
    breadcrumb: "Breadcrumb",
    readCaseStudy: "Read case study",
    allProjects: "All projects",
    filters: "Filters",
    clearFilters: "Clear all",
    resultsCount: "projects",
    noResults: "No projects match these filters.",
    loading: "Loading",
    required: "Required",
    optional: "Optional",
    submit: "Submit",
    sending: "Sending…",
  },
} satisfies Record<Locale, Record<string, string>>;
