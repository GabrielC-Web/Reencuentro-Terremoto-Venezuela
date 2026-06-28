"use client";

import { Search, Mic } from "lucide-react";
import { controlClasses } from "@/components/ui/Input";
import { cn } from "@/lib/utils";
import { dict } from "@/lib/i18n/config";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

/** Large natural-language search field with a (decorative) voice button. */
export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="space-y-2">
      <div className="relative">
        <Search
          className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-muted"
          aria-hidden
        />
        <input
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={dict.search.placeholder}
          aria-label={dict.search.title}
          className={cn(controlClasses, "py-3.5 pr-12 pl-11 text-base")}
        />
        <button
          type="button"
          aria-label={dict.search.voice}
          className="absolute top-1/2 right-2.5 flex size-9 -translate-y-1/2 items-center justify-center rounded-full text-muted hover:bg-surface hover:text-fg"
        >
          <Mic className="size-5" />
        </button>
      </div>
      <p className="text-xs text-muted">{dict.search.hint}</p>
    </div>
  );
}
