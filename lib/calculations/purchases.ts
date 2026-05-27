export type PurchaseCalculationItem = {
  qty: number;
  unit_price: number;
};

export function calculatePurchaseItemTotal(qty: number, unitPrice: number) {
  return qty * unitPrice;
}

export function calculatePurchaseTotal(items: PurchaseCalculationItem[]) {
  return items.reduce(
    (sum, item) => sum + calculatePurchaseItemTotal(item.qty, item.unit_price),
    0
  );
}
