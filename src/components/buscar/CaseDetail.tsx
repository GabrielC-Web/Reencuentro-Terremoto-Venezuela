"use client";

import { useState } from "react";
import {
  MapPin,
  CalendarDays,
  Phone,
  Share2,
  User,
  PawPrint,
  Check,
} from "lucide-react";
import type { Case } from "@/lib/types";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Alert from "@/components/ui/Alert";
import MinorRestrictionGate from "./MinorRestrictionGate";
import {
  categoryLabel,
  statusLabel,
  statusVariant,
} from "@/lib/case-display";
import { dict } from "@/lib/i18n/config";
import { formatDate } from "@/lib/utils";

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs font-medium tracking-wide text-faint uppercase">
        {label}
      </dt>
      <dd className="mt-1 text-sm text-fg">{value}</dd>
    </div>
  );
}

export default function CaseDetail({ item }: { item: Case }) {
  const [copied, setCopied] = useState(false);

  const title = item.isMinor ? dict.search.minorTitle : item.name;
  const PlaceholderIcon = item.category === "pet" ? PawPrint : User;

  async function handleShare() {
    const url = typeof window !== "undefined" ? window.location.href : "";
    const shareData = { title: `${dict.app.name} — ${item.id}`, url };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // user cancelled — fall through to copy
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  }

  function handleContact() {
    window.alert(`${dict.detail.contactReporterInfo}: ${item.reporterContact}`);
  }

  return (
    <article className="space-y-6">
      {/* Photo — hidden for minors (no high-resolution image) */}
      {!item.isMinor && (
        <div className="relative aspect-video w-full overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface-2">
          {item.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={item.photo}
              alt={title ?? item.id}
              className="size-full object-cover"
            />
          ) : (
            <div className="flex size-full items-center justify-center">
              <PlaceholderIcon className="size-20 text-faint" aria-hidden />
            </div>
          )}
        </div>
      )}

      {/* Header */}
      <header className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="accent">{categoryLabel(item.category)}</Badge>
          <Badge variant={statusVariant[item.status]}>
            {statusLabel(item.status)}
          </Badge>
          <span className="text-xs text-faint">{item.id}</span>
        </div>
        <h1 className="text-2xl font-bold text-fg">{title}</h1>
        <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
          {item.approximateAge && (
            <span>
              {dict.common.approximateAge}: {item.approximateAge}
            </span>
          )}
          <span className="flex items-center gap-1.5">
            <MapPin className="size-4" aria-hidden />
            {item.lastSeenLocation}
          </span>
          <span className="flex items-center gap-1.5">
            <CalendarDays className="size-4" aria-hidden />
            {formatDate(item.approximateDate)}
          </span>
        </div>
      </header>

      {/* Details */}
      <dl className="grid gap-5 rounded-[var(--radius-card)] border border-line bg-surface p-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Field label={dict.detail.physicalDescription} value={item.description} />
        </div>
        {item.identifyingMarks && (
          <div className="sm:col-span-2">
            <Field
              label={dict.detail.identifyingMarks}
              value={item.identifyingMarks}
            />
          </div>
        )}
        {/* Reporter name is shown only for non-minor cases */}
        {!item.isMinor && (
          <Field label={dict.detail.reportedBy} value={item.reporterName} />
        )}
      </dl>

      {/* Actions / restricted access */}
      {item.isMinor ? (
        <section className="space-y-4">
          <Alert variant="warning" title={dict.detail.minorBannerTitle}>
            {dict.detail.minorBannerMessage}
          </Alert>
          <MinorRestrictionGate />
        </section>
      ) : (
        <section className="flex flex-col gap-3 sm:flex-row">
          <Button onClick={handleContact} fullWidth>
            <Phone className="size-4" />
            {dict.detail.contactReporter}
          </Button>
          <Button onClick={handleShare} variant="secondary" fullWidth>
            {copied ? (
              <>
                <Check className="size-4" />
                {dict.detail.shareCopied}
              </>
            ) : (
              <>
                <Share2 className="size-4" />
                {dict.detail.shareCase}
              </>
            )}
          </Button>
        </section>
      )}
    </article>
  );
}
