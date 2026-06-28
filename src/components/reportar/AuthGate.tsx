"use client";

import { ShieldCheck, X } from "lucide-react";
import Button from "@/components/ui/Button";
import { dict } from "@/lib/i18n/config";

interface AuthGateProps {
  onLogin: () => void;
  onCancel: () => void;
  /** Heading override. Defaults to the report-flow copy. */
  title?: string;
  /** Body override. Defaults to the report-flow copy. */
  message?: string;
}

/** Login wall shown before gated screens (report form, profile). Wired (no real auth). */
export default function AuthGate({
  onLogin,
  onCancel,
  title = dict.report.auth.title,
  message = dict.report.auth.message,
}: AuthGateProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="authgate-title"
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
    >
      <div className="w-full max-w-md rounded-[var(--radius-card)] border border-line bg-surface p-6 shadow-2xl">
        <div className="mb-4 flex items-start justify-between">
          <span className="flex size-11 items-center justify-center rounded-full bg-accent/15">
            <ShieldCheck className="size-6 text-accent-2" />
          </span>
          <button
            type="button"
            onClick={onCancel}
            aria-label={dict.report.auth.cancel}
            className="flex size-8 items-center justify-center rounded-full text-muted hover:bg-surface-2 hover:text-fg"
          >
            <X className="size-5" />
          </button>
        </div>

        <h2 id="authgate-title" className="text-lg font-bold text-fg">
          {title}
        </h2>
        <p className="mt-2 text-sm text-muted">{message}</p>

        <div className="mt-6 flex flex-col gap-2">
          <Button onClick={onLogin} fullWidth>
            {dict.report.auth.google}
          </Button>
          <Button onClick={onCancel} variant="secondary" fullWidth>
            {dict.report.auth.cancel}
          </Button>
        </div>
      </div>
    </div>
  );
}
