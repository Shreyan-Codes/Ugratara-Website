import Image from "next/image";
import type { ImageRef } from "@/content/types";
import { cn } from "@/lib/utils";
import { PlaceholderVisual } from "./PlaceholderVisual";

interface FigureProps {
  image: ImageRef;
  /** Tailwind aspect utility, e.g. "aspect-[4/3]". Omit when the parent sets height. */
  ratio?: string;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  priority?: boolean;
  /** Darkening layer for text placed over the image. */
  overlay?: "none" | "soft" | "strong" | "gradient";
  /** Placeholder art direction. Real photography is not colour-filtered. */
  tone?: "light" | "dark";
  caption?: string;
  seedKey?: string;
  children?: React.ReactNode;
}

const overlayClass: Record<NonNullable<FigureProps["overlay"]>, string> = {
  none: "",
  soft: "bg-ink/35",
  strong: "bg-ink/60",
  gradient: "bg-gradient-to-t from-ink via-ink/55 to-ink/10",
};

/**
 * The single image primitive. Renders real photography when `image.src` is set
 * and an art-directed placeholder otherwise, so no page depends on assets that
 * have not been delivered yet.
 */
export function Figure({
  image,
  ratio,
  className,
  imageClassName,
  sizes = "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 40vw",
  priority = false,
  overlay = "none",
  tone = "light",
  caption,
  seedKey,
  children,
}: FigureProps) {
  const key = seedKey ?? image.alt;

  return (
    <figure className={cn("group/figure relative overflow-hidden bg-graphite", ratio, className)}>
      {image.src ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          priority={priority}
          className={cn("object-cover", imageClassName)}
        />
      ) : (
        <>
          <PlaceholderVisual variant={image.variant} tone={tone} seedKey={key} />
          {/* Alt text still reaches assistive technology while the slot is empty. */}
          <span className="sr-only">{image.alt}</span>
        </>
      )}

      {overlay !== "none" && (
        <div aria-hidden="true" className={cn("absolute inset-0", overlayClass[overlay])} />
      )}

      {children}

      {caption && (
        <figcaption className="on-dark absolute inset-x-0 bottom-0 bg-ink/80 px-4 py-2.5 text-xs leading-snug text-mist backdrop-blur-sm">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
