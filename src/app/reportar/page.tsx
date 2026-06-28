"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { UserCheck } from "lucide-react";
import TopBar from "@/components/layout/TopBar";
import AuthGate from "@/components/reportar/AuthGate";
import ReportForm from "@/components/reportar/ReportForm";
import Badge from "@/components/ui/Badge";
import { MOCK_USER } from "@/lib/mock/user";
import { dict } from "@/lib/i18n/config";

export default function ReportPage() {
  const router = useRouter();
  const [user, setUser] = useState<string | null>(null);

  if (!user) {
    return (
      <>
        <TopBar title={dict.report.title} showBack />
        <AuthGate
          onLogin={() => setUser(MOCK_USER.name)}
          onCancel={() => router.push("/")}
        />
      </>
    );
  }

  return (
    <>
      <TopBar
        title={dict.report.title}
        showBack
        right={
          <Badge variant="success">
            <UserCheck className="size-3.5" />
            {dict.report.session}: {user}
          </Badge>
        }
      />
      <main className="p-4">
        <ReportForm />
      </main>
    </>
  );
}
