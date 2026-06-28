"use client";

import { useMemo, useState } from "react";
import TopBar from "@/components/layout/TopBar";
import SearchBar from "@/components/buscar/SearchBar";
import FilterBar, {
  type CategoryFilter,
  type StatusFilter,
} from "@/components/buscar/FilterBar";
import ResultsGrid from "@/components/buscar/ResultsGrid";
import { cases } from "@/lib/mock/cases";
import { categoryLabel, statusLabel } from "@/lib/case-display";
import { dict } from "@/lib/i18n/config";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [status, setStatus] = useState<StatusFilter>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();

    return cases.filter((c) => {
      if (category !== "all" && c.category !== category) return false;
      if (status !== null && c.status !== status) return false;

      if (q.length === 0) return true;

      // Natural-language-ish match across the visible text fields.
      const haystack = [
        c.name,
        c.description,
        c.identifyingMarks,
        c.lastSeenLocation,
        c.id,
        categoryLabel(c.category),
        statusLabel(c.status),
        c.isMinor ? dict.search.minorTitle : "",
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return q.split(/\s+/).every((term) => haystack.includes(term));
    });
  }, [query, category, status]);

  return (
    <>
      <TopBar title={dict.search.title} showBack />
      <main className="flex flex-col gap-5 p-4">
        <SearchBar value={query} onChange={setQuery} />
        <FilterBar
          category={category}
          onCategoryChange={setCategory}
          status={status}
          onStatusChange={setStatus}
        />
        <ResultsGrid items={results} />
      </main>
    </>
  );
}
