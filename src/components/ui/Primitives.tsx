import Link from "next/link";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import { Icon } from "./Icon";

// ---------------------------------------------------------------------------
// Section heading
// ---------------------------------------------------------------------------

interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: string;
  align?: "left" | "center";
  as?: "h2" | "h3";
  className?: string;
  size?: "lg" | "xl";
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  as: Tag = "h2",
  size = "lg",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      {eyebrow && <span className={cn("eyebrow", align === "center" && "eyebrow-plain")}>{eyebrow}</span>}
      <Tag className={size === "xl" ? "display-xl max-w-[18ch]" : "display-lg max-w-[20ch]"}>
        {title}
      </Tag>
      {lead && <p className={cn("lead max-w-[62ch]", align === "center" && "mx-auto")}>{lead}</p>}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Tags & status
// ---------------------------------------------------------------------------

export function Tag({
  children,
  tone = "neutral",
  className,
}: {
  children: React.ReactNode;
  tone?: "neutral" | "accent" | "outline" | "dark";
  className?: string;
}) {
  const tones = {
    neutral: "bg-bone/10 text-mist",
    accent: "bg-copper/15 text-copper-soft",
    outline: "border border-current/25 text-mist",
    dark: "bg-ink/10 text-ink/70",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-1 text-[0.6875rem] font-medium uppercase tracking-[0.14em]",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

const statusTone: Record<string, string> = {
  completed: "text-mist before:bg-mist",
  ongoing: "text-copper-soft before:bg-copper",
  upcoming: "text-concrete before:bg-concrete",
};

export function StatusPill({ status, label }: { status: string; label: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-[0.6875rem] font-medium uppercase tracking-[0.16em]",
        "before:h-1.5 before:w-1.5 before:rounded-full before:content-['']",
        statusTone[status] ?? statusTone.completed,
      )}
    >
      {label}
    </span>
  );
}

/**
 * Marks sample content that must be replaced before launch. Controlled globally
 * by `site.showPlaceholderTags` so it can be switched off in one place once the
 * real records are entered.
 */
export function PlaceholderTag({
  label = "Sample record",
  className,
}: {
  label?: string;
  className?: string;
}) {
  if (!site.showPlaceholderTags) return null;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 border border-copper/30 bg-copper/10 px-2 py-0.5",
        "text-[0.625rem] font-medium uppercase tracking-[0.16em] text-copper-soft",
        className,
      )}
      title="Placeholder content — replace with verified company data before launch."
    >
      <span aria-hidden="true">◇</span>
      {label}
    </span>
  );
}

// ---------------------------------------------------------------------------
// Breadcrumbs
// ---------------------------------------------------------------------------

export function Breadcrumbs({
  items,
  className,
}: {
  items: { name: string; href: string }[];
  className?: string;
}) {
  return (
    <nav aria-label="Breadcrumb" className={cn("text-xs", className)}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-concrete">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.href} className="flex items-center gap-2">
              {isLast ? (
                <span aria-current="page" className="text-mist">
                  {item.name}
                </span>
              ) : (
                <>
                  <Link href={item.href} className="transition-colors hover:text-bone">
                    {item.name}
                  </Link>
                  <Icon name="chevron-right" size={12} className="text-concrete/60" />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

// ---------------------------------------------------------------------------
// Structured data
// ---------------------------------------------------------------------------

/**
 * Emits structured data as a single `@graph` when given more than one node.
 *
 * A graph is what lets the nodes reference each other by `@id` — the page node
 * points at the breadcrumb, the breadcrumb sits inside the site, the site is
 * published by the organisation. Parsed as loose sibling objects, each node is
 * an unconnected assertion and none of the page's authority accrues to the
 * brand entity.
 */
export function JsonLd({ data }: { data: object | object[] }) {
  const nodes = (Array.isArray(data) ? data : [data]).filter(Boolean) as Record<
    string,
    unknown
  >[];
  if (nodes.length === 0) return null;

  const payload =
    nodes.length === 1
      ? nodes[0]
      : {
          "@context": "https://schema.org",
          "@graph": nodes.map(({ "@context": _context, ...node }) => node),
        };

  return (
    <script
      type="application/ld+json"
      // Content is generated from typed, server-owned data — never user input.
      // `<` is still escaped so a stray "</script>" in copy cannot terminate
      // the block early and silently invalidate the whole graph.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload).replace(/</g, "\\u003c") }}
    />
  );
}

// ---------------------------------------------------------------------------
// Layout helpers
// ---------------------------------------------------------------------------

export function Rule({ className }: { className?: string }) {
  return <div role="presentation" className={cn("rule", className)} />;
}

/** Numbered list item used across capability, value and process grids. */
export function IndexedItem({
  index,
  title,
  children,
  className,
}: {
  index: number | string;
  title: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-3 border-t border-iron pt-6", className)}>
      <span className="index-num">{typeof index === "number" ? String(index).padStart(2, "0") : index}</span>
      <h3 className="display-md text-[1.25rem] leading-snug">{title}</h3>
      {children && <div className="prose-body text-[0.9375rem]">{children}</div>}
    </div>
  );
}

/** Definition row used in project fact tables and office details. */
export function FactRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[minmax(0,9rem)_1fr] gap-4 border-b border-iron py-4 text-sm">
      <dt className="text-xs uppercase tracking-[0.14em] text-concrete">{label}</dt>
      <dd className="text-bone/85">{value}</dd>
    </div>
  );
}

export function CheckList({
  items,
  className,
  columns = 1,
}: {
  items: string[];
  className?: string;
  columns?: 1 | 2;
}) {
  return (
    <ul
      className={cn(
        "grid gap-x-10 gap-y-3.5",
        columns === 2 && "sm:grid-cols-2",
        className,
      )}
    >
      {items.map((item) => (
        <li key={item} className="flex gap-3.5 text-[0.9375rem] leading-relaxed text-bone/75">
          <Icon name="check" size={16} className="mt-1 text-copper" strokeWidth={1.5} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
