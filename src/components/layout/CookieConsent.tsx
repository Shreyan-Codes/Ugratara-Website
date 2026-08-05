"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { analyticsEnabled } from "@/lib/analytics";

const STORAGE_KEY = "ug-cookie-consent";

/**
 * Cookie consent.
 *
 * Only rendered when an analytics provider is actually configured — a site with
 * no non-essential cookies must not display a consent banner. Choice is stored
 * in localStorage; analytics scripts read it before initialising.
 */
export function CookieConsent() {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!analyticsEnabled) return;
    try {
      if (!window.localStorage.getItem(STORAGE_KEY)) setVisible(true);
    } catch {
      // Private mode or storage disabled — do not block the page.
    }
  }, []);

  const decide = (value: "accepted" | "declined") => {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch {
      /* no-op */
    }
    setVisible(false);
    if (value === "accepted") window.dispatchEvent(new Event("ug:consent-granted"));
  };

  if (!analyticsEnabled) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Cookie preferences"
          data-print-hide
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
          animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-4 bottom-4 z-[70] mx-auto max-w-3xl border border-iron bg-graphite/98 p-6 shadow-2xl backdrop-blur-md sm:inset-x-6"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="prose-body max-w-[62ch] text-[0.875rem]">
              We use essential cookies to run this site and optional analytics cookies to understand
              how it is used. You can decline analytics without affecting any functionality.{" "}
              <Link href="/legal/cookies" className="text-copper-soft underline underline-offset-4">
                Cookie policy
              </Link>
              .
            </p>
            <div className="flex shrink-0 gap-3">
              <button
                type="button"
                onClick={() => decide("declined")}
                className="h-11 border border-iron px-5 text-[0.8125rem] text-bone/80 transition-colors hover:border-bone/50 hover:text-bone"
              >
                Decline
              </button>
              <button
                type="button"
                onClick={() => decide("accepted")}
                className="h-11 bg-bone px-5 text-[0.8125rem] font-medium text-ink transition-colors hover:bg-white"
              >
                Accept analytics
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function hasAnalyticsConsent(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "accepted";
  } catch {
    return false;
  }
}
