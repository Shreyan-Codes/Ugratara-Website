"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { headerCta, primaryNav, type NavItem } from "@/content/navigation";
import { AnalyticsEvent, track } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";
import { Wordmark } from "./Wordmark";
import { LanguageSwitcher } from "./LanguageSwitcher";

interface HeaderProps {
  /** Overrides the route-based default. */
  transparent?: boolean;
}

/** Routes whose hero sits behind a transparent header until the user scrolls. */
const TRANSPARENT_ROUTES = new Set(["/"]);

export function Header({ transparent: transparentProp }: HeaderProps = {}) {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const [hydrated, setHydrated] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  // Render the same solid header on the server and during the first client
  // pass. Next's pathname can briefly reflect the previous route while the
  // App Router hydrates, which otherwise changes every header colour token.
  useEffect(() => setHydrated(true), []);

  const transparent =
    hydrated && (transparentProp ?? TRANSPARENT_ROUTES.has(pathname));

  // --- Scroll state -------------------------------------------------------
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // --- Close on navigation ------------------------------------------------
  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  // --- Escape closes any open layer --------------------------------------
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpenMenu(null);
      setMobileOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // --- Lock background scroll while the mobile panel is open --------------
  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileOpen]);

  // --- Hover intent -------------------------------------------------------
  const cancelClose = useCallback(() => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  const scheduleClose = useCallback(() => {
    cancelClose();
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), 180);
  }, [cancelClose]);

  useEffect(() => () => cancelClose(), [cancelClose]);

  const isSolid = !transparent || scrolled || openMenu !== null || mobileOpen;
  const activeItem = primaryNav.find((item) => item.label === openMenu);

  return (
    <header
      data-site-header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500",
        "ease-[var(--ease-architect)]",
        isSolid
          ? "border-b border-iron bg-daylight/95 text-ink shadow-[0_10px_35px_rgba(32,48,51,0.06)] backdrop-blur-md supports-[backdrop-filter]:bg-daylight/[0.88]"
          : "border-b border-transparent bg-transparent",
      )}
      onMouseLeave={scheduleClose}
    >
      <div className="shell-wide">
        <div
          className={cn(
            "flex items-center justify-between gap-6 transition-[height] duration-500",
            scrolled ? "h-16 lg:h-[4.5rem]" : "h-[4.5rem] lg:h-24",
          )}
        >
          <Link
            href="/"
            className="relative z-50 shrink-0"
            aria-label="Ugratara Infrastructure — home"
          >
            <Wordmark
              tone={isSolid ? "dark" : "light"}
              className={cn("transition-all duration-500", scrolled ? "h-7" : "h-8 lg:h-9")}
            />
          </Link>

          {/* ---------------- Desktop navigation ---------------- */}
          <nav aria-label="Primary" className="hidden xl:block" ref={navRef}>
            <ul className="flex items-center">
              {primaryNav.map((item) => {
                const active =
                  pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
                return (
                  <li key={item.label} onMouseEnter={() => {
                    cancelClose();
                    setOpenMenu(item.mega ? item.label : null);
                  }}>
                    {item.mega ? (
                      <button
                        type="button"
                        aria-expanded={openMenu === item.label}
                        aria-controls={`mega-${item.label.toLowerCase()}`}
                        onClick={() =>
                          setOpenMenu((current) => (current === item.label ? null : item.label))
                        }
                        className={cn(
                          "flex items-center gap-1.5 px-3.5 py-2 text-[0.8125rem] font-medium tracking-tight",
                          "transition-colors duration-200",
                          isSolid
                            ? active || openMenu === item.label
                              ? "text-ink"
                              : "text-ink/60 hover:text-ink"
                            : active || openMenu === item.label
                              ? "text-bone"
                              : "text-bone/65 hover:text-bone",
                        )}
                      >
                        {item.label}
                        <Icon
                          name="chevron-down"
                          size={13}
                          className={cn(
                            "transition-transform duration-300",
                            openMenu === item.label && "rotate-180",
                          )}
                        />
                      </button>
                    ) : (
                      <Link
                        href={item.href}
                        className={cn(
                          "block px-3.5 py-2 text-[0.8125rem] font-medium tracking-tight transition-colors duration-200",
                          isSolid
                            ? active
                              ? "text-ink"
                              : "text-ink/60 hover:text-ink"
                            : active
                              ? "text-bone"
                              : "text-bone/65 hover:text-bone",
                        )}
                        aria-current={active ? "page" : undefined}
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2 lg:gap-4">
            <LanguageSwitcher tone={isSolid ? "dark" : "light"} className="hidden lg:flex" />

            <Link
              href={headerCta.href}
              onClick={() => track(AnalyticsEvent.CtaClicked, { location: "header", label: headerCta.label })}
              className={cn(
                "hidden h-11 items-center gap-2.5 bg-saffron px-5 text-[0.8125rem] font-semibold text-ink md:inline-flex",
                "transition-colors duration-300 hover:bg-kiln hover:text-bone",
              )}
            >
              {headerCta.label}
              <Icon name="arrow-right" size={15} />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              className={cn(
                "relative z-50 flex h-11 w-11 items-center justify-center xl:hidden",
                isSolid ? "text-ink" : "text-bone",
              )}
            >
              <span className="sr-only">{mobileOpen ? "Close menu" : "Open menu"}</span>
              <Icon name={mobileOpen ? "close" : "menu"} size={22} />
            </button>
          </div>
        </div>
      </div>

      {/* ---------------- Mega menu ---------------- */}
      <AnimatePresence>
        {activeItem?.mega && (
          <motion.div
            id={`mega-${activeItem.label.toLowerCase()}`}
            key={activeItem.label}
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={cancelClose}
            onMouseLeave={scheduleClose}
            className="surface-daylight absolute inset-x-0 top-full hidden border-b border-iron bg-daylight xl:block"
          >
            <div className="shell-wide grid grid-cols-[minmax(0,20rem)_1fr] gap-16 py-12">
              <div className="flex flex-col gap-5 border-r border-iron pr-12">
                <span className="eyebrow">{activeItem.label}</span>
                <h2 className="display-md max-w-[16ch]">{activeItem.mega.intro.title}</h2>
                <p className="prose-body text-[0.9375rem]">{activeItem.mega.intro.body}</p>
                <Link
                  href={activeItem.mega.intro.ctaHref}
                  className="link-line mt-2 w-fit text-sm text-kiln"
                >
                  {activeItem.mega.intro.ctaLabel}
                  <Icon name="arrow-right" size={15} />
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-10">
                {activeItem.mega.columns.map((column) => (
                  <div key={column.heading} className="flex flex-col gap-4">
                    <h3 className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-concrete">
                      {column.heading}
                    </h3>
                    <ul className="flex flex-col">
                      {column.links.map((link) => (
                        <li key={link.href}>
                          <Link
                            href={link.href}
                            className="group/link block border-t border-iron py-3 transition-colors hover:border-copper/50"
                          >
                            <span className="flex items-center justify-between gap-3 text-[0.9375rem] text-ink/80 transition-colors group-hover/link:text-kiln">
                              {link.label}
                              <Icon
                                name="arrow-up-right"
                                size={14}
                                className="text-concrete opacity-0 transition-opacity group-hover/link:opacity-100"
                              />
                            </span>
                            {link.description && (
                              <span className="mt-1 block text-[0.8125rem] leading-snug text-concrete">
                                {link.description}
                              </span>
                            )}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---------------- Mobile menu ---------------- */}
      <AnimatePresence>
        {mobileOpen && <MobileMenu items={primaryNav} onClose={() => setMobileOpen(false)} />}
      </AnimatePresence>
    </header>
  );
}

// ---------------------------------------------------------------------------
// Mobile menu
// ---------------------------------------------------------------------------

function MobileMenu({ items, onClose }: { items: NavItem[]; onClose: () => void }) {
  const reduced = useReducedMotion();
  const [expanded, setExpanded] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Move focus into the panel when it opens so keyboard users are not stranded.
  useEffect(() => {
    panelRef.current?.focus();
  }, []);

  return (
    <motion.div
      id="mobile-menu"
      ref={panelRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      initial={reduced ? { opacity: 0 } : { opacity: 0, clipPath: "inset(0 0 100% 0)" }}
      animate={reduced ? { opacity: 1 } : { opacity: 1, clipPath: "inset(0 0 0% 0)" }}
      exit={reduced ? { opacity: 0 } : { opacity: 0, clipPath: "inset(0 0 100% 0)" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="surface-daylight fixed inset-0 top-0 z-40 overflow-y-auto overscroll-contain bg-daylight pt-[4.5rem] text-ink xl:hidden"
    >
      <nav aria-label="Mobile" className="shell flex min-h-full flex-col pb-12 pt-6">
        <ul className="flex flex-col">
          {items.map((item, index) => (
            <li key={item.label} className="border-b border-iron">
              {item.mega ? (
                <>
                  <div className="flex items-stretch">
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className="flex flex-1 items-center gap-4 py-5 text-[1.375rem] tracking-tight text-ink"
                    >
                      <span className="index-num w-8">{String(index + 1).padStart(2, "0")}</span>
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      onClick={() =>
                        setExpanded((current) => (current === item.label ? null : item.label))
                      }
                      aria-expanded={expanded === item.label}
                      aria-label={`${expanded === item.label ? "Collapse" : "Expand"} ${item.label}`}
                      className="flex w-12 items-center justify-center text-concrete"
                    >
                      <Icon
                        name="plus"
                        size={20}
                        className={cn(
                          "transition-transform duration-300",
                          expanded === item.label && "rotate-45",
                        )}
                      />
                    </button>
                  </div>

                  <AnimatePresence initial={false}>
                    {expanded === item.label && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="flex flex-col gap-6 pb-6 pl-12">
                          {item.mega.columns.map((column) => (
                            <div key={column.heading}>
                              <h3 className="mb-2 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-concrete">
                                {column.heading}
                              </h3>
                              <ul className="flex flex-col gap-0.5">
                                {column.links.map((link) => (
                                  <li key={link.href}>
                                    <Link
                                      href={link.href}
                                      onClick={onClose}
                                      className="block py-2 text-[0.9375rem] text-ink/70"
                                    >
                                      {link.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </>
              ) : (
                <Link
                  href={item.href}
                  onClick={onClose}
                  className="flex items-center gap-4 py-5 text-[1.375rem] tracking-tight text-ink"
                >
                  <span className="index-num w-8">{String(index + 1).padStart(2, "0")}</span>
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col gap-4">
          <Link
            href={headerCta.href}
            onClick={() => {
              track(AnalyticsEvent.CtaClicked, { location: "mobile_menu", label: headerCta.label });
              onClose();
            }}
            className="flex h-14 items-center justify-center gap-2.5 bg-saffron text-sm font-semibold text-ink"
          >
            {headerCta.label}
            <Icon name="arrow-right" size={16} />
          </Link>
          <LanguageSwitcher tone="dark" className="justify-center" />
        </div>
      </nav>
    </motion.div>
  );
}
