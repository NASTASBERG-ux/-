import type { StaticImageData } from "next/image";
import contractPreview from "@/docs/design/assets/contract-preview.png";
import flat1 from "@/docs/design/photos/flat-1-79000.jpg";
import type { Flat } from "@/lib/flats";

export interface ContractDocument {
  title: string;
  meta: string;
  preview: StaticImageData;
  previewAlt: string;
}

export interface AiHint {
  id: string;
  clause: string;
  advice: string;
}

export const selectedFlat: Flat = {
  id: "flat-1",
  price: 79000,
  rooms: 3,
  area: 81,
  features: "школа 8 мин · парк",
  badges: ["verified", "ai"],
  image: flat1,
  imageAlt: "Светлая квартира с розовой кроватью и паркетом",
};

export const contractDocument: ContractDocument = {
  title: "Договор аренды.pdf",
  meta: "8 страниц · подписан собственником",
  preview: contractPreview,
  previewAlt: "Превью договора аренды",
};

export const aiHints: AiHint[] = [
  {
    id: "hint-1",
    clause: "п. 4.2 — штраф за ранний выезд",
    advice: "Две месячные аренды. Можно попросить снизить до одной",
  },
  {
    id: "hint-2",
    clause: "п. 5.2 — право поднимать цену в любой момент",
    advice: "Можно попросить зафиксировать цену на весь срок",
  },
];

export const aiDisclaimer = "Подсказка ИИ, не юридическая проверка";
export const attentionTitle = "На что обратить внимание:";
export const acknowledgeLabel = "Я ознакомился с договором";
export const backToHomeLabel = "Вернуться на главную";
