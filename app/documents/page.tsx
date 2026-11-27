import { FlatCard } from "@/components/flat-card";
import { PhoneShell } from "@/components/phone-shell";
import { checkedFlats, suggestedFlats } from "@/lib/flats";

export default function DocumentsPage() {
  return (
    <PhoneShell>
      <header className="bg-surface pb-6 pt-12 text-center">
        <h1 className="text-screen-title font-bold">Документы</h1>
      </header>

      <div className="flex-1 px-screen pb-8 pt-5">
        <section aria-labelledby="checked-flats-title">
          <h2 id="checked-flats-title" className="text-section font-bold">
            Лист проверки:
          </h2>
          <div className="mt-4 flex flex-col gap-3">
            {checkedFlats.map((flat, index) => (
              <FlatCard key={flat.id} flat={flat} eager={index === 0} />
            ))}
          </div>
        </section>

        <section className="mt-7" aria-labelledby="suggested-flats-title">
          <h2
            id="suggested-flats-title"
            className="text-section font-bold text-muted"
          >
            Добавить к проверке
          </h2>
          <div className="mt-4 flex flex-col gap-3">
            {suggestedFlats.map((flat) => (
              <FlatCard key={flat.id} flat={flat} />
            ))}
          </div>
        </section>
      </div>
    </PhoneShell>
  );
}
