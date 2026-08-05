"use client";

import { AnalyticsEvent, track } from "@/lib/analytics";
import { Icon } from "@/components/ui/Icon";

/**
 * Case studies are frequently printed for prequalification submissions, so the
 * print stylesheet is a real deliverable rather than an afterthought.
 */
export function PrintButton({ project }: { project: string }) {
  return (
    <button
      type="button"
      data-print-hide
      onClick={() => {
        track(AnalyticsEvent.CaseStudyPrinted, { project });
        window.print();
      }}
      className="inline-flex h-11 items-center gap-2.5 border border-iron px-4 text-[0.8125rem] text-bone/75 transition-colors hover:border-bone/50 hover:text-bone"
    >
      <Icon name="print" size={16} />
      Print case study
    </button>
  );
}
