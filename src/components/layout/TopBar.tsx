import Link from "next/link";
import { ArrowLeft, Bell, HeartHandshake } from "lucide-react";
import { dict } from "@/lib/i18n/config";

interface TopBarProps {
  /** When set, shows a title (and a back button) instead of the logo. */
  title?: string;
  /** Destination for the back button. Defaults to home. */
  backHref?: string;
  showBack?: boolean;
  /** Optional element rendered on the right (e.g. session badge). */
  right?: React.ReactNode;
}

/**
 * App header. Renders the brand + notifications on the home screen, or a
 * back button + title on inner screens.
 */
export default function TopBar({
  title,
  backHref = "/",
  showBack,
  right,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg/80 backdrop-blur">
      <div className="flex h-16 items-center justify-between gap-3 px-4">
        <div className="flex min-w-0 items-center gap-3">
          {showBack && (
            <Link
              href={backHref}
              aria-label={dict.common.back}
              className="flex size-9 shrink-0 items-center justify-center rounded-full text-muted hover:bg-surface-2 hover:text-fg"
            >
              <ArrowLeft className="size-5" />
            </Link>
          )}
          {title ? (
            <h1 className="truncate text-lg font-semibold text-fg">{title}</h1>
          ) : (
            <Link href="/" className="flex items-center gap-2">
              <span className="flex size-9 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-accent-2">
                <HeartHandshake className="size-5 text-white" />
              </span>
              <span className="text-base font-bold text-fg">
                {dict.app.name}
              </span>
            </Link>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {right}
          {!title && (
            <button
              type="button"
              aria-label={dict.common.notifications}
              className="flex size-9 items-center justify-center rounded-full text-muted hover:bg-surface-2 hover:text-fg"
            >
              <Bell className="size-5" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
