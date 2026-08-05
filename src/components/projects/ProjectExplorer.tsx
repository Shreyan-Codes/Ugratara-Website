"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { ProjectScale, ProjectStatus, SectorSlug, ServiceSlug } from "@/content/types";
import { AnalyticsEvent, track } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";
import { ProjectCard, type ProjectCardData } from "./ProjectCard";

export interface ExplorerProject extends ProjectCardData {
  services: ServiceSlug[];
  scale: ProjectScale;
  province?: string;
}

interface FilterOption {
  value: string;
  label: string;
}

interface ProjectExplorerProps {
  projects: ExplorerProject[];
  filters: {
    sectors: FilterOption[];
    statuses: FilterOption[];
    services: FilterOption[];
    years: FilterOption[];
    locations: FilterOption[];
    scales: FilterOption[];
  };
}

type FilterKey = "sector" | "status" | "service" | "year" | "location" | "scale";

const FILTER_KEYS: FilterKey[] = ["sector", "status", "service", "year", "location", "scale"];

const filterLabels: Record<FilterKey, string> = {
  sector: "Sector",
  status: "Status",
  service: "Service",
  year: "Year",
  location: "Location",
  scale: "Project scale",
};

/**
 * Filterable project portfolio.
 *
 * Filter state lives in the URL so a filtered view can be shared, bookmarked and
 * linked to from the mega menu (`/projects?sector=energy`). Filtering itself is
 * client-side over a slim payload — no request per interaction.
 */
