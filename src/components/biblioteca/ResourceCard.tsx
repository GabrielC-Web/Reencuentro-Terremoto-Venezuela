import {
  Tent,
  Package,
  Stethoscope,
  Wifi,
  Search,
  MapPin,
  Phone,
  type LucideIcon,
} from "lucide-react";
import type { LibraryResource, ResourceType } from "@/lib/types";
import Badge from "@/components/ui/Badge";
import { resourceTypeLabel } from "@/lib/case-display";
import { dict } from "@/lib/i18n/config";

const typeIcon: Record<ResourceType, LucideIcon> = {
  shelter: Tent,
  supply_center: Package,
  hospital: Stethoscope,
  connectivity: Wifi,
  search_center: Search,
};

// Colored icon chips, like the reference. Full class strings so Tailwind
// can statically detect them.
const typeChip: Record<ResourceType, string> = {
  shelter: "bg-success/15 text-success",
  supply_center: "bg-warning/15 text-warning",
  hospital: "bg-danger/15 text-danger",
  connectivity: "bg-info/15 text-info",
  search_center: "bg-accent/15 text-accent-2",
};

/** Single humanitarian resource entry. */
export default function ResourceCard({ item }: { item: LibraryResource }) {
  const Icon = typeIcon[item.type];

  return (
    <div className="flex gap-4 rounded-[var(--radius-card)] border border-line bg-surface p-4">
      <span
        className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${typeChip[item.type]}`}
      >
        <Icon className="size-5" aria-hidden />
      </span>

      <div className="min-w-0 flex-1 space-y-1.5">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-semibold text-fg">{item.name}</h3>
          <Badge variant={item.active ? "success" : "neutral"}>
            {item.active ? dict.library.active : dict.library.inactive}
          </Badge>
        </div>

        <p className="text-xs text-muted">{resourceTypeLabel(item.type)}</p>

        <p className="flex items-start gap-1.5 text-sm text-muted">
          <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden />
          <span>{item.address}</span>
        </p>

        {item.contact && (
          <p className="flex items-center gap-1.5 text-sm text-muted">
            <Phone className="size-4 shrink-0" aria-hidden />
            <span>{item.contact}</span>
          </p>
        )}

        {item.notes && (
          <p className="pt-1 text-sm text-fg/80">{item.notes}</p>
        )}
      </div>
    </div>
  );
}
