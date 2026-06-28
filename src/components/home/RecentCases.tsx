import Link from "next/link";
import { ChevronRight } from "lucide-react";
import CaseCard from "@/components/buscar/CaseCard";
import { getRecentCases } from "@/lib/mock/cases";
import { dict } from "@/lib/i18n/config";

/** Grid of the most recently reported cases. */
export default function RecentCases() {
  const recent = getRecentCases(4);

  return (
    <section className="space-y-4">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-fg">{dict.home.recentTitle}</h2>
          <p className="text-sm text-muted">{dict.home.recentSubtitle}</p>
        </div>
        <Link
          href="/buscar"
          className="flex shrink-0 items-center gap-1 text-sm font-medium text-accent-2 hover:underline"
        >
          {dict.home.viewAll}
          <ChevronRight className="size-4" />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {recent.map((item) => (
          <CaseCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