export function ProjectExplorer({ projects, filters }: ProjectExplorerProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const reduced = useReducedMotion();
  const [panelOpen, setPanelOpen] = useState(false);
  const [query, setQuery] = useState("");

  const active = useMemo(() => {
    const state: Record<FilterKey, string | null> = {
      sector: null,
      status: null,
      service: null,
      year: null,
      location: null,
      scale: null,
    };
    for (const key of FILTER_KEYS) state[key] = searchParams.get(key);
    return state;
  }, [searchParams]);

  const activeCount = FILTER_KEYS.filter((key) => active[key]).length + (query ? 1 : 0);

  const setFilter = useCallback(
    (key: FilterKey, value: string | null) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value === null || params.get(key) === value) {
        params.delete(key);
      } else {
        params.set(key, value);
        track(AnalyticsEvent.ProjectFilterUsed, { filter: key, value });
      }
      const search = params.toString();
      router.replace(search ? `${pathname}?${search}` : pathname, { scroll: false });
    },
    [pathname, router, searchParams],
  );

  const clearAll = useCallback(() => {
    setQuery("");
    router.replace(pathname, { scroll: false });
  }, [pathname, router]);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return projects.filter((project) => {
      if (active.sector && project.sector !== (active.sector as SectorSlug)) return false;
      if (active.status && project.status !== (active.status as ProjectStatus)) return false;
      if (active.service && !project.services.includes(active.service as ServiceSlug)) return false;
      if (active.year && String(project.year) !== active.year) return false;
      if (active.scale && project.scale !== (active.scale as ProjectScale)) return false;
      if (active.location && (project.province ?? project.location) !== active.location) return false;
      if (needle) {
        const haystack = `${project.title} ${project.location} ${project.client} ${project.summary}`.toLowerCase();
        if (!haystack.includes(needle)) return false;
      }
      return true;
    });
  }, [projects, active, query]);

  // Announce result changes for screen readers without stealing focus.
  const [announcement, setAnnouncement] = useState("");
  useEffect(() => {
    setAnnouncement(
      `${results.length} ${results.length === 1 ? "project" : "projects"} matching the current filters.`,
    );
  }, [results.length]);

  return (
    <div className="shell-wide">
      {/* Controls */}
      <div className="flex flex-col gap-6 border-b border-iron pb-8">
        <div className="flex flex-wrap items-center gap-4">
          <div className="relative flex-1 min-w-[16rem]">
            <label htmlFor="project-search" className="sr-only">
              Search projects by name, client or location
            </label>
            <Icon
              name="search"
              size={17}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-concrete"
            />
            <input
              id="project-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by project, client or location"
              className="h-12 w-full border border-iron bg-ink/40 pl-11 pr-4 text-[0.9375rem] text-bone placeholder:text-concrete/70 transition-colors focus:border-copper focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={() => setPanelOpen((open) => !open)}
            aria-expanded={panelOpen}
            aria-controls="project-filters"
            className={cn(
              "inline-flex h-12 items-center gap-2.5 border px-5 text-[0.875rem] transition-colors",
              activeCount > 0
                ? "border-copper/60 text-bone"
                : "border-iron text-bone/75 hover:border-bone/40",
            )}
          >
            <Icon name="filter" size={16} />
            Filters
            {activeCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center bg-copper px-1.5 text-[0.6875rem] font-semibold text-bone">
                {activeCount}
              </span>
            )}
          </button>

          {activeCount > 0 && (
            <button
              type="button"
              onClick={clearAll}
              className="h-12 px-2 text-[0.875rem] text-concrete underline underline-offset-4 transition-colors hover:text-bone"
            >
              Clear all
            </button>
          )}

          <p className="ml-auto text-[0.875rem] text-concrete">
            <span className="text-bone">{results.length}</span> of {projects.length} projects
          </p>
        </div>

        {/* Active filter chips */}
        {activeCount > 0 && (
          <ul className="flex flex-wrap gap-2">
            {FILTER_KEYS.filter((key) => active[key]).map((key) => {
              const option = filters[`${key}s` as keyof typeof filters].find(
                (o) => o.value === active[key],
              );
              return (
                <li key={key}>
                  <button
                    type="button"
                    onClick={() => setFilter(key, null)}
                    className="inline-flex items-center gap-2 border border-copper/40 bg-copper/10 px-3 py-1.5 text-[0.8125rem] text-bone transition-colors hover:bg-copper/20"
                  >
                    <span className="text-concrete">{filterLabels[key]}:</span>
                    {option?.label ?? active[key]}
                    <Icon name="close" size={13} />
                    <span className="sr-only">Remove filter</span>
                  </button>
                </li>
              );
            })}
            {query && (
              <li>
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="inline-flex items-center gap-2 border border-copper/40 bg-copper/10 px-3 py-1.5 text-[0.8125rem] text-bone transition-colors hover:bg-copper/20"
                >
                  <span className="text-concrete">Search:</span>
                  {query}
                  <Icon name="close" size={13} />
                  <span className="sr-only">Clear search</span>
                </button>
              </li>
            )}
          </ul>
        )}

        {/* Filter panel */}
        <AnimatePresence initial={false}>
          {panelOpen && (
            <motion.div
              id="project-filters"
              initial={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
              animate={reduced ? { opacity: 1 } : { height: "auto", opacity: 1 }}
              exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="grid gap-8 pt-4 md:grid-cols-2 xl:grid-cols-3">
                {FILTER_KEYS.map((key) => {
                  const options = filters[`${key}s` as keyof typeof filters];
                  return (
                    <fieldset key={key}>
                      <legend className="mb-3 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-concrete">
                        {filterLabels[key]}
                      </legend>
                      <ul className="flex flex-wrap gap-2">
                        {options.map((option) => {
                          const isActive = active[key] === option.value;
                          return (
                            <li key={option.value}>
                              <button
                                type="button"
                                aria-pressed={isActive}
                                onClick={() => setFilter(key, option.value)}
                                className={cn(
                                  "border px-3 py-1.5 text-[0.8125rem] transition-colors",
                                  isActive
                                    ? "border-copper bg-copper/15 text-bone"
                                    : "border-iron text-bone/70 hover:border-bone/40 hover:text-bone",
                                )}
                              >
                                {option.label}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </fieldset>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <p role="status" aria-live="polite" className="sr-only">
        {announcement}
      </p>

      {/* Results */}
      {results.length === 0 ? (
        <div className="flex flex-col items-start gap-5 py-24">
          <Icon name="search" size={30} className="text-concrete" />
          <h2 className="display-md">No projects match these filters.</h2>
          <p className="prose-body max-w-[52ch]">
            Try removing a filter, or browse the full portfolio. If you are looking for a specific
            type of work we have not published, ask us directly.
          </p>
          <div className="mt-2 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={clearAll}
              className="inline-flex h-12 items-center gap-2.5 bg-bone px-6 text-[0.875rem] font-medium text-ink transition-colors hover:bg-white"
            >
              Clear all filters
              <Icon name="arrow-right" size={15} />
            </button>
            <a
              href="/contact#project-inquiry"
              className="inline-flex h-12 items-center gap-2.5 border border-iron px-6 text-[0.875rem] text-bone transition-colors hover:border-bone/50"
            >
              Ask about specific experience
            </a>
          </div>
        </div>
      ) : (
        <motion.ul layout={!reduced} className="grid gap-10 py-14 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {results.map((project) => (
              <motion.li
                key={project.slug}
                layout={!reduced}
                initial={reduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProjectCard
                  project={project}
                  onClick={() =>
                    track(AnalyticsEvent.ProjectCaseStudyOpened, { project: project.slug })
                  }
                />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      )}
    </div>
  );
}
