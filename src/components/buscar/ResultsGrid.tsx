import { SearchX } from "lucide-react";
import type { Case } from "@/lib/types";
import CaseCard from "./CaseCard";
import { dict } from "@/lib/i18n/config";

/** Grid of case results with a count and empty state. */
export default function ResultsGrid({ items }: { items: Case[] }) {
  return (
    <section className="space-y-3">
      <p className="text-sm text-muted">
        {items.length} {dict.search.resultsCount}
      </p>

      {items.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-[var(--radius-card)] border border-dashed border-line py-16 text-center">
          <SearchX className="size-10 text-faint" aria-hidden />
          <p className="text-sm text-muted">{dict.search.noResults}</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((item) => (
            <CaseCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </section>
  );
}
