import { Activity, HeartHandshake, FileClock } from "lucide-react";
import { dict } from "@/lib/i18n/config";

// Mock figures for the landing snapshot.
const stats = [
  { value: 247, label: dict.home.statsActive, icon: Activity, color: "text-info" },
  {
    value: 38,
    label: dict.home.statsReunited,
    icon: HeartHandshake,
    color: "text-success",
  },
  {
    value: 12,
    label: dict.home.statsToday,
    icon: FileClock,
    color: "text-warning",
  },
];

/** Three horizontal stat pills shown on the home screen. */
export default function QuickStats() {
  return (
    <section className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {stats.map(({ value, label, icon: Icon, color }) => (
        <div
          key={label}
          className="flex items-center gap-3 rounded-[var(--radius-card)] border border-line bg-surface px-4 py-3"
        >
          <Icon className={`size-6 shrink-0 ${color}`} aria-hidden />
          <div>
            <p className="text-xl font-bold text-fg">{value}</p>
            <p className="text-xs text-muted">{label}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
