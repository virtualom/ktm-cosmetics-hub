export function formatNpr(amount: number): string {
  // Prices are intentionally not displayed in the storefront.
  return "";
}

export function calculateDiscountPercent(original?: number, current?: number): number | undefined {
  if (!original || !current || original <= current) return undefined;
  return Math.round(((original - current) / original) * 100);
}
