import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

/** Surface container with the app's rounded border styling. */
export default function Card({ children, className, ...rest }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-card)] border border-line bg-surface",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
