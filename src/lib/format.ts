const vnd = new Intl.NumberFormat("vi-VN");

export function formatPrice(value: number | null | undefined): string {
  if (value == null) return "Liên hệ";
  return `${vnd.format(value)}₫`;
}

export function savingOf(price: number | null, oldPrice: number | null): number {
  return price && oldPrice && oldPrice > price ? oldPrice - price : 0;
}
