import Link from "next/link";
import { MapPin, CalendarDays, User, PawPrint } from "lucide-react";
import type { Case } from "@/lib/types";
import Badge from "@/components/ui/Badge";
import {
  categoryLabel,
  statusLabel,
  statusVariant,
} from "@/lib/case-display";
import { dict } from "@/lib/i18n/config";
import { formatDate } from "@/lib/utils";

/** Compact, clickable summary of a single case. */
export default function CaseCard({ item }: { item: Case }) {
  // Minors are never shown by name in public views.
  const title = item.isMinor ? dict.search.minorTitle : item.name;
  const PlaceholderIcon = item.category === "pet" ? PawPrint : User;

  return (
    <Link
      href={`/buscar/${item.id}`}
      className="group flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface transition-colors hover:border-accent/60"
    >
      {/* Photo / placeholder */}
      <div className="relative aspect-[4/3] w-full bg-surface-2">
        {item.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.photo}
            alt={title ?? item.id}
            className="size-full object-cover"
          />
        ) : (
          <div className="flex size-full items-center justify-center">
            <PlaceholderIcon className="size-12 text-faint" aria-hidden />
          </div>
        )}
        <div className="absolute top-2 left-2">
          <Badge variant={statusVariant[item.status]}>
            {statusLabel(item.status)}
          </Badge>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-2 p-3.5">
        <div className="flex items-center justify-between gap-2">
          <Badge variant="accent">{categoryLabel(item.category)}</Badge>
          <span className="text-xs text-faint">{item.id}</span>
        </div>

        <h3 className="font-semibold text-fg group-hover:text-accent-2">
          {title}
        </h3>

        {item.approximateAge && (
          <p className="text-sm text-muted">{item.approximateAge}</p>
        )}

        <div className="mt-auto space-y-1 pt-1 text-xs text-muted">
          <p className="flex items-center gap-1.5">
            <MapPin className="size-3.5 shrink-0" aria-hidden />
            <span className="truncate">{item.lastSeenLocation}</span>
          </p>
          <p className="flex items-center gap-1.5">
            <CalendarDays className="size-3.5 shrink-0" aria-hidden />
            <span>
              {dict.common.reportedOn} {formatDate(item.reportedAt)}
            </span>
          </p>
        </div>
      </div>
    </Link>
  );
}
