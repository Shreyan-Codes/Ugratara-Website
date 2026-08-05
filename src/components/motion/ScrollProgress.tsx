"use client";

import { motion, useScroll, useSpring, useReducedMotion } from "framer-motion";

/**
 * Reading progress bar for long documents (case studies, articles, policy pages).
 * Presentational only — hidden from the accessibility tree.
 */
export function ScrollProgress() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      data-print-hide
      className="fixed inset-x-0 top-0 z-[60] h-0.5 bg-bone/5"
    >
      <motion.div
        className="h-full origin-left bg-copper"
        style={{ scaleX: reduced ? scrollYProgress : scaleX }}
      />
    </div>
  );
}
