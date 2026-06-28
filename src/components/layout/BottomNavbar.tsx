"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, Plus, BookOpen, User, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { dict } from "@/lib/i18n/config";

interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  highlight?: boolean;
}

// Order matters: "Reportar" sits at the center index so its highlighted button
// stays horizontally centered on the mobile bottom bar (2 items on each side).
const items: NavItem[] = [
  { href: "/", label: dict.nav.home, icon: Home },
  { href: "/buscar", label: dict.nav.search, icon: Search },
  { href: "/reportar", label: dict.nav.report, icon: Plus, highlight: true },
  { href: "/biblioteca", label: dict.nav.library, icon: BookOpen },
  { href: "/perfil", label: dict.nav.profile, icon: User },
];

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Primary navigation. Fixed bottom bar on mobile, slim left sidebar on desktop.
 */
export default function BottomNavbar() {
  const pathname = usePathname();

  return (
    <nav
      aria-label={dict.app.name}
      className={cn(
        // Mobile: fixed bottom bar
        "fixed inset-x-0 bottom-0 z-30 flex items-center justify-around border-t border-line bg-surface/95 px-2 py-2 backdrop-blur",
        // Desktop: slim fixed left sidebar
        "md:inset-x-auto md:top-0 md:left-0 md:h-dvh md:w-24 md:flex-col md:justify-start md:gap-2 md:border-t-0 md:border-r md:py-6",
      )}
    >
      {items.map((item) => {
        const active = isActive(pathname, item.href);
        const Icon = item.icon;

        if (item.highlight) {
          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex flex-col items-center gap-1 text-xs font-medium text-muted"
            >
              <span className="flex size-12 items-center justify-center rounded-full bg-gradient-to-br from-danger to-pink text-white shadow-lg shadow-danger/30">
                <Icon className="size-6" />
              </span>
              <span className={cn(active && "text-fg")}>{item.label}</span>
            </Link>
          );
        }

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex flex-1 flex-col items-center gap-1 rounded-lg py-1.5 text-xs font-medium md:flex-none md:px-2",
              active ? "text-accent-2" : "text-muted hover:text-fg",
            )}
          >
            <Icon className="size-6" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
