export interface FlatRecord {
  id: string;
  owner_id: string;
  title: string;
  address: string;
  price_rub: number;
  description: string;
  created_at: string;
}

export type FlatDraft = {
  title: string;
  address: string;
  price: string;
  description: string;
};

export function formatPriceRub(value: number): string {
  return `${new Intl.NumberFormat("ru-RU").format(value)} ₽`;
}
