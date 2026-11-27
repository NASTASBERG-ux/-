import type { StaticImageData } from "next/image";
import flat1 from "@/docs/design/photos/flat-1-79000.jpg";
import flat2 from "@/docs/design/photos/flat-2-80000.jpg";
import flat3 from "@/docs/design/photos/flat-3-60000.jpg";
import flat4 from "@/docs/design/photos/flat-4-76000.jpg";

export type FlatBadge = "verified" | "ai";

export interface Flat {
  id: string;
  price: number;
  rooms: number;
  area: number;
  features: string;
  badges: FlatBadge[];
  image: StaticImageData;
  imageAlt: string;
}

export const checkedFlats: Flat[] = [
  {
    id: "flat-1",
    price: 79000,
    rooms: 3,
    area: 81,
    features: "школа 8 мин · парк",
    badges: ["verified", "ai"],
    image: flat1,
    imageAlt: "Светлая квартира с розовой кроватью и паркетом",
  },
  {
    id: "flat-2",
    price: 80000,
    rooms: 3,
    area: 82,
    features: "транспорт 5 мин",
    badges: ["ai"],
    image: flat2,
    imageAlt: "Гостиная с большими окнами и видом на город",
  },
];

export const suggestedFlats: Flat[] = [
  {
    id: "flat-3",
    price: 60000,
    rooms: 2,
    area: 91,
    features: "тихий район · балкон",
    badges: [],
    image: flat3,
    imageAlt: "Лофт с панорамными окнами и высоким потолком",
  },
  {
    id: "flat-4",
    price: 76000,
    rooms: 2,
    area: 80,
    features: "школа 5 мин · метро 500 м",
    badges: [],
    image: flat4,
    imageAlt: "Кухня-гостиная с деревянной мебелью",
  },
];
