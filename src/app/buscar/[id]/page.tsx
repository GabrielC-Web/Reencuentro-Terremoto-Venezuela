import { FileQuestion } from "lucide-react";
import TopBar from "@/components/layout/TopBar";
import CaseDetail from "@/components/buscar/CaseDetail";
import Button from "@/components/ui/Button";
import { getCaseById } from "@/lib/mock/cases";
import { dict } from "@/lib/i18n/config";

export default async function CaseDetailPage({
  params,
}: PageProps<"/buscar/[id]">) {
  const { id } = await params;
  const item = getCaseById(id);

  if (!item) {
    return (
      <>
        <TopBar title={dict.detail.notFoundTitle} showBack backHref="/buscar" />
        <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
          <FileQuestion className="size-12 text-faint" aria-hidden />
          <div>
            <h1 className="text-lg font-semibold text-fg">
              {dict.detail.notFoundTitle}
            </h1>
            <p className="mt-1 text-sm text-muted">
              {dict.detail.notFoundMessage}
            </p>
          </div>
          <Button href="/buscar" variant="secondary">
            {dict.common.back}
          </Button>
        </main>
      </>
    );
  }

  return (
    <>
      <TopBar title={item.id} showBack backHref="/buscar" />
      <main className="p-4">
        <CaseDetail item={item} />
      </main>
    </>
  );
}
