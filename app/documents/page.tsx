import Link from "next/link";
import { redirect } from "next/navigation";
import { DocumentChecklist } from "@/components/document-checklist";
import { PhoneShell } from "@/components/phone-shell";
import { createClient } from "@/lib/supabase/server";

type PageState = "success" | "loading" | "empty" | "error";

interface DocumentsPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

function resolveState(value: string | string[] | undefined): PageState {
  if (value === "loading" || value === "empty" || value === "error" || value === "success") {
    return value;
  }
  return "success";
}

function StateCard({
  title,
  text,
  actionLabel,
  actionHref,
}: {
  title: string;
  text: string;
  actionLabel: string;
  actionHref: string;
}) {
  return (
    <div className="mx-screen mt-6 rounded-card border border-muted/40 bg-surface px-5 py-6 text-center">
      <h2 className="text-section font-bold text-text">{title}</h2>
      <p className="mt-3 text-subtitle leading-snug text-muted">{text}</p>
      <Link
        href={actionHref}
        className="mt-5 inline-flex w-full items-center justify-center rounded-card bg-primary px-4 py-3 text-subtitle font-bold text-surface"
      >
        {actionLabel}
      </Link>
    </div>
  );
}

function LoadingBlock({ className }: { className: string }) {
  return <div className={`animate-pulse rounded-card bg-track/40 ${className}`} aria-hidden="true" />;
}

export default async function DocumentsPage({ searchParams }: DocumentsPageProps) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const params = await searchParams;
  const state = resolveState(params.state);

  return (
    <PhoneShell activeTab="home">
      <header className="bg-surface pb-6 pt-12 text-center">
        <h1 className="text-screen-title font-bold">Документы</h1>
      </header>

      {state === "loading" ? (
        <div className="flex-1 px-screen pb-8 pt-5" aria-label="Загрузка документов" role="status">
          <LoadingBlock className="h-28 w-full" />
          <LoadingBlock className="mt-5 h-28 w-full" />
          <LoadingBlock className="mt-5 h-20 w-full" />
          <LoadingBlock className="mt-3 h-20 w-full" />
          <p className="mt-6 text-center text-subtitle text-muted">Загружаем документы...</p>
        </div>
      ) : null}

      {state === "empty" ? (
        <div className="flex-1 pb-8">
          <StateCard
            title="Документов пока нет"
            text="Когда появятся документы по квартире, они будут здесь."
            actionLabel="Вернуться на главную"
            actionHref="/"
          />
        </div>
      ) : null}

      {state === "error" ? (
        <div className="flex-1 pb-8">
          <StateCard
            title="Не удалось загрузить документы"
            text="Что-то пошло не так. Попробуйте открыть страницу ещё раз."
            actionLabel="Попробовать снова"
            actionHref="/documents?state=success"
          />
        </div>
      ) : null}

      {state === "success" ? <DocumentChecklist /> : null}
    </PhoneShell>
  );
}
