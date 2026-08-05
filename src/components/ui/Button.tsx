import Link from "next/link";
import { cn } from "@/lib/utils";
import { Icon, type AnyIconName } from "./Icon";

type Variant = "primary" | "accent" | "outline" | "outline-dark" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2.5 font-medium tracking-tight " +
  "transition-[background-color,color,border-color,transform] duration-300 ease-[var(--ease-architect)] " +
  "disabled:cursor-not-allowed disabled:opacity-50 select-none";

const variants: Record<Variant, string> = {
  primary: "bg-bone text-ink hover:bg-white",
  accent: "bg-copper text-bone hover:bg-copper-soft hover:text-ink",
  outline:
    "border border-mist/25 text-bone hover:border-bone/70 hover:bg-bone/[0.04]",
  "outline-dark":
    "border border-ink/20 text-ink hover:border-ink/60 hover:bg-ink/[0.04]",
  ghost: "text-bone hover:text-copper-soft",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-[0.8125rem]",
  md: "h-12 px-6 text-sm",
  lg: "h-14 px-8 text-[0.9375rem]",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  icon?: AnyIconName;
  className?: string;
  children: React.ReactNode;
}

type ButtonProps = CommonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type AnchorProps = CommonProps & {
  href: string;
  /** External links get rel/target and an explicit new-window hint for AT. */
  external?: boolean;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">;

function content(children: React.ReactNode, icon?: AnyIconName) {
  return (
    <>
      <span>{children}</span>
      {icon && (
        <Icon
          name={icon}
          size={17}
          className="transition-transform duration-300 ease-[var(--ease-architect)] group-hover/btn:translate-x-1"
        />
      )}
    </>
  );
}

export function Button(props: ButtonProps | AnchorProps) {
  const { variant = "primary", size = "md", icon, className, children } = props;
  const classes = cn(base, variants[variant], sizes[size], className);

  if ("href" in props && props.href !== undefined) {
    const { href, external, variant: _v, size: _s, icon: _i, className: _c, children: _ch, ...rest } =
      props as AnchorProps;

    if (external) {
      return (
        <a
          href={href}
          className={classes}
          target="_blank"
          rel="noopener noreferrer"
          {...rest}
        >
          {content(children, icon)}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...rest}>
        {content(children, icon)}
      </Link>
    );
  }

  const { variant: _v, size: _s, icon: _i, className: _c, children: _ch, ...rest } =
    props as ButtonProps;

  return (
    <button className={classes} {...rest}>
      {content(children, icon)}
    </button>
  );
}
