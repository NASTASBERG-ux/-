import Image from "next/image";
import { ChevronRightIcon } from "@/components/icons";
import { formatPrice } from "@/lib/format";
import type { Flat, FlatBadge } from "@/lib/flats";

const badgeLabels: Record<FlatBadge, string> = {
  verified: "проверено",
  ai: "ИИ рекомендует",
};

export function FlatCard({
  flat,
  eager = false,
}: {
  flat: Flat;
  eager?: boolean;
}) {
  return (
    <article className="flex gap-2.5 rounded-card border border-muted/50 bg-surface p-card">
      <Image
        src={flat.image}
        alt={flat.imageAlt}
        width={93}
        height={93}
        sizes="93px"
        loading={eager ? "eager" : "lazy"}
        className="h-photo w-photo shrink-0 rounded-photo object-cover"
      />
      <div className="flex min-w-0 flex-1 flex-col py-0.5">
        <div className="flex items-start justify-between gap-2">
          <p className="text-price font-bold leading-tight">
            {formatPrice(flat.price)}
          </p>
          <ChevronRightIcon className="mt-0.5 h-5 w-5 shrink-0" />
        </div>
        <p className="mt-2 text-card leading-none text-muted">
          {flat.rooms} комнаты · {flat.area} м²
        </p>
        <p className="mt-2 text-card leading-tight text-muted-2">
          {flat.features}
        </p>
        {flat.badges.length > 0 ? (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {flat.badges.map((badge) => (
              <span
                key={badge}
                className={
                  badge === "verified" ? "badge badge--verified" : "badge badge--ai"
                }
              >
                {badgeLabels[badge]}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
}
