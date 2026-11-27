import { MovingPath } from "@/components/moving-path";
import { PhoneShell } from "@/components/phone-shell";
import { ProgressRing } from "@/components/progress-ring";

export default function HomePage() {
  return (
    <PhoneShell activeTab="home">
      <div className="relative flex flex-1 flex-col px-screen pt-22">
        <header className="text-center">
          <h1 className="text-screen-title font-bold">Карта переезда</h1>
          <p className="mx-auto mt-2 max-w-[320px] text-subtitle leading-[1.35] text-muted">
            Отслеживайте свою готовность
            <br />к переезду в процентах
          </p>
        </header>

        <div className="mt-4 flex justify-center">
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
      </div>
    </PhoneShell>
  );
}
