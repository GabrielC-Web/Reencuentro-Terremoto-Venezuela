"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
}

export const controlClasses =
  "w-full rounded-[var(--radius-control)] border border-line bg-surface-2 px-3.5 py-2.5 text-fg placeholder:text-muted focus:border-accent-2 focus:outline-none";

/** Labeled text input. */
export default function Input({ label, hint, id, className, ...rest }: InputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-fg">
          {label}
        </label>
      )}
      <input id={inputId} className={cn(controlClasses, className)} {...rest} />
      {hint && <p className="text-xs text-muted">{hint}</p>}
    </div>
  );
}
