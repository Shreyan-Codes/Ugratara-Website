import type { IconName } from "@/content/types";
import { cn } from "@/lib/utils";

export type UiIconName =
  | "arrow-right"
  | "arrow-up-right"
  | "arrow-down"
  | "chevron-down"
  | "chevron-right"
  | "plus"
  | "minus"
  | "close"
  | "menu"
  | "search"
  | "filter"
  | "download"
  | "phone"
  | "mail"
  | "pin"
  | "clock"
  | "check"
  | "alert"
  | "print"
  | "external"
  | "quote";

export type AnyIconName = IconName | UiIconName;

/**
 * Technical line icons. Stroke-based, single weight, no fills — drawn to read as
 * engineering notation rather than illustration.
 */
const paths: Record<AnyIconName, React.ReactNode> = {
  // --- Domain -------------------------------------------------------------
  building: (
    <>
      <path d="M4 21V6l7-3v18" />
      <path d="M11 10h9v11" />
      <path d="M7 9h1M7 13h1M7 17h1M15 14h1M15 18h1" />
      <path d="M2 21h20" />
    </>
  ),
  road: (
    <>
      <path d="M9 3 5 21M15 3l4 18" />
      <path d="M12 4v3M12 11v3M12 18v3" />
      <path d="M2 21h20" />
    </>
  ),
  bridge: (
    <>
      <path d="M2 11h20" />
      <path d="M2 15c4-6 16-6 20 0" />
      <path d="M6 11v9M12 11v9M18 11v9" />
      <path d="M2 20h20" />
    </>
  ),
  energy: (
    <>
      <path d="M3 20h18" />
      <path d="M6 20V9l6-5 6 5v11" />
      <path d="M12 4v16" />
      <path d="m10 12 2-3 2 3-2 3z" />
    </>
  ),
  industrial: (
    <>
      <path d="M3 21V11l5 3V11l5 3V9l8 5v7z" />
      <path d="M6 6V3h3v3" />
      <path d="M2 21h20" />
    </>
  ),
  engineering: (
    <>
      <path d="M12 3v18" />
      <path d="m12 3-7 15h14z" />
      <path d="M9 14h6" />
      <path d="M4 21h16" />
    </>
  ),
  water: (
    <>
      <path d="M12 3s6 6.5 6 10.5a6 6 0 0 1-12 0C6 9.5 12 3 12 3z" />
      <path d="M9 14a3 3 0 0 0 3 3" />
    </>
  ),
  procurement: (
    <>
      <path d="M3 7h18l-1.5 12h-15z" />
      <path d="M8 7V5a4 4 0 0 1 8 0v2" />
      <path d="M8 12h8" />
    </>
  ),
  management: (
    <>
      <path d="M4 4h16v16H4z" />
      <path d="M8 9h8M8 13h5M8 17h3" />
      <path d="M4 7h16" />
    </>
  ),
  maintenance: (
    <>
      <path d="m14 6 4-4 3 3-4 4" />
      <path d="M17 9 8 18l-4 1 1-4 9-9" />
      <path d="m5 5 3 3" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  leaf: (
    <>
      <path d="M20 4C10 4 4 9 4 16a4 4 0 0 0 4 4c7 0 12-6 12-16z" />
      <path d="M4 20 14 10" />
    </>
  ),
  gauge: (
    <>
      <path d="M4 18a8 8 0 1 1 16 0" />
      <path d="m12 18 4-6" />
      <path d="M4 18h16" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m15 9-2 4-4 2 2-4z" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 9 5-9 5-9-5z" />
      <path d="m3 13 9 5 9-5" />
    </>
  ),
  handshake: (
    <>
      <path d="M2 12h4l3-3 4 4 3-3 6 2" />
      <path d="m9 13 2 2 2-2 2 2" />
      <path d="M2 8h4M18 8h4" />
    </>
  ),

  // --- UI -----------------------------------------------------------------
  "arrow-right": (
    <>
      <path d="M4 12h16" />
      <path d="m14 6 6 6-6 6" />
    </>
  ),
  "arrow-up-right": (
    <>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </>
  ),
  "arrow-down": (
    <>
      <path d="M12 4v16" />
      <path d="m6 14 6 6 6-6" />
    </>
  ),
  "chevron-down": <path d="m6 9 6 6 6-6" />,
  "chevron-right": <path d="m9 6 6 6-6 6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  menu: <path d="M3 7h18M3 12h18M3 17h18" />,
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m16.5 16.5 4 4" />
    </>
  ),
  filter: <path d="M3 5h18l-7 8v6l-4 2v-8z" />,
  download: (
    <>
      <path d="M12 3v12" />
      <path d="m7 11 5 5 5-5" />
      <path d="M4 20h16" />
    </>
  ),
  phone: (
    <path d="M6 3h3l2 5-2 1a12 12 0 0 0 5 5l1-2 5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z" />
  ),
  mail: (
    <>
      <path d="M3 6h18v12H3z" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s7-6.5 7-11a7 7 0 1 0-14 0c0 4.5 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  check: <path d="m4 12 5 5L20 6" />,
  alert: (
    <>
      <path d="M12 4 2 20h20z" />
      <path d="M12 10v4M12 17h.01" />
    </>
  ),
  print: (
    <>
      <path d="M7 9V3h10v6" />
      <path d="M5 9h14v7h-3v5H8v-5H5z" />
      <path d="M8 16h8" />
    </>
  ),
  external: (
    <>
      <path d="M14 4h6v6" />
      <path d="M20 4 10 14" />
      <path d="M18 14v6H4V6h6" />
    </>
  ),
  quote: (
    <>
      <path d="M9 6C6 7.5 4.5 10 4.5 13H9v5H4v-5" />
      <path d="M19 6c-3 1.5-4.5 4-4.5 7H19v5h-5v-5" />
    </>
  ),
};

interface IconProps extends React.SVGProps<SVGSVGElement> {
  name: AnyIconName;
  size?: number;
  strokeWidth?: number;
}

export function Icon({ name, size = 24, strokeWidth = 1.25, className, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={cn("shrink-0", className)}
      {...rest}
    >
      {paths[name]}
    </svg>
  );
}
