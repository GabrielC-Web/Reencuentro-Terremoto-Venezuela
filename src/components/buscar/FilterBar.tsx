"use client";

import type { Category, CaseStatus } from "@/lib/types";
import { cn } from "@/lib/utils";
import { dict } from "@/lib/i18n/config";

export type CategoryFilter = "all" | Category;
export type StatusFilter = CaseStatus | null;

const categoryOptions: { value: CategoryFilter; label: string }[] = [
  { value: "all", label: dict.search.filterAll },
  { value: "adult", label: dict.search.filterAdults },
  { value: "elder", label: dict.search.filterElders },
  { value: "minor", label: dict.search.filterMinors },
  { value: "pet", label: dict.search.filterPets },
];

// The search view exposes a subset of statuses as quick filters.
const statusOptions: { value: CaseStatus; label: string }[] = [
  { value: "searching", label: dict.status.searching },
  { value: "found_alive", label: dict.status.found_alive },
  { value: "in_shelter", label: dict.status.in_shelter },
];

interface FilterBarProps {
  category: CategoryFilter;
  onCategoryChange: (value: CategoryFilter) => void;
  status: StatusFilter;
  onStatusChange: (value: StatusFilter) => void;
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-full px-3.5 py-1.5 text-sm font-medium whitespace-nowrap transition-colors",
        active
          ? "bg-gradient-to-r from-accent to-accent-2 text-white"
          : "border border-line bg-surface-2 text-muted hover:text-fg",
      )}
    >
      {children}
    </button>
  );
}

/** Toggleable category and status filter chips. */
export default function FilterBar({
  category,
  onCategoryChange,
  status,
  onStatusChange,
}: FilterBarProps) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {categoryOptions.map((opt) => (
          <Chip
            key={opt.value}
            active={category === opt.value}
            onClick={() => onCategoryChange(opt.value)}
          >
            {opt.label}
          </Chip>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-faint">
          {dict.search.filtersStatus}:
        </span>
        {statusOptions.map((opt) => (
          <Chip
            key={opt.value}
            active={status === opt.value}
            // Clicking the active status again clears the filter.
            onClick={() =>
              onStatusChange(status === opt.value ? null : opt.value)
            }
          >
            {opt.label}
          </Chip>
        ))}
      </div>
    </div>
  );
}
