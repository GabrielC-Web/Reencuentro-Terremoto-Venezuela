"use client";

import { useState } from "react";
import TopBar from "@/components/layout/TopBar";
import ResourceSection from "@/components/biblioteca/ResourceSection";
import {
  getSearcherResources,
  getReportedResources,
} from "@/lib/mock/library";
import { cn } from "@/lib/utils";
import { dict } from "@/lib/i18n/config";

type Tab = "searcher" | "reported";

const tabs: { id: Tab; label: string }[] = [
  { id: "searcher", label: dict.library.tabSearcher },
  { id: "reported", label: dict.library.tabReported },
];

export default function LibraryPage() {
  const [tab, setTab] = useState<Tab>("searcher");

  const resources =
    tab === "searcher" ? getSearcherResources() : getReportedResources();

  return (
    <>
      <TopBar title={dict.library.title} showBack />
      <main className="flex flex-col gap-5 p-4">
        <p className="text-sm text-muted">{dict.library.subtitle}</p>

        {/* Tabs */}
        <div
          role="tablist"
          aria-label={dict.library.title}
          className="grid grid-cols-2 gap-1 rounded-[var(--radius-control)] border border-line bg-surface-2 p-1"
        >
          {tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={cn(
                "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                tab === t.id
                  ? "bg-gradient-to-r from-accent to-accent-2 text-white"
                  : "text-muted hover:text-fg",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        <ResourceSection resources={resources} />
      </main>
    </>
  );
}
