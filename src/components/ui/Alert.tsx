import {
  Info,
  TriangleAlert,
  CircleCheck,
  CircleX,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

type AlertVariant = "info" | "warning" | "success" | "danger";

const config: Record<AlertVariant, { icon: LucideIcon; classes: string }> = {
  info: { icon: Info, classes: "border-info/40 bg-info/10 text-info" },
  warning: {
    icon: TriangleAlert,
    classes: "border-warning/40 bg-warning/10 text-warning",
  },
  success: {
    icon: CircleCheck,
    classes: "border-success/40 bg-success/10 text-success",
  },
  danger: { icon: CircleX, classes: "border-danger/40 bg-danger/10 text-danger" },
};

interface AlertProps {
  variant?: AlertVariant;
  title?: string;
  children?: React.ReactNode;
  className?: string;
}

/** Inline notice box with a semantic color and icon. */
export default function Alert({
  variant = "info",
  title,
  children,
  className,
}: AlertProps) {
  const { icon: Icon, classes } = config[variant];
  return (
    <div
      role="note"
      className={cn(
        "flex gap-3 rounded-[var(--radius-control)] border p-4",
        classes,
        className,
      )}
    >
      <Icon className="mt-0.5 size-5 shrink-0" aria-hidden />
      <div className="space-y-1 text-sm">
        {title && <p className="font-semibold">{title}</p>}
        {children && <div className="text-fg/90">{children}</div>}
      </div>
    </div>
  );
}
