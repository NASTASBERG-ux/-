const priceFormatter = new Intl.NumberFormat("ru-RU");

export function formatPrice(price: number): string {
  return `${priceFormatter.format(price)} ₽ / мес.`;
}
