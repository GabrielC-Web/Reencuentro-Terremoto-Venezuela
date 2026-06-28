"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck, Mail, CalendarDays, LogOut, Plus } from "lucide-react";
import TopBar from "@/components/layout/TopBar";
import AuthGate from "@/components/reportar/AuthGate";
import CaseCard from "@/components/buscar/CaseCard";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { MOCK_USER, type MockUser } from "@/lib/mock/user";
import { getCasesByReporter } from "@/lib/mock/cases";
import { dict } from "@/lib/i18n/config";
import { formatDate } from "@/lib/utils";

/** Up-to-two-letter initials from a full name, for the avatar fallback. */
function initialsOf(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export default function ProfilePage() {
  const router = useRouter();

  // TODO(auth): replace this local mock-session state with the real session.
  // Once Supabase auth is wired, derive `user` from the session instead of
  // setting it on a fake login, and drop the AuthGate-on-login shortcut.
  const [user, setUser] = useState<MockUser | null>(null);

  if (!user) {
    return (
      <>
        <TopBar title={dict.profile.title} showBack />
        <AuthGate
          title={dict.profile.auth.title}
          message={dict.profile.auth.message}
          onLogin={() => setUser(MOCK_USER)}
          onCancel={() => router.push("/")}
        />
      </>
    );
  }

  // TODO(auth): query by the authenticated user's id, not their display name.
  const myCases = getCasesByReporter(user.name);

  function handleSignOut() {
    // TODO(auth): call the real sign-out (e.g. supabase.auth.signOut()) here.
    setUser(null);
    router.push("/");
  }

  return (
    <>
      <TopBar title={dict.profile.title} showBack />
      <main className="flex flex-col gap-6 p-4">
        {/* Account info */}
        <Card className="flex flex-col items-center gap-4 p-6 text-center sm:flex-row sm:text-left">
          <span
            aria-hidden
            className="flex size-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-2 text-xl font-bold text-white"
          >
            {initialsOf(user.name)}
          </span>

          <div className="flex flex-col items-center gap-1.5 sm:items-start">
            <h2 className="text-lg font-bold text-fg">{user.name}</h2>
            <Badge variant="success">
              <ShieldCheck className="size-3.5" />
              {dict.profile.accountType}
            </Badge>
            <div className="mt-1 flex flex-col gap-1 text-sm text-muted">
              <p className="flex items-center gap-1.5">
                <Mail className="size-3.5 shrink-0" aria-hidden />
                <span className="break-all">{user.email}</span>
              </p>
              <p className="flex items-center gap-1.5">
                <CalendarDays className="size-3.5 shrink-0" aria-hidden />
                <span>
                  {dict.profile.memberSince} {formatDate(user.joinedAt)}
                </span>
              </p>
            </div>
          </div>
        </Card>

        {/* My reported cases */}
        <section className="space-y-3">
          <div className="space-y-1">
            <h2 className="text-sm font-semibold tracking-wide text-accent-2 uppercase">
              {dict.profile.myReports} ({myCases.length})
            </h2>
            <p className="text-sm text-muted">{dict.profile.myReportsSubtitle}</p>
          </div>

          {myCases.length === 0 ? (
            <div className="flex flex-col items-center gap-3 rounded-[var(--radius-card)] border border-dashed border-line py-12 text-center">
              <p className="text-sm text-muted">{dict.profile.noReports}</p>
              <Button href="/reportar" variant="secondary" size="sm">
                <Plus className="size-4" />
                {dict.profile.newReport}
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-4">
              {myCases.map((item) => (
                <CaseCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </section>

        {/* Sign out */}
        <Button variant="secondary" fullWidth onClick={handleSignOut}>
          <LogOut className="size-4" />
          {dict.profile.signOut}
        </Button>
      </main>
    </>
  );
}
