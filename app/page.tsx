import Link from "next/link";
import { MovingPath } from "@/components/moving-path";
import { PhoneShell } from "@/components/phone-shell";
import { ProgressRing } from "@/components/progress-ring";

type PageState = "success" | "loading" | "empty" | "error";

interface HomePageProps {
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
    <div className="mt-8 rounded-card border border-muted/40 bg-surface px-5 py-6 text-center">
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

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;
  const state = resolveState(params.state);

  return (
    <PhoneShell activeTab="home">
      <div className="relative flex flex-1 flex-col px-screen pt-22">
        <header className="text-center">
          <h1 className="text-screen-title font-bold">Карта переезда</h1>
          <p className="mx-auto -mt-1 max-w-80 text-hero-subtitle leading-tight text-muted">
            Отслеживайте свою готовность
            <br />к переезду в процентах
          </p>
        </header>

        {state === "loading" ? (
          <div className="mt-6" aria-label="Загрузка карты переезда" role="status">
            <div className="flex justify-center">
              <div className="h-36 w-36 animate-pulse rounded-pill bg-track/40" />
            </div>
            <div className="mt-8 space-y-4">
              <LoadingBlock className="h-16 w-full" />
              <LoadingBlock className="h-16 w-full" />
              <LoadingBlock className="h-16 w-full" />
            </div>
            <p className="mt-6 text-center text-subtitle text-muted">Загружаем карту переезда...</p>
          </div>
        ) : null}

        {state === "empty" ? (
          <StateCard
            title="Пока пусто"
            text="Здесь появится ваш прогресс переезда, когда вы добавите первые шаги."
            actionLabel="Показать карту"
            actionHref="/?state=success"
          />
        ) : null}

        {state === "error" ? (
          <StateCard
            title="Не удалось загрузить карту"
            text="Проверьте подключение и попробуйте ещё раз."
            actionLabel="Попробовать снова"
            actionHref="/?state=success"
          />
        ) : null}

        {state === "success" ? (
          <>
            <div className="mt-7 flex justify-center">
              <ProgressRing value={45} />
            </div>

            <div className="relative z-10 mt-7">
              <MovingPath />
            </div>

            <div className="mascot-wrap">
              <img
                src="/mascot.svg"
                alt="Птица-талисман с картой"
                width={229}
                height={292}
                className="mascot"
              />
            </div>
          </>
        ) : null}
      </div>
    </PhoneShell>
  );
}
