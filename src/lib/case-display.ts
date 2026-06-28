import type { Category, CaseStatus, ResourceType } from "@/lib/types";
import type { BadgeVariant } from "@/components/ui/Badge";
import { dict } from "@/lib/i18n/config";

/** Badge color for each case status. */
export const statusVariant: Record<CaseStatus, BadgeVariant> = {
  searching: "danger",
  found_alive: "success",
  found_deceased: "neutral",
  in_shelter: "info",
  in_hospital: "warning",
};

/** Localized label for each case status. */
export function statusLabel(status: CaseStatus): string {
  return dict.status[status];
}

/** Localized label for each category. */
export function categoryLabel(category: Category): string {
  return dict.category[category];
}

/** Localized label for each resource type. */
export function resourceTypeLabel(type: ResourceType): string {
  return dict.resourceType[type];
}
