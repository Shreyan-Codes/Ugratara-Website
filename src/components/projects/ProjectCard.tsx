import Link from "next/link";
import type { Project } from "@/content/types";
import { sectorLabel } from "@/content/sectors";
import { statusLabels } from "@/content/projects";
import { Figure } from "@/components/media/Figure";
import { Icon } from "@/components/ui/Icon";
import { PlaceholderTag, StatusPill } from "@/components/ui/Primitives";
import { cn } from "@/lib/utils";

/**
 * Only the fields the card renders. Keeping this narrow means the filterable
 * client explorer can be handed a slim payload instead of full case studies.
 */
export type ProjectCardData = Pick<
  Project,
  | "slug"
  | "title"
  | "shortTitle"
  | "location"
  | "sector"
  | "client"
  | "status"
  | "year"
  | "summary"
  | "hero"
  | "isPlaceholder"
>;

interface ProjectCardProps {
  project: ProjectCardData;
  /** `feature` uses a wider image and shows the summary. */
  variant?: "default" | "feature" | "compact";
  className?: string;
  ratio?: string;
  sizes?: string;
  priority?: boolean;
  /** Only supplied from client contexts (the filterable explorer) for analytics. */
  onClick?: () => void;
}

export function ProjectCard({
  project,
  variant = "default",
  className,
  ratio,
  sizes = "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw",
  priority = false,
  onClick,
}: ProjectCardProps) {
  const aspect = ratio ?? (variant === "feature" ? "aspect-[16/10]" : "aspect-[4/3]");

  return (
    <article className={cn("group h-full", className)}>
      <Link
        href={`/projects/${project.slug}`}
        onClick={onClick}
        className="flex h-full flex-col focus-visible:outline-offset-4"
      >
        <Figure
          image={project.hero}
          ratio={aspect}
          sizes={sizes}
          priority={priority}
          seedKey={`project-${project.slug}`}
          imageClassName="transition-transform duration-[900ms] ease-[var(--ease-architect)] group-hover:scale-[1.04]"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-60"
          />
          <div className="on-dark absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 p-4">
            <StatusPill status={project.status} label={statusLabels[project.status]} />
            <span className="text-[0.6875rem] uppercase tracking-[0.16em] text-mist/80">
              {project.year}
            </span>
          </div>
        </Figure>

        <div className="flex flex-1 flex-col pt-6">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.6875rem] uppercase tracking-[0.16em] text-concrete">
            <span>{sectorLabel(project.sector)}</span>
            <span aria-hidden="true" className="h-3 w-px bg-iron" />
            <span>{project.location}</span>
          </div>

          <h3
            className={cn(
              "mt-3 font-[family-name:var(--font-display)] font-semibold leading-tight tracking-tight",
              variant === "feature" ? "text-[1.75rem] lg:text-[2.125rem]" : "text-[1.25rem]",
            )}
          >
            {project.title}
          </h3>

          {variant !== "compact" && (
            <p className="prose-body mt-3.5 line-clamp-3 text-[0.9375rem]">{project.summary}</p>
          )}

          <div className="mt-5 flex items-center justify-between gap-4 border-t border-iron pt-4">
            <span className="text-xs text-concrete">{project.client}</span>
            <span className="inline-flex items-center gap-2 text-[0.8125rem] opacity-70 transition-[color,opacity] group-hover:text-copper group-hover:opacity-100">
              Case study
              <Icon
                name="arrow-right"
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </span>
          </div>

          {project.isPlaceholder && <PlaceholderTag className="mt-4 w-fit" />}
        </div>
      </Link>
    </article>
  );
}
