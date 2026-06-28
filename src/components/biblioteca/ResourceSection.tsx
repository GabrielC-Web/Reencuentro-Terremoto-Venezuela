import type { LibraryResource } from "@/lib/types";
import ResourceCard from "./ResourceCard";
import { dict } from "@/lib/i18n/config";

/** A vertical list of resources, with an empty state. */
export default function ResourceSection({
  resources,
}: {
  resources: LibraryResource[];
}) {
  if (resources.length === 0) {
    return (
      <p className="rounded-[var(--radius-card)] border border-dashed border-line py-12 text-center text-sm text-muted">
        {dict.library.emptySection}
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {resources.map((item) => (
        <ResourceCard key={item.id} item={item} />
      ))}
    </div>
  );
}
