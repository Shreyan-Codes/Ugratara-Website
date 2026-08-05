import { cn } from "@/lib/utils";

/**
 * Logotype: a structural node mark (frame, brace, chord) beside the wordmark.
 * The mark scales with the container height; the wordmark holds a fixed optical
 * size so it stays legible in the compact scrolled header.
 */
export function Wordmark({
  className,
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <span className={cn("flex items-center gap-3", className)}>
      <svg
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="h-full w-auto"
        strokeLinecap="square"
      >
        <path
          d="M2 30V6L16 2l14 4v24"
          stroke={tone === "light" ? "var(--color-bone)" : "var(--color-ink)"}
          strokeWidth="2"
        />
        <path
          d="M2 18h28"
          stroke="var(--color-copper)"
          strokeWidth="2"
        />
        <path
          d="M2 30 16 18l14 12M16 2v16"
          stroke={tone === "light" ? "var(--color-bone)" : "var(--color-ink)"}
          strokeWidth="2"
          strokeOpacity="0.4"
        />
      </svg>

      <span className="flex flex-col justify-center leading-none">
        <span
          className={cn(
            "font-[family-name:var(--font-display)] text-[0.9375rem] font-bold tracking-[0.06em] lg:text-[1.0625rem]",
            tone === "light" ? "text-bone" : "text-ink",
          )}
        >
          UGRATARA
        </span>
        <span
          className={cn(
            "mt-1 text-[0.5rem] font-medium uppercase tracking-[0.34em] lg:text-[0.5625rem]",
            tone === "light" ? "text-mist/70" : "text-ink/55",
          )}
        >
          Infrastructure
        </span>
      </span>
    </span>
  );
}
