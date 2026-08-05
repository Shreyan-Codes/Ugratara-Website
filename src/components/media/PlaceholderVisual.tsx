import type { PlaceholderVariant } from "@/content/types";
import { seedFrom } from "@/lib/utils";

/**
 * Art-directed image placeholder.
 *
 * Renders a technical-drawing composition per image slot until real photography
 * is supplied. Pure SVG — no network request, no layout shift, no client JS.
 * The `direction` field on each ImageRef carries the photography brief that
 * should replace it. See docs/PLACEHOLDERS.md.
 */

const stroke = "currentColor";
const accent = "var(--color-copper)";

function Geometry({ variant }: { variant: PlaceholderVariant }) {
  switch (variant) {
    case "bridge":
      return (
        <g fill="none" strokeLinecap="square">
          <path d="M0 372 H800" stroke={stroke} strokeOpacity="0.28" strokeWidth="2" />
          <path d="M0 386 H800" stroke={stroke} strokeOpacity="0.14" />
          <path d="M150 372 V520 M400 372 V540 M650 372 V520" stroke={stroke} strokeOpacity="0.24" strokeWidth="2" />
          <path d="M120 520 H180 M370 540 H430 M620 520 H680" stroke={stroke} strokeOpacity="0.18" />
          <path
            d="M0 300 Q200 372 400 300 Q600 228 800 300"
            stroke={accent}
            strokeOpacity="0.55"
            strokeWidth="1.5"
          />
          <path
            d="M60 336 V372 M180 330 V372 M300 322 V372 M420 320 V372 M540 300 V372 M660 288 V372 M760 296 V372"
            stroke={stroke}
            strokeOpacity="0.16"
          />
          <path d="M0 540 H800" stroke={stroke} strokeOpacity="0.1" />
        </g>
      );
    case "highway":
      return (
        <g fill="none" strokeLinecap="square">
          <path d="M0 330 H800" stroke={stroke} strokeOpacity="0.2" />
          <path d="M330 330 L120 600 M470 330 L680 600" stroke={stroke} strokeOpacity="0.3" strokeWidth="2" />
          <path d="M400 330 L400 600" stroke={accent} strokeOpacity="0.45" strokeDasharray="16 22" strokeWidth="2" />
          <path d="M362 330 L250 600 M438 330 L550 600" stroke={stroke} strokeOpacity="0.12" />
          <path d="M0 330 L330 330 M470 330 L800 330" stroke={stroke} strokeOpacity="0.14" />
          <path d="M120 250 V330 M212 272 V330 M660 250 V330 M588 272 V330" stroke={stroke} strokeOpacity="0.18" />
          <path d="M0 452 H198 M602 452 H800" stroke={stroke} strokeOpacity="0.08" />
        </g>
      );
    case "tower":
      return (
        <g fill="none" strokeLinecap="square">
          <path d="M250 600 V150 H550 V600" stroke={stroke} strokeOpacity="0.3" strokeWidth="2" />
          {[195, 240, 285, 330, 375, 420, 465, 510, 555].map((y) => (
            <path key={y} d={`M250 ${y} H550`} stroke={stroke} strokeOpacity="0.14" />
          ))}
          <path d="M325 150 V600 M400 150 V600 M475 150 V600" stroke={stroke} strokeOpacity="0.1" />
          <path d="M250 240 H550" stroke={accent} strokeOpacity="0.5" strokeWidth="1.5" />
          <path d="M180 600 V300 H250 M550 300 H620 V600" stroke={stroke} strokeOpacity="0.16" />
          <path d="M400 150 V80 M370 96 H430" stroke={stroke} strokeOpacity="0.22" />
        </g>
      );
    case "hydro":
      return (
        <g fill="none" strokeLinecap="square">
          <path d="M0 240 L210 420 L590 420 L800 240" stroke={stroke} strokeOpacity="0.26" strokeWidth="2" />
          <path d="M210 420 Q400 350 590 420" stroke={accent} strokeOpacity="0.5" strokeWidth="2" />
          <path d="M210 420 V600 M590 420 V600" stroke={stroke} strokeOpacity="0.2" />
          {[456, 492, 528, 564].map((y) => (
            <path key={y} d={`M240 ${y} H560`} stroke={stroke} strokeOpacity="0.1" />
          ))}
          <path d="M300 420 V600 M400 420 V600 M500 420 V600" stroke={stroke} strokeOpacity="0.12" />
          <path d="M0 300 L150 300 M650 300 L800 300" stroke={stroke} strokeOpacity="0.1" />
        </g>
      );
    case "industrial":
      return (
        <g fill="none" strokeLinecap="square">
          <path d="M100 540 V300 H700 V540" stroke={stroke} strokeOpacity="0.28" strokeWidth="2" />
          <path d="M100 300 L250 230 L400 300 L550 230 L700 300" stroke={stroke} strokeOpacity="0.22" strokeWidth="2" />
          <path
            d="M100 300 L250 230 M250 230 L400 300 M400 300 L550 230 M550 230 L700 300"
            stroke={accent}
            strokeOpacity="0.32"
          />
          <path d="M170 300 V540 M320 300 V540 M470 300 V540 M620 300 V540" stroke={stroke} strokeOpacity="0.12" />
          <path d="M620 230 V120 M660 230 V150" stroke={stroke} strokeOpacity="0.24" strokeWidth="2" />
          <path d="M0 540 H800" stroke={stroke} strokeOpacity="0.16" />
          <path d="M0 570 H800" stroke={stroke} strokeOpacity="0.08" />
        </g>
      );
    case "survey":
      return (
        <g fill="none" strokeLinecap="square">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path
              key={i}
              d={`M0 ${180 + i * 62} Q200 ${140 + i * 62} 400 ${190 + i * 62} T800 ${160 + i * 62}`}
              stroke={stroke}
              strokeOpacity={0.16 - i * 0.015}
            />
          ))}
          <circle cx="520" cy="286" r="54" stroke={accent} strokeOpacity="0.5" />
          <circle cx="520" cy="286" r="6" stroke={accent} strokeOpacity="0.7" />
          <path d="M430 286 H610 M520 196 V376" stroke={accent} strokeOpacity="0.35" />
          <path d="M180 420 L220 356 L260 420 Z" stroke={stroke} strokeOpacity="0.24" />
          <path d="M220 356 V300" stroke={stroke} strokeOpacity="0.18" />
        </g>
      );
    case "urban":
      return (
        <g fill="none" strokeLinecap="square">
          <path
            d="M40 600 V420 H130 V330 H210 V468 H300 V270 H392 V400 H470 V210 H560 V378 H650 V300 H760 V600"
            stroke={stroke}
            strokeOpacity="0.26"
            strokeWidth="2"
          />
          {[300, 348, 396, 444, 492, 540].map((y) => (
            <path key={y} d={`M40 ${y} H760`} stroke={stroke} strokeOpacity="0.07" />
          ))}
          <path d="M0 546 H800" stroke={accent} strokeOpacity="0.4" strokeWidth="1.5" />
          <path d="M0 576 H800" stroke={stroke} strokeOpacity="0.12" />
          <path d="M470 210 V150 M515 150 H470" stroke={stroke} strokeOpacity="0.2" />
        </g>
      );
    case "earthwork":
    default:
      return (
        <g fill="none" strokeLinecap="square">
          <path
            d="M0 240 H180 V310 H340 V380 H500 V450 H660 V520 H800"
            stroke={stroke}
            strokeOpacity="0.28"
            strokeWidth="2"
          />
          <path
            d="M0 276 H180 M180 346 H340 M340 416 H500 M500 486 H660"
            stroke={accent}
            strokeOpacity="0.35"
          />
          <path
            d="M180 240 V310 M340 310 V380 M500 380 V450 M660 450 V520"
            stroke={stroke}
            strokeOpacity="0.18"
          />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <path
              key={i}
              d={`M${60 + i * 92} 600 L${20 + i * 92} 540`}
              stroke={stroke}
              strokeOpacity="0.1"
            />
          ))}
          <path d="M0 600 H800" stroke={stroke} strokeOpacity="0.14" />
        </g>
      );
  }
}

