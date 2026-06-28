import { cn } from "@/lib/utils";

export type BadgeVariant =
  | "danger"
  | "success"
  | "warning"
  | "info"
  | "accent"
  | "neutral";

const variantStyles: Record<BadgeVariant, string> = {
  danger: "bg-danger/15 text-danger ring-1 ring-inset ring-danger/30",
  success: "bg-success/15 text-success ring-1 ring-inset ring-success/30",
  warning: "bg-warning/15 text-warning ring-1 ring-inset ring-warning/30",
  info: "bg-info/15 text-info ring-1 ring-inset ring-info/30",
  accent: "bg-accent/15 text-accent-2 ring-1 ring-inset ring-accent/30",
  neutral: "bg-surface-2 text-muted ring-1 ring-inset ring-line",
};

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

/** Pill-shaped status/category label. */
export default function Badge({
  variant = "neutral",
  children,
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap",
        variantStyles[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
