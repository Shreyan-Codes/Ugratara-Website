"use client";

import { useMemo, useState } from "react";
import type { EquipmentItem } from "@/content/types";
import { equipmentCategories } from "@/content/company-data";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

/**
 * Searchable plant register. Prequalification reviewers look for specific
 * machine types and capacities, so search covers name, make, capacity and
 * deployment rather than name alone.
 */
export function EquipmentDirectory({ items }: { items: EquipmentItem[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return items.filter((item) => {
      if (category && item.category !== category) return false;
      if (!needle) return true;
      return `${item.name} ${item.make} ${item.capacity} ${item.deployment} ${item.id}`
        .toLowerCase()
        .includes(needle);
    });
  }, [items, query, category]);

  const totalUnits = results.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div>
      <div className="flex flex-col gap-6 border-b border-iron pb-8">
        <div className="flex flex-wrap items-center gap-4">
          <div className="relative min-w-[16rem] flex-1">
            <label htmlFor="equipment-search" className="sr-only">
              Search equipment by type, make or capacity
            </label>
            <Icon
              name="search"
              size={17}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-concrete"
            />
            <input
              id="equipment-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search plant — e.g. excavator, 30 t, paver"
              className="h-12 w-full border border-iron bg-ink/40 pl-11 pr-4 text-[0.9375rem] text-bone placeholder:text-concrete/70 transition-colors focus:border-copper focus:outline-none"
            />
          </div>

          <p className="text-[0.875rem] text-concrete">
            <span className="text-bone">{results.length}</span> types ·{" "}
            <span className="text-bone">{totalUnits}</span> units
          </p>
        </div>

        <ul className="flex flex-wrap gap-2">
          <li>
            <button
              type="button"
              aria-pressed={category === null}
              onClick={() => setCategory(null)}
              className={cn(
                "border px-3.5 py-2 text-[0.8125rem] transition-colors",
                category === null
                  ? "border-copper bg-copper/15 text-bone"
                  : "border-iron text-bone/70 hover:border-bone/40 hover:text-bone",
              )}
            >
              All categories
            </button>
          </li>
          {equipmentCategories.map((cat) => (
            <li key={cat.slug}>
              <button
                type="button"
                aria-pressed={category === cat.slug}
                onClick={() => setCategory((current) => (current === cat.slug ? null : cat.slug))}
                className={cn(
                  "border px-3.5 py-2 text-[0.8125rem] transition-colors",
                  category === cat.slug
                    ? "border-copper bg-copper/15 text-bone"
                    : "border-iron text-bone/70 hover:border-bone/40 hover:text-bone",
                )}
              >
                {cat.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <p role="status" aria-live="polite" className="sr-only">
        {results.length} equipment types listed.
      </p>

      {results.length === 0 ? (
        <div className="py-20">
          <h3 className="display-md">No plant matches that search.</h3>
          <p className="prose-body mt-4 max-w-[52ch]">
            The register lists owned plant. Specialist equipment is contracted per project — ask us
            about a specific machine or capacity and we will confirm availability.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory(null);
            }}
            className="mt-6 text-sm text-copper-soft underline underline-offset-4"
          >
            Reset the search
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[46rem] border-collapse text-left">
            <caption className="sr-only">
              Plant and equipment register with make, capacity, quantity and typical deployment
            </caption>
            <thead>
              <tr className="border-b border-iron">
                {["Ref", "Equipment", "Capacity", "Qty", "Typical deployment"].map((heading) => (
                  <th
                    key={heading}
                    scope="col"
                    className="py-4 pr-6 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-concrete"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {results.map((item) => (
                <tr key={item.id} className="border-b border-iron/70 align-top">
                  <td className="py-5 pr-6 font-[family-name:var(--font-mono)] text-[0.75rem] text-concrete">
                    {item.id}
                  </td>
                  <td className="py-5 pr-6">
                    <p className="text-[0.9375rem] text-bone">{item.name}</p>
                    <p className="mt-1 text-xs text-concrete">{item.make}</p>
                  </td>
                  <td className="py-5 pr-6 text-[0.875rem] text-bone/75">{item.capacity}</td>
                  <td className="py-5 pr-6 text-[0.9375rem] tabular-nums text-copper">
                    {item.quantity}
                  </td>
                  <td className="py-5 pr-6 text-[0.875rem] text-concrete">{item.deployment}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