interface Props {
  variant?: PlaceholderVariant;
  tone?: "light" | "dark";
  /** Used to vary the annotation index so repeated variants do not look cloned. */
  seedKey: string;
  label?: string;
}

export function PlaceholderVisual({ variant = "earthwork", tone = "light", seedKey, label }: Props) {
  const seed = seedFrom(seedKey);
  const figure = String((seed % 48) + 1).padStart(2, "0");
  const scale = ((seed % 5) + 1) * 25;

  return (
    <svg
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid slice"
      className={`absolute inset-0 h-full w-full ${tone === "light" ? "text-ink" : "text-mist"}`}
      role="presentation"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        {/* The light treatment is the default for the daylight system. Dark is
            kept for cinematic heroes and safety imagery with overlaid copy. */}
        <linearGradient id={`ug-bg-${figure}`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor={tone === "light" ? "#f8ecd6" : "#33494b"} />
          <stop offset="55%" stopColor={tone === "light" ? "#ead6b5" : "#203033"} />
          <stop offset="100%" stopColor={tone === "light" ? "#d8bc8e" : "#152426"} />
        </linearGradient>
        <pattern id={`ug-grid-${figure}`} width="50" height="50" patternUnits="userSpaceOnUse">
          <path d="M50 0 H0 V50" fill="none" stroke={stroke} strokeOpacity="0.07" strokeWidth="1" />
        </pattern>
      </defs>

      <rect width="800" height="600" fill={`url(#ug-bg-${figure})`} />
      <rect width="800" height="600" fill={`url(#ug-grid-${figure})`} />

      <Geometry variant={variant} />

      {/* Technical annotation frame */}
      <g stroke={stroke} strokeOpacity="0.22" fill="none">
        <path d="M28 28 H70 M28 28 V70" />
        <path d="M772 28 H730 M772 28 V70" />
        <path d="M28 572 H70 M28 572 V530" />
        <path d="M772 572 H730 M772 572 V530" />
      </g>

      <text
        x="28"
        y="586"
        fill={stroke}
        fillOpacity="0.4"
        fontSize="11"
        letterSpacing="2"
        fontFamily="ui-monospace, monospace"
      >
        {(label ?? "IMAGE PLACEHOLDER").toUpperCase()}
      </text>
      <text
        x="772"
        y="586"
        textAnchor="end"
        fill={stroke}
        fillOpacity="0.3"
        fontSize="11"
        letterSpacing="2"
        fontFamily="ui-monospace, monospace"
      >
        {`FIG.${figure} · 1:${scale}`}
      </text>
    </svg>
  );
}
